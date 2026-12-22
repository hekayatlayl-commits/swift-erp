const { Pool, types } = require('pg');
const { hashPassword } = require('./auth');

// numeric -> JS number so the API never leaks strings
types.setTypeParser(1700, (v) => (v === null ? null : parseFloat(v)));
types.setTypeParser(20, (v) => (v === null ? null : parseInt(v, 10)));

const connectionString = process.env.DATABASE_URL || '';
const isLocal = /localhost|127\.0\.0\.1/.test(connectionString);
const ssl = connectionString && !isLocal ? { rejectUnauthorized: false } : false;

const { AsyncLocalStorage } = require('async_hooks');
const als = new AsyncLocalStorage();

function makePool(schema) {
  return new Pool({
    connectionString: connectionString || undefined,
    ssl,
    max: 5,
    idleTimeoutMillis: 30000,
    options: schema ? `-c search_path=${schema}` : undefined
  });
}

const pools = {
  demo: makePool(null),
  real: makePool('real')
};

// tenant-aware pool: routes to the pool of the current request tenant
const pool = {
  query: (...args) => (als.getStore() && als.getStore().pool ? als.getStore().pool : pools.demo).query(...args),
  connect: () => (als.getStore() && als.getStore().pool ? als.getStore().pool : pools.demo).connect()
};

function asTenant(tenant, fn) {
  const key = tenant === 'real' ? 'real' : 'demo';
  return als.run({ pool: pools[key], tenant: key }, fn);
}

function currentTenant() {
  const st = als.getStore();
  return st && st.tenant ? st.tenant : 'demo';
}

const SCHEMA = `
CREATE TABLE IF NOT EXISTS settings (
  key text PRIMARY KEY,
  value text
);

CREATE TABLE IF NOT EXISTS users (
  id serial PRIMARY KEY,
  name text NOT NULL,
  email text UNIQUE NOT NULL,
  pass_hash text NOT NULL,
  role text NOT NULL DEFAULT 'cashier',
  active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS categories (
  id serial PRIMARY KEY,
  name text NOT NULL,
  name_en text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS products (
  id serial PRIMARY KEY,
  sku text UNIQUE,
  barcode text,
  name text NOT NULL,
  name_en text,
  category_id integer REFERENCES categories(id) ON DELETE SET NULL,
  unit text DEFAULT 'pc',
  cost numeric(12,2) NOT NULL DEFAULT 0,
  price numeric(12,2) NOT NULL DEFAULT 0,
  qty numeric(14,3) NOT NULL DEFAULT 0,
  reorder numeric(14,3) NOT NULL DEFAULT 0,
  active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS customers (
  id serial PRIMARY KEY,
  name text NOT NULL,
  phone text,
  email text,
  address text,
  balance numeric(12,2) NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS suppliers (
  id serial PRIMARY KEY,
  name text NOT NULL,
  phone text,
  email text,
  address text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS purchases (
  id serial PRIMARY KEY,
  number text UNIQUE NOT NULL,
  supplier_id integer REFERENCES suppliers(id) ON DELETE SET NULL,
  status text NOT NULL DEFAULT 'draft',
  subtotal numeric(12,2) NOT NULL DEFAULT 0,
  tax numeric(12,2) NOT NULL DEFAULT 0,
  total numeric(12,2) NOT NULL DEFAULT 0,
  paid numeric(12,2) NOT NULL DEFAULT 0,
  note text,
  user_id integer REFERENCES users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  received_at timestamptz
);

CREATE TABLE IF NOT EXISTS purchase_items (
  id serial PRIMARY KEY,
  purchase_id integer NOT NULL REFERENCES purchases(id) ON DELETE CASCADE,
  product_id integer REFERENCES products(id) ON DELETE SET NULL,
  name text,
  qty numeric(14,3) NOT NULL DEFAULT 0,
  cost numeric(12,2) NOT NULL DEFAULT 0,
  total numeric(12,2) NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS sales (
  id serial PRIMARY KEY,
  number text UNIQUE NOT NULL,
  customer_id integer REFERENCES customers(id) ON DELETE SET NULL,
  user_id integer REFERENCES users(id) ON DELETE SET NULL,
  subtotal numeric(12,2) NOT NULL DEFAULT 0,
  discount numeric(12,2) NOT NULL DEFAULT 0,
  tax numeric(12,2) NOT NULL DEFAULT 0,
  total numeric(12,2) NOT NULL DEFAULT 0,
  paid numeric(12,2) NOT NULL DEFAULT 0,
  change_due numeric(12,2) NOT NULL DEFAULT 0,
  payment_method text NOT NULL DEFAULT 'cash',
  status text NOT NULL DEFAULT 'completed',
  note text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS sale_items (
  id serial PRIMARY KEY,
  sale_id integer NOT NULL REFERENCES sales(id) ON DELETE CASCADE,
  product_id integer REFERENCES products(id) ON DELETE SET NULL,
  name text,
  qty numeric(14,3) NOT NULL DEFAULT 0,
  price numeric(12,2) NOT NULL DEFAULT 0,
  cost numeric(12,2) NOT NULL DEFAULT 0,
  total numeric(12,2) NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS inventory_movements (
  id serial PRIMARY KEY,
  product_id integer REFERENCES products(id) ON DELETE CASCADE,
  delta numeric(14,3) NOT NULL DEFAULT 0,
  type text NOT NULL,
  ref text,
  note text,
  user_id integer REFERENCES users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS leads (
  id serial PRIMARY KEY,
  name text,
  phone text,
  email text,
  business text,
  message text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS sales_created_idx ON sales (created_at DESC);
CREATE INDEX IF NOT EXISTS sale_items_sale_idx ON sale_items (sale_id);
CREATE INDEX IF NOT EXISTS products_name_idx ON products (lower(name));
CREATE SEQUENCE IF NOT EXISTS sale_no_seq;
CREATE SEQUENCE IF NOT EXISTS purchase_no_seq;
`;

const DEFAULT_SETTINGS = {
  brand_name: process.env.BRAND_NAME || 'Swift',
  brand_name_ar: process.env.BRAND_NAME_AR || process.env.BRAND_NAME || 'Swift',
  brand_tagline_ar: 'نظام إدارة الأعمال السحابي',
  brand_tagline_en: 'Cloud business management',
  currency: 'EGP',
  currency_symbol: 'ج.م',
  tax_rate: '14',
  support_phone: '+20 100 000 0000',
  support_email: 'hello@example.com',
  address_ar: 'الإسكندرية، مصر',
  address_en: 'Alexandria, Egypt',
  receipt_footer_ar: 'شكرًا لتعاملكم معنا',
  receipt_footer_en: 'Thank you for your business',
  tax_number: '',
  logo_text: '',
  approval_threshold: '5000'
};

async function ensureSettings(client) {
  for (const [key, value] of Object.entries(DEFAULT_SETTINGS)) {
    await client.query('INSERT INTO settings (key, value) VALUES ($1, $2) ON CONFLICT (key) DO NOTHING', [key, value]);
  }
}

const SEED_PRODUCTS = [
  ['SKU-1001', 'دفتر سلك A4', 'A4 Spiral Notebook', 'Stationery', 45, 28, 60, 10],
  ['SKU-1002', 'قلم جاف أزرق', 'Blue Ballpoint Pen', 'Stationery', 8, 4.5, 240, 40],
  ['SKU-1003', 'حبر طابعة أسود', 'Black Printer Ink', 'Paper & Ink', 320, 240, 12, 4],
  ['SKU-1004', 'ورق تصوير A4 (500)', 'A4 Copy Paper 500', 'Paper & Ink', 210, 165, 30, 8],
  ['SKU-1005', 'مشبك ورق كبير', 'Large Paper Clips', 'Stationery', 15, 8, 85, 20],
  ['SKU-1006', 'آلة حاسبة علمية', 'Scientific Calculator', 'Electronics', 285, 205, 9, 3],
  ['SKU-1007', 'فلاشة 32 جيجا', 'USB Flash 32GB', 'Electronics', 190, 130, 22, 5],
  ['SKU-1008', 'ماوس لاسلكي', 'Wireless Mouse', 'Electronics', 260, 175, 14, 4],
  ['SKU-1009', 'كابل شاحن Type-C', 'Type-C Charging Cable', 'Electronics', 120, 70, 40, 10],
  ['SKU-1010', 'ملف بلاستيك', 'Plastic File Folder', 'Stationery', 12, 6, 150, 30],
  ['SKU-1011', 'شريط لاصق', 'Adhesive Tape', 'Stationery', 18, 9, 70, 15],
  ['SKU-1012', 'قميص قطني', 'Cotton T-Shirt', 'Clothing', 350, 210, 18, 6]
];

const DEMO_SALES_SQL = `
DO $$
DECLARE
  d int; k int; sid int; p1 record; p2 record;
  sub numeric; tx numeric; tot numeric; inv text; cashier int; cust int; meth text;
BEGIN
  SELECT id INTO cashier FROM users ORDER BY id LIMIT 1;
  SELECT id INTO cust FROM customers ORDER BY id LIMIT 1;
  FOR d IN 0..6 LOOP
    FOR k IN 0..1 LOOP
      SELECT id, name, price, cost INTO p1 FROM products ORDER BY id OFFSET ((d * 2 + k) % 12) LIMIT 1;
      SELECT id, name, price, cost INTO p2 FROM products ORDER BY id OFFSET ((d * 2 + k + 3) % 12) LIMIT 1;
      sub := round(p1.price * 2 + p2.price, 2);
      tx := round(sub * 0.14, 2);
      tot := sub + tx;
      meth := CASE WHEN (d + k) % 3 = 0 THEN 'cash' WHEN (d + k) % 3 = 1 THEN 'card' ELSE 'cash' END;
      inv := 'INV-' || to_char(now(), 'YY') || '-' || lpad(nextval('sale_no_seq')::text, 5, '0');
      INSERT INTO sales (number, customer_id, user_id, subtotal, discount, tax, total, paid, change_due, payment_method, status, created_at)
      VALUES (inv, cust, cashier, sub, 0, tx, tot, tot, 0, meth, 'completed', now() - (d || ' days')::interval - (k || ' hours')::interval)
      RETURNING id INTO sid;
      INSERT INTO sale_items (sale_id, product_id, name, qty, price, cost, total) VALUES
        (sid, p1.id, p1.name, 2, p1.price, p1.cost, p1.price * 2),
        (sid, p2.id, p2.name, 1, p2.price, p2.cost, p2.price);
      UPDATE products SET qty = qty - 2 WHERE id = p1.id;
      UPDATE products SET qty = qty - 1 WHERE id = p2.id;
      INSERT INTO inventory_movements (product_id, delta, type, ref, note, user_id) VALUES
        (p1.id, -2, 'sale', inv, 'بيع', cashier),
        (p2.id, -1, 'sale', inv, 'بيع', cashier);
    END LOOP;
  END LOOP;
END $$;
`;

async function seed(client) {
  const { rows: userRows } = await client.query('SELECT count(*)::int AS c FROM users');
  if (userRows[0].c === 0) {
    await client.query(
      `INSERT INTO users (name, email, pass_hash, role) VALUES
        ($1,$2,$3,'admin'), ($4,$5,$6,'cashier')`,
      ['Owner', 'admin@swift.app', hashPassword('admin1234'), 'Cashier Demo', 'cashier@swift.app', hashPassword('cashier1234')]
    );
  }

  const { rows: catRows } = await client.query('SELECT count(*)::int AS c FROM categories');
  if (catRows[0].c === 0) {
    await client.query(
      `INSERT INTO categories (name, name_en) VALUES
        ('قرطاسية','Stationery'), ('ورق وأحبار','Paper & Ink'), ('إلكترونيات','Electronics'), ('ملابس','Clothing')`
    );
  }

  const { rows: prodRows } = await client.query('SELECT count(*)::int AS c FROM products');
  if (prodRows[0].c === 0) {
    const { rows: cats } = await client.query('SELECT id, name_en FROM categories');
    const byName = {};
    for (const c of cats) byName[c.name_en] = c.id;
    const values = [];
    const params = [];
    SEED_PRODUCTS.forEach(([sku, name, nameEn, catKey, price, cost, qty, reorder], i) => {
      const base = i * 8;
      values.push(`($${base + 1},$${base + 2},$${base + 3},$${base + 4},$${base + 5},$${base + 6},$${base + 7},$${base + 8})`);
      params.push(sku, String(1000000 + Math.floor(Math.random() * 8999999)), name, nameEn, byName[catKey] || null, price, cost, qty, reorder);
    });
    // 9 params per row, placeholder groups of 8 above -> fix by using 9 placeholders
    const rows = SEED_PRODUCTS.map(([sku, name, nameEn, catKey, price, cost, qty, reorder], i) => {
      const b = i * 9;
      return `($${b + 1},$${b + 2},$${b + 3},$${b + 4},$${b + 5},$${b + 6},$${b + 7},$${b + 8},$${b + 9})`;
    });
    const all = [];
    SEED_PRODUCTS.forEach(([sku, name, nameEn, catKey, price, cost, qty, reorder]) => {
      all.push(sku, String(1000000 + Math.floor(Math.random() * 8999999)), name, nameEn, byName[catKey] || null, price, cost, qty, reorder);
    });
    await client.query(
      `INSERT INTO products (sku, barcode, name, name_en, category_id, price, cost, qty, reorder) VALUES ${rows.join(',')}`,
      all
    );
    await client.query(
      `INSERT INTO inventory_movements (product_id, delta, type, ref, note)
       SELECT id, qty, 'opening', 'seed', 'رصيد افتتاحي' FROM products`
    );
  }

  const { rows: custRows } = await client.query('SELECT count(*)::int AS c FROM customers');
  if (custRows[0].c === 0) {
    await client.query(
      `INSERT INTO customers (name, phone, email, address) VALUES
        ('عميل نقدي','','',''),
        ('مؤسسة النور','01001234567','noor@example.com','سموحة، الإسكندرية'),
        ('شركة الأمل','01112223334','amal@example.com','العجمي، الإسكندرية')`
    );
  }

  const { rows: supRows } = await client.query('SELECT count(*)::int AS c FROM suppliers');
  if (supRows[0].c === 0) {
    await client.query(
      `INSERT INTO suppliers (name, phone, email, address) VALUES
        ('مورد القرطاسية الرئيسي','01099887766','supply@example.com','القاهرة'),
        ('شركة التقنية للتوزيع','01233445566','tech@example.com','الجيزة')`
    );
  }

  const { rows: saleRows } = await client.query('SELECT count(*)::int AS c FROM sales');
  if (saleRows[0].c === 0) {
    await client.query(DEMO_SALES_SQL);
  }
}

const SCHEMA_V2 = `
CREATE TABLE IF NOT EXISTS branches (
  id serial PRIMARY KEY,
  name text NOT NULL,
  name_en text,
  address text,
  is_default boolean NOT NULL DEFAULT false,
  active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS branch_stock (
  id serial PRIMARY KEY,
  branch_id integer NOT NULL REFERENCES branches(id) ON DELETE CASCADE,
  product_id integer NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  qty numeric(14,3) NOT NULL DEFAULT 0,
  UNIQUE (branch_id, product_id)
);

CREATE TABLE IF NOT EXISTS stock_transfers (
  id serial PRIMARY KEY,
  number text UNIQUE NOT NULL,
  from_branch integer REFERENCES branches(id) ON DELETE SET NULL,
  to_branch integer REFERENCES branches(id) ON DELETE SET NULL,
  note text,
  user_id integer REFERENCES users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS stock_transfer_items (
  id serial PRIMARY KEY,
  transfer_id integer NOT NULL REFERENCES stock_transfers(id) ON DELETE CASCADE,
  product_id integer REFERENCES products(id) ON DELETE SET NULL,
  name text,
  qty numeric(14,3) NOT NULL DEFAULT 0
);

ALTER TABLE users ADD COLUMN IF NOT EXISTS branch_id integer REFERENCES branches(id) ON DELETE SET NULL;

ALTER TABLE suppliers ADD COLUMN IF NOT EXISTS code text;
ALTER TABLE suppliers ADD COLUMN IF NOT EXISTS contact_name text;
ALTER TABLE suppliers ADD COLUMN IF NOT EXISTS payment_terms_days integer NOT NULL DEFAULT 0;
ALTER TABLE suppliers ADD COLUMN IF NOT EXISTS credit_limit numeric(12,2) NOT NULL DEFAULT 0;
ALTER TABLE suppliers ADD COLUMN IF NOT EXISTS opening_balance numeric(12,2) NOT NULL DEFAULT 0;
ALTER TABLE suppliers ADD COLUMN IF NOT EXISTS notes text;

ALTER TABLE expenses ADD COLUMN IF NOT EXISTS account text;
ALTER TABLE expenses ADD COLUMN IF NOT EXISTS reference text;
ALTER TABLE expenses ADD COLUMN IF NOT EXISTS attachment_url text;
ALTER TABLE expenses ADD COLUMN IF NOT EXISTS status text NOT NULL DEFAULT 'approved';
ALTER TABLE expenses ADD COLUMN IF NOT EXISTS approved_by integer REFERENCES users(id) ON DELETE SET NULL;
ALTER TABLE expenses ADD COLUMN IF NOT EXISTS approved_at timestamptz;

CREATE TABLE IF NOT EXISTS expense_categories (
  id serial PRIMARY KEY,
  name text UNIQUE NOT NULL
);

CREATE TABLE IF NOT EXISTS price_groups (
  id serial PRIMARY KEY,
  name text NOT NULL,
  discount_percent numeric(6,2) NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE customers ADD COLUMN IF NOT EXISTS group_id integer REFERENCES price_groups(id) ON DELETE SET NULL;

CREATE TABLE IF NOT EXISTS sale_payments (
  id serial PRIMARY KEY,
  sale_id integer NOT NULL REFERENCES sales(id) ON DELETE CASCADE,
  method text NOT NULL,
  amount numeric(12,2) NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS shifts (
  id serial PRIMARY KEY,
  branch_id integer REFERENCES branches(id) ON DELETE SET NULL,
  user_id integer REFERENCES users(id) ON DELETE SET NULL,
  opening_cash numeric(12,2) NOT NULL DEFAULT 0,
  closing_cash numeric(12,2),
  status text NOT NULL DEFAULT 'open',
  opened_at timestamptz NOT NULL DEFAULT now(),
  closed_at timestamptz
);

CREATE TABLE IF NOT EXISTS expenses (
  id serial PRIMARY KEY,
  spent_on date NOT NULL DEFAULT current_date,
  category text,
  description text,
  amount numeric(12,2) NOT NULL DEFAULT 0,
  method text NOT NULL DEFAULT 'cash',
  user_id integer REFERENCES users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE sales ADD COLUMN IF NOT EXISTS branch_id integer REFERENCES branches(id) ON DELETE SET NULL;
ALTER TABLE sales ADD COLUMN IF NOT EXISTS shipping numeric(12,2) NOT NULL DEFAULT 0;
ALTER TABLE products ADD COLUMN IF NOT EXISTS image_url text;
ALTER TABLE products ADD COLUMN IF NOT EXISTS type text NOT NULL DEFAULT 'stock';
ALTER TABLE products ADD COLUMN IF NOT EXISTS description text;
ALTER TABLE products ADD COLUMN IF NOT EXISTS web_visible boolean NOT NULL DEFAULT true;
ALTER TABLE products ADD COLUMN IF NOT EXISTS price_group_id integer;
ALTER TABLE purchases ADD COLUMN IF NOT EXISTS branch_id integer REFERENCES branches(id) ON DELETE SET NULL;
ALTER TABLE expenses ADD COLUMN IF NOT EXISTS branch_id integer REFERENCES branches(id) ON DELETE SET NULL;
CREATE SEQUENCE IF NOT EXISTS transfer_no_seq;
CREATE INDEX IF NOT EXISTS expenses_date_idx ON expenses (spent_on DESC);
CREATE INDEX IF NOT EXISTS branch_stock_branch_idx ON branch_stock (branch_id);
`;

async function seedBranches(client) {
  const { rows } = await client.query('SELECT count(*)::int AS c FROM branches');
  if (rows[0].c === 0) {
    await client.query(
      `INSERT INTO branches (name, name_en, address, is_default) VALUES
        ('الفرع الرئيسي','Main branch','سموحة، الإسكندرية', true),
        ('فرع سيدي جابر','Sidi Gaber branch','سيدي جابر، الإسكندرية', false)`
    );
  }
  const { rows: br } = await client.query('SELECT id FROM branches ORDER BY id LIMIT 1');
  const def = br[0] ? br[0].id : null;
  if (!def) return;
  const { rows: bs } = await client.query('SELECT count(*)::int AS c FROM branch_stock');
  if (bs[0].c === 0) {
    await client.query(
      `INSERT INTO branch_stock (branch_id, product_id, qty)
       SELECT $1, id, qty FROM products
       ON CONFLICT (branch_id, product_id) DO NOTHING`,
      [def]
    );
  }
  await client.query('UPDATE sales SET branch_id = $1 WHERE branch_id IS NULL', [def]);
  await client.query('UPDATE purchases SET branch_id = $1 WHERE branch_id IS NULL', [def]);
  await client.query('UPDATE expenses SET branch_id = $1 WHERE branch_id IS NULL', [def]);
}

async function buildSchema(targetPool, schemaName, withDemoData) {
  const client = await targetPool.connect();
  try {
    if (schemaName) await client.query(`CREATE SCHEMA IF NOT EXISTS ${schemaName}`);
    await client.query(SCHEMA);
    await client.query(SCHEMA_V2);
    await ensureSettings(client);
    if (withDemoData) {
      await client.query('BEGIN');
      await seed(client);
      await seedBranches(client);
      await client.query('COMMIT');
    } else {
      // a real company starts empty, with a single default branch only
      const br = await client.query('SELECT count(*)::int AS c FROM branches');
      if (br.rows[0].c === 0) {
        await client.query(`INSERT INTO branches (name, name_en, is_default) VALUES ('الفرع الرئيسي','Main branch', true)`);
      }
    }
  } catch (err) {
    await client.query('ROLLBACK').catch(() => {});
    throw err;
  } finally {
    client.release();
  }
}

async function ensureRealOwner(targetPool) {
  const email = (process.env.REAL_ADMIN_EMAIL || 'owner@swift.app').trim().toLowerCase();
  const password = process.env.REAL_ADMIN_PASSWORD || '';
  const client = await targetPool.connect();
  try {
    const { rows } = await client.query('SELECT id FROM users WHERE lower(email) = $1', [email]);
    if (rows[0]) {
      if (password) {
        await client.query('UPDATE users SET pass_hash = $1, role = $2, active = true WHERE id = $3', [hashPassword(password), 'admin', rows[0].id]);
      }
      return;
    }
    if (!password) return;
    await client.query(
      'INSERT INTO users (name, email, pass_hash, role) VALUES ($1,$2,$3,$4)',
      ['Owner', email, hashPassword(password), 'admin']
    );
  } finally {
    client.release();
  }
}

async function resetDemo() {
  const client = await pools.demo.connect();
  try {
    await client.query('BEGIN');
    await client.query(`TRUNCATE TABLE sale_items, sales, purchase_items, purchases, inventory_movements,
      stock_transfer_items, stock_transfers, expenses, shifts, branch_stock, products, categories,
      customers, suppliers, price_groups RESTART IDENTITY CASCADE`);
    await client.query('ALTER SEQUENCE IF EXISTS sale_no_seq RESTART WITH 1');
    await client.query('ALTER SEQUENCE IF EXISTS purchase_no_seq RESTART WITH 1');
    await client.query('ALTER SEQUENCE IF EXISTS transfer_no_seq RESTART WITH 1');
    await seed(client);
    await seedBranches(client);
    await client.query('COMMIT');
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}

let ready = null;
async function init() {
  if (ready) return ready;
  ready = (async () => {
    if (!connectionString) {
      throw new Error('DATABASE_URL is not set');
    }
    await buildSchema(pools.demo, null, true);
    await buildSchema(pools.real, 'real', false);
    await ensureRealOwner(pools.real);
    for (const key of ['demo', 'real']) {
      await pools[key].query(
        `INSERT INTO sale_payments (sale_id, method, amount)
         SELECT s.id, CASE WHEN s.payment_method = 'credit' THEN 'credit' ELSE s.payment_method END, s.paid
         FROM sales s
         WHERE NOT EXISTS (SELECT 1 FROM sale_payments sp WHERE sp.sale_id = s.id)`
      ).catch(() => {});
    }
    return true;
  })();
  return ready;
}

async function getSettings() {
  const { rows } = await pool.query('SELECT key, value FROM settings');
  const out = { ...DEFAULT_SETTINGS };
  for (const r of rows) out[r.key] = r.value;
  return out;
}

async function setSettings(patch) {
  for (const [key, value] of Object.entries(patch)) {
    if (!(key in DEFAULT_SETTINGS)) continue;
    await pool.query('INSERT INTO settings (key, value) VALUES ($1,$2) ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value', [key, String(value ?? '')]);
  }
}

module.exports = { pool, pools, als, asTenant, currentTenant, init, resetDemo, getSettings, setSettings, DEFAULT_SETTINGS };
