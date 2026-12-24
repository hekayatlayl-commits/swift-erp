const express = require('express');
const compression = require('compression');
const path = require('path');
const crypto = require('crypto');
const db = require('./lib/db');
const { hashPassword, verifyPassword, makeToken, readToken, can } = require('./lib/auth');
const site = require('./lib/site');
const store = require('./lib/store');

const app = express();
const bootState = { phase: 'starting' };
app.set('trust proxy', 1);
app.use(compression());
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public'), { maxAge: '5m', etag: true }));

// every request runs inside the tenant context of its session (default: demo)
app.use((req, res, next) => {
  let tenant = 'demo';
  try {
    const token = (req.headers.cookie || '').split(';').map((c) => c.trim()).find((c) => c.startsWith(COOKIE + '='));
    if (token) {
      const payload = readToken(decodeURIComponent(token.slice(COOKIE.length + 1)));
      if (payload && payload.tenant && /^[a-z][a-z0-9_]{2,40}$/.test(String(payload.tenant))) tenant = String(payload.tenant);
    }
  } catch (e) { /* ignore */ }
  db.asTenant(tenant, () => next());
});

app.use('/api', (req, res, next) => {
  if (bootState.phase === 'starting' && !req.path.startsWith('/version')) {
    return res.status(503).json({ error: 'starting' });
  }
  next();
});

// HTML pages must never be served from a stale browser cache: a visitor has to
// see the same page the server renders right now
app.use((req, res, next) => {
  if (req.method === 'GET' && !req.path.startsWith('/api') && !/\.[a-z0-9]+$/i.test(req.path)) {
    res.set('Cache-Control', 'no-store, no-cache, must-revalidate');
    res.set('Pragma', 'no-cache');
    res.set('Expires', '0');
  }
  next();
});

const COOKIE = 'sw_sid';

function parseCookies(req) {
  const header = req.headers.cookie || '';
  const out = {};
  header.split(';').forEach((part) => {
    const idx = part.indexOf('=');
    if (idx < 0) return;
    out[part.slice(0, idx).trim()] = decodeURIComponent(part.slice(idx + 1).trim());
  });
  return out;
}

function setSession(res, user, tenant) {
  const token = makeToken({ uid: user.id, role: user.role, tenant: tenant || 'demo' });
  const secure = process.env.NODE_ENV === 'production' ? '; Secure' : '';
  res.append('Set-Cookie', `${COOKIE}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${14 * 86400}${secure}`);
}

function clearSession(res) {
  res.append('Set-Cookie', `${COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`);
}

async function currentUser(req) {
  const cookies = parseCookies(req);
  const payload = readToken(cookies[COOKIE]);
  if (!payload || !payload.uid) return null;
  const tenant = payload.tenant && /^[a-z][a-z0-9_]{2,40}$/.test(String(payload.tenant)) ? String(payload.tenant) : 'demo';
  const rows = await cached(`user:${tenant}:${payload.uid}`, 30000, async () => {
    const r = await db.getPool(tenant).query('SELECT u.id, u.name, u.email, u.role, u.active, u.branch_id, b.name AS branch_name FROM users u LEFT JOIN branches b ON b.id = u.branch_id WHERE u.id = $1', [payload.uid]);
    return r.rows;
  });
  const user = rows[0];
  if (!user || !user.active) return null;
  user.tenant = tenant;
  return user;
}

const memo = new Map();
function cached(key, ttlMs, producer) {
  const hit = memo.get(key);
  if (hit && Date.now() - hit.at < ttlMs) return Promise.resolve(hit.value);
  return Promise.resolve(producer()).then((value) => {
    memo.set(key, { at: Date.now(), value });
    if (memo.size > 500) memo.clear();
    return value;
  });
}

function wrap(fn) {
  return (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
}

const requireAuth = wrap(async (req, res, next) => {
  const user = await currentUser(req);
  if (!user) return res.status(401).json({ error: 'unauthorized' });
  req.user = user;
  next();
});

function requireCap(cap) {
  return wrap(async (req, res, next) => {
    if (!req.user) {
      const user = await currentUser(req);
      if (!user) return res.status(401).json({ error: 'unauthorized' });
      req.user = user;
    }
    if (!can(req.user.role, cap)) return res.status(403).json({ error: 'forbidden', cap });
    next();
  });
}

const num = (v, d = 0) => {
  const n = parseFloat(v);
  return Number.isFinite(n) ? n : d;
};
const round2 = (n) => Math.round((Number(n) + Number.EPSILON) * 100) / 100;

/* ---------------- auth ---------------- */

app.post('/api/auth/login', wrap(async (req, res) => {
  const email = String(req.body.email || '').trim().toLowerCase();
  const password = String(req.body.password || '');
  if (!email || !password) return res.status(400).json({ error: 'missing_fields' });
  const attempt = async (tenant) => {
    const { rows } = await db.getPool(tenant).query('SELECT * FROM users WHERE lower(email) = $1', [email]);
    const user = rows[0];
    if (!user || !user.active || !verifyPassword(password, user.pass_hash)) return null;
    return user;
  };
  let tenant = null;
  let user = null;
  const known = await db.findTenantByEmail(email).catch(() => null);
  const order = [];
  if (known) order.push(known);
  ['real', 'demo'].forEach((t) => { if (!order.includes(t)) order.push(t); });
  for (const t of order) {
    user = await attempt(t);
    if (user) { tenant = t; break; }
  }
  if (!user) return res.status(401).json({ error: 'invalid_credentials' });
  setSession(res, user, tenant);
  res.json({ user: { id: user.id, name: user.name, email: user.email, role: user.role, tenant } });
}));

app.post('/api/auth/demo-login', wrap(async (req, res) => {
  const { rows } = await db.pools.demo.query(
    `SELECT * FROM users WHERE active = true AND role = 'admin' ORDER BY (lower(email) = 'demo@swift.app') DESC, id LIMIT 1`
  );
  const user = rows[0];
  if (!user) return res.status(404).json({ error: 'demo_unavailable' });
  setSession(res, user, 'demo');
  res.json({ user: { id: user.id, name: user.name, email: user.email, role: user.role, tenant: 'demo' } });
}));

app.post('/api/signup', wrap(async (req, res) => {
  const company = String(req.body.company || '').trim();
  const ownerName = String(req.body.owner_name || req.body.name || '').trim();
  const email = String(req.body.email || '').trim().toLowerCase();
  const phone = String(req.body.phone || '').trim();
  const password = String(req.body.password || '');
  if (!company || !ownerName || !email || !phone || !password) return res.status(400).json({ error: 'missing_fields' });
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return res.status(400).json({ error: 'invalid_email' });
  if (password.length < 8) return res.status(400).json({ error: 'weak_password' });
  const existing = await db.findTenantByEmail(email).catch(() => null);
  if (existing) return res.status(409).json({ error: 'email_taken' });
  const made = await db.createTenant({ company, ownerName, email, password, phone });
  const { rows } = await db.getPool(made.slug).query('SELECT * FROM users WHERE lower(email) = $1', [email]);
  const user = rows[0];
  if (!user) return res.status(500).json({ error: 'signup_failed' });
  setSession(res, user, made.slug);
  res.json({ ok: true, tenant: made.slug, user: { id: user.id, name: user.name, email: user.email, role: user.role, tenant: made.slug } });
}));

app.get('/api/account/subscription', requireAuth, wrap(async (req, res) => {
  const tenant = db.currentTenant();
  const record = await db.getTenantRecord(tenant);
  if (!record) {
    return res.json({ plan: 'trial', status: 'demo', trialEndsAt: null, daysLeft: null, company: null });
  }
  const daysLeft = record.trial_ends_at ? Math.max(0, Math.ceil((new Date(record.trial_ends_at).getTime() - Date.now()) / 86400000)) : null;
  res.json({
    plan: record.plan,
    status: record.status,
    trialEndsAt: record.trial_ends_at,
    daysLeft,
    company: record.company,
    email: record.email
  });
}));

app.post('/api/plan-request', wrap(async (req, res) => {
  const body = req.body || {};
  const company = String(body.company || '').trim().slice(0, 120);
  const name = String(body.name || '').trim().slice(0, 120);
  const phone = String(body.phone || '').trim().slice(0, 40);
  if (!company || !name || !phone) return res.status(400).json({ error: 'missing_fields' });
  await db.ensureControl();
  await db.pools.demo.query(
    `INSERT INTO control.leads (company, name, email, phone, plan, message) VALUES ($1,$2,$3,$4,$5,$6)`,
    [company, name, String(body.email || '').slice(0, 160), phone, String(body.plan || 'pro').slice(0, 20), String(body.message || '').slice(0, 1000)]
  );
  res.json({ ok: true });
}));

app.post('/api/auth/logout', (req, res) => {
  clearSession(res);
  res.json({ ok: true });
});

app.get('/api/auth/me', wrap(async (req, res) => {
  const user = await currentUser(req);
  if (!user) return res.status(401).json({ error: 'unauthorized' });
  res.json({ user });
}));

/* ---------------- settings ---------------- */

app.get('/api/version', (req, res) => {
  res.json({
    commit: process.env.RENDER_GIT_COMMIT || 'dev',
    started: new Date(Date.now() - process.uptime() * 1000).toISOString(),
    uptime: Math.round(process.uptime())
  });
});

app.get('/api/public/config', wrap(async (req, res) => {
  const tenant = db.currentTenant();
  const s = await cached(`settings:${tenant}`, 10000, () => db.getSettings());
  const user = await currentUser(req).catch(() => null);
  let branch = null;
  let branches = [];
  let shift = null;
  if (user) {
    const br = await db.pool.query(
      `SELECT b.id, b.name FROM branches b WHERE b.id = coalesce($1::int, (SELECT id FROM branches ORDER BY is_default DESC, id LIMIT 1))`,
      [user.branch_id]
    );
    branch = br.rows[0] || null;
    if (['admin', 'manager'].includes(user.role)) {
      const all = await db.pool.query('SELECT id, name FROM branches ORDER BY is_default DESC, id');
      branches = all.rows;
    }
    const scope = await effectiveBranch(req);
    const sh = await db.pool.query(
      `SELECT id FROM shifts WHERE status = 'open' AND ($1::int IS NULL OR branch_id = $1::int) ORDER BY id DESC LIMIT 1`,
      [scope.all ? null : scope.id]
    );
    shift = sh.rows[0] ? sh.rows[0].id : null;
  }
  res.json({
    brand: s.brand_name,
    brandAr: s.brand_name_ar,
    currency: s.currency,
    currencySymbol: s.currency_symbol,
    taxRate: num(s.tax_rate),
    user: user ? { id: user.id, name: user.name, email: user.email, role: user.role, tenant: user.tenant, branch_id: user.branch_id || null } : null,
    branch, branches, shift
  });
}));

app.get('/api/settings', requireCap('settings.manage'), wrap(async (req, res) => {
  res.json({ settings: await db.getSettings() });
}));

app.put('/api/settings', requireCap('settings.manage'), wrap(async (req, res) => {
  const patch = req.body && typeof req.body === 'object' ? req.body : {};
  const allowed = ['brand_name', 'brand_name_ar', 'brand_tagline_ar', 'brand_tagline_en', 'currency', 'currency_symbol', 'tax_rate', 'support_phone', 'support_email', 'address_ar', 'address_en', 'receipt_footer_ar', 'receipt_footer_en', 'tax_number', 'logo_text', 'approval_threshold'];
  const clean = {};
  for (const key of allowed) if (key in patch) clean[key] = String(patch[key]).slice(0, 200);
  await db.setSettings(clean);
  res.json({ settings: await db.getSettings() });
}));

/* ---------------- categories ---------------- */

app.get('/api/categories', requireAuth, wrap(async (req, res) => {
  const { rows } = await db.pool.query('SELECT * FROM categories ORDER BY id');
  res.json({ categories: rows });
}));

app.post('/api/categories', requireCap('products.write'), wrap(async (req, res) => {
  const name = String(req.body.name || '').trim();
  if (!name) return res.status(400).json({ error: 'name_required' });
  const { rows } = await db.pool.query('INSERT INTO categories (name, name_en) VALUES ($1,$2) RETURNING *', [name, req.body.name_en || null]);
  res.json({ category: rows[0] });
}));

app.delete('/api/categories/:id', requireCap('products.write'), wrap(async (req, res) => {
  await db.pool.query('DELETE FROM categories WHERE id = $1', [req.params.id]);
  res.json({ ok: true });
}));

/* ---------------- products ---------------- */

app.get('/api/products', requireCap('products.read'), wrap(async (req, res) => {
  const q = String(req.query.q || '').trim();
  const params = [];
  let where = 'WHERE p.active = true';
  if (q) {
    params.push(`%${q.toLowerCase()}%`);
    where += ` AND (lower(p.name) LIKE $1 OR lower(coalesce(p.name_en,'')) LIKE $1 OR lower(coalesce(p.sku,'')) LIKE $1 OR coalesce(p.barcode,'') LIKE $1)`;
  }
  if (req.query.category) {
    params.push(num(req.query.category));
    where += ` AND p.category_id = $${params.length}`;
  }
  if (req.query.low === '1') where += ' AND p.qty <= p.reorder';
  const { rows } = await db.pool.query(
    `SELECT p.*, c.name AS category_name FROM products p LEFT JOIN categories c ON c.id = p.category_id ${where} ORDER BY p.id DESC LIMIT 500`,
    params
  );
  res.json({ products: rows });
}));

app.get('/api/products/barcode/:code', requireCap('products.read'), wrap(async (req, res) => {
  const { rows } = await db.pool.query('SELECT * FROM products WHERE barcode = $1 OR sku = $1 LIMIT 1', [req.params.code]);
  if (!rows[0]) return res.status(404).json({ error: 'not_found' });
  res.json({ product: rows[0] });
}));

app.post('/api/products', requireCap('products.write'), wrap(async (req, res) => {
  const b = req.body || {};
  const name = String(b.name || '').trim();
  if (!name) return res.status(400).json({ error: 'name_required' });
  const qty = num(b.qty, 0);
  const { rows } = await db.pool.query(
    `INSERT INTO products (sku, barcode, name, name_en, category_id, unit, cost, price, qty, reorder, image_url, type, description, web_visible, price_group_id)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15) RETURNING *`,
    [
      b.sku || null, b.barcode || null, name, b.name_en || null,
      b.category_id ? num(b.category_id) : null, b.unit || 'pc',
      num(b.cost), num(b.price), qty, num(b.reorder), b.image_url || null,
      ['stock', 'service', 'offer'].includes(b.type) ? b.type : 'stock',
      b.description || null, b.web_visible === undefined ? true : (b.web_visible === true || b.web_visible === 'true' || b.web_visible === 'on'),
      b.price_group_id ? num(b.price_group_id) : null
    ]
  );
  const product = rows[0];
  if (qty !== 0) {
    await db.pool.query(
      `INSERT INTO inventory_movements (product_id, delta, type, ref, note, user_id) VALUES ($1,$2,'opening','new','رصيد افتتاحي',$3)`,
      [product.id, qty, req.user.id]
    );
  }
  res.json({ product });
}));

app.put('/api/products/:id', requireCap('products.write'), wrap(async (req, res) => {
  const b = req.body || {};
  const { rows } = await db.pool.query(
    `UPDATE products SET sku=$1, barcode=$2, name=$3, name_en=$4, category_id=$5, unit=$6, cost=$7, price=$8, reorder=$9, active=$10, image_url=$11,
       type=$12, description=$13, web_visible=$14, price_group_id=$15
     WHERE id=$16 RETURNING *`,
    [
      b.sku || null, b.barcode || null, String(b.name || '').trim(), b.name_en || null,
      b.category_id ? num(b.category_id) : null, b.unit || 'pc',
      num(b.cost), num(b.price), num(b.reorder), b.active !== false, b.image_url || null,
      ['stock', 'service', 'offer'].includes(b.type) ? b.type : 'stock',
      b.description || null, b.web_visible === undefined ? true : (b.web_visible === true || b.web_visible === 'true' || b.web_visible === 'on'),
      b.price_group_id ? num(b.price_group_id) : null, req.params.id
    ]
  );
  if (!rows[0]) return res.status(404).json({ error: 'not_found' });
  res.json({ product: rows[0] });
}));

app.delete('/api/products/:id', requireCap('products.write'), wrap(async (req, res) => {
  await db.pool.query('UPDATE products SET active = false WHERE id = $1', [req.params.id]);
  res.json({ ok: true });
}));

app.post('/api/products/:id/adjust', requireCap('inventory.write'), wrap(async (req, res) => {
  const delta = num(req.body.delta);
  if (!delta) return res.status(400).json({ error: 'delta_required' });
  const client = await db.pool.connect();
  try {
    await client.query('BEGIN');
    const { rows } = await client.query('UPDATE products SET qty = qty + $1 WHERE id = $2 RETURNING *', [delta, req.params.id]);
    if (!rows[0]) throw Object.assign(new Error('not_found'), { status: 404 });
    await client.query(
      `INSERT INTO inventory_movements (product_id, delta, type, ref, note, user_id) VALUES ($1,$2,'adjust','manual',$3,$4)`,
      [rows[0].id, delta, String(req.body.note || ''), req.user.id]
    );
    await client.query('COMMIT');
    res.json({ product: rows[0] });
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}));

app.get('/api/inventory/movements', requireCap('inventory.read'), wrap(async (req, res) => {
  const scope = await effectiveBranch(req);
  const { rows } = await db.pool.query(
    `SELECT m.*, p.name AS product_name, u.name AS user_name FROM inventory_movements m
     LEFT JOIN products p ON p.id = m.product_id LEFT JOIN users u ON u.id = m.user_id
     WHERE ($1::int IS NULL OR p.id IN (SELECT product_id FROM branch_stock WHERE branch_id = $1::int))
     ORDER BY m.id DESC LIMIT 200`,
    [scope.all ? null : scope.id]
  );
  res.json({ movements: rows });
}));

app.get('/api/inventory/stock', requireCap('inventory.read'), wrap(async (req, res) => {
  const scope = await effectiveBranch(req);
  const bid = num(req.query.branch_id) || (scope.all ? await defaultBranchId() : scope.id);
  const { rows } = await db.pool.query(
    `SELECT p.id, p.name, p.name_en, p.sku, p.barcode, p.unit, p.price::float8, p.cost::float8, p.reorder::float8,
            coalesce(bs.qty, 0)::float8 AS branch_qty
     FROM products p
     LEFT JOIN branch_stock bs ON bs.product_id = p.id AND bs.branch_id = $1
     WHERE coalesce(p.type, 'stock') = 'stock'
     ORDER BY p.name LIMIT 500`,
    [bid]
  );
  res.json({ branch_id: bid, products: rows });
}));

app.get('/api/inventory/ledger', requireCap('inventory.read'), wrap(async (req, res) => {
  const pid = num(req.query.product_id);
  const scope = await effectiveBranch(req);
  const bid = num(req.query.branch_id) || (scope.all ? await defaultBranchId() : scope.id);
  const p = (await db.pool.query('SELECT id, name, name_en, sku, barcode, unit, cost::float8, price::float8, reorder::float8 FROM products WHERE id = $1', [pid])).rows[0];
  if (!p) return res.status(404).json({ error: 'not_found' });
  const { rows } = await db.pool.query(
    `SELECT m.id, m.delta::float8, m.type, m.ref, m.note, m.created_at, u.name AS user_name
     FROM inventory_movements m LEFT JOIN users u ON u.id = m.user_id
     WHERE m.product_id = $1 ORDER BY m.created_at ASC, m.id ASC LIMIT 500`,
    [pid]
  );
  let bal = 0;
  const withBal = rows.map((r) => { bal += Number(r.delta); return Object.assign({}, r, { balance: Math.round(bal * 1000) / 1000 }); });
  withBal.reverse();
  const bs = await db.pool.query('SELECT qty::float8 FROM branch_stock WHERE branch_id = $1 AND product_id = $2', [bid, pid]);
  res.json({ product: p, branch_id: bid, branch_qty: bs.rows[0] ? bs.rows[0].qty : 0, movements: withBal });
}));

app.post('/api/inventory/adjust', requireCap('inventory.write'), wrap(async (req, res) => {
  const pid = num(req.body.product_id);
  const scope = await effectiveBranch(req);
  const bid = num(req.body.branch_id) || (scope.all ? await defaultBranchId() : scope.id);
  const counted = Number(req.body.counted);
  const reason = String(req.body.reason || '').slice(0, 200);
  if (!pid || !bid || Number.isNaN(counted)) return res.status(400).json({ error: 'invalid_adjustment' });
  const client = await db.pool.connect();
  try {
    await client.query('BEGIN');
    const cur = await client.query('SELECT coalesce(qty,0)::float8 AS qty FROM branch_stock WHERE branch_id = $1 AND product_id = $2 FOR UPDATE', [bid, pid]);
    const before = cur.rows[0] ? Number(cur.rows[0].qty) : 0;
    const delta = Math.round((counted - before) * 1000) / 1000;
    if (delta === 0) { await client.query('ROLLBACK'); return res.json({ delta: 0, before, after: before }); }
    await client.query(
      `INSERT INTO branch_stock (branch_id, product_id, qty) VALUES ($1,$2,$3)
       ON CONFLICT (branch_id, product_id) DO UPDATE SET qty = EXCLUDED.qty`,
      [bid, pid, counted]
    );
    await client.query('UPDATE products SET qty = greatest(0, products.qty + $1) WHERE id = $2', [delta, pid]);
    await client.query(
      `INSERT INTO inventory_movements (product_id, delta, type, ref, note, user_id) VALUES ($1,$2,'adjust',$3,$4,$5)`,
      [pid, delta, 'جرد', reason || 'تسوية جرد', req.user.id]
    );
    await client.query('COMMIT');
    res.json({ delta, before, after: counted });
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}));

/* ---------------- customers & suppliers ---------------- */

app.get('/api/customers', requireCap('customers.read'), wrap(async (req, res) => {
  const q = String(req.query.q || '').trim();
  const base = `SELECT c.*, g.name AS group_name, g.discount_percent,
      (SELECT count(*)::int FROM sales s WHERE s.customer_id = c.id AND s.status = 'completed') AS invoices_count,
      (SELECT coalesce(sum(s.total - s.paid), 0)::float8 FROM sales s WHERE s.customer_id = c.id AND s.status = 'completed' AND s.payment_method = 'credit') AS remaining
    FROM customers c LEFT JOIN price_groups g ON g.id = c.group_id`;
  const { rows } = q
    ? await db.pool.query(`${base} WHERE lower(c.name) LIKE $1 OR coalesce(c.phone,'') LIKE $1 ORDER BY c.id DESC LIMIT 200`, [`%${q.toLowerCase()}%`])
    : await db.pool.query(`${base} ORDER BY c.id DESC LIMIT 200`);
  res.json({ customers: rows });
}));

app.post('/api/customers', requireCap('customers.write'), wrap(async (req, res) => {
  const name = String(req.body.name || '').trim();
  if (!name) return res.status(400).json({ error: 'name_required' });
  const { rows } = await db.pool.query(
    'INSERT INTO customers (name, phone, email, address, group_id) VALUES ($1,$2,$3,$4,$5) RETURNING *',
    [name, req.body.phone || null, req.body.email || null, req.body.address || null, req.body.group_id ? num(req.body.group_id) : null]
  );
  res.json({ customer: rows[0] });
}));

app.put('/api/customers/:id', requireCap('customers.write'), wrap(async (req, res) => {
  const { rows } = await db.pool.query(
    'UPDATE customers SET name=$1, phone=$2, email=$3, address=$4, group_id=$5 WHERE id=$6 RETURNING *',
    [String(req.body.name || '').trim(), req.body.phone || null, req.body.email || null, req.body.address || null, req.body.group_id ? num(req.body.group_id) : null, req.params.id]
  );
  if (!rows[0]) return res.status(404).json({ error: 'not_found' });
  res.json({ customer: rows[0] });
}));

app.delete('/api/customers/:id', requireCap('customers.write'), wrap(async (req, res) => {
  await db.pool.query('DELETE FROM customers WHERE id = $1', [req.params.id]);
  res.json({ ok: true });
}));

app.get('/api/suppliers', requireCap('suppliers.read'), wrap(async (req, res) => {
  const { rows } = await db.pool.query(
    `SELECT s.*,
       (SELECT coalesce(sum(total), 0)::float8 FROM purchases p WHERE p.supplier_id = s.id) AS purchases_total,
       (SELECT coalesce(sum(paid), 0)::float8 FROM purchases p WHERE p.supplier_id = s.id) AS paid_total,
       (s.opening_balance + (SELECT coalesce(sum(total - paid), 0) FROM purchases p WHERE p.supplier_id = s.id))::float8 AS balance
     FROM suppliers s ORDER BY s.id DESC LIMIT 200`
  );
  res.json({ suppliers: rows });
}));

app.get('/api/suppliers/:id/statement', requireCap('suppliers.read'), wrap(async (req, res) => {
  const { rows } = await db.pool.query('SELECT * FROM suppliers WHERE id = $1', [req.params.id]);
  const sup = rows[0];
  if (!sup) return res.status(404).json({ error: 'not_found' });
  const { rows: purchases } = await db.pool.query(
    `SELECT id, number, created_at, total::float8, paid::float8, (total - paid)::float8 AS due
     FROM purchases WHERE supplier_id = $1 ORDER BY created_at`,
    [sup.id]
  );
  let running = num(sup.opening_balance);
  const lines = purchases.map((p) => {
    running = round2(running + p.due);
    return { ...p, running };
  });
  const totalPurchases = purchases.reduce((s2, p) => s2 + p.total, 0);
  const totalPaid = purchases.reduce((s2, p) => s2 + p.paid, 0);
  res.json({
    supplier: sup,
    lines,
    totals: { opening: num(sup.opening_balance), purchases: round2(totalPurchases), paid: round2(totalPaid), balance: round2(running) }
  });
}));

app.post('/api/suppliers', requireCap('suppliers.write'), wrap(async (req, res) => {
  const name = String(req.body.name || '').trim();
  if (!name) return res.status(400).json({ error: 'name_required' });
  const { rows } = await db.pool.query(
    `INSERT INTO suppliers (name, phone, email, address, code, contact_name, payment_terms_days, credit_limit, opening_balance, notes)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) RETURNING *`,
    [name, req.body.phone || null, req.body.email || null, req.body.address || null, req.body.code || null,
     req.body.contact_name || null, num(req.body.payment_terms_days, 0), num(req.body.credit_limit, 0),
     num(req.body.opening_balance, 0), req.body.notes || null]
  );
  res.json({ supplier: rows[0] });
}));

app.put('/api/suppliers/:id', requireCap('suppliers.write'), wrap(async (req, res) => {
  const { rows } = await db.pool.query(
    `UPDATE suppliers SET name=$1, phone=$2, email=$3, address=$4, code=$5, contact_name=$6,
       payment_terms_days=$7, credit_limit=$8, opening_balance=$9, notes=$10 WHERE id=$11 RETURNING *`,
    [String(req.body.name || '').trim(), req.body.phone || null, req.body.email || null, req.body.address || null,
     req.body.code || null, req.body.contact_name || null, num(req.body.payment_terms_days, 0),
     num(req.body.credit_limit, 0), num(req.body.opening_balance, 0), req.body.notes || null, req.params.id]
  );
  if (!rows[0]) return res.status(404).json({ error: 'not_found' });
  res.json({ supplier: rows[0] });
}));

app.delete('/api/suppliers/:id', requireCap('suppliers.write'), wrap(async (req, res) => {
  await db.pool.query('DELETE FROM suppliers WHERE id = $1', [req.params.id]);
  res.json({ ok: true });
}));

/* ---------------- purchases ---------------- */

app.get('/api/purchases', requireCap('purchases.read'), wrap(async (req, res) => {
  const { rows } = await db.pool.query(
    `SELECT pu.*, s.name AS supplier_name, u.name AS user_name,
       (SELECT count(*)::int FROM purchase_items pi WHERE pi.purchase_id = pu.id) AS items_count
     FROM purchases pu LEFT JOIN suppliers s ON s.id = pu.supplier_id LEFT JOIN users u ON u.id = pu.user_id
     ORDER BY pu.id DESC LIMIT 100`
  );
  res.json({ purchases: rows });
}));

app.get('/api/purchases/:id', requireCap('purchases.read'), wrap(async (req, res) => {
  const { rows } = await db.pool.query(
    `SELECT pu.*, s.name AS supplier_name FROM purchases pu LEFT JOIN suppliers s ON s.id = pu.supplier_id WHERE pu.id = $1`,
    [req.params.id]
  );
  if (!rows[0]) return res.status(404).json({ error: 'not_found' });
  const items = await db.pool.query('SELECT * FROM purchase_items WHERE purchase_id = $1 ORDER BY id', [req.params.id]);
  res.json({ purchase: rows[0], items: items.rows });
}));

app.post('/api/purchases', requireCap('purchases.write'), wrap(async (req, res) => {
  const items = Array.isArray(req.body.items) ? req.body.items.filter((it) => num(it.qty) > 0) : [];
  if (!items.length) return res.status(400).json({ error: 'items_required' });
  const taxRate = num((await db.getSettings()).tax_rate);
  const client = await db.pool.connect();
  try {
    await client.query('BEGIN');
    const seq = await client.query(`SELECT nextval('purchase_no_seq') AS n`);
    const number = `PO-${new Date().getFullYear().toString().slice(2)}-${String(seq.rows[0].n).padStart(5, '0')}`;
    let subtotal = 0;
    const prepared = [];
    for (const it of items) {
      const p = await client.query('SELECT id, name, cost FROM products WHERE id = $1', [num(it.product_id)]);
      if (!p.rows[0]) continue;
      const cost = num(it.cost, p.rows[0].cost);
      const total = round2(cost * num(it.qty));
      subtotal += total;
      prepared.push({ product_id: p.rows[0].id, name: p.rows[0].name, qty: num(it.qty), cost, total });
    }
    if (!prepared.length) throw Object.assign(new Error('items_required'), { status: 400 });
    subtotal = round2(subtotal);
    const tax = round2(subtotal * taxRate / 100);
    const total = round2(subtotal + tax);
    const paid = num(req.body.paid, 0);
    const purchaseBranch = req.body.branch_id ? num(req.body.branch_id) : await defaultBranchId();
    const purchase = await client.query(
      `INSERT INTO purchases (number, supplier_id, status, subtotal, tax, total, paid, note, user_id, branch_id)
       VALUES ($1,$2,'received',$3,$4,$5,$6,$7,$8,$9) RETURNING *`,
      [number, req.body.supplier_id ? num(req.body.supplier_id) : null, subtotal, tax, total, paid, req.body.note || null, req.user.id, purchaseBranch]
    );
    for (const it of prepared) {
      await client.query(
        'INSERT INTO purchase_items (purchase_id, product_id, name, qty, cost, total) VALUES ($1,$2,$3,$4,$5,$6)',
        [purchase.rows[0].id, it.product_id, it.name, it.qty, it.cost, it.total]
      );
      await client.query('UPDATE products SET qty = qty + $1, cost = $2 WHERE id = $3', [it.qty, it.cost, it.product_id]);
      if (purchaseBranch) {
        await client.query(
          `INSERT INTO branch_stock (branch_id, product_id, qty) VALUES ($1,$2,$3)
           ON CONFLICT (branch_id, product_id) DO UPDATE SET qty = branch_stock.qty + $3`,
          [purchaseBranch, it.product_id, it.qty]
        );
      }
      await client.query(
        `INSERT INTO inventory_movements (product_id, delta, type, ref, note, user_id) VALUES ($1,$2,'purchase',$3,'شراء',$4)`,
        [it.product_id, it.qty, number, req.user.id]
      );
    }
    await db.accounting.postJournal(client, {
      date: purchase.rows[0].received_at || new Date(), memo: `أمر شراء ${number}`, source: 'purchase', ref: number,
      branchId: purchaseBranch, userId: req.user.id, lines: db.accounting.purchaseLines(purchase.rows[0])
    });
    await client.query('COMMIT');
    res.json({ purchase: purchase.rows[0] });
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}));

/* ---------------- sales / POS ---------------- */

app.get('/api/sales', requireCap('sales.read'), wrap(async (req, res) => {
  const params = [];
  const where = [];
  const scope = await effectiveBranch(req);
  if (!scope.all && scope.id) { params.push(scope.id); where.push(`s.branch_id = $${params.length}`); }
  if (req.query.from) { params.push(req.query.from); where.push(`s.created_at >= $${params.length}`); }
  if (req.query.to) { params.push(req.query.to); where.push(`s.created_at <= $${params.length}`); }
  if (req.query.q) {
    params.push(`%${String(req.query.q).toLowerCase()}%`);
    where.push(`(lower(s.number) LIKE $${params.length} OR lower(coalesce(c.name,'')) LIKE $${params.length})`);
  }
  const { rows } = await db.pool.query(
    `SELECT s.*, c.name AS customer_name, u.name AS user_name,
       (SELECT count(*)::int FROM sale_items si WHERE si.sale_id = s.id) AS items_count
     FROM sales s LEFT JOIN customers c ON c.id = s.customer_id LEFT JOIN users u ON u.id = s.user_id
     ${where.length ? 'WHERE ' + where.join(' AND ') : ''}
     ORDER BY s.id DESC LIMIT 200`,
    params
  );
  res.json({ sales: rows });
}));

app.get('/api/sales/:id', requireCap('sales.read'), wrap(async (req, res) => {
  const { rows } = await db.pool.query(
    `SELECT s.*, c.name AS customer_name, c.phone AS customer_phone, u.name AS user_name
     FROM sales s LEFT JOIN customers c ON c.id = s.customer_id LEFT JOIN users u ON u.id = s.user_id WHERE s.id = $1`,
    [req.params.id]
  );
  if (!rows[0]) return res.status(404).json({ error: 'not_found' });
  const items = await db.pool.query('SELECT * FROM sale_items WHERE sale_id = $1 ORDER BY id', [req.params.id]);
  res.json({ sale: rows[0], items: items.rows });
}));

app.post('/api/sales', requireCap('sales.write'), wrap(async (req, res) => {
  const rawItems = Array.isArray(req.body.items) ? req.body.items : [];
  if (!rawItems.length) return res.status(400).json({ error: 'items_required' });
  const settings = await db.getSettings();
  const taxRate = num(settings.tax_rate);
  const client = await db.pool.connect();
  try {
    await client.query('BEGIN');
    const prepared = [];
    for (const it of rawItems) {
      const qty = num(it.qty);
      if (qty <= 0) continue;
      const { rows } = await client.query('SELECT id, name, price, cost, qty, type FROM products WHERE id = $1 FOR UPDATE', [num(it.product_id)]);
      const p = rows[0];
      if (!p) throw Object.assign(new Error('product_not_found'), { status: 400 });
      const isService = p.type === 'service';
      if (!isService && p.qty < qty) throw Object.assign(new Error('insufficient_stock'), { status: 400, detail: p.name });
      const price = it.price !== undefined && it.price !== null && it.price !== '' ? num(it.price, p.price) : p.price;
      prepared.push({ product_id: p.id, name: p.name, qty, price, cost: p.cost, total: round2(price * qty), isService });
    }
    if (!prepared.length) throw Object.assign(new Error('items_required'), { status: 400 });
    const subtotal = round2(prepared.reduce((s, it) => s + it.total, 0));
    const discount = Math.min(num(req.body.discount, 0), subtotal);
    const shipping = Math.max(0, num(req.body.shipping, 0));
    const tax = round2((subtotal - discount) * taxRate / 100);
    const total = round2(subtotal - discount + tax + shipping);
    const rawPayments = Array.isArray(req.body.payments) ? req.body.payments.filter((p) => num(p.amount) > 0) : [];
    let method;
    let paid;
    let payments = [];
    if (rawPayments.length) {
      const cash = round2(rawPayments.filter((p) => p.method === 'cash').reduce((x, p) => x + num(p.amount), 0));
      const card = round2(rawPayments.filter((p) => p.method === 'card').reduce((x, p) => x + num(p.amount), 0));
      const credit = round2(rawPayments.filter((p) => p.method === 'credit').reduce((x, p) => x + num(p.amount), 0));
      paid = round2(cash + card);
      method = [cash, card, credit].filter((v) => v > 0).length > 1 ? 'mixed' : (credit > 0 && cash === 0 && card === 0 ? 'credit' : (card > 0 && cash === 0 ? 'card' : 'cash'));
      payments = [{ method: 'cash', amount: cash }, { method: 'card', amount: card }, { method: 'credit', amount: credit }].filter((p) => p.amount > 0);
    } else {
      method = ['cash', 'card', 'credit'].includes(req.body.payment_method) ? req.body.payment_method : 'cash';
      paid = req.body.paid === undefined || req.body.paid === '' ? total : num(req.body.paid, total);
      payments = [{ method, amount: round2(paid) }];
    }
    const customerId = req.body.customer_id ? num(req.body.customer_id) : null;
    const creditPart = round2(Math.max(0, total - paid));
    if (creditPart > 0 && !customerId) throw Object.assign(new Error('customer_required_for_credit'), { status: 400 });
    const tendered = num(req.body.tendered, 0);
    const change = method === 'cash' || method === 'mixed' ? Math.max(0, round2((tendered > 0 ? tendered : paid) - total)) : 0;
    const seq = await client.query(`SELECT nextval('sale_no_seq') AS n`);
    const number = `INV-${new Date().getFullYear().toString().slice(2)}-${String(seq.rows[0].n).padStart(5, '0')}`;
    const scope = await effectiveBranch(req);
    const branchId = scope.all ? await defaultBranchId() : (scope.id || await defaultBranchId());
    const sale = await client.query(
      `INSERT INTO sales (number, customer_id, user_id, subtotal, discount, tax, total, paid, change_due, payment_method, status, note, branch_id, shipping)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,'completed',$11,$12,$13) RETURNING *`,
      [number, customerId, req.user.id, subtotal, discount, tax, total, paid, change, method, req.body.note || null, branchId, shipping]
    );
    for (const it of prepared) {
      await client.query(
        'INSERT INTO sale_items (sale_id, product_id, name, qty, price, cost, total) VALUES ($1,$2,$3,$4,$5,$6,$7)',
        [sale.rows[0].id, it.product_id, it.name, it.qty, it.price, it.cost, it.total]
      );
      if (!it.isService) await client.query('UPDATE products SET qty = qty - $1 WHERE id = $2', [it.qty, it.product_id]);
      if (branchId && !it.isService) {
        await client.query(
          `INSERT INTO branch_stock (branch_id, product_id, qty) VALUES ($1,$2,$3)
           ON CONFLICT (branch_id, product_id) DO UPDATE SET qty = branch_stock.qty - $3`,
          [branchId, it.product_id, it.qty]
        );
      }
      await client.query(
        `INSERT INTO inventory_movements (product_id, delta, type, ref, note, user_id) VALUES ($1,$2,'sale',$3,'بيع',$4)`,
        [it.product_id, -it.qty, number, req.user.id]
      );
    }
    for (const p of payments) {
      await client.query('INSERT INTO sale_payments (sale_id, method, amount) VALUES ($1,$2,$3)', [sale.rows[0].id, p.method, p.amount]);
    }
    if (creditPart > 0 && customerId) {
      await client.query('UPDATE customers SET balance = balance + $1 WHERE id = $2', [creditPart, customerId]);
    }
    await db.accounting.postJournal(client, {
      date: new Date(), memo: `فاتورة بيع ${number}`, source: 'sale', ref: number,
      branchId, userId: req.user.id,
      lines: db.accounting.saleLines(sale.rows[0], prepared.reduce((x, it) => x + (it.isService ? 0 : it.cost * it.qty), 0))
    });
    await client.query('COMMIT');
    const items = await db.pool.query('SELECT * FROM sale_items WHERE sale_id = $1 ORDER BY id', [sale.rows[0].id]);
    res.json({ sale: sale.rows[0], items: items.rows });
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}));

app.post('/api/sales/:id/void', requireCap('sales.write'), wrap(async (req, res) => {
  const client = await db.pool.connect();
  try {
    await client.query('BEGIN');
    const { rows } = await client.query('SELECT * FROM sales WHERE id = $1 FOR UPDATE', [req.params.id]);
    const sale = rows[0];
    if (!sale) throw Object.assign(new Error('not_found'), { status: 404 });
    if (sale.status === 'void') throw Object.assign(new Error('already_void'), { status: 400 });
    const items = await client.query('SELECT * FROM sale_items WHERE sale_id = $1', [sale.id]);
    for (const it of items.rows) {
      if (!it.product_id) continue;
      await client.query('UPDATE products SET qty = qty + $1 WHERE id = $2', [it.qty, it.product_id]);
      if (sale.branch_id) {
        await client.query(
          `INSERT INTO branch_stock (branch_id, product_id, qty) VALUES ($1,$2,$3)
           ON CONFLICT (branch_id, product_id) DO UPDATE SET qty = branch_stock.qty + $3`,
          [sale.branch_id, it.product_id, it.qty]
        );
      }
      await client.query(
        `INSERT INTO inventory_movements (product_id, delta, type, ref, note, user_id) VALUES ($1,$2,'return',$3,'إلغاء فاتورة',$4)`,
        [it.product_id, it.qty, sale.number, req.user.id]
      );
    }
    if (sale.customer_id) {
      const creditLeft = round2(Math.max(0, num(sale.total) - num(sale.paid)));
      if (creditLeft > 0) await client.query('UPDATE customers SET balance = balance - $1 WHERE id = $2', [creditLeft, sale.customer_id]);
    }
    await client.query(`UPDATE sales SET status = 'void', note = coalesce(note,'') || ' [void]' WHERE id = $1`, [sale.id]);
    await db.accounting.reverseEntry(client, { source: 'sale', ref: sale.number, memo: `إلغاء فاتورة ${sale.number}`, userId: req.user.id });
    await client.query('COMMIT');
    res.json({ ok: true });
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}));

app.post('/api/sales/:id/return', requireCap('sales.write'), wrap(async (req, res) => {
  const wanted = Array.isArray(req.body.items) ? req.body.items : [];
  const client = await db.pool.connect();
  try {
    await client.query('BEGIN');
    const { rows } = await client.query('SELECT * FROM sales WHERE id = $1 FOR UPDATE', [req.params.id]);
    const sale = rows[0];
    if (!sale) throw Object.assign(new Error('not_found'), { status: 404 });
    if (sale.status === 'void') throw Object.assign(new Error('sale_voided'), { status: 400 });
    const items = (await client.query('SELECT * FROM sale_items WHERE sale_id = $1 ORDER BY id', [sale.id])).rows;
    const byId = new Map(items.map((it) => [Number(it.id), it]));
    const prepared = [];
    for (const w of wanted) {
      const it = byId.get(num(w.sale_item_id));
      if (!it) throw Object.assign(new Error('item_not_found'), { status: 400 });
      const qty = num(w.qty);
      if (qty <= 0) continue;
      const left = round2(num(it.qty) - num(it.returned_qty));
      if (qty > left) throw Object.assign(new Error('qty_exceeds'), { status: 400, detail: it.name });
      prepared.push({ item: it, qty, total: round2(num(it.price) * qty), cost: round2(num(it.cost) * qty) });
    }
    if (!prepared.length) throw Object.assign(new Error('items_required'), { status: 400 });
    const subtotal = round2(prepared.reduce((a, p) => a + p.total, 0));
    const cogs = round2(prepared.reduce((a, p) => a + p.cost, 0));
    const ratio = num(sale.subtotal) > 0 ? subtotal / num(sale.subtotal) : 0;
    const discount = round2(num(sale.discount) * ratio);
    const tax = round2(num(sale.tax) * ratio);
    const total = round2(subtotal - discount + tax);
    const method = ['cash', 'card'].includes(req.body.method) ? req.body.method : (sale.payment_method === 'card' ? 'card' : 'cash');
    const seq = await client.query(`SELECT nextval('ret_no_seq') AS n`);
    const number = `RET-${new Date().getFullYear().toString().slice(2)}-${String(seq.rows[0].n).padStart(5, '0')}`;
    const ret = await client.query(
      `INSERT INTO sale_returns (sale_id, number, subtotal, discount, tax, total, cogs, method, reason, user_id, branch_id)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11) RETURNING *`,
      [sale.id, number, subtotal, discount, tax, total, cogs, method, String(req.body.reason || '').slice(0, 300) || null, req.user.id, sale.branch_id]
    );
    for (const p of prepared) {
      await client.query(
        'INSERT INTO sale_return_items (return_id, sale_item_id, product_id, name, qty, price, cost, total) VALUES ($1,$2,$3,$4,$5,$6,$7,$8)',
        [ret.rows[0].id, p.item.id, p.item.product_id, p.item.name, p.qty, p.item.price, p.item.cost, p.total]
      );
      await client.query('UPDATE sale_items SET returned_qty = returned_qty + $1 WHERE id = $2', [p.qty, p.item.id]);
      if (p.item.product_id) {
        await client.query('UPDATE products SET qty = qty + $1 WHERE id = $2', [p.qty, p.item.product_id]);
        if (sale.branch_id) {
          await client.query(
            `INSERT INTO branch_stock (branch_id, product_id, qty) VALUES ($1,$2,$3)
             ON CONFLICT (branch_id, product_id) DO UPDATE SET qty = branch_stock.qty + $3`,
            [sale.branch_id, p.item.product_id, p.qty]
          );
        }
        await client.query(
          `INSERT INTO inventory_movements (product_id, delta, type, ref, note, user_id) VALUES ($1,$2,'return',$3,'مرتجع',$4)`,
          [p.item.product_id, p.qty, number, req.user.id]
        );
      }
    }
    await client.query('UPDATE sales SET returned_amount = returned_amount + $1 WHERE id = $2', [total, sale.id]);
    if (sale.customer_id) {
      const outstanding = round2(Math.max(0, num(sale.total) - num(sale.paid) - num(sale.returned_amount)));
      const toBalance = Math.min(outstanding, total);
      if (toBalance > 0) await client.query('UPDATE customers SET balance = balance - $1 WHERE id = $2', [toBalance, sale.customer_id]);
    }
    await db.accounting.postJournal(client, {
      date: new Date(), memo: `مرتجع فاتورة ${sale.number}`, source: 'sale_return', ref: number,
      branchId: sale.branch_id, userId: req.user.id,
      lines: [
        { code: '4100', debit: round2(subtotal - discount) },
        { code: '2200', debit: tax },
        { code: method === 'card' ? '1110' : '1100', credit: total },
        { code: '1300', debit: cogs },
        { code: '5100', credit: cogs }
      ]
    });
    await client.query('COMMIT');
    res.json({ ok: true, ret: ret.rows[0] });
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}));

app.get('/api/returns', requireCap('sales.read'), wrap(async (req, res) => {
  const { rows } = await db.pool.query(
    `SELECT r.*, s.number AS sale_number, s.customer_id, c.name AS customer_name, u.name AS user_name
     FROM sale_returns r JOIN sales s ON s.id = r.sale_id
     LEFT JOIN customers c ON c.id = s.customer_id LEFT JOIN users u ON u.id = r.user_id
     ORDER BY r.created_at DESC LIMIT 200`
  );
  res.json({ returns: rows });
}));

/* ---------------- reports ---------------- */

app.get('/api/reports/overview', requireCap('reports.read'), wrap(async (req, res) => {
  const days = Math.min(Math.max(num(req.query.days, 30), 1), 365);
  const scope = await effectiveBranch(req);
  const key = `overview:${db.currentTenant()}:${days}:${scope.all ? 'all' : scope.id}`;
  const payload = await cached(key, 20000, async () => {
    const { rows } = await db.pool.query(
      `WITH s AS (
         SELECT * FROM sales WHERE status = 'completed' AND ($2::int IS NULL OR branch_id = $2::int)
       ), t AS (
         SELECT
           coalesce(sum(total) FILTER (WHERE created_at >= date_trunc('day', now() AT TIME ZONE 'Africa/Cairo') AT TIME ZONE 'Africa/Cairo'), 0)::float8 AS today,
           count(*) FILTER (WHERE created_at >= date_trunc('day', now() AT TIME ZONE 'Africa/Cairo') AT TIME ZONE 'Africa/Cairo')::int AS today_count,
           coalesce(sum(total) FILTER (WHERE created_at >= now() - interval '7 days'), 0)::float8 AS week,
           coalesce(sum(total) FILTER (WHERE created_at >= now() - ($1 || ' days')::interval), 0)::float8 AS period,
           count(*) FILTER (WHERE created_at >= now() - ($1 || ' days')::interval)::int AS period_count,
           coalesce(avg(total) FILTER (WHERE created_at >= now() - ($1 || ' days')::interval), 0)::float8 AS avg_ticket
         FROM s
       ), series AS (
         SELECT coalesce(json_agg(row_to_json(x) ORDER BY x.day), '[]'::json) AS data FROM (
           SELECT to_char(date_trunc('day', created_at AT TIME ZONE 'Africa/Cairo'), 'YYYY-MM-DD') AS day,
                  round(sum(total)::numeric, 2)::float8 AS total, count(*)::int AS count
           FROM s WHERE created_at >= now() - ($1 || ' days')::interval
           GROUP BY 1
         ) x
       ), top AS (
         SELECT coalesce(json_agg(row_to_json(y) ORDER BY y.total DESC), '[]'::json) AS data FROM (
           SELECT si.name, sum(si.qty)::float8 AS qty, round(sum(si.total)::numeric, 2)::float8 AS total
           FROM sale_items si JOIN s ON s.id = si.sale_id
           WHERE s.created_at >= now() - ($1 || ' days')::interval
           GROUP BY si.name ORDER BY total DESC LIMIT 8
         ) y
       ), pays AS (
         SELECT coalesce(json_agg(row_to_json(z) ORDER BY z.total DESC), '[]'::json) AS data FROM (
           SELECT payment_method, round(sum(total)::numeric, 2)::float8 AS total, count(*)::int AS count
           FROM s WHERE created_at >= now() - ($1 || ' days')::interval GROUP BY payment_method
         ) z
       ), prof AS (
         SELECT round(coalesce(sum((si.price - si.cost) * si.qty), 0)::numeric, 2)::float8 AS gross,
                round(coalesce(sum(si.cost * si.qty), 0)::numeric, 2)::float8 AS cogs
         FROM sale_items si JOIN s ON s.id = si.sale_id
         WHERE s.created_at >= now() - ($1 || ' days')::interval
       ), st AS (
         SELECT coalesce(sum(qty * cost), 0)::float8 AS stock_value,
                coalesce(sum(qty), 0)::float8 AS stock_units,
                count(*) FILTER (WHERE qty <= reorder)::int AS low_count,
                count(*)::int AS products_count
         FROM products WHERE active = true
       ), low AS (
         SELECT coalesce(json_agg(row_to_json(l)), '[]'::json) AS data FROM (
           SELECT id, name, name_en, qty::float8, reorder::float8, unit FROM products
           WHERE active = true AND qty <= reorder ORDER BY qty ASC LIMIT 10
         ) l
       ), cash AS (
         SELECT coalesce(json_agg(row_to_json(c) ORDER BY c.total DESC), '[]'::json) AS data FROM (
           SELECT coalesce(u.name, '—') AS name, round(sum(s.total)::numeric, 2)::float8 AS total, count(*)::int AS count
           FROM s LEFT JOIN users u ON u.id = s.user_id
           WHERE s.created_at >= now() - ($1 || ' days')::interval GROUP BY 1
         ) c
       ), cnt AS (
         SELECT (SELECT count(*)::int FROM customers) AS customers,
                (SELECT count(*)::int FROM suppliers) AS suppliers,
                (SELECT round(coalesce(sum(total),0)::numeric,2)::float8 FROM purchases WHERE created_at >= now() - ($1 || ' days')::interval) AS purchases_total
       ), recent AS (
         SELECT coalesce(json_agg(row_to_json(r) ORDER BY r.id DESC), '[]'::json) AS data FROM (
           SELECT s.id, s.number, s.total::float8, s.payment_method, s.created_at, c.name AS customer_name
           FROM s LEFT JOIN customers c ON c.id = s.customer_id ORDER BY s.id DESC LIMIT 6
         ) r
       )
       SELECT row_to_json(t) AS totals, series.data AS series, top.data AS top, pays.data AS payments,
              row_to_json(prof) AS profit, row_to_json(st) AS stock, low.data AS low_stock,
              cash.data AS cashiers, row_to_json(cnt) AS counts, recent.data AS recent
       FROM t, series, top, pays, prof, st, low, cash, cnt, recent`,
      [days, scope.all ? null : scope.id]
    );
    const r = rows[0];
    return {
      days,
      totals: {
        today: num(r.totals.today), todayCount: num(r.totals.today_count), week: num(r.totals.week),
        period: num(r.totals.period), periodCount: num(r.totals.period_count), avgTicket: num(r.totals.avg_ticket)
      },
      series: r.series,
      topProducts: r.top,
      payments: r.payments,
      profit: { gross: num(r.profit.gross), cogs: num(r.profit.cogs) },
      stock: { value: num(r.stock.stock_value), units: num(r.stock.stock_units), lowCount: num(r.stock.low_count), products: num(r.stock.products_count) },
      lowStock: r.low_stock,
      cashiers: r.cashiers,
      counts: { customers: num(r.counts.customers), suppliers: num(r.counts.suppliers), purchasesTotal: num(r.counts.purchases_total) },
      recent: r.recent
    };
  });
  res.json(payload);
}));

/* ---------------- users ---------------- */

app.get('/api/users', requireCap('users.manage'), wrap(async (req, res) => {
  const { rows } = await db.pool.query(
    `SELECT u.id, u.name, u.email, u.role, u.active, u.created_at, u.branch_id,
            coalesce(b.name, (SELECT name FROM branches ORDER BY is_default DESC, id LIMIT 1)) AS branch_name,
            (u.branch_id IS NULL) AS branch_default
     FROM users u LEFT JOIN branches b ON b.id = u.branch_id ORDER BY u.id`
  );
  res.json({ users: rows });
}));

app.post('/api/users', requireCap('users.manage'), wrap(async (req, res) => {
  const name = String(req.body.name || '').trim();
  const email = String(req.body.email || '').trim().toLowerCase();
  const password = String(req.body.password || '');
  const role = ['admin', 'manager', 'cashier', 'viewer'].includes(req.body.role) ? req.body.role : 'cashier';
  if (!name || !email || password.length < 6) return res.status(400).json({ error: 'invalid_fields' });
  const exists = await db.pool.query('SELECT id FROM users WHERE lower(email) = $1', [email]);
  if (exists.rows[0]) return res.status(400).json({ error: 'email_taken' });
  const { rows } = await db.pool.query(
    'INSERT INTO users (name, email, pass_hash, role, branch_id) VALUES ($1,$2,$3,$4,$5) RETURNING id, name, email, role, active, branch_id',
    [name, email, hashPassword(password), role, req.body.branch_id ? num(req.body.branch_id) : null]
  );
  res.json({ user: rows[0] });
}));

app.put('/api/users/:id', requireCap('users.manage'), wrap(async (req, res) => {
  const id = num(req.params.id);
  const fields = [];
  const params = [];
  if (req.body.name) { params.push(String(req.body.name).trim()); fields.push(`name = $${params.length}`); }
  if (req.body.role && ['admin', 'manager', 'cashier', 'viewer'].includes(req.body.role)) { params.push(req.body.role); fields.push(`role = $${params.length}`); }
  if (req.body.branch_id !== undefined) { params.push(req.body.branch_id ? num(req.body.branch_id) : null); fields.push(`branch_id = $${params.length}`); }
  if (req.body.active !== undefined) { params.push(Boolean(req.body.active)); fields.push(`active = $${params.length}`); }
  if (req.body.password) {
    if (String(req.body.password).length < 6) return res.status(400).json({ error: 'password_too_short' });
    params.push(hashPassword(String(req.body.password)));
    fields.push(`pass_hash = $${params.length}`);
  }
  if (!fields.length) return res.status(400).json({ error: 'nothing_to_update' });
  params.push(id);
  const { rows } = await db.pool.query(
    `UPDATE users SET ${fields.join(', ')} WHERE id = $${params.length} RETURNING id, name, email, role, active`,
    params
  );
  if (!rows[0]) return res.status(404).json({ error: 'not_found' });
  res.json({ user: rows[0] });
}));

app.delete('/api/users/:id', requireCap('users.manage'), wrap(async (req, res) => {
  if (num(req.params.id) === req.user.id) return res.status(400).json({ error: 'cannot_delete_self' });
  await db.pool.query('UPDATE users SET active = false WHERE id = $1', [req.params.id]);
  res.json({ ok: true });
}));



/* ---------------- price groups ---------------- */

app.get('/api/price-groups', requireAuth, wrap(async (req, res) => {
  const { rows } = await db.pool.query(
    `SELECT g.*, (SELECT count(*)::int FROM customers c WHERE c.group_id = g.id) AS customers_count
     FROM price_groups g ORDER BY g.id`
  );
  res.json({ groups: rows });
}));

app.post('/api/price-groups', requireCap('customers.write'), wrap(async (req, res) => {
  const name = String(req.body.name || '').trim();
  if (!name) return res.status(400).json({ error: 'name_required' });
  const { rows } = await db.pool.query(
    'INSERT INTO price_groups (name, discount_percent) VALUES ($1,$2) RETURNING *',
    [name, num(req.body.discount_percent, 0)]
  );
  res.json({ group: rows[0] });
}));

app.put('/api/price-groups/:id', requireCap('customers.write'), wrap(async (req, res) => {
  const { rows } = await db.pool.query(
    'UPDATE price_groups SET name=$1, discount_percent=$2 WHERE id=$3 RETURNING *',
    [String(req.body.name || '').trim(), num(req.body.discount_percent, 0), req.params.id]
  );
  if (!rows[0]) return res.status(404).json({ error: 'not_found' });
  res.json({ group: rows[0] });
}));

app.delete('/api/price-groups/:id', requireCap('customers.write'), wrap(async (req, res) => {
  await db.pool.query('DELETE FROM price_groups WHERE id = $1', [req.params.id]);
  res.json({ ok: true });
}));

/* ---------------- shift drawer report ---------------- */

app.get('/api/reports/shift/:id', requireCap('reports.read'), wrap(async (req, res) => {
  const { rows } = await db.pool.query('SELECT * FROM shifts WHERE id = $1', [req.params.id]);
  const sh = rows[0];
  if (!sh) return res.status(404).json({ error: 'not_found' });
  const [sales] = (await db.pool.query(
    `SELECT
       coalesce((SELECT sum(sp.amount) FROM sale_payments sp JOIN sales s ON s.id=sp.sale_id
                 WHERE s.status='completed' AND sp.method='cash' AND s.created_at >= $1 AND ($2::timestamptz IS NULL OR s.created_at <= $2)),0)::float8 AS cash,
       coalesce((SELECT sum(sp.amount) FROM sale_payments sp JOIN sales s ON s.id=sp.sale_id
                 WHERE s.status='completed' AND sp.method='card' AND s.created_at >= $1 AND ($2::timestamptz IS NULL OR s.created_at <= $2)),0)::float8 AS card,
       coalesce((SELECT sum(sp.amount) FROM sale_payments sp JOIN sales s ON s.id=sp.sale_id
                 WHERE s.status='completed' AND sp.method='credit' AND s.created_at >= $1 AND ($2::timestamptz IS NULL OR s.created_at <= $2)),0)::float8 AS credit,
       (SELECT count(*)::int FROM sales WHERE status='completed' AND created_at >= $1 AND ($2::timestamptz IS NULL OR created_at <= $2)) AS invoices`,
    [sh.opened_at, sh.closed_at]
  )).rows;
  const [exp] = (await db.pool.query(
    `SELECT coalesce(sum(amount),0)::float8 AS total FROM expenses WHERE status = 'approved' AND created_at >= $1 AND ($2::timestamptz IS NULL OR created_at <= $2)`,
    [sh.opened_at, sh.closed_at]
  )).rows;
  const cash = num(sales.cash);
  const expected = round2(num(sh.opening_cash) + cash - num(exp.total));
  res.json({
    shift: sh,
    sales: { cash, card: num(sales.card), credit: num(sales.credit), invoices: num(sales.invoices) },
    expenses: num(exp.total),
    opening: num(sh.opening_cash),
    expected,
    counted: sh.closing_cash == null ? null : num(sh.closing_cash),
    difference: sh.closing_cash == null ? null : round2(num(sh.closing_cash) - expected)
  });
}));

/* ---------------- purchase edit / delete ---------------- */

app.put('/api/purchases/:id', requireCap('purchases.write'), wrap(async (req, res) => {
  const { rows } = await db.pool.query(
    'UPDATE purchases SET note = $1, paid = $2 WHERE id = $3 RETURNING *',
    [String(req.body.note || ''), num(req.body.paid, 0), req.params.id]
  );
  if (!rows[0]) return res.status(404).json({ error: 'not_found' });
  res.json({ purchase: rows[0] });
}));

app.delete('/api/purchases/:id', requireCap('purchases.write'), wrap(async (req, res) => {
  const client = await db.pool.connect();
  try {
    await client.query('BEGIN');
    const { rows } = await client.query('SELECT * FROM purchases WHERE id = $1', [req.params.id]);
    const pu = rows[0];
    if (!pu) throw Object.assign(new Error('not_found'), { status: 404 });
    const items = await client.query('SELECT * FROM purchase_items WHERE purchase_id = $1', [pu.id]);
    for (const it of items.rows) {
      if (!it.product_id) continue;
      await client.query('UPDATE products SET qty = qty - $1 WHERE id = $2', [it.qty, it.product_id]);
      if (pu.branch_id) {
        await client.query('UPDATE branch_stock SET qty = qty - $1 WHERE branch_id = $2 AND product_id = $3', [it.qty, pu.branch_id, it.product_id]);
      }
      await client.query(
        `INSERT INTO inventory_movements (product_id, delta, type, ref, note, user_id) VALUES ($1,$2,'purchase_return',$3,'حذف أمر شراء',$4)`,
        [it.product_id, -it.qty, pu.number, req.user.id]
      );
    }
    await client.query('DELETE FROM purchases WHERE id = $1', [pu.id]);
    await client.query('COMMIT');
    res.json({ ok: true });
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}));

/* ---------------- branches & transfers ---------------- */

async function defaultBranchId() {
  const { rows } = await db.pool.query('SELECT id FROM branches WHERE is_default = true ORDER BY id LIMIT 1');
  if (rows[0]) return rows[0].id;
  const alt = await db.pool.query('SELECT id FROM branches ORDER BY id LIMIT 1');
  return alt.rows[0] ? alt.rows[0].id : null;
}

async function effectiveBranch(req) {
  const def = await defaultBranchId();
  const user = req.user || {};
  const canSwitch = ['admin', 'manager'].includes(user.role);
  if (canSwitch) {
    const q = req.query.branch || parseCookies(req).sw_branch;
    if (q === 'all') return { id: null, all: true, canSwitch };
    if (q && num(q)) return { id: num(q), all: false, canSwitch };
    return { id: user.branch_id || def, all: false, canSwitch };
  }
  return { id: user.branch_id || def, all: false, canSwitch };
}

app.post('/api/session/branch', requireAuth, wrap(async (req, res) => {
  if (!['admin', 'manager'].includes(req.user.role)) return res.status(403).json({ error: 'forbidden' });
  const value = String(req.body.branch || '');
  if (value !== 'all' && !num(value)) return res.status(400).json({ error: 'invalid_branch' });
  res.append('Set-Cookie', `sw_branch=${encodeURIComponent(value)}; Path=/; SameSite=Lax; Max-Age=${30 * 86400}`);
  res.json({ ok: true, branch: value });
}));

app.get('/api/pos/chips', requireCap('sales.read'), wrap(async (req, res) => {
  const scope = await effectiveBranch(req);
  const bid = scope.all ? null : scope.id;
  const q = async (order) => (await db.pool.query(
    `SELECT p.id, SUM(si.qty)::float8 AS qty, SUM(si.total)::float8 AS revenue
     FROM sale_items si
     JOIN sales s ON s.id = si.sale_id AND s.status = 'completed' AND s.created_at >= now() - interval '30 days'
     JOIN products p ON p.id = si.product_id
     WHERE ($1::int IS NULL OR s.branch_id = $1::int)
     GROUP BY p.id ORDER BY ${order} DESC LIMIT 12`,
    [bid]
  )).rows;
  const [quick, best] = await Promise.all([q('SUM(si.qty)'), q('SUM(si.total)')]);
  res.json({ quick: quick.map((r) => r.id), best: best.map((r) => r.id) });
}));

app.get('/api/branches', requireAuth, wrap(async (req, res) => {
  const { rows } = await db.pool.query(
    `SELECT b.*, coalesce(sum(bs.qty), 0)::float8 AS units,
            coalesce(sum(bs.qty * p.cost), 0)::float8 AS value
     FROM branches b
     LEFT JOIN branch_stock bs ON bs.branch_id = b.id
     LEFT JOIN products p ON p.id = bs.product_id
     GROUP BY b.id ORDER BY b.is_default DESC, b.id`
  );
  res.json({ branches: rows });
}));

app.post('/api/branches', requireCap('settings.manage'), wrap(async (req, res) => {
  const name = String(req.body.name || '').trim();
  if (!name) return res.status(400).json({ error: 'name_required' });
  const { rows } = await db.pool.query(
    'INSERT INTO branches (name, name_en, address) VALUES ($1,$2,$3) RETURNING *',
    [name, req.body.name_en || null, req.body.address || null]
  );
  res.json({ branch: rows[0] });
}));

app.put('/api/branches/:id', requireCap('settings.manage'), wrap(async (req, res) => {
  const { rows } = await db.pool.query(
    'UPDATE branches SET name=$1, name_en=$2, address=$3, active=$4 WHERE id=$5 RETURNING *',
    [String(req.body.name || '').trim(), req.body.name_en || null, req.body.address || null, req.body.active !== false, req.params.id]
  );
  if (!rows[0]) return res.status(404).json({ error: 'not_found' });
  res.json({ branch: rows[0] });
}));

app.delete('/api/branches/:id', requireCap('settings.manage'), wrap(async (req, res) => {
  const id = num(req.params.id);
  const def = await defaultBranchId();
  if (id === def) return res.status(400).json({ error: 'cannot_delete_default_branch' });
  await db.pool.query('UPDATE branches SET active = false WHERE id = $1', [id]);
  res.json({ ok: true });
}));

app.get('/api/branches/:id/stock', requireCap('inventory.read'), wrap(async (req, res) => {
  const { rows } = await db.pool.query(
    `SELECT p.id AS product_id, p.name, p.name_en, p.sku, p.unit, coalesce(bs.qty, 0)::float8 AS qty
     FROM products p LEFT JOIN branch_stock bs ON bs.product_id = p.id AND bs.branch_id = $1
     WHERE p.active = true ORDER BY p.name LIMIT 300`,
    [req.params.id]
  );
  res.json({ stock: rows });
}));

app.get('/api/transfers', requireCap('inventory.read'), wrap(async (req, res) => {
  const { rows } = await db.pool.query(
    `SELECT t.*, bf.name AS from_name, bt.name AS to_name, u.name AS user_name,
       (SELECT count(*)::int FROM stock_transfer_items i WHERE i.transfer_id = t.id) AS items_count
     FROM stock_transfers t
     LEFT JOIN branches bf ON bf.id = t.from_branch LEFT JOIN branches bt ON bt.id = t.to_branch
     LEFT JOIN users u ON u.id = t.user_id ORDER BY t.id DESC LIMIT 100`
  );
  res.json({ transfers: rows });
}));

app.post('/api/transfers', requireCap('inventory.write'), wrap(async (req, res) => {
  const from = num(req.body.from_branch);
  const to = num(req.body.to_branch);
  const items = Array.isArray(req.body.items) ? req.body.items.filter((i) => num(i.qty) > 0) : [];
  if (!from || !to) return res.status(400).json({ error: 'branches_required' });
  if (from === to) return res.status(400).json({ error: 'same_branch' });
  if (!items.length) return res.status(400).json({ error: 'items_required' });
  const client = await db.pool.connect();
  try {
    await client.query('BEGIN');
    const seq = await client.query(`SELECT nextval('transfer_no_seq') AS n`);
    const number = `TR-${new Date().getFullYear().toString().slice(2)}-${String(seq.rows[0].n).padStart(5, '0')}`;
    const transfer = await client.query(
      'INSERT INTO stock_transfers (number, from_branch, to_branch, note, user_id) VALUES ($1,$2,$3,$4,$5) RETURNING *',
      [number, from, to, req.body.note || null, req.user.id]
    );
    for (const it of items) {
      const pid = num(it.product_id);
      const qty = num(it.qty);
      const src = await client.query('SELECT coalesce(qty,0)::float8 AS qty FROM branch_stock WHERE branch_id = $1 AND product_id = $2 FOR UPDATE', [from, pid]);
      const available = src.rows[0] ? num(src.rows[0].qty) : 0;
      if (available < qty) {
        const pr = await client.query('SELECT name FROM products WHERE id = $1', [pid]);
        throw Object.assign(new Error('insufficient_stock'), { status: 400, detail: pr.rows[0] ? pr.rows[0].name : '' });
      }
      await client.query('UPDATE branch_stock SET qty = qty - $1 WHERE branch_id = $2 AND product_id = $3', [qty, from, pid]);
      await client.query(
        `INSERT INTO branch_stock (branch_id, product_id, qty) VALUES ($1,$2,$3)
         ON CONFLICT (branch_id, product_id) DO UPDATE SET qty = branch_stock.qty + EXCLUDED.qty`,
        [to, pid, qty]
      );
      await client.query('INSERT INTO stock_transfer_items (transfer_id, product_id, name, qty) SELECT $1, id, name, $3 FROM products WHERE id = $2', [transfer.rows[0].id, pid, qty]);
      await client.query(
        `INSERT INTO inventory_movements (product_id, delta, type, ref, note, user_id) VALUES ($1,$2,'transfer',$3,'نقل بين الفروع',$4)`,
        [pid, 0, number, req.user.id]
      );
    }
    await client.query('COMMIT');
    res.json({ transfer: transfer.rows[0] });
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}));

app.delete('/api/transfers/:id', requireCap('inventory.write'), wrap(async (req, res) => {
  const client = await db.pool.connect();
  try {
    await client.query('BEGIN');
    const { rows } = await client.query('SELECT * FROM stock_transfers WHERE id = $1', [req.params.id]);
    const t = rows[0];
    if (!t) throw Object.assign(new Error('not_found'), { status: 404 });
    const items = await client.query('SELECT * FROM stock_transfer_items WHERE transfer_id = $1', [t.id]);
    for (const it of items.rows) {
      if (!it.product_id) continue;
      await client.query('UPDATE branch_stock SET qty = qty - $1 WHERE branch_id = $2 AND product_id = $3', [it.qty, t.to_branch, it.product_id]);
      await client.query(
        `INSERT INTO branch_stock (branch_id, product_id, qty) VALUES ($1,$2,$3)
         ON CONFLICT (branch_id, product_id) DO UPDATE SET qty = branch_stock.qty + EXCLUDED.qty`,
        [t.from_branch, it.product_id, it.qty]
      );
    }
    await client.query('DELETE FROM stock_transfers WHERE id = $1', [t.id]);
    await client.query('COMMIT');
    res.json({ ok: true });
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}));


/* ---------------- shifts ---------------- */

app.get('/api/shifts', requireCap('pos.use'), wrap(async (req, res) => {
  const { rows } = await db.pool.query(
    `SELECT sh.*, b.name AS branch_name, u.name AS user_name
     FROM shifts sh LEFT JOIN branches b ON b.id = sh.branch_id LEFT JOIN users u ON u.id = sh.user_id
     ORDER BY sh.id DESC LIMIT 50`
  );
  res.json({ shifts: rows });
}));

app.post('/api/shifts/open', requireCap('pos.use'), wrap(async (req, res) => {
  const open = await db.pool.query(`SELECT id FROM shifts WHERE status = 'open' LIMIT 1`);
  if (open.rows[0]) return res.status(400).json({ error: 'shift_already_open' });
  const branch = req.body.branch_id ? num(req.body.branch_id) : await defaultBranchId();
  const { rows } = await db.pool.query(
    `INSERT INTO shifts (branch_id, user_id, opening_cash, status) VALUES ($1,$2,$3,'open') RETURNING *`,
    [branch, req.user.id, num(req.body.opening_cash, 0)]
  );
  res.json({ shift: rows[0] });
}));

app.post('/api/shifts/:id/close', requireCap('pos.use'), wrap(async (req, res) => {
  const { rows } = await db.pool.query(
    `UPDATE shifts SET status = 'closed', closing_cash = $1, closed_at = now() WHERE id = $2 AND status = 'open' RETURNING *`,
    [num(req.body.closing_cash, 0), req.params.id]
  );
  if (!rows[0]) return res.status(400).json({ error: 'shift_not_open' });
  res.json({ shift: rows[0] });
}));

/* ---------------- expenses ---------------- */

app.get('/api/expenses', requireCap('reports.read'), wrap(async (req, res) => {
  const params = [];
  const where = [];
  if (req.query.from) { params.push(req.query.from); where.push(`e.spent_on >= $${params.length}`); }
  if (req.query.to) { params.push(req.query.to); where.push(`e.spent_on <= $${params.length}`); }
  const { rows } = await db.pool.query(
    `SELECT e.*, u.name AS user_name, b.name AS branch_name, a.name AS approver_name FROM expenses e
     LEFT JOIN users u ON u.id = e.user_id LEFT JOIN branches b ON b.id = e.branch_id
     LEFT JOIN users a ON a.id = e.approved_by
     ${where.length ? 'WHERE ' + where.join(' AND ') : ''}
     ORDER BY e.spent_on DESC, e.id DESC LIMIT 200`,
    params
  );
  res.json({ expenses: rows });
}));

app.get('/api/expense-categories', requireCap('reports.read'), wrap(async (req, res) => {
  const { rows } = await db.pool.query('SELECT * FROM expense_categories ORDER BY name');
  res.json({ categories: rows });
}));

app.post('/api/expense-categories', requireCap('reports.read'), wrap(async (req, res) => {
  const name = String(req.body.name || '').trim();
  if (!name) return res.status(400).json({ error: 'name_required' });
  await db.pool.query('INSERT INTO expense_categories (name) VALUES ($1) ON CONFLICT (name) DO NOTHING', [name]);
  res.json({ ok: true });
}));

app.post('/api/expenses', requireCap('reports.read'), wrap(async (req, res) => {
  const amount = num(req.body.amount);
  if (!amount) return res.status(400).json({ error: 'amount_required' });
  const branch = req.body.branch_id ? num(req.body.branch_id) : await defaultBranchId();
  const settings = await db.getSettings();
  const threshold = num(settings.approval_threshold, 5000);
  const needsApproval = amount >= threshold && !['admin', 'manager'].includes(req.user.role);
  const { rows } = await db.pool.query(
    `INSERT INTO expenses (spent_on, category, description, amount, method, user_id, branch_id, account, reference, attachment_url, status, approved_by, approved_at)
     VALUES (coalesce($1::date, current_date), $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13) RETURNING *`,
    [req.body.spent_on || null, String(req.body.category || 'عام'), String(req.body.description || ''), amount,
     req.body.method === 'card' ? 'card' : 'cash', req.user.id, branch,
     req.body.account || null, req.body.reference || null, req.body.attachment_url || null,
     needsApproval ? 'pending' : 'approved',
     needsApproval ? null : req.user.id, needsApproval ? null : new Date()]
  );
  if (req.body.category) {
    await db.pool.query('INSERT INTO expense_categories (name) VALUES ($1) ON CONFLICT (name) DO NOTHING', [String(req.body.category)]).catch(() => {});
  }
  if (!needsApproval) {
    await db.accounting.postJournal(db.pool, {
      date: rows[0].spent_on, memo: `مصروف ${rows[0].category}`, source: 'expense', ref: String(rows[0].id),
      branchId: rows[0].branch_id, userId: req.user.id, lines: db.accounting.expenseLines(rows[0])
    });
  }
  res.json({ expense: rows[0], needsApproval });
}));

app.post('/api/expenses/:id/approve', requireCap('settings.manage'), wrap(async (req, res) => {
  const { rows } = await db.pool.query(
    `UPDATE expenses SET status = 'approved', approved_by = $1, approved_at = now() WHERE id = $2 RETURNING *`,
    [req.user.id, req.params.id]
  );
  if (!rows[0]) return res.status(404).json({ error: 'not_found' });
  const already = await db.accounting.hasEntry(db.pool, 'expense', String(rows[0].id));
  if (!already) {
    await db.accounting.postJournal(db.pool, {
      date: rows[0].spent_on, memo: `مصروف ${rows[0].category}`, source: 'expense', ref: String(rows[0].id),
      branchId: rows[0].branch_id, userId: req.user.id, lines: db.accounting.expenseLines(rows[0])
    });
  }
  res.json({ expense: rows[0] });
}));

app.put('/api/expenses/:id', requireCap('reports.read'), wrap(async (req, res) => {
  const { rows } = await db.pool.query(
    `UPDATE expenses SET spent_on = coalesce($1::date, spent_on), category = $2, description = $3, amount = $4, method = $5
     WHERE id = $6 RETURNING *`,
    [req.body.spent_on || null, String(req.body.category || 'عام'), String(req.body.description || ''), num(req.body.amount), req.body.method === 'card' ? 'card' : 'cash', req.params.id]
  );
  if (!rows[0]) return res.status(404).json({ error: 'not_found' });
  if (rows[0].status === 'approved') {
    await db.accounting.reverseEntry(db.pool, { source: 'expense', ref: String(rows[0].id), memo: `تعديل مصروف ${rows[0].id}`, userId: req.user.id });
    await db.accounting.postJournal(db.pool, {
      date: rows[0].spent_on, memo: `مصروف ${rows[0].category}`, source: 'expense', ref: String(rows[0].id),
      branchId: rows[0].branch_id, userId: req.user.id, lines: db.accounting.expenseLines(rows[0])
    });
  }
  res.json({ expense: rows[0] });
}));

app.delete('/api/expenses/:id', requireCap('reports.read'), wrap(async (req, res) => {
  await db.accounting.reverseEntry(db.pool, { source: 'expense', ref: String(req.params.id), memo: `حذف مصروف ${req.params.id}`, userId: req.user.id });
  await db.pool.query('DELETE FROM expenses WHERE id = $1', [req.params.id]);
  res.json({ ok: true });
}));

/* ---------------- financials & cash ---------------- */

app.get('/api/reports/financials', requireCap('reports.read'), wrap(async (req, res) => {
  const from = req.query.from || null;
  const to = req.query.to || null;
  const bounds = `($1::date IS NULL OR s.created_at::date >= $1::date) AND ($2::date IS NULL OR s.created_at::date <= $2::date)`;
  const [rev] = (await db.pool.query(
    `SELECT coalesce(sum(s.total - s.tax), 0)::float8 AS net_revenue,
            coalesce(sum(s.tax), 0)::float8 AS tax_collected,
            coalesce(sum(s.discount), 0)::float8 AS discounts,
            count(*)::int AS invoices
     FROM sales s WHERE s.status = 'completed' AND ${bounds}`,
    [from, to]
  )).rows;
  const [cogs] = (await db.pool.query(
    `SELECT coalesce(sum(si.cost * si.qty), 0)::float8 AS cogs
     FROM sale_items si JOIN sales s ON s.id = si.sale_id
     WHERE s.status = 'completed' AND ${bounds}`,
    [from, to]
  )).rows;
  const expenseRows = (await db.pool.query(
    `SELECT category, coalesce(sum(amount), 0)::float8 AS total FROM expenses
     WHERE status = 'approved' AND ($1::date IS NULL OR spent_on >= $1::date) AND ($2::date IS NULL OR spent_on <= $2::date)
     GROUP BY category ORDER BY total DESC`,
    [from, to]
  )).rows;
  const expensesTotal = expenseRows.reduce((s, r) => s + num(r.total), 0);
  const netRevenue = num(rev.net_revenue);
  const cogsTotal = num(cogs.cogs);
  res.json({
    from, to,
    revenue: netRevenue,
    taxCollected: num(rev.tax_collected),
    discounts: num(rev.discounts),
    invoices: num(rev.invoices),
    cogs: cogsTotal,
    grossProfit: round2(netRevenue - cogsTotal),
    expenses: expenseRows,
    expensesTotal: round2(expensesTotal),
    netProfit: round2(netRevenue - cogsTotal - expensesTotal)
  });
}));

app.get('/api/reports/cashflow', requireCap('reports.read'), wrap(async (req, res) => {
  const from = req.query.from || null;
  const to = req.query.to || null;
  const opening = await db.pool.query(
    `SELECT coalesce(sum(l.debit - l.credit), 0)::float8 AS bal
     FROM journal_lines l JOIN journal_entries e ON e.id = l.entry_id JOIN accounts a ON a.id = l.account_id
     WHERE a.is_cash = true AND ($1::date IS NOT NULL AND e.entry_date < $1::date)`,
    [from]
  );
  const { rows } = await db.pool.query(
    `SELECT e.id, e.number, e.entry_date, e.memo, e.source, e.ref, a.code, a.name AS account_name,
            l.debit::float8, l.credit::float8
     FROM journal_lines l JOIN journal_entries e ON e.id = l.entry_id JOIN accounts a ON a.id = l.account_id
     WHERE a.is_cash = true
       AND ($1::date IS NULL OR e.entry_date >= $1::date)
       AND ($2::date IS NULL OR e.entry_date <= $2::date)
     ORDER BY e.entry_date, e.id, l.id`,
    [from, to]
  );
  const openingBal = round2(num(opening.rows[0].bal));
  let running = openingBal;
  const lines = rows.map((r) => {
    running = round2(running + num(r.debit) - num(r.credit));
    return { ...r, balance: running };
  });
  const inflow = round2(rows.reduce((x, r) => x + num(r.debit), 0));
  const outflow = round2(rows.reduce((x, r) => x + num(r.credit), 0));
  res.json({ opening: openingBal, inflow, outflow, closing: round2(openingBal + inflow - outflow), lines });
}));

app.get('/api/reports/aging', requireCap('reports.read'), wrap(async (req, res) => {
  const asOf = req.query.as_of || null;
  const bucketSql = (alias) => `CASE
      WHEN ($1::date IS NULL AND current_date - ${alias}.doc_date <= 30) OR ($1::date IS NOT NULL AND $1::date - ${alias}.doc_date <= 30) THEN 'b30'
      WHEN ($1::date IS NULL AND current_date - ${alias}.doc_date <= 60) OR ($1::date IS NOT NULL AND $1::date - ${alias}.doc_date <= 60) THEN 'b60'
      WHEN ($1::date IS NULL AND current_date - ${alias}.doc_date <= 90) OR ($1::date IS NOT NULL AND $1::date - ${alias}.doc_date <= 90) THEN 'b90'
      ELSE 'b90p' END`;
  const { rows: customers } = await db.pool.query(
    `WITH d AS (
       SELECT c.id, c.name, c.phone, (s.total - s.paid)::float8 AS due, s.created_at::date AS doc_date
       FROM sales s JOIN customers c ON c.id = s.customer_id
       WHERE s.status = 'completed' AND s.total - s.paid > 0.004
     )
     SELECT id, name, phone,
       sum(CASE WHEN ${bucketSql('d')} = 'b30' THEN due ELSE 0 END)::float8 AS b30,
       sum(CASE WHEN ${bucketSql('d')} = 'b60' THEN due ELSE 0 END)::float8 AS b60,
       sum(CASE WHEN ${bucketSql('d')} = 'b90' THEN due ELSE 0 END)::float8 AS b90,
       sum(CASE WHEN ${bucketSql('d')} = 'b90p' THEN due ELSE 0 END)::float8 AS b90p,
       sum(due)::float8 AS total
     FROM d GROUP BY id, name, phone ORDER BY total DESC`,
    [asOf]
  );
  const { rows: suppliers } = await db.pool.query(
    `WITH d AS (
       SELECT s.id, s.name, (p.total - p.paid)::float8 AS due, coalesce(p.received_at, p.created_at)::date AS doc_date
       FROM purchases p JOIN suppliers s ON s.id = p.supplier_id
       WHERE p.status = 'received' AND p.total - p.paid > 0.004
     )
     SELECT id, name,
       sum(CASE WHEN ${bucketSql('d')} = 'b30' THEN due ELSE 0 END)::float8 AS b30,
       sum(CASE WHEN ${bucketSql('d')} = 'b60' THEN due ELSE 0 END)::float8 AS b60,
       sum(CASE WHEN ${bucketSql('d')} = 'b90' THEN due ELSE 0 END)::float8 AS b90,
       sum(CASE WHEN ${bucketSql('d')} = 'b90p' THEN due ELSE 0 END)::float8 AS b90p,
       sum(due)::float8 AS total
     FROM d GROUP BY id, name ORDER BY total DESC`,
    [asOf]
  );
  const sumOf = (list) => ({
    b30: round2(list.reduce((x, r) => x + num(r.b30), 0)),
    b60: round2(list.reduce((x, r) => x + num(r.b60), 0)),
    b90: round2(list.reduce((x, r) => x + num(r.b90), 0)),
    b90p: round2(list.reduce((x, r) => x + num(r.b90p), 0)),
    total: round2(list.reduce((x, r) => x + num(r.total), 0))
  });
  res.json({ customers, suppliers, customerTotals: sumOf(customers), supplierTotals: sumOf(suppliers), asOf: asOf || null });
}));

app.get('/api/reports/profit', requireCap('reports.read'), wrap(async (req, res) => {
  const from = req.query.from || null;
  const to = req.query.to || null;
  const bounds = `($1::date IS NULL OR e.entry_date >= $1::date) AND ($2::date IS NULL OR e.entry_date <= $2::date)`;
  const { rows: byProduct } = await db.pool.query(
    `SELECT si.name,
            sum(si.qty)::float8 AS qty,
            sum(si.total)::float8 AS revenue,
            sum(si.cost * si.qty)::float8 AS cost,
            (sum(si.total) - sum(si.cost * si.qty))::float8 AS profit
     FROM sale_items si JOIN sales s ON s.id = si.sale_id
     WHERE s.status = 'completed'
       AND ($1::date IS NULL OR s.created_at::date >= $1::date)
       AND ($2::date IS NULL OR s.created_at::date <= $2::date)
     GROUP BY si.name ORDER BY profit DESC LIMIT 60`,
    [from, to]
  );
  const { rows: byBranch } = await db.pool.query(
    `SELECT b.id, b.name,
       coalesce(sum(CASE WHEN a.type = 'income' THEN l.credit - l.debit ELSE 0 END), 0)::float8 AS revenue,
       coalesce(sum(CASE WHEN a.code = '5100' THEN l.debit - l.credit ELSE 0 END), 0)::float8 AS cogs,
       coalesce(sum(CASE WHEN a.type = 'expense' AND a.code <> '5100' THEN l.debit - l.credit ELSE 0 END), 0)::float8 AS expenses,
       coalesce(sum(CASE WHEN a.type = 'income' THEN l.credit - l.debit ELSE 0 END), 0)::float8
         - coalesce(sum(CASE WHEN a.code = '5100' THEN l.debit - l.credit ELSE 0 END), 0)::float8 AS gross,
       coalesce(sum(CASE WHEN a.type = 'income' THEN l.credit - l.debit ELSE 0 END), 0)::float8
         - coalesce(sum(CASE WHEN a.type = 'expense' THEN l.debit - l.credit ELSE 0 END), 0)::float8 AS net,
       count(DISTINCT CASE WHEN a.type = 'income' THEN e.ref END)::int AS invoices
     FROM branches b
     LEFT JOIN journal_entries e ON e.branch_id = b.id AND ${bounds}
     LEFT JOIN journal_lines l ON l.entry_id = e.id
     LEFT JOIN accounts a ON a.id = l.account_id
     GROUP BY b.id, b.name ORDER BY net DESC`,
    [from, to]
  );
  const { rows: unassigned } = await db.pool.query(
    `SELECT coalesce(sum(CASE WHEN a.type = 'income' THEN l.credit - l.debit ELSE 0 END), 0)::float8 AS revenue,
            coalesce(sum(CASE WHEN a.code = '5100' THEN l.debit - l.credit ELSE 0 END), 0)::float8 AS cogs,
            coalesce(sum(CASE WHEN a.type = 'expense' AND a.code <> '5100' THEN l.debit - l.credit ELSE 0 END), 0)::float8 AS expenses
     FROM journal_entries e
     JOIN journal_lines l ON l.entry_id = e.id
     JOIN accounts a ON a.id = l.account_id
     WHERE e.branch_id IS NULL AND ${bounds}`,
    [from, to]
  );
  const u = unassigned[0] || { revenue: 0, cogs: 0, expenses: 0 };
  const branches = byBranch.map((b) => ({ ...b, net: round2(num(b.net)) }));
  const totals = {
    revenue: round2(branches.reduce((x, b) => x + num(b.revenue), 0) + num(u.revenue)),
    cogs: round2(branches.reduce((x, b) => x + num(b.cogs), 0) + num(u.cogs)),
    expenses: round2(branches.reduce((x, b) => x + num(b.expenses), 0) + num(u.expenses)),
    profit: round2(byProduct.reduce((x, r) => x + num(r.profit), 0))
  };
  totals.gross = round2(totals.revenue - totals.cogs);
  totals.net = round2(totals.revenue - totals.cogs - totals.expenses);
  res.json({ byProduct, byBranch: branches, unassigned: { revenue: num(u.revenue), cogs: num(u.cogs), expenses: num(u.expenses), net: round2(num(u.revenue) - num(u.cogs) - num(u.expenses)) }, totals });
}));

app.get('/api/reports/aging', requireCap('reports.read'), wrap(async (req, res) => {
  const asOf = req.query.as_of || null;
  const bucketSql = (alias) => `CASE
      WHEN ($1::date IS NULL AND current_date - ${alias}.doc_date <= 30) OR ($1::date IS NOT NULL AND $1::date - ${alias}.doc_date <= 30) THEN 'b30'
      WHEN ($1::date IS NULL AND current_date - ${alias}.doc_date <= 60) OR ($1::date IS NOT NULL AND $1::date - ${alias}.doc_date <= 60) THEN 'b60'
      WHEN ($1::date IS NULL AND current_date - ${alias}.doc_date <= 90) OR ($1::date IS NOT NULL AND $1::date - ${alias}.doc_date <= 90) THEN 'b90'
      ELSE 'b90p' END`;
  const { rows: customers } = await db.pool.query(
    `WITH d AS (
       SELECT c.id, c.name, c.phone, (s.total - s.paid)::float8 AS due, s.created_at::date AS doc_date
       FROM sales s JOIN customers c ON c.id = s.customer_id
       WHERE s.status = 'completed' AND s.total - s.paid > 0.004
     )
     SELECT id, name, phone,
       sum(CASE WHEN ${bucketSql('d')} = 'b30' THEN due ELSE 0 END)::float8 AS b30,
       sum(CASE WHEN ${bucketSql('d')} = 'b60' THEN due ELSE 0 END)::float8 AS b60,
       sum(CASE WHEN ${bucketSql('d')} = 'b90' THEN due ELSE 0 END)::float8 AS b90,
       sum(CASE WHEN ${bucketSql('d')} = 'b90p' THEN due ELSE 0 END)::float8 AS b90p,
       sum(due)::float8 AS total
     FROM d GROUP BY id, name, phone ORDER BY total DESC`,
    [asOf]
  );
  const { rows: suppliers } = await db.pool.query(
    `WITH d AS (
       SELECT s.id, s.name, (p.total - p.paid)::float8 AS due, coalesce(p.received_at, p.created_at)::date AS doc_date
       FROM purchases p JOIN suppliers s ON s.id = p.supplier_id
       WHERE p.status = 'received' AND p.total - p.paid > 0.004
     )
     SELECT id, name,
       sum(CASE WHEN ${bucketSql('d')} = 'b30' THEN due ELSE 0 END)::float8 AS b30,
       sum(CASE WHEN ${bucketSql('d')} = 'b60' THEN due ELSE 0 END)::float8 AS b60,
       sum(CASE WHEN ${bucketSql('d')} = 'b90' THEN due ELSE 0 END)::float8 AS b90,
       sum(CASE WHEN ${bucketSql('d')} = 'b90p' THEN due ELSE 0 END)::float8 AS b90p,
       sum(due)::float8 AS total
     FROM d GROUP BY id, name ORDER BY total DESC`,
    [asOf]
  );
  const sumOf = (list) => ({
    b30: round2(list.reduce((x, r) => x + num(r.b30), 0)),
    b60: round2(list.reduce((x, r) => x + num(r.b60), 0)),
    b90: round2(list.reduce((x, r) => x + num(r.b90), 0)),
    b90p: round2(list.reduce((x, r) => x + num(r.b90p), 0)),
    total: round2(list.reduce((x, r) => x + num(r.total), 0))
  });
  res.json({ customers, suppliers, customerTotals: sumOf(customers), supplierTotals: sumOf(suppliers), asOf: asOf || null });
}));

app.get('/api/reports/profit', requireCap('reports.read'), wrap(async (req, res) => {
  const from = req.query.from || null;
  const to = req.query.to || null;
  const bounds = `($1::date IS NULL OR s.created_at::date >= $1::date) AND ($2::date IS NULL OR s.created_at::date <= $2::date)`;
  const { rows: byProduct } = await db.pool.query(
    `SELECT si.name,
            sum(si.qty)::float8 AS qty,
            sum(si.total)::float8 AS revenue,
            sum(si.cost * si.qty)::float8 AS cost,
            (sum(si.total) - sum(si.cost * si.qty))::float8 AS profit
     FROM sale_items si JOIN sales s ON s.id = si.sale_id
     WHERE s.status = 'completed' AND ${bounds}
     GROUP BY si.name ORDER BY profit DESC LIMIT 60`,
    [from, to]
  );
  const { rows: byBranch } = await db.pool.query(
    `WITH sv AS (
       SELECT s.branch_id, count(*)::int AS invoices, sum(s.total - s.tax)::float8 AS revenue,
              sum(si.cost * si.qty)::float8 AS cogs
       FROM sales s JOIN sale_items si ON si.sale_id = s.id
       WHERE s.status = 'completed' AND ${bounds}
       GROUP BY s.branch_id
     ), ex AS (
       SELECT branch_id, sum(amount)::float8 AS expenses FROM expenses
       WHERE status = 'approved'
         AND ($1::date IS NULL OR spent_on >= $1::date)
         AND ($2::date IS NULL OR spent_on <= $2::date)
       GROUP BY branch_id
     )
     SELECT b.id, b.name,
            coalesce(sv.invoices, 0) AS invoices,
            coalesce(sv.revenue, 0)::float8 AS revenue,
            coalesce(sv.cogs, 0)::float8 AS cogs,
            coalesce(sv.revenue, 0)::float8 - coalesce(sv.cogs, 0)::float8 AS gross,
            coalesce(ex.expenses, 0)::float8 AS expenses,
            (coalesce(sv.revenue, 0) - coalesce(sv.cogs, 0) - coalesce(ex.expenses, 0))::float8 AS net
     FROM branches b LEFT JOIN sv ON sv.branch_id = b.id LEFT JOIN ex ON ex.branch_id = b.id
     ORDER BY net DESC`,
    [from, to]
  );
  const sum = (list, key) => round2(list.reduce((x, r) => x + num(r[key]), 0));
  res.json({
    byProduct,
    byBranch,
    totals: {
      revenue: sum(byBranch, 'revenue'),
      cogs: sum(byBranch, 'cogs'),
      gross: sum(byBranch, 'gross'),
      expenses: sum(byBranch, 'expenses'),
      net: sum(byBranch, 'net'),
      profit: sum(byProduct, 'profit')
    }
  });
}));

app.get('/api/reports/vat', requireCap('reports.read'), wrap(async (req, res) => {
  const from = req.query.from || null;
  const to = req.query.to || null;
  const bounds = `($1::date IS NULL OR x.doc_date >= $1::date) AND ($2::date IS NULL OR x.doc_date <= $2::date)`;
  const { rows } = await db.pool.query(
    `WITH x AS (
       SELECT 'sale' AS kind, s.number AS ref, s.created_at::date AS doc_date, c.name AS party,
              (s.total - s.tax)::float8 AS net, s.tax::float8 AS tax
       FROM sales s LEFT JOIN customers c ON c.id = s.customer_id WHERE s.status = 'completed'
       UNION ALL
       SELECT 'purchase', p.number, coalesce(p.received_at, p.created_at)::date, sup.name,
              (p.total - p.tax)::float8, p.tax::float8
       FROM purchases p LEFT JOIN suppliers sup ON sup.id = p.supplier_id WHERE p.status = 'received'
     )
     SELECT kind, ref, doc_date, party, net, tax FROM x WHERE ${bounds} ORDER BY doc_date DESC, ref DESC LIMIT 500`,
    [from, to]
  );
  const sales = rows.filter((r) => r.kind === 'sale');
  const purchases = rows.filter((r) => r.kind === 'purchase');
  const sum = (list, key) => round2(list.reduce((x, r) => x + num(r[key]), 0));
  const outputTax = sum(sales, 'tax');
  const inputTax = sum(purchases, 'tax');
  const { rows: monthly } = await db.pool.query(
    `WITH x AS (
       SELECT 'sale' AS kind, s.created_at::date AS doc_date, s.tax::float8 AS tax, (s.total - s.tax)::float8 AS net
       FROM sales s WHERE s.status = 'completed'
       UNION ALL
       SELECT 'purchase', coalesce(p.received_at, p.created_at)::date, p.tax::float8, (p.total - p.tax)::float8
       FROM purchases p WHERE p.status = 'received'
     )
     SELECT to_char(date_trunc('month', doc_date), 'YYYY-MM') AS month,
       coalesce(sum(CASE WHEN kind = 'sale' THEN tax ELSE 0 END), 0)::float8 AS output_tax,
       coalesce(sum(CASE WHEN kind = 'purchase' THEN tax ELSE 0 END), 0)::float8 AS input_tax,
       coalesce(sum(CASE WHEN kind = 'sale' THEN net ELSE 0 END), 0)::float8 AS net_sales,
       coalesce(sum(CASE WHEN kind = 'purchase' THEN net ELSE 0 END), 0)::float8 AS net_purchases
     FROM x GROUP BY 1 ORDER BY 1 DESC LIMIT 12`
  );
  res.json({
    outputTax, inputTax, due: round2(outputTax - inputTax),
    salesNet: sum(sales, 'net'), purchasesNet: sum(purchases, 'net'),
    salesCount: sales.length, purchasesCount: purchases.length,
    sales, purchases,
    monthly: monthly.map((m) => ({ ...m, due: round2(m.output_tax - m.input_tax) }))
  });
}));

app.get('/api/reports/cash', requireCap('reports.read'), wrap(async (req, res) => {
  const day = req.query.date || null;
  const scope = await effectiveBranch(req);
  const bid = scope.all ? null : scope.id;
  const [sales] = (await db.pool.query(
    `SELECT coalesce(sum(total) FILTER (WHERE payment_method = 'cash'), 0)::float8 AS cash_in,
            coalesce(sum(total) FILTER (WHERE payment_method = 'card'), 0)::float8 AS card_in,
            count(*)::int AS invoices
     FROM sales WHERE status = 'completed' AND created_at::date = coalesce($1::date, current_date)`,
    [day]
  )).rows;
  const [exp] = (await db.pool.query(
    `SELECT coalesce(sum(amount) FILTER (WHERE method = 'cash'), 0)::float8 AS cash_out,
            coalesce(sum(amount), 0)::float8 AS total_out
     FROM expenses WHERE status = 'approved' AND spent_on = coalesce($1::date, current_date)`,
    [day]
  )).rows;
  res.json({
    date: day,
    cashIn: num(sales.cash_in),
    cardIn: num(sales.card_in),
    cashOut: num(exp.cash_out),
    expensesTotal: num(exp.total_out),
    invoices: num(sales.invoices),
    expectedDrawer: round2(num(sales.cash_in) - num(exp.cash_out))
  });
}));


app.post('/api/auth/approve', requireAuth, wrap(async (req, res) => {
  const email = String(req.body.email || '').trim().toLowerCase();
  const password = String(req.body.password || '');
  if (!email || !password) return res.status(400).json({ error: 'missing_fields' });
  const tenant = req.user.tenant === 'real' ? 'real' : 'demo';
  const { rows } = await db.pools[tenant].query('SELECT * FROM users WHERE lower(email) = $1', [email]);
  const u = rows[0];
  if (!u || !u.active || !['admin', 'manager'].includes(u.role) || !verifyPassword(password, u.pass_hash)) {
    return res.status(401).json({ error: 'invalid_approval' });
  }
  res.json({ approved: true, by: u.name, role: u.role });
}));

/* ---------------- HR & commissions ---------------- */

app.get('/api/hr/employees', requireCap('users.manage'), wrap(async (req, res) => {
  const { rows } = await db.pool.query(
    `SELECT e.*, b.name AS branch_name, u.email AS user_email
     FROM employees e LEFT JOIN branches b ON b.id = e.branch_id LEFT JOIN users u ON u.id = e.user_id
     ORDER BY e.active DESC, e.id`
  );
  res.json({ employees: rows });
}));

app.post('/api/hr/employees', requireCap('users.manage'), wrap(async (req, res) => {
  const b = req.body || {};
  if (!String(b.name || '').trim()) return res.status(400).json({ error: 'name_required' });
  const { rows } = await db.pool.query(
    `INSERT INTO employees (name, phone, position, branch_id, user_id, salary, commission_percent, hire_date)
     VALUES ($1,$2,$3,$4,$5,$6,$7,coalesce($8::date, current_date)) RETURNING *`,
    [String(b.name).trim(), b.phone || null, b.position || null, b.branch_id ? num(b.branch_id) : null,
     b.user_id ? num(b.user_id) : null, num(b.salary), num(b.commission_percent), b.hire_date || null]
  );
  res.json({ employee: rows[0] });
}));

app.put('/api/hr/employees/:id', requireCap('users.manage'), wrap(async (req, res) => {
  const b = req.body || {};
  const { rows } = await db.pool.query(
    `UPDATE employees SET name = coalesce($1, name), phone = $2, position = $3, branch_id = $4, user_id = $5,
       salary = coalesce($6, salary), commission_percent = coalesce($7, commission_percent), hire_date = coalesce($8::date, hire_date),
       active = coalesce($9, active)
     WHERE id = $10 RETURNING *`,
    [b.name || null, b.phone || null, b.position || null, b.branch_id ? num(b.branch_id) : null, b.user_id ? num(b.user_id) : null,
     b.salary === undefined ? null : num(b.salary), b.commission_percent === undefined ? null : num(b.commission_percent),
     b.hire_date || null, b.active === undefined ? null : !!b.active, req.params.id]
  );
  if (!rows[0]) return res.status(404).json({ error: 'not_found' });
  res.json({ employee: rows[0] });
}));

app.delete('/api/hr/employees/:id', requireCap('users.manage'), wrap(async (req, res) => {
  await db.pool.query('DELETE FROM employees WHERE id = $1', [req.params.id]);
  res.json({ ok: true });
}));

app.get('/api/hr/commissions', requireCap('users.manage'), wrap(async (req, res) => {
  const from = req.query.from || null;
  const to = req.query.to || null;
  const { rows } = await db.pool.query(
    `WITH s AS (
       SELECT user_id, count(*)::int AS invoices, coalesce(sum(total),0)::float8 AS sales
       FROM sales WHERE status = 'completed'
         AND ($1::date IS NULL OR created_at::date >= $1::date)
         AND ($2::date IS NULL OR created_at::date <= $2::date)
       GROUP BY user_id
     )
     SELECT e.id, e.name, e.position, e.salary::float8, e.commission_percent::float8, b.name AS branch_name,
            coalesce(s.invoices, 0) AS invoices, coalesce(s.sales, 0)::float8 AS sales,
            round((coalesce(s.sales, 0) * e.commission_percent / 100.0)::numeric, 2)::float8 AS commission
     FROM employees e
     LEFT JOIN s ON s.user_id = e.user_id
     LEFT JOIN branches b ON b.id = e.branch_id
     WHERE e.active = true
     ORDER BY commission DESC, e.name`,
    [from, to]
  );
  res.json({ rows, from, to });
}));

/* ---------------- approvals & notifications ---------------- */

app.post('/api/expenses/:id/reject', requireCap('settings.manage'), wrap(async (req, res) => {
  const { rows } = await db.pool.query(
    `UPDATE expenses SET status = 'rejected', approved_by = $1, approved_at = now() WHERE id = $2 RETURNING *`,
    [req.user.id, req.params.id]
  );
  if (!rows[0]) return res.status(404).json({ error: 'not_found' });
  res.json({ expense: rows[0] });
}));

app.get('/api/approvals', requireCap('reports.read'), wrap(async (req, res) => {
  const scope = await effectiveBranch(req);
  const bid = scope.all ? null : scope.id;
  const pending = await db.pool.query(
    `SELECT e.*, u.name AS user_name, b.name AS branch_name
     FROM expenses e LEFT JOIN users u ON u.id = e.user_id LEFT JOIN branches b ON b.id = e.branch_id
     WHERE e.status = 'pending' AND ($1::int IS NULL OR e.branch_id = $1::int)
     ORDER BY e.id DESC LIMIT 100`,
    [bid]
  );
  const recent = await db.pool.query(
    `SELECT e.*, u.name AS user_name FROM expenses e LEFT JOIN users u ON u.id = e.user_id
     WHERE e.status IN ('approved','rejected') AND e.approved_at > now() - interval '14 days'
     AND ($1::int IS NULL OR e.branch_id = $1::int)
     ORDER BY e.approved_at DESC LIMIT 30`,
    [bid]
  );
  const bigSales = await db.pool.query(
    `SELECT s.number, s.total::float8, s.created_at, u.name AS user_name, s.note
     FROM sales s LEFT JOIN users u ON u.id = s.user_id
     WHERE s.status = 'completed' AND s.note ILIKE '%موافقة%' AND s.created_at > now() - interval '30 days'
     AND ($1::int IS NULL OR s.branch_id = $1::int)
     ORDER BY s.id DESC LIMIT 20`,
    [bid]
  );
  res.json({ pending: pending.rows, recent: recent.rows, approvedSales: bigSales.rows });
}));

app.get('/api/notifications', requireAuth, wrap(async (req, res) => {
  const scope = await effectiveBranch(req);
  const bid = scope.all ? null : scope.id;
  const settings = await db.getSettings();
  const threshold = num(settings.approval_threshold, 5000);
  const out = [];
  const q = async (sql, params) => (await db.pool.query(sql, params)).rows;

  const low = await q(
    `SELECT p.name, p.reorder::float8, coalesce(bs.qty, p.qty)::float8 AS qty
     FROM products p LEFT JOIN branch_stock bs ON bs.product_id = p.id AND bs.branch_id = $1
     WHERE coalesce(p.type,'stock') = 'stock' AND coalesce(bs.qty, p.qty) <= p.reorder
     ORDER BY coalesce(bs.qty, p.qty) ASC LIMIT 8`,
    [bid]
  );
  low.forEach((r) => out.push({ kind: 'stock', severity: Number(r.qty) <= 0 ? 'high' : 'med', icon: 'ti-alert-triangle',
    title: Number(r.qty) <= 0 ? 'صنف خلص من المخزون' : 'صنف وصل حد الطلب', detail: `${r.name} — المتاح ${r.qty}`, link: '/app/inventory' }));

  const pend = await q(
    `SELECT count(*)::int AS c, coalesce(sum(amount),0)::float8 AS total FROM expenses
     WHERE status = 'pending' AND ($1::int IS NULL OR branch_id = $1::int)`,
    [bid]
  );
  if (pend[0] && pend[0].c > 0) out.push({ kind: 'approval', severity: 'high', icon: 'ti-checkup-list',
    title: `${pend[0].c} مصروف مستني موافقة`, detail: 'إجمالي ' + pend[0].total.toFixed(2) + ' ' + (settings.currency_symbol || 'EGP'), link: '/app/approvals' });

  const shifts = await q(`SELECT count(*)::int AS c FROM shifts WHERE status = 'open' AND ($1::int IS NULL OR branch_id = $1::int)`, [bid]);
  if (!shifts[0] || shifts[0].c === 0) out.push({ kind: 'shift', severity: 'med', icon: 'ti-clock-hour-4',
    title: 'مفيش وردية مفتوحة', detail: 'افتح وردية قبل ما تبدأ البيع', link: '/app/shifts' });

  const credit = await q(
    `SELECT c.name, coalesce(sum(s.total - s.paid),0)::float8 AS due FROM sales s JOIN customers c ON c.id = s.customer_id
     WHERE s.status = 'completed' AND s.payment_method IN ('credit','mixed') AND s.total > s.paid
     AND ($1::int IS NULL OR s.branch_id = $1::int)
     GROUP BY c.name HAVING coalesce(sum(s.total - s.paid),0) > 0 ORDER BY due DESC LIMIT 5`,
    [bid]
  );
  credit.forEach((r) => out.push({ kind: 'credit', severity: 'med', icon: 'ti-cash-off',
    title: 'رصيد آجل مستحق', detail: `${r.name} — ${r.due.toFixed(2)}`, link: '/app/customers' }));

  const big = await q(
    `SELECT number, total::float8 FROM sales WHERE status = 'completed' AND total >= $1
     AND created_at > now() - interval '3 days' AND ($2::int IS NULL OR branch_id = $2::int)
     ORDER BY id DESC LIMIT 3`,
    [threshold, bid]
  );
  big.forEach((r) => out.push({ kind: 'sale', severity: 'low', icon: 'ti-receipt',
    title: 'فاتورة كبيرة اتعملت', detail: `${r.number} — ${r.total.toFixed(2)}`, link: '/app/sales' }));

  const sup = await q(`SELECT name, (opening_balance)::float8 AS bal FROM suppliers WHERE opening_balance > 0 ORDER BY opening_balance DESC LIMIT 3`);
  sup.forEach((r) => out.push({ kind: 'supplier', severity: 'low', icon: 'ti-truck-delivery',
    title: 'رصيد مستحق لمورد', detail: `${r.name} — ${r.bal.toFixed(2)}`, link: '/app/suppliers' }));

  res.json({ count: out.length, notifications: out.slice(0, 16) });
}));

/* ---------------- payroll ---------------- */

async function payrollPreview(period) {
  const from = `${period}-01`;
  const { rows } = await db.pool.query(
    `WITH s AS (
       SELECT user_id, count(*)::int AS invoices, coalesce(sum(total),0)::float8 AS sales
       FROM sales WHERE status = 'completed'
         AND created_at::date >= $1::date AND created_at::date < ($1::date + interval '1 month')
       GROUP BY user_id
     ), att AS (
       SELECT employee_id,
              count(*) FILTER (WHERE check_in IS NOT NULL)::int AS attended,
              count(*) FILTER (WHERE note = 'تأخير')::int AS late_days
       FROM attendance
       WHERE work_date >= $1::date AND work_date < ($1::date + interval '1 month')
       GROUP BY employee_id
     ), wd AS (
       SELECT count(*)::int AS workdays FROM generate_series($1::date, ($1::date + interval '1 month' - interval '1 day')::date, interval '1 day') d
       WHERE extract(isodow from d) < 6
     )
     SELECT e.id AS employee_id, e.name, e.position, e.salary::float8 AS base,
            round((coalesce(s.sales, 0) * e.commission_percent / 100.0)::numeric, 2)::float8 AS commission,
            coalesce(s.sales, 0)::float8 AS sales, coalesce(s.invoices, 0) AS invoices,
            e.commission_percent::float8 AS commission_percent,
            coalesce(att.attended, 0) AS attended_days,
            coalesce(att.late_days, 0) AS late_days,
            (SELECT workdays FROM wd) AS workdays,
            greatest((SELECT workdays FROM wd) - coalesce(att.attended, 0), 0) AS absence_days
     FROM employees e LEFT JOIN s ON s.user_id = e.user_id
     LEFT JOIN att ON att.employee_id = e.id
     WHERE e.active = true ORDER BY e.name`,
    [from]
  );
  return rows.map((r) => {
    const daily = num(r.base) / 30;
    const autoDeduction = round2(daily * num(r.absence_days));
    return { ...r, bonus: 0, deduction: autoDeduction, auto_deduction: autoDeduction, net: round2(num(r.base) + num(r.commission) - autoDeduction) };
  });
}

app.get('/api/payroll', requireCap('users.manage'), wrap(async (req, res) => {
  const period = /^\d{4}-\d{2}$/.test(String(req.query.period || '')) ? req.query.period : new Date().toISOString().slice(0, 7);
  const { rows: runs } = await db.pool.query(
    `SELECT r.*, (SELECT count(*)::int FROM payroll_lines l WHERE l.run_id = r.id) AS lines_count
     FROM payroll_runs r ORDER BY r.period DESC LIMIT 24`
  );
  const current = runs.find((r) => r.period === period) || null;
  let lines = [];
  if (current) {
    const r = await db.pool.query('SELECT * FROM payroll_lines WHERE run_id = $1 ORDER BY name', [current.id]);
    lines = r.rows;
  } else {
    lines = await payrollPreview(period);
  }
  res.json({ period, runs, run: current, lines });
}));

app.post('/api/payroll/generate', requireCap('users.manage'), wrap(async (req, res) => {
  const period = String(req.body.period || '');
  if (!/^\d{4}-\d{2}$/.test(period)) return res.status(400).json({ error: 'invalid_period' });
  const adjust = Array.isArray(req.body.lines) ? req.body.lines : [];
  const preview = await payrollPreview(period);
  if (!preview.length) return res.status(400).json({ error: 'no_employees' });
  const merged = preview.map((p) => {
    const a = adjust.find((x) => num(x.employee_id) === p.employee_id) || {};
    const bonus = round2(num(a.bonus));
    const deduction = round2(num(a.deduction));
    return { ...p, bonus, deduction, net: round2(p.base + p.commission + bonus - deduction) };
  });
  const total = round2(merged.reduce((x, l) => x + l.net, 0));
  const client = await db.pool.connect();
  try {
    await client.query('BEGIN');
    const existing = await client.query('SELECT id, status FROM payroll_runs WHERE period = $1', [period]);
    if (existing.rows[0] && existing.rows[0].status !== 'draft') {
      throw Object.assign(new Error('payroll_locked'), { status: 400 });
    }
    let runId;
    if (existing.rows[0]) {
      runId = existing.rows[0].id;
      await client.query('DELETE FROM payroll_lines WHERE run_id = $1', [runId]);
      await client.query('UPDATE payroll_runs SET total = $1, note = $2 WHERE id = $3', [total, req.body.note || null, runId]);
    } else {
      const r = await client.query(
        `INSERT INTO payroll_runs (period, status, total, note, created_by) VALUES ($1,'draft',$2,$3,$4) RETURNING id`,
        [period, total, req.body.note || null, req.user.id]
      );
      runId = r.rows[0].id;
    }
    for (const l of merged) {
      await client.query(
        `INSERT INTO payroll_lines (run_id, employee_id, name, position, base, commission, bonus, deduction, net)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)`,
        [runId, l.employee_id, l.name, l.position || null, l.base, l.commission, l.bonus, l.deduction, l.net]
      );
    }
    await client.query('COMMIT');
    res.json({ ok: true, run_id: runId, total, lines: merged.length });
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}));

app.post('/api/payroll/:id/approve', requireCap('users.manage'), wrap(async (req, res) => {
  const client = await db.pool.connect();
  try {
    await client.query('BEGIN');
    const { rows } = await client.query('SELECT * FROM payroll_runs WHERE id = $1 FOR UPDATE', [req.params.id]);
    const run = rows[0];
    if (!run) throw Object.assign(new Error('not_found'), { status: 404 });
    if (run.status !== 'draft') throw Object.assign(new Error('already_approved'), { status: 400 });
    const commissions = await client.query('SELECT coalesce(sum(commission),0)::float8 AS c FROM payroll_lines WHERE run_id = $1', [run.id]);
    const total = num(run.total);
    await db.accounting.postJournal(client, {
      date: `${run.period}-28`, memo: `مسير رواتب ${run.period}`, source: 'payroll', ref: run.period,
      userId: req.user.id,
      lines: [
        { code: '5300', debit: total, memo: 'رواتب وأجور' },
        { code: '2300', credit: total, memo: 'رواتب مستحقة' }
      ]
    });
    await client.query(`UPDATE payroll_runs SET status = 'approved', approved_at = now() WHERE id = $1`, [run.id]);
    await client.query('COMMIT');
    res.json({ ok: true, total, commissions: num(commissions.rows[0].c) });
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}));

app.post('/api/payroll/:id/pay', requireCap('users.manage'), wrap(async (req, res) => {
  const client = await db.pool.connect();
  try {
    await client.query('BEGIN');
    const { rows } = await client.query('SELECT * FROM payroll_runs WHERE id = $1 FOR UPDATE', [req.params.id]);
    const run = rows[0];
    if (!run) throw Object.assign(new Error('not_found'), { status: 404 });
    if (run.status !== 'approved') throw Object.assign(new Error('not_approved'), { status: 400 });
    await db.accounting.postJournal(client, {
      date: new Date(), memo: `صرف رواتب ${run.period}`, source: 'payroll_payment', ref: run.period,
      userId: req.user.id,
      lines: [
        { code: '2300', debit: num(run.total), memo: 'رواتب مستحقة' },
        { code: '1110', credit: num(run.total), memo: 'تحويل بنكي' }
      ]
    });
    await client.query(`UPDATE payroll_runs SET status = 'paid', paid_at = now() WHERE id = $1`, [run.id]);
    await client.query('COMMIT');
    res.json({ ok: true });
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}));

/* ---------------- bulk import ---------------- */

app.post('/api/import/products', requireCap('products.write'), wrap(async (req, res) => {
  const rows = Array.isArray(req.body.rows) ? req.body.rows : [];
  if (!rows.length) return res.status(400).json({ error: 'rows_required' });
  const client = await db.pool.connect();
  const failed = [];
  let created = 0;
  let updated = 0;
  try {
    await client.query('BEGIN');
    const catCache = new Map();
    for (const [i, raw] of rows.entries()) {
      const name = String(raw.name || '').trim();
      if (!name) { failed.push({ row: i + 2, error: 'name_required' }); continue; }
      try {
        let categoryId = null;
        const catName = String(raw.category || '').trim();
        if (catName) {
          if (catCache.has(catName)) categoryId = catCache.get(catName);
          else {
            const found = await client.query('SELECT id FROM categories WHERE lower(name) = lower($1)', [catName]);
            if (found.rows[0]) categoryId = found.rows[0].id;
            else {
              const ins = await client.query('INSERT INTO categories (name) VALUES ($1) RETURNING id', [catName]);
              categoryId = ins.rows[0].id;
            }
            catCache.set(catName, categoryId);
          }
        }
        const sku = String(raw.sku || '').trim() || null;
        const existing = sku ? await client.query('SELECT id FROM products WHERE sku = $1', [sku]) : { rows: [] };
        if (existing.rows[0]) {
          await client.query(
            `UPDATE products SET name = $1, price = $2, cost = $3, unit = coalesce($4, unit),
               category_id = coalesce($5, category_id), barcode = coalesce($6, barcode),
               qty = CASE WHEN $7::numeric > 0 THEN $7::numeric ELSE qty END
             WHERE id = $8`,
            [name, num(raw.price), num(raw.cost), String(raw.unit || '').trim() || null, categoryId,
             String(raw.barcode || '').trim() || null, num(raw.qty), existing.rows[0].id]
          );
          updated++;
        } else {
          await client.query(
            `INSERT INTO products (name, sku, barcode, price, cost, qty, unit, category_id)
             VALUES ($1,$2,$3,$4,$5,$6,$7,$8)`,
            [name, sku, String(raw.barcode || '').trim() || null, num(raw.price), num(raw.cost), num(raw.qty), String(raw.unit || '').trim() || 'pc', categoryId]
          );
          created++;
        }
      } catch (err) {
        failed.push({ row: i + 2, error: err.message });
      }
    }
    await client.query('COMMIT');
    res.json({ created, updated, failed });
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}));

/* ---------------- accounting ---------------- */

const dateBounds = (from, to, col = 'e.entry_date') => {
  const parts = [];
  const params = [];
  if (from) { params.push(from); parts.push(`${col} >= $${params.length}::date`); }
  if (to) { params.push(to); parts.push(`${col} <= $${params.length}::date`); }
  return { sql: parts.length ? ' AND ' + parts.join(' AND ') : '', params };
};

app.get('/api/accounting/accounts', requireCap('accounting.read'), wrap(async (req, res) => {
  const { rows } = await db.pool.query(
    `SELECT a.id, a.code, a.name, a.name_en, a.type, a.is_cash, a.active,
       coalesce(sum(l.debit), 0)::float8 AS debit, coalesce(sum(l.credit), 0)::float8 AS credit,
       coalesce(sum(l.debit - l.credit), 0)::float8 AS balance
     FROM accounts a
     LEFT JOIN journal_lines l ON l.account_id = a.id
     GROUP BY a.id ORDER BY a.code`
  );
  const totalDebit = round2(rows.reduce((x, r) => x + r.debit, 0));
  const totalCredit = round2(rows.reduce((x, r) => x + r.credit, 0));
  res.json({ accounts: rows, totalDebit, totalCredit });
}));

app.get('/api/accounting/trial-balance', requireCap('accounting.read'), wrap(async (req, res) => {
  const b = dateBounds(req.query.from, req.query.to);
  const { rows } = await db.pool.query(
    `SELECT a.id, a.code, a.name, a.name_en, a.type,
       coalesce(sum(l.debit), 0)::float8 AS debit,
       coalesce(sum(l.credit), 0)::float8 AS credit
     FROM accounts a
     LEFT JOIN (
       SELECT jl.account_id, jl.debit, jl.credit
       FROM journal_lines jl JOIN journal_entries e ON e.id = jl.entry_id
       WHERE true${b.sql}
     ) l ON l.account_id = a.id
     GROUP BY a.id ORDER BY a.code`,
    b.params
  );
  const lines = rows.map((r) => ({ ...r, balance: round2(r.debit - r.credit) })).filter((r) => r.debit || r.credit);
  const totals = {
    debit: round2(rows.reduce((x, r) => x + r.debit, 0)),
    credit: round2(rows.reduce((x, r) => x + r.credit, 0))
  };
  totals.balanced = Math.abs(totals.debit - totals.credit) < 0.005;
  res.json({ lines, totals });
}));

app.get('/api/accounting/pnl', requireCap('accounting.read'), wrap(async (req, res) => {
  const b = dateBounds(req.query.from, req.query.to);
  const { rows } = await db.pool.query(
    `SELECT a.code, a.name, coalesce(a.name_en, a.name) AS name_en, a.type,
       coalesce(sum(l.debit), 0)::float8 AS debit, coalesce(sum(l.credit), 0)::float8 AS credit
     FROM journal_lines l
     JOIN journal_entries e ON e.id = l.entry_id
     JOIN accounts a ON a.id = l.account_id
     WHERE a.type IN ('income', 'expense')${b.sql}
     GROUP BY a.code, a.name, a.name_en, a.type
     ORDER BY a.code`,
    b.params
  );
  const income = rows.filter((r) => r.type === 'income').map((r) => ({ code: r.code, name: r.name, amount: round2(r.credit - r.debit) }));
  const expense = rows.filter((r) => r.type === 'expense').map((r) => ({ code: r.code, name: r.name, amount: round2(r.debit - r.credit) }));
  const incomeTotal = round2(income.reduce((x, r) => x + r.amount, 0));
  const expenseTotal = round2(expense.reduce((x, r) => x + r.amount, 0));
  const cogs = round2(expense.filter((r) => r.code === '5100').reduce((x, r) => x + r.amount, 0));
  const gross = round2(incomeTotal - cogs);
  res.json({
    income, expense, incomeTotal, expenseTotal, cogs, gross,
    net: round2(incomeTotal - expenseTotal),
    margin: incomeTotal ? Math.round(((incomeTotal - expenseTotal) / incomeTotal) * 100) : 0
  });
}));

app.get('/api/accounting/balance-sheet', requireCap('accounting.read'), wrap(async (req, res) => {
  const b = dateBounds(req.query.as_of || req.query.to, null);
  const { rows } = await db.pool.query(
    `SELECT a.code, a.name, coalesce(a.name_en, a.name) AS name_en, a.type,
       coalesce(sum(l.debit), 0)::float8 AS debit, coalesce(sum(l.credit), 0)::float8 AS credit
     FROM journal_lines l
     JOIN journal_entries e ON e.id = l.entry_id
     JOIN accounts a ON a.id = l.account_id
     WHERE a.type IN ('asset', 'liability', 'equity', 'income', 'expense')${b.sql}
     GROUP BY a.code, a.name, a.name_en, a.type
     ORDER BY a.code`,
    b.params
  );
  const pick = (type, sign) => rows.filter((r) => r.type === type)
    .map((r) => ({ code: r.code, name: r.name, amount: round2(sign * (r.debit - r.credit)) }))
    .filter((r) => Math.abs(r.amount) > 0.004);
  const assets = pick('asset', 1);
  const liabilities = pick('liability', -1);
  const equity = pick('equity', -1);
  const netProfit = round2(
    rows.filter((r) => r.type === 'income').reduce((x, r) => x + (r.credit - r.debit), 0) -
    rows.filter((r) => r.type === 'expense').reduce((x, r) => x + (r.debit - r.credit), 0)
  );
  const assetsTotal = round2(assets.reduce((x, r) => x + r.amount, 0));
  const liabilitiesTotal = round2(liabilities.reduce((x, r) => x + r.amount, 0));
  const equityTotal = round2(equity.reduce((x, r) => x + r.amount, 0) + netProfit);
  res.json({
    assets, liabilities, equity, netProfit, assetsTotal, liabilitiesTotal, equityTotal,
    balanced: Math.abs(assetsTotal - (liabilitiesTotal + equityTotal)) < 0.02
  });
}));

app.get('/api/accounting/journal', requireCap('accounting.read'), wrap(async (req, res) => {
  const b = dateBounds(req.query.from, req.query.to);
  const params = [...b.params];
  let extra = b.sql;
  if (req.query.source) { params.push(String(req.query.source)); extra += ` AND e.source = $${params.length}`; }
  const limit = Math.min(Math.max(num(req.query.limit, 50), 1), 200);
  const { rows: entries } = await db.pool.query(
    `SELECT e.*, u.name AS user_name, b.name AS branch_name
     FROM journal_entries e LEFT JOIN users u ON u.id = e.user_id LEFT JOIN branches b ON b.id = e.branch_id
     WHERE true${extra} ORDER BY e.entry_date DESC, e.id DESC LIMIT ${limit}`,
    params
  );
  const ids = entries.map((x) => x.id);
  let lines = [];
  if (ids.length) {
    const r = await db.pool.query(
      `SELECT l.*, a.code, a.name AS account_name, coalesce(a.name_en, a.name) AS account_name_en
       FROM journal_lines l JOIN accounts a ON a.id = l.account_id
       WHERE l.entry_id = ANY($1::int[]) ORDER BY l.id`,
      [ids]
    );
    lines = r.rows;
  }
  const byEntry = {};
  for (const l of lines) (byEntry[l.entry_id] = byEntry[l.entry_id] || []).push(l);
  res.json({ entries: entries.map((e) => ({ ...e, lines: byEntry[e.id] || [] })) });
}));

app.post('/api/accounting/journal', requireCap('settings.manage'), wrap(async (req, res) => {
  const lines = Array.isArray(req.body.lines) ? req.body.lines : [];
  if (!lines.length) return res.status(400).json({ error: 'lines_required' });
  try {
    const entry = await db.accounting.postJournal(db.pool, {
      date: req.body.entry_date || null, memo: String(req.body.memo || 'قيد يدوي'), source: 'manual',
      ref: req.body.ref || null, userId: req.user.id, lines
    });
    res.json({ entry });
  } catch (err) {
    if (String(err.message).startsWith('unbalanced_entry')) return res.status(400).json({ error: 'unbalanced_entry' });
    throw err;
  }
}));

app.post('/api/accounting/accounts', requireCap('settings.manage'), wrap(async (req, res) => {
  const code = String(req.body.code || '').trim();
  const name = String(req.body.name || '').trim();
  const type = ['asset', 'liability', 'equity', 'income', 'expense'].includes(req.body.type) ? req.body.type : null;
  if (!code || !name || !type) return res.status(400).json({ error: 'invalid_fields' });
  const { rows } = await db.pool.query(
    `INSERT INTO accounts (code, name, name_en, type, is_cash) VALUES ($1,$2,$3,$4,$5)
     ON CONFLICT (code) DO UPDATE SET name = EXCLUDED.name, name_en = EXCLUDED.name_en, type = EXCLUDED.type
     RETURNING *`,
    [code, name, req.body.name_en || null, type, !!req.body.is_cash]
  );
  res.json({ account: rows[0] });
}));

app.post('/api/accounting/rebuild', requireCap('settings.manage'), wrap(async (req, res) => {
  const client = await db.pool.connect();
  try {
    await client.query('BEGIN');
    const out = await db.accounting.rebuild(client, { opening: db.currentTenant() === 'demo' });
    await client.query('COMMIT');
    res.json({ ok: true, ...out });
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}));

app.post('/api/accounting/backfill', requireCap('settings.manage'), wrap(async (req, res) => {
  const client = await db.pool.connect();
  try {
    await client.query('BEGIN');
    const out = await db.accounting.backfill(client);
    await client.query('COMMIT');
    res.json({ ok: true, ...out });
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}));

/* ---------------- demo data reset ---------------- */

app.post('/api/demo/reset', requireAuth, wrap(async (req, res) => {
  if (req.user.tenant !== 'demo' || req.user.role !== 'admin') return res.status(403).json({ error: 'forbidden' });
  await db.resetDemo();
  res.json({ ok: true });
}));

/* ---------------- public leads ---------------- */

app.post('/api/leads', wrap(async (req, res) => {
  const name = String(req.body.name || '').slice(0, 120);
  const phone = String(req.body.phone || '').slice(0, 40);
  if (!name || !phone) return res.status(400).json({ error: 'missing_fields' });
  await db.asTenant('real', () => db.pool.query(
    'INSERT INTO leads (name, phone, email, business, message) VALUES ($1,$2,$3,$4,$5)',
    [name, phone, String(req.body.email || '').slice(0, 120), String(req.body.business || '').slice(0, 120), String(req.body.message || '').slice(0, 2000)]
  ));
  res.json({ ok: true });
}));

/* ---------------- marketing site + app shell ---------------- */

app.get('/health', (req, res) => res.json({ ok: true, ts: Date.now() }));

app.get('/', wrap(async (req, res) => {
  const cookies = parseCookies(req);
  const lang = cookies.lang === 'en' ? 'en' : cookies.lang === 'ar' ? 'ar' : (req.headers['accept-language'] || '').toLowerCase().startsWith('en') ? 'en' : 'ar';
  res.redirect(`/${lang}`);
}));

app.get(['/signup', '/:lang(ar|en)/signup'], wrap(async (req, res) => {
  const cookies = parseCookies(req);
  const lang = req.params.lang || (cookies.lang === 'en' ? 'en' : 'ar');
  const settings = await db.asTenant('real', () => db.getSettings());
  res.type('html').send(site.signupPage(lang, settings));
}));

app.get(['/pricing', '/:lang(ar|en)/pricing'], wrap(async (req, res) => {
  const cookies = parseCookies(req);
  const lang = req.params.lang || (cookies.lang === 'en' ? 'en' : 'ar');
  const settings = await db.asTenant('real', () => db.getSettings());
  res.type('html').send(site.pricingPage(lang, settings));
}));

app.get('/:lang(ar|en)', wrap(async (req, res) => {
  const lang = req.params.lang;
  const settings = await db.asTenant('real', () => db.getSettings());
  res.append('Set-Cookie', `lang=${lang}; Path=/; SameSite=Lax; Max-Age=31536000`);
  res.type('html').send(site.page(lang, settings));
}));

/* ---------------- attendance ---------------- */

app.get('/api/attendance', requireCap('users.manage'), wrap(async (req, res) => {
  const month = /^\d{4}-\d{2}$/.test(String(req.query.month || '')) ? req.query.month : new Date().toISOString().slice(0, 7);
  const { rows } = await db.pool.query(
    `SELECT a.id, a.employee_id, a.work_date, a.check_in, a.check_out, a.note,
            e.name, e.position,
            round(extract(epoch FROM (a.check_out - a.check_in)) / 3600.0, 2)::float8 AS hours
     FROM attendance a JOIN employees e ON e.id = a.employee_id
     WHERE to_char(a.work_date, 'YYYY-MM') = $1
     ORDER BY a.work_date DESC, e.name`,
    [month]
  );
  const { rows: summary } = await db.pool.query(
    `SELECT e.id, e.name, e.position,
            count(a.id)::int AS days,
            coalesce(sum(round(extract(epoch FROM (a.check_out - a.check_in)) / 3600.0, 2)), 0)::float8 AS hours,
            coalesce(sum(CASE WHEN a.note = 'تأخير' THEN 1 ELSE 0 END), 0)::int AS late_days
     FROM employees e LEFT JOIN attendance a
       ON a.employee_id = e.id AND to_char(a.work_date, 'YYYY-MM') = $1
     WHERE e.active = true
     GROUP BY e.id, e.name, e.position ORDER BY e.name`,
    [month]
  );
  const { rows: today } = await db.pool.query(
    `SELECT e.id AS employee_id, e.name, a.check_in, a.check_out
     FROM employees e LEFT JOIN attendance a ON a.employee_id = e.id AND a.work_date = current_date
     WHERE e.active = true ORDER BY e.name`
  );
  res.json({ month, rows, summary, today });
}));

const csvCell = (v) => `"${String(v == null ? '' : v).replace(/"/g, '""')}"`;
const toCsv = (rows) => '\ufeff' + rows.map((r) => r.map(csvCell).join(',')).join('\r\n');

app.get('/api/attendance/export', requireCap('users.manage'), wrap(async (req, res) => {
  const month = /^\d{4}-\d{2}$/.test(String(req.query.month || '')) ? req.query.month : new Date().toISOString().slice(0, 7);
  const { rows } = await db.pool.query(
    `SELECT a.work_date, e.name, e.position, a.check_in, a.check_out,
            round(extract(epoch FROM (a.check_out - a.check_in)) / 3600.0, 2)::float8 AS hours, a.note
     FROM attendance a JOIN employees e ON e.id = a.employee_id
     WHERE to_char(a.work_date, 'YYYY-MM') = $1 ORDER BY a.work_date DESC, e.name`,
    [month]
  );
  const out = [['التاريخ', 'الموظف', 'الوظيفة', 'الحضور', 'الانصراف', 'الساعات', 'ملاحظة']];
  for (const r of rows) {
    const t = (v) => (v ? new Date(v).toISOString().slice(11, 16) : '');
    out.push([(r.work_date instanceof Date ? r.work_date.toISOString().slice(0, 10) : String(r.work_date).slice(0, 10)), r.name, r.position || '', t(r.check_in), t(r.check_out), r.hours || 0, r.note || '']);
  }
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="attendance-${month}.csv"`);
  res.send(toCsv(out));
}));

app.get('/api/payroll/:id/export', requireCap('users.manage'), wrap(async (req, res) => {
  const { rows: runs } = await db.pool.query('SELECT * FROM payroll_runs WHERE id = $1', [req.params.id]);
  const run = runs[0];
  if (!run) return res.status(404).json({ error: 'not_found' });
  const { rows } = await db.pool.query('SELECT * FROM payroll_lines WHERE run_id = $1 ORDER BY name', [run.id]);
  const out = [['الفترة', run.period], [], ['الموظف', 'الوظيفة', 'الراتب', 'العمولة', 'إضافات', 'خصومات', 'الصافي']];
  for (const l of rows) out.push([l.name, l.position || '', l.base, l.commission, l.bonus, l.deduction, l.net]);
  out.push([]);
  out.push(['الإجمالي', '', '', '', '', '', run.total]);
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="payroll-${run.period}.csv"`);
  res.send(toCsv(out));
}));

app.post('/api/attendance/check-in', requireCap('users.manage'), wrap(async (req, res) => {
  const employeeId = num(req.body.employee_id);
  if (!employeeId) return res.status(400).json({ error: 'employee_required' });
  const { rows } = await db.pool.query(
    `INSERT INTO attendance (employee_id, work_date, check_in) VALUES ($1, current_date, now())
     ON CONFLICT (employee_id, work_date) DO UPDATE SET check_in = coalesce(attendance.check_in, now())
     RETURNING *`,
    [employeeId]
  );
  res.json({ attendance: rows[0] });
}));

app.post('/api/attendance/check-out', requireCap('users.manage'), wrap(async (req, res) => {
  const employeeId = num(req.body.employee_id);
  if (!employeeId) return res.status(400).json({ error: 'employee_required' });
  const { rows } = await db.pool.query(
    `UPDATE attendance SET check_out = now() WHERE employee_id = $1 AND work_date = current_date RETURNING *`,
    [employeeId]
  );
  if (!rows[0]) return res.status(400).json({ error: 'not_checked_in' });
  res.json({ attendance: rows[0] });
}));

app.post('/api/attendance/manual', requireCap('users.manage'), wrap(async (req, res) => {
  const employeeId = num(req.body.employee_id);
  const day = req.body.work_date || null;
  if (!employeeId || !day) return res.status(400).json({ error: 'invalid_fields' });
  const { rows } = await db.pool.query(
    `INSERT INTO attendance (employee_id, work_date, check_in, check_out, note)
     VALUES ($1, $2::date, $3::timestamptz, $4::timestamptz, $5)
     ON CONFLICT (employee_id, work_date) DO UPDATE
       SET check_in = EXCLUDED.check_in, check_out = EXCLUDED.check_out, note = EXCLUDED.note
     RETURNING *`,
    [employeeId, day, req.body.check_in || null, req.body.check_out || null, req.body.note || null]
  );
  res.json({ attendance: rows[0] });
}));

/* ---------------- supplier payments ---------------- */

app.get('/api/payables', requireCap('suppliers.read'), wrap(async (req, res) => {
  const { rows } = await db.pool.query(
    `SELECT s.id, s.name, s.phone,
       coalesce((SELECT sum(p.total - p.paid) FROM purchases p WHERE p.supplier_id = s.id AND p.status = 'received'), 0)::float8 AS due,
       (SELECT count(*)::int FROM purchases p WHERE p.supplier_id = s.id AND p.status = 'received') AS orders,
       coalesce((SELECT sum(sp.amount) FROM supplier_payments sp WHERE sp.supplier_id = s.id), 0)::float8 AS paid_total,
       (SELECT max(sp.created_at) FROM supplier_payments sp WHERE sp.supplier_id = s.id) AS last_payment
     FROM suppliers s ORDER BY due DESC, s.name`
  );
  const totals = {
    due: round2(rows.reduce((x, r) => x + r.due, 0)),
    suppliers: rows.filter((r) => r.due > 0.004).length,
    paid: round2(rows.reduce((x, r) => x + r.paid_total, 0))
  };
  res.json({ suppliers: rows, totals });
}));

app.get('/api/payables/payments', requireCap('suppliers.read'), wrap(async (req, res) => {
  const { rows } = await db.pool.query(
    `SELECT sp.*, s.name AS supplier_name, u.name AS user_name
     FROM supplier_payments sp LEFT JOIN suppliers s ON s.id = sp.supplier_id
     LEFT JOIN users u ON u.id = sp.user_id ORDER BY sp.id DESC LIMIT 100`
  );
  res.json({ payments: rows });
}));

app.post('/api/payables/:id/pay', requireCap('suppliers.write'), wrap(async (req, res) => {
  const amount = round2(num(req.body.amount));
  if (!(amount > 0)) return res.status(400).json({ error: 'amount_required' });
  const method = req.body.method === 'card' ? 'card' : 'cash';
  const client = await db.pool.connect();
  try {
    await client.query('BEGIN');
    const { rows } = await client.query('SELECT id, name FROM suppliers WHERE id = $1', [req.params.id]);
    const supplier = rows[0];
    if (!supplier) throw Object.assign(new Error('not_found'), { status: 404 });
    const due = await client.query(
      `SELECT coalesce(sum(total - paid), 0)::float8 AS due FROM purchases WHERE supplier_id = $1 AND status = 'received'`,
      [supplier.id]
    );
    const dueAmount = round2(num(due.rows[0].due));
    if (amount > dueAmount + 0.004) throw Object.assign(new Error('amount_exceeds_balance'), { status: 400 });
    // allocate the payment to the oldest unpaid purchase orders first
    let left = amount;
    const open = await client.query(
      `SELECT id, total::float8, paid::float8 FROM purchases
       WHERE supplier_id = $1 AND status = 'received' AND total - paid > 0.004
       ORDER BY created_at, id`,
      [supplier.id]
    );
    for (const po of open.rows) {
      if (left <= 0.004) break;
      const take = Math.min(left, round2(po.total - po.paid));
      await client.query('UPDATE purchases SET paid = paid + $1 WHERE id = $2', [take, po.id]);
      left = round2(left - take);
    }
    const payment = await client.query(
      'INSERT INTO supplier_payments (supplier_id, amount, method, note, user_id) VALUES ($1,$2,$3,$4,$5) RETURNING *',
      [supplier.id, amount, method, req.body.note || null, req.user.id]
    );
    await db.accounting.postJournal(client, {
      date: new Date(), memo: `سداد للمورد ${supplier.name}`, source: 'supplier_payment', ref: String(payment.rows[0].id),
      userId: req.user.id,
      lines: [
        { code: '2100', debit: amount, memo: supplier.name },
        { code: method === 'card' ? '1110' : '1100', credit: amount, memo: 'سداد مورد' }
      ]
    });
    await client.query('COMMIT');
    res.json({ payment: payment.rows[0], due: round2(dueAmount - amount) });
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}));

/* ---------------- receivables & collections ---------------- */

app.get('/api/receivables', requireCap('customers.read'), wrap(async (req, res) => {
  const { rows } = await db.pool.query(
    `SELECT c.id, c.name, c.phone, c.balance::float8,
       (SELECT count(*)::int FROM sales s WHERE s.customer_id = c.id AND s.status = 'completed') AS invoices,
       (SELECT max(p.created_at) FROM customer_payments p WHERE p.customer_id = c.id) AS last_payment,
       (SELECT coalesce(sum(p.amount),0)::float8 FROM customer_payments p WHERE p.customer_id = c.id) AS paid_total
     FROM customers c
     WHERE c.balance > 0.004
     ORDER BY c.balance DESC`
  );
  const totals = {
    due: round2(rows.reduce((x, r) => x + r.balance, 0)),
    customers: rows.length,
    paid: round2(rows.reduce((x, r) => x + r.paid_total, 0))
  };
  res.json({ customers: rows, totals });
}));

app.get('/api/receivables/payments', requireCap('customers.read'), wrap(async (req, res) => {
  const { rows } = await db.pool.query(
    `SELECT p.*, c.name AS customer_name, u.name AS user_name
     FROM customer_payments p LEFT JOIN customers c ON c.id = p.customer_id
     LEFT JOIN users u ON u.id = p.user_id
     ORDER BY p.id DESC LIMIT 100`
  );
  res.json({ payments: rows });
}));

app.post('/api/receivables/:id/pay', requireCap('customers.write'), wrap(async (req, res) => {
  const amount = round2(num(req.body.amount));
  if (!(amount > 0)) return res.status(400).json({ error: 'amount_required' });
  const method = req.body.method === 'card' ? 'card' : 'cash';
  const client = await db.pool.connect();
  try {
    await client.query('BEGIN');
    const { rows } = await client.query('SELECT id, name, balance::float8 FROM customers WHERE id = $1 FOR UPDATE', [req.params.id]);
    const customer = rows[0];
    if (!customer) throw Object.assign(new Error('not_found'), { status: 404 });
    if (amount > customer.balance + 0.004) throw Object.assign(new Error('amount_exceeds_balance'), { status: 400 });
    await client.query('UPDATE customers SET balance = balance - $1 WHERE id = $2', [amount, customer.id]);
    const payment = await client.query(
      'INSERT INTO customer_payments (customer_id, amount, method, note, user_id) VALUES ($1,$2,$3,$4,$5) RETURNING *',
      [customer.id, amount, method, req.body.note || null, req.user.id]
    );
    await db.accounting.postJournal(client, {
      date: new Date(), memo: `تحصيل من ${customer.name}`, source: 'collection', ref: String(payment.rows[0].id),
      userId: req.user.id,
      lines: [
        { code: method === 'card' ? '1110' : '1100', debit: amount, memo: 'تحصيل' },
        { code: '1200', credit: amount, memo: customer.name }
      ]
    });
    await client.query('COMMIT');
    res.json({ payment: payment.rows[0], balance: round2(customer.balance - amount) });
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}));

/* ---------------- store orders ---------------- */

app.get('/api/orders', requireCap('sales.read'), wrap(async (req, res) => {
  const params = [];
  let where = `s.channel = 'store'`;
  if (req.query.status && ['new', 'preparing', 'delivered', 'cancelled'].includes(req.query.status)) {
    params.push(req.query.status);
    where += ` AND s.fulfillment = $${params.length}`;
  }
  const { rows } = await db.pool.query(
    `SELECT s.id, s.number, s.total::float8, s.tax::float8, s.created_at, s.fulfillment, s.status,
            coalesce(nullif(s.customer_address,''), c.address) AS customer_address, s.note,
            c.name AS customer_name, c.phone AS customer_phone,
            (SELECT count(*)::int FROM sale_items si WHERE si.sale_id = s.id) AS items_count
     FROM sales s LEFT JOIN customers c ON c.id = s.customer_id
     WHERE ${where} ORDER BY s.id DESC LIMIT 100`,
    params
  );
  const counts = { new: 0, preparing: 0, delivered: 0, cancelled: 0 };
  const all = await db.pool.query(
    `SELECT fulfillment, count(*)::int AS c FROM sales WHERE channel = 'store' GROUP BY fulfillment`
  );
  all.rows.forEach((r) => { if (r.fulfillment in counts) counts[r.fulfillment] = r.c; });
  res.json({ orders: rows, counts });
}));

app.get('/api/orders/:id', requireCap('sales.read'), wrap(async (req, res) => {
  const { rows } = await db.pool.query(
    `SELECT s.*, c.name AS customer_name, c.phone AS customer_phone FROM sales s
     LEFT JOIN customers c ON c.id = s.customer_id WHERE s.id = $1 AND s.channel = 'store'`,
    [req.params.id]
  );
  if (!rows[0]) return res.status(404).json({ error: 'not_found' });
  const items = await db.pool.query('SELECT name, qty::float8, price::float8, total::float8 FROM sale_items WHERE sale_id = $1', [rows[0].id]);
  res.json({ order: rows[0], items: items.rows });
}));

app.post('/api/orders/:id/status', requireCap('sales.write'), wrap(async (req, res) => {
  const next = String(req.body.fulfillment || '');
  if (!['new', 'preparing', 'delivered', 'cancelled'].includes(next)) return res.status(400).json({ error: 'invalid_status' });
  const { rows } = await db.pool.query(
    `UPDATE sales SET fulfillment = $1 WHERE id = $2 AND channel = 'store' RETURNING id, number, fulfillment`,
    [next, req.params.id]
  );
  if (!rows[0]) return res.status(404).json({ error: 'not_found' });
  res.json({ order: rows[0] });
}));

/* ---------------- public storefront ---------------- */

async function storeProducts() {
  const { rows } = await db.pool.query(
    `SELECT p.id, p.name, p.name_en, p.price::float8, p.qty::float8, p.image_url, p.unit,
            c.name AS category
     FROM products p LEFT JOIN categories c ON c.id = p.category_id
     WHERE p.active = true AND coalesce(p.web_visible, true) = true AND p.type <> 'service'
     ORDER BY c.name NULLS LAST, p.name`
  );
  return rows;
}

app.get(['/store', '/store/:lang'], wrap(async (req, res) => {
  const lang = req.params.lang === 'en' ? 'en' : 'ar';
  const settings = await db.getSettings();
  const products = await storeProducts();
  res.type('html').send(store.page(lang, settings, products));
}));

app.get('/api/store/products', wrap(async (req, res) => {
  res.json({ products: await storeProducts() });
}));

app.post('/api/store/checkout', wrap(async (req, res) => {
  const items = Array.isArray(req.body.items) ? req.body.items.filter((i) => num(i.qty) > 0) : [];
  if (!items.length) return res.status(400).json({ error: 'items_required' });
  const customer = req.body.customer || {};
  const name = String(customer.name || '').trim().slice(0, 120);
  const phone = String(customer.phone || '').trim().slice(0, 40);
  const address = String(customer.address || '').trim().slice(0, 400);
  if (!name || !phone) return res.status(400).json({ error: 'customer_required' });
  if (!address) return res.status(400).json({ error: 'address_required' });
  const settings = await db.getSettings();
  const taxRate = num(settings.tax_rate);
  const client = await db.pool.connect();
  try {
    await client.query('BEGIN');
    const prepared = [];
    for (const it of items) {
      const qty = num(it.qty);
      if (qty <= 0) continue;
      const { rows } = await client.query('SELECT id, name, price, cost, qty FROM products WHERE id = $1 FOR UPDATE', [num(it.product_id)]);
      const p = rows[0];
      if (!p) throw Object.assign(new Error('product_not_found'), { status: 400 });
      if (num(p.qty) < qty) throw Object.assign(new Error('insufficient_stock'), { status: 400, detail: p.name });
      prepared.push({ product_id: p.id, name: p.name, qty, price: num(p.price), cost: num(p.cost), total: round2(num(p.price) * qty) });
    }
    if (!prepared.length) throw Object.assign(new Error('items_required'), { status: 400 });
    const subtotal = round2(prepared.reduce((x, it) => x + it.total, 0));
    const tax = round2(subtotal * taxRate / 100);
    const total = round2(subtotal + tax);
    const branch = await defaultBranchId();
    const existing = await client.query('SELECT id FROM customers WHERE phone = $1 ORDER BY id LIMIT 1', [phone]);
    let customerId;
    if (existing.rows[0]) {
      customerId = existing.rows[0].id;
      await client.query('UPDATE customers SET name = $1, address = coalesce(nullif($2,\'\'), address) WHERE id = $3', [name, address, customerId]);
    } else {
      const ins = await client.query('INSERT INTO customers (name, phone, address) VALUES ($1,$2,$3) RETURNING id', [name, phone, address]);
      customerId = ins.rows[0].id;
    }
    const seq = await client.query(`SELECT nextval('sale_no_seq') AS n`);
    const number = `WEB-${new Date().getFullYear().toString().slice(2)}-${String(seq.rows[0].n).padStart(5, '0')}`;
    const note = ['طلب متجر إلكتروني', customer.address ? 'العنوان: ' + customer.address : '', customer.note ? 'ملاحظات: ' + customer.note : ''].filter(Boolean).join(' — ');
    const sale = await client.query(
      `INSERT INTO sales (number, customer_id, user_id, subtotal, discount, tax, total, paid, change_due, payment_method, status, note, branch_id, shipping, channel, fulfillment, customer_address)
       VALUES ($1,$2,NULL,$3,0,$4,$5,0,0,'credit','completed',$6,$7,0,'store','new',$8) RETURNING *`,
      [number, customerId, subtotal, tax, total, note, branch, address]
    );
    let cogs = 0;
    for (const it of prepared) {
      await client.query(
        'INSERT INTO sale_items (sale_id, product_id, name, qty, price, cost, total) VALUES ($1,$2,$3,$4,$5,$6,$7)',
        [sale.rows[0].id, it.product_id, it.name, it.qty, it.price, it.cost, it.total]
      );
      cogs += it.cost * it.qty;
      await client.query('UPDATE products SET qty = qty - $1 WHERE id = $2', [it.qty, it.product_id]);
      if (branch) {
        await client.query(
          `INSERT INTO branch_stock (branch_id, product_id, qty) VALUES ($1,$2,$3)
           ON CONFLICT (branch_id, product_id) DO UPDATE SET qty = branch_stock.qty - $3`,
          [branch, it.product_id, it.qty]
        );
      }
      await client.query(
        `INSERT INTO inventory_movements (product_id, delta, type, ref, note, user_id) VALUES ($1,$2,'sale',$3,'بيع أونلاين',NULL)`,
        [it.product_id, -it.qty, number]
      );
    }
    await client.query('INSERT INTO sale_payments (sale_id, method, amount) VALUES ($1,$2,$3)', [sale.rows[0].id, 'credit', total]);
    await client.query('UPDATE customers SET balance = balance + $1 WHERE id = $2', [total, customerId]);
    await db.accounting.postJournal(client, {
      date: new Date(), memo: `طلب متجر ${number}`, source: 'sale', ref: number,
      branchId: branch, userId: null, lines: db.accounting.saleLines(sale.rows[0], cogs)
    });
    await client.query('COMMIT');
    res.json({ order: number, total, customer: name });
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}));

app.get(['/app', '/app/*'], (req, res) => {
  res.type('html').sendFile(path.join(__dirname, 'public', 'app.html'));
});

app.use('/api', (req, res) => res.status(404).json({ error: 'not_found' }));

app.use((err, req, res, next) => {
  const status = err.status || 500;
  if (status >= 500) console.error('[error]', err);
  res.status(status).json({ error: err.message || 'server_error', detail: err.detail });
});

const PORT = process.env.PORT || 3000;

process.on('unhandledRejection', (err) => {
  console.error('[unhandledRejection]', err && (err.stack || err.message || err));
});
process.on('uncaughtException', (err) => {
  console.error('[uncaughtException]', err && (err.stack || err.message || err));
});

app.get('/healthz', (req, res) => {
  const mem = process.memoryUsage();
  res.json({
    ok: true,
    uptime: Math.round(process.uptime()),
    started: new Date(Date.now() - process.uptime() * 1000).toISOString(),
    rssMb: Math.round(mem.rss / 1048576),
    heapMb: Math.round(mem.heapUsed / 1048576),
    ready: bootState.phase
  });
});

// open the port first: on a cold start the proxy answers from us instead of
// timing out while the schema is being prepared
const initOnce = async () => {
  for (let attempt = 0; attempt < 10; attempt++) {
    try {
      await db.init();
      bootState.phase = 'ready';
      return;
    } catch (err) {
      console.error('db init failed', err.message);
      await new Promise((r) => setTimeout(r, 3000));
    }
  }
  bootState.phase = 'degraded';
};

app.listen(PORT, () => console.log(`listening on ${PORT}`));
initOnce();
