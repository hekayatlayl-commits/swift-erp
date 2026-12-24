const { Pool, types } = require('pg');
const { hashPassword } = require('./auth');
const accounting = require('./accounting');

// numeric -> JS number so the API never leaks strings
types.setTypeParser(1700, (v) => (v === null ? null : parseFloat(v)));
types.setTypeParser(20, (v) => (v === null ? null : parseInt(v, 10)));

const connectionString = process.env.DATABASE_URL || '';
const isLocal = /localhost|127\.0\.0\.1/.test(connectionString);
const ssl = connectionString && !isLocal ? { rejectUnauthorized: false } : false;

const { AsyncLocalStorage } = require('async_hooks');
const als = new AsyncLocalStorage();

function makePool(schema) {
  const created = new Pool({
    connectionString: connectionString || undefined,
    ssl,
    max: schema ? 3 : 6,
    idleTimeoutMillis: 20000,
    connectionTimeoutMillis: 15000,
    keepAlive: true,
    options: schema ? `-c search_path=${schema}` : undefined
  });
  // Neon drops idle connections when the compute suspends; an unhandled pool
  // 'error' event would take the whole process down, so swallow and log it.
  created.on('error', (err) => {
    console.error('[pg pool]', schema || 'public', err && err.message);
  });
  return created;
}

const pools = {
  demo: makePool(null),
  real: makePool('real')
};

// self-serve tenants live in their own schema; pools are created on first use
const tenantPools = new Map();
function getPool(slug) {
  if (!slug || slug === 'demo') return pools.demo;
  if (slug === 'real') return pools.real;
  if (!/^[a-z][a-z0-9_]{2,40}$/.test(slug)) return pools.demo;
  if (tenantPools.has(slug)) return tenantPools.get(slug);
  const created = makePool(slug);
  tenantPools.set(slug, created);
  return created;
}

// tenant-aware pool: routes to the pool of the current request tenant
const pool = {
  query: (...args) => (als.getStore() && als.getStore().pool ? als.getStore().pool : pools.demo).query(...args),
  connect: () => (als.getStore() && als.getStore().pool ? als.getStore().pool : pools.demo).connect()
};

function asTenant(tenant, fn) {
  const key = tenant && tenant !== 'real' && tenant !== 'demo' ? String(tenant) : (tenant === 'real' ? 'real' : 'demo');
  return als.run({ pool: getPool(key), tenant: key }, fn);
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

const DEMO_CATEGORIES = [
  ['مشروبات', 'Drinks'],
  ['مخبوزات', 'Bakery'],
  ['قرطاسية', 'Stationery'],
  ['إلكترونيات', 'Electronics'],
  ['مستلزمات مكتبية', 'Office Supplies'],
  ['نظافة', 'Cleaning']
];

// name, name_en, category index, price, cost, qty, reorder, unit
const DEMO_PRODUCTS = [
  ['قهوة تركي', 'Turkish Coffee', 0, 43, 18, 168, 25, 'cup'],
  ['قهوة فرنساوي', 'French Coffee', 0, 49, 20, 154, 25, 'cup'],
  ['إسبريسو سنجل', 'Single Espresso', 0, 37, 14, 196, 30, 'cup'],
  ['إسبريسو دوبل', 'Double Espresso', 0, 49, 19, 182, 30, 'cup'],
  ['كابتشينو', 'Cappuccino', 0, 67, 26, 133, 20, 'cup'],
  ['لاتيه', 'Latte', 0, 73, 29, 126, 20, 'cup'],
  ['شاي فتلة', 'Tea Bag', 0, 24, 7, 280, 40, 'cup'],
  ['شاي أخضر', 'Green Tea', 0, 31, 10, 210, 30, 'cup'],
  ['عصير مانجو', 'Mango Juice', 0, 55, 22, 112, 18, 'glass'],
  ['عصير برتقال', 'Orange Juice', 0, 55, 21, 119, 18, 'glass'],
  ['مياه معدنية 600 مل', 'Mineral Water 600ml', 0, 12, 4.5, 420, 60, 'btl'],
  ['مياه غازية', 'Soda', 0, 22, 9, 224, 40, 'can'],
  ['نسكافيه', 'Nescafe', 0, 37, 15, 182, 25, 'cup'],
  ['موكا بارد', 'Iced Mocha', 0, 79, 30, 84, 15, 'glass'],
  ['كرواسون بالزبدة', 'Butter Croissant', 1, 43, 17, 98, 15, 'pc'],
  ['كرواسون شوكولاتة', 'Chocolate Croissant', 1, 49, 20, 91, 15, 'pc'],
  ['كيك شوكولاتة', 'Chocolate Cake', 1, 67, 28, 63, 12, 'slice'],
  ['تشيز كيك', 'Cheesecake', 1, 73, 30, 56, 10, 'slice'],
  ['بسكويت شوفان', 'Oat Cookie', 1, 24, 9, 168, 25, 'pc'],
  ['توست أبيض', 'White Toast', 1, 37, 14, 77, 12, 'loaf'],
  ['فطيرة جبن', 'Cheese Pie', 1, 31, 11, 112, 20, 'pc'],
  ['دونات', 'Donut', 1, 27, 10, 133, 20, 'pc'],
  ['ماكرون (٦ حبات)', 'Macaron Box 6', 1, 110, 48, 45, 8, 'box'],
  ['بريوش', 'Brioche', 1, 55, 22, 49, 10, 'pc'],
  ['سينامون رول', 'Cinnamon Roll', 1, 46, 18, 70, 12, 'pc'],
  ['دفتر سلك A4', 'A4 Spiral Notebook', 2, 55, 28, 84, 10, 'pc'],
  ['قلم جاف أزرق', 'Blue Ballpoint Pen', 2, 10, 4.5, 336, 40, 'pc'],
  ['قلم رصاص HB', 'HB Pencil', 2, 7, 3, 280, 40, 'pc'],
  ['أستيكة', 'Eraser', 2, 6, 2, 252, 30, 'pc'],
  ['براية', 'Sharpener', 2, 9, 3, 210, 30, 'pc'],
  ['مسطرة ٣٠ سم', 'Ruler 30cm', 2, 18, 7, 126, 20, 'pc'],
  ['هايلايتر أصفر', 'Yellow Highlighter', 2, 22, 9, 140, 20, 'pc'],
  ['قلم ماركر', 'Marker Pen', 2, 24, 10, 119, 20, 'pc'],
  ['ملف بلاستيك', 'Plastic File Folder', 2, 15, 6, 210, 30, 'pc'],
  ['مشبك ورق كبير', 'Large Paper Clips', 2, 18, 8, 119, 20, 'box'],
  ['دباسة', 'Stapler', 2, 67, 32, 56, 10, 'pc'],
  ['دبابيس دباسة', 'Staples', 2, 12, 5, 168, 25, 'box'],
  ['دفتر ملاحظات صغير', 'Pocket Notepad', 2, 27, 11, 154, 25, 'pc'],
  ['فلاشة ٣٢ جيجا', 'USB Flash 32GB', 3, 232, 130, 45, 5, 'pc'],
  ['ماوس لاسلكي', 'Wireless Mouse', 3, 317, 175, 45, 4, 'pc'],
  ['كيبورد عربي', 'Arabic Keyboard', 3, 415, 240, 45, 3, 'pc'],
  ['كابل Type-C', 'Type-C Cable', 3, 146, 70, 56, 10, 'pc'],
  ['شاحن ٢٠ وات', 'Charger 20W', 3, 293, 160, 45, 5, 'pc'],
  ['سماعة بلوتوث', 'Bluetooth Earphones', 3, 586, 330, 45, 3, 'pc'],
  ['باور بانك ١٠٠٠٠', 'Power Bank 10000', 3, 634, 380, 45, 3, 'pc'],
  ['ويب كام HD', 'HD Webcam', 3, 525, 300, 45, 2, 'pc'],
  ['حبر طابعة أسود', 'Black Printer Ink', 3, 390, 240, 45, 4, 'pc'],
  ['ورق تصوير A4 (٥٠٠)', 'A4 Copy Paper 500', 3, 256, 165, 45, 8, 'pack'],
  ['آلة حاسبة علمية', 'Scientific Calculator', 4, 348, 205, 45, 3, 'pc'],
  ['حامل أقلام', 'Pen Holder', 4, 79, 35, 56, 10, 'pc'],
  ['سبورة صغيرة', 'Small Whiteboard', 4, 220, 115, 45, 4, 'pc'],
  ['مكبس ورق', 'Paper Punch', 4, 116, 58, 45, 6, 'pc'],
  ['ظرف A4 (٥٠)', 'A4 Envelopes 50', 4, 55, 24, 84, 15, 'pack'],
  ['ملصقات لاصقة', 'Sticky Labels', 4, 31, 12, 126, 20, 'pack'],
  ['شريط لاصق', 'Adhesive Tape', 4, 22, 9, 98, 15, 'pc'],
  ['مقص', 'Scissors', 4, 49, 22, 77, 12, 'pc'],
  ['كاتر', 'Cutter', 4, 37, 15, 91, 15, 'pc'],
  ['حافظة شهادات', 'Certificate Holder', 4, 61, 27, 49, 10, 'pc'],
  ['فايل أرشيف', 'Archive Box File', 4, 85, 40, 45, 8, 'pc'],
  ['مناديل ورق', 'Paper Tissues', 5, 31, 12, 196, 30, 'pack'],
  ['معقم يدين', 'Hand Sanitizer', 5, 43, 18, 126, 20, 'btl'],
  ['صابون سائل', 'Liquid Soap', 5, 51, 22, 105, 18, 'btl'],
  ['كلور', 'Bleach', 5, 34, 14, 84, 15, 'btl'],
  ['ممسحة أرضية', 'Floor Mop', 5, 159, 85, 45, 5, 'pc'],
  ['مسحوق غسيل', 'Washing Powder', 5, 116, 62, 49, 10, 'pack'],
  ['أكياس قمامة', 'Trash Bags', 5, 39, 16, 112, 20, 'pack'],
  ['معطر جو', 'Air Freshener', 5, 55, 25, 70, 12, 'pc'],
  ['إسفنجة', 'Sponge', 5, 15, 5, 140, 25, 'pc'],
  ['قفازات تنظيف', 'Cleaning Gloves', 5, 24, 10, 98, 18, 'pair'],
  ['منظف زجاج', 'Glass Cleaner', 5, 67, 32, 56, 10, 'btl'],
  ['مزيل دهون', 'Degreaser', 5, 79, 38, 45, 8, 'btl']
];

const DEMO_SUPPLIERS = [
  ['مورد القرطاسية الرئيسي', 'SUP-001', 'أحمد سمير', '01099887766', 'supply@example.com', 'القاهرة', 30, 20000, 3400],
  ['شركة التقنية للتوزيع', 'SUP-002', 'منى عبد الله', '01233445566', 'tech@example.com', 'الجيزة', 15, 15000, 0],
  ['مخبز الشرق', 'SUP-003', 'حسام فتحي', '01055667788', 'bakery@example.com', 'سموحة، الإسكندرية', 7, 8000, 1250],
  ['بن التحرير', 'SUP-004', 'سارة منير', '01144556677', 'coffee@example.com', 'العتبة، القاهرة', 30, 12000, 0],
  ['شركة النظافة الحديثة', 'SUP-005', 'كريم عادل', '01011223344', 'clean@example.com', 'المنصورة', 45, 6000, 780]
];

const DEMO_CUSTOMERS = [
  ['مؤسسة النور', '01001234567', 'noor@example.com', 'سموحة، الإسكندرية'],
  ['شركة الأمل', '01112223334', 'amal@example.com', 'العجمي، الإسكندرية'],
  ['مكتب البدر للمحاسبة', '01222334455', 'badr@example.com', 'المنشية، الإسكندرية'],
  ['كافيه الجراج', '01033445566', 'garage@example.com', 'سيدي جابر، الإسكندرية'],
  ['مدرسة النيل الدولية', '01144556677', 'nile@example.com', 'الشاطبي، الإسكندرية'],
  ['مستشفى السلام', '01255667788', 'salam@example.com', 'المعمورة، الإسكندرية'],
  ['مركز الثقة للتدريب', '01066778899', 'trust@example.com', 'مصطفى كامل، الإسكندرية'],
  ['شركة دلتا للتوزيع', '01177889900', 'delta@example.com', 'المحطة، الإسكندرية'],
  ['مطعم بيت الست', '01288990011', 'beitalsett@example.com', 'الأزاريطة، الإسكندرية'],
  ['عميل نقدي', '', '', '']
];

function rng(seed) {
  let x = seed;
  return () => { x = (x * 1103515245 + 12345) % 2147483648; return x / 2147483648; };
}

async function insertRows(client, table, cols, rows) {
  if (!rows.length) return [];
  const out = [];
  for (let i = 0; i < rows.length; i += 200) {
    const chunk = rows.slice(i, i + 200);
    const params = [];
    const tuples = chunk.map((row) => `(${row.map((v) => { params.push(v); return `$${params.length}`; }).join(',')})`);
    const res = await client.query(`INSERT INTO ${table} (${cols.join(',')}) VALUES ${tuples.join(',')} RETURNING id`, params);
    out.push(...res.rows.map((r) => r.id));
  }
  return out;
}

async function seed(client) {
  const { rows: brRows } = await client.query('SELECT count(*)::int AS c FROM branches');
  if (brRows[0].c === 0) {
    await client.query(
      `INSERT INTO branches (name, name_en, address, is_default) VALUES
        ('الفرع الرئيسي','Main branch','سموحة، الإسكندرية', true),
        ('فرع سيدي جابر','Sidi Gaber branch','سيدي جابر، الإسكندرية', false)`
    );
  }
  const { rows: branches } = await client.query('SELECT id, name FROM branches ORDER BY is_default DESC, id');
  const mainBranch = branches[0].id;
  const secondBranch = (branches[1] || branches[0]).id;

  const { rows: userRows } = await client.query('SELECT count(*)::int AS c FROM users');
  if (userRows[0].c === 0) {
    await client.query(
      `INSERT INTO users (name, email, pass_hash, role, branch_id) VALUES
        ($1,$2,$3,'admin',$7), ($4,$5,$6,'cashier',$8), ('محمد صالح','manager@swift.app',$3,'manager',$7)`,
      ['Owner', 'admin@swift.app', hashPassword('admin1234'), 'Cashier Demo', 'cashier@swift.app',
        hashPassword('cashier1234'), mainBranch, secondBranch]
    );
  }
  const { rows: users } = await client.query('SELECT id, role, branch_id FROM users ORDER BY id');
  const admin = users.find((u) => u.role === 'admin') || users[0];
  const cashiers = users.filter((u) => u.role === 'cashier');
  const cashierMain = (cashiers.find((c) => c.branch_id === mainBranch) || cashiers[0] || admin).id;
  const cashierSecond = (cashiers.find((c) => c.branch_id === secondBranch) || cashiers[0] || admin).id;

  const { rows: catRows } = await client.query('SELECT count(*)::int AS c FROM categories');
  if (catRows[0].c === 0) {
    await client.query(
      `INSERT INTO categories (name, name_en) VALUES ${DEMO_CATEGORIES.map((c, i) => `($${i * 2 + 1},$${i * 2 + 2})`).join(',')}`,
      DEMO_CATEGORIES.flat()
    );
  }
  const { rows: cats } = await client.query('SELECT id FROM categories ORDER BY id');
  const catIds = cats.map((c) => c.id);

  const { rows: prodRows } = await client.query('SELECT count(*)::int AS c FROM products');
  let productIds = [];
  if (prodRows[0].c === 0) {
    const rows = DEMO_PRODUCTS.map((p, i) => {
      const [name, nameEn, catIdx, price, cost, qty, reorder, unit] = p;
      const sku = `SKU-${1001 + i}`;
      const barcode = String(6220000000000 + i * 137);
      const image = `https://picsum.photos/seed/${sku}/300/300`;
      return [sku, barcode, name, nameEn, catIds[catIdx] || null, unit, cost, price, qty, reorder,
        image, 'stock', `${name} — ${nameEn}. صنف متاح للبيع في نقاط البيع.`, true];
    });
    productIds = await insertRows(client,
      'products',
      ['sku', 'barcode', 'name', 'name_en', 'category_id', 'unit', 'cost', 'price', 'qty', 'reorder', 'image_url', 'type', 'description', 'web_visible'],
      rows);
    // service + offer items
    const extra = await insertRows(client, 'products',
      ['sku', 'barcode', 'name', 'name_en', 'category_id', 'unit', 'cost', 'price', 'qty', 'reorder', 'image_url', 'type', 'description', 'web_visible'],
      [
        ['SKU-2001', '6220000010001', 'خدمة توصيل', 'Delivery Service', null, 'service', 0, 25, 0, 0, null, 'service', 'خدمة توصيل الطلبات داخل الإسكندرية', false],
        ['SKU-2002', '6220000010002', 'عرض الفطار', 'Breakfast Combo', catIds[1] || null, 'combo', 32, 65, 0, 0, 'https://picsum.photos/seed/SKU-2002/300/300', 'offer', 'قهوة + كرواسون بسعر مخفّض', true]
      ]);
    productIds.push(...extra);
    await client.query(
      `INSERT INTO inventory_movements (product_id, delta, type, ref, note, user_id)
       SELECT id, qty, 'opening', 'seed', 'رصيد افتتاحي', $1 FROM products WHERE qty > 0`, [admin.id]
    );
  }
  const { rows: prods } = await client.query('SELECT id, name, price, cost, qty FROM products ORDER BY id');

  // branch stock: 65% main branch, 35% second branch
  const { rows: bsRows } = await client.query('SELECT count(*)::int AS c FROM branch_stock');
  if (bsRows[0].c === 0) {
    const rows = [];
    prods.forEach((p, i) => {
      const total = Number(p.qty) || 0;
      if (!total) return;
      const a = Math.round(total * 0.65);
      rows.push([mainBranch, p.id, a], [secondBranch, p.id, total - a]);
    });
    await insertRows(client, 'branch_stock', ['branch_id', 'product_id', 'qty'], rows);
  }

  const { rows: pgRows } = await client.query('SELECT count(*)::int AS c FROM price_groups');
  if (pgRows[0].c === 0) {
    await client.query(`INSERT INTO price_groups (name, discount_percent) VALUES ('جملة', 10), ('VIP', 5)`);
  }
  const { rows: groups } = await client.query('SELECT id FROM price_groups ORDER BY id');

  const { rows: custRows } = await client.query('SELECT count(*)::int AS c FROM customers');
  if (custRows[0].c === 0) {
    const rows = DEMO_CUSTOMERS.map((c, i) => [c[0], c[1], c[2], c[3], i === 9 ? 0 : 2500 + i * 730, i % 3 === 0 ? groups[0].id : (i % 3 === 1 ? groups[1].id : null)]);
    await insertRows(client, 'customers', ['name', 'phone', 'email', 'address', 'balance', 'group_id'], rows);
  }
  const { rows: customers } = await client.query('SELECT id, name FROM customers ORDER BY id');

  const { rows: supRows } = await client.query('SELECT count(*)::int AS c FROM suppliers');
  if (supRows[0].c === 0) {
    const rows = DEMO_SUPPLIERS.map((s) => [s[0], s[1], s[2], s[3], s[4], s[5], s[6], s[7], s[8], '']);
    await insertRows(client, 'suppliers',
      ['name', 'code', 'contact_name', 'phone', 'email', 'address', 'payment_terms_days', 'credit_limit', 'opening_balance', 'notes'], rows);
  }
  const { rows: suppliers } = await client.query('SELECT id FROM suppliers ORDER BY id');

  const { rows: purRows } = await client.query('SELECT count(*)::int AS c FROM purchases');
  if (purRows[0].c === 0 && suppliers.length) {
    const rnd = rng(7);
    for (let i = 0; i < 6; i++) {
      const sup = suppliers[i % suppliers.length];
      const branch = i % 2 === 0 ? mainBranch : secondBranch;
      const picks = [];
      for (let k = 0; k < 4; k++) picks.push(prods[Math.floor(rnd() * prods.length)]);
      let sub = 0;
      const items = picks.map((p) => {
        const qty = 5 + Math.floor(rnd() * 20);
        const cost = Number(p.cost) || 10;
        sub += qty * cost;
        return [p.id, p.name, qty, cost, qty * cost];
      });
      const tax = Math.round(sub * 0.14 * 100) / 100;
      const total = sub + tax;
      const { rows: pr } = await client.query(
        `INSERT INTO purchases (number, supplier_id, status, subtotal, tax, total, paid, note, user_id, created_at, received_at, branch_id)
         VALUES ('PO-' || lpad(nextval('purchase_no_seq')::text, 4, '0'), $1, 'received', $2, $3, $4, $5, $6, $7, now() - ($8 || ' days')::interval, now() - ($8 || ' days')::interval, $9) RETURNING id, number`,
        [sup.id, sub, tax, total, i % 2 === 0 ? total : Math.round(total * 0.5 * 100) / 100, 'أمر شراء تجريبي', admin.id, 3 + i * 4, branch]
      );
      const pid = pr[0].id;
      await insertRows(client, 'purchase_items', ['purchase_id', 'product_id', 'name', 'qty', 'cost', 'total'],
        items.map((it) => [pid, it[0], it[1], it[2], it[3], it[4]]));
      await insertRows(client, 'inventory_movements', ['product_id', 'delta', 'type', 'ref', 'note', 'user_id'],
        items.map((it) => [it[0], it[2], 'purchase', pr[0].number, 'استلام مشتريات', admin.id]));
      await client.query('UPDATE products SET qty = products.qty + i.qty FROM (SELECT product_id, qty FROM purchase_items WHERE purchase_id = $1) i WHERE products.id = i.product_id', [pid]);
    }
  }

  const { rows: saleRows } = await client.query('SELECT count(*)::int AS c FROM sales');
  if (saleRows[0].c === 0 && prods.length) {
    const rnd = rng(21);
    const methods = ['cash', 'cash', 'card', 'cash', 'card', 'credit'];
    for (let d = 0; d < 30; d++) {
      const dow = new Date(Date.now() - d * 86400000).getDay();
      const perDay = dow === 5 || dow === 6 ? 13 : 9;
      for (let k = 0; k < perDay; k++) {
        const branch = rnd() < 0.65 ? mainBranch : secondBranch;
        const cashier = branch === mainBranch ? cashierMain : cashierSecond;
        const cust = rnd() < 0.55 ? customers[Math.floor(rnd() * (customers.length - 1))] : customers[customers.length - 1];
        const lineCount = 2 + Math.floor(rnd() * 3);
        const lines = [];
        let sub = 0;
        for (let l = 0; l < lineCount; l++) {
          const p = prods[Math.floor(rnd() * prods.length)];
          const qty = 1 + Math.floor(rnd() * 3);
          const price = Number(p.price);
          sub += qty * price;
          lines.push([p.id, p.name, qty, price, Number(p.cost) || 0, qty * price]);
        }
        const discount = rnd() < 0.2 ? Math.round(sub * 0.05 * 100) / 100 : 0;
        const tax = Math.round((sub - discount) * 0.14 * 100) / 100;
        const total = Math.round((sub - discount + tax) * 100) / 100;
        const method = methods[Math.floor(rnd() * methods.length)];
        const paid = method === 'credit' ? Math.round(total * 0.4 * 100) / 100 : total;
        const { rows: sr } = await client.query(
          `INSERT INTO sales (number, customer_id, user_id, subtotal, discount, tax, total, paid, change_due, payment_method, status, created_at, branch_id, shipping)
           VALUES ('INV-' || to_char(now(), 'YY') || '-' || lpad(nextval('sale_no_seq')::text, 5, '0'), $1, $2, $3, $4, $5, $6, $7, 0, $8, 'completed', now() - ($9 || ' days')::interval - ($10 || ' hours')::interval, $11, 0)
           RETURNING id, number, paid`,
          [cust.id, cashier, sub, discount, tax, total, paid, method, d, k * 3 + 1, branch]
        );
        const saleId = sr[0].id;
        await insertRows(client, 'sale_items', ['sale_id', 'product_id', 'name', 'qty', 'price', 'cost', 'total'],
          lines.map((l) => [saleId, l[0], l[1], l[2], l[3], l[4], l[5]]));
        const payRows = method === 'credit'
          ? [[saleId, 'cash', paid], [saleId, 'credit', Math.round((total - paid) * 100) / 100]]
          : [[saleId, method, total]];
        await insertRows(client, 'sale_payments', ['sale_id', 'method', 'amount'], payRows);
        await insertRows(client, 'inventory_movements', ['product_id', 'delta', 'type', 'ref', 'note', 'user_id'],
          lines.map((l) => [l[0], -l[2], 'sale', sr[0].number, 'بيع', cashier]));
        for (const l of lines) {
          await client.query('UPDATE products SET qty = qty - $1 WHERE id = $2', [l[2], l[0]]);
          await client.query(`UPDATE branch_stock SET qty = qty - $1 WHERE branch_id = $2 AND product_id = $3`, [l[2], branch, l[0]]);
        }
      }
    }
  }

  const { rows: empRows } = await client.query('SELECT count(*)::int AS c FROM employees');
  if (empRows[0].c === 0) {
    await client.query(
      `INSERT INTO employees (name, phone, position, branch_id, user_id, salary, commission_percent, hire_date) VALUES
        ('محمد صالح','01001112223','مدير فرع',$1,$2,12000,1.5,current_date - 400),
        ('Cashier Demo','01112223334','كاشير',$3,$4,6500,1,current_date - 200),
        ('سارة إبراهيم','01223334445','كاشير',$1,null,6500,1,current_date - 120),
        ('أحمد فتحي','01033445556','أمين مخزن',$1,null,7000,0,current_date - 300),
        ('ياسمين حسن','01277889900','باريستا',$1,null,7000,1,current_date - 90),
        ('كريم مصطفى','01066778899','كاشير',$3,null,6500,1,current_date - 45)`,
      [mainBranch, users.find((u) => u.role === 'manager') ? users.find((u) => u.role === 'manager').id : admin.id, secondBranch, cashierSecond]
    );
  }

  const { rows: prRows } = await client.query('SELECT count(*)::int AS c FROM payroll_runs');
  if (prRows[0].c === 0) {
    const period = new Date().toISOString().slice(0, 7);
    const { rows: emps } = await client.query('SELECT id, name, position, salary FROM employees ORDER BY id');
    const lines = emps.map((e) => {
      const base = Number(e.salary) || 0;
      const deduction = /كاشير/.test(e.position || '') ? 250 : 0;
      return { id: e.id, name: e.name, position: e.position, base, deduction, net: base - deduction };
    });
    const total = Math.round(lines.reduce((a, l) => a + l.net, 0) * 100) / 100;
    const run = await client.query(
      `INSERT INTO payroll_runs (period, status, total, note, created_by, approved_at, paid_at)
       VALUES ($1,'paid',$2,'مسير رواتب الشهر الحالي',$3, now() - interval '2 days', now() - interval '2 days') RETURNING id`,
      [period, total, admin.id]
    );
    await insertRows(client, 'payroll_lines', ['run_id', 'employee_id', 'name', 'position', 'base', 'commission', 'bonus', 'deduction', 'net'],
      lines.map((l) => [run.rows[0].id, l.id, l.name, l.position, l.base, 0, 0, l.deduction, l.net]));
  }

  const { rows: attRows } = await client.query('SELECT count(*)::int AS c FROM attendance');
  if (attRows[0].c === 0) {
    await client.query(
      `INSERT INTO attendance (employee_id, work_date, check_in, check_out, note)
       SELECT e.id, d::date,
              d::date + time '09:0' + (random() * interval '12 minutes'),
              d::date + time '17:0' + (random() * interval '25 minutes'),
              CASE WHEN random() < 0.12 THEN 'تأخير' ELSE NULL END
       FROM employees e
       CROSS JOIN generate_series(current_date - 16, current_date - 1, interval '1 day') d
       WHERE extract(isodow from d) < 6
       ON CONFLICT (employee_id, work_date) DO NOTHING`
    );
  }

  const { rows: shiftRows } = await client.query('SELECT count(*)::int AS c FROM shifts');
  if (shiftRows[0].c === 0) {
    await client.query(
      `INSERT INTO shifts (branch_id, user_id, opening_cash, closing_cash, status, opened_at, closed_at) VALUES
        ($1,$2,500,1820,'closed', now() - interval '4 days' - interval '9 hours', now() - interval '4 days' - interval '1 hours'),
        ($1,$3,500,1640,'closed', now() - interval '3 days' - interval '9 hours', now() - interval '3 days' - interval '1 hours'),
        ($4,$5,400,980,'closed', now() - interval '2 days' - interval '10 hours', now() - interval '2 days' - interval '2 hours'),
        ($1,$2,500,1310,'closed', now() - interval '1 days' - interval '9 hours', now() - interval '1 days' - interval '1 hours'),
        ($1,$2,500,null,'open', now() - interval '3 hours', null),
        ($4,$5,400,null,'open', now() - interval '2 hours', null)`,
      [mainBranch, cashierMain, cashierSecond, secondBranch, cashierSecond]
    );
  }

  const { rows: expCatRows } = await client.query('SELECT count(*)::int AS c FROM expense_categories');
  if (expCatRows[0].c === 0) {
    await client.query(`INSERT INTO expense_categories (name) VALUES ('إيجار'),('كهرباء ومياه'),('رواتب'),('صيانة'),('تسويق'),('نقل وشحن'),('مستلزمات'),('مصاريف بنكية')`);
  }

  const { rows: expRows } = await client.query('SELECT count(*)::int AS c FROM expenses');
  if (expRows[0].c === 0) {
    await client.query(
      `INSERT INTO expenses (spent_on, category, description, amount, method, user_id, branch_id, account, reference, status, approved_by, approved_at, created_at) VALUES
        (current_date - 2, 'إيجار', 'إيجار شهر ديسمبر — الفرع الرئيسي', 12000, 'cash', $1, $2, 'مصروفات تشغيلية', 'RNT-1224', 'approved', $1, now() - interval '2 days', now() - interval '2 days'),
        (current_date - 2, 'إيجار', 'إيجار شهر ديسمبر — فرع سيدي جابر', 6000, 'cash', $1, $4, 'مصروفات تشغيلية', 'RNT-1225', 'approved', $1, now() - interval '2 days', now() - interval '2 days'),
        (current_date - 3, 'كهرباء ومياه', 'فاتورة كهرباء نوفمبر', 2350, 'card', $1, $2, 'مصروفات تشغيلية', 'ELC-8891', 'approved', $1, now() - interval '3 days', now() - interval '3 days'),
        (current_date - 5, 'رواتب', 'سلفة راتب — محمد صالح', 1500, 'cash', $1, $2, 'رواتب', 'ADV-441', 'approved', $1, now() - interval '5 days', now() - interval '5 days'),
        (current_date - 6, 'صيانة', 'صيانة ماكينة القهوة', 780, 'cash', $1, $2, 'صيانة', 'MNT-119', 'approved', $1, now() - interval '6 days', now() - interval '6 days'),
        (current_date - 8, 'تسويق', 'بوستات سوشيال ميديا', 1200, 'card', $1, $2, 'تسويق', 'MKT-330', 'approved', $1, now() - interval '8 days', now() - interval '8 days'),
        (current_date - 11, 'نقل وشحن', 'شحن طلبية من القاهرة', 640, 'cash', $1, $4, 'مصروفات تشغيلية', 'SHP-77', 'approved', $1, now() - interval '11 days', now() - interval '11 days'),
        (current_date - 1, 'مستلزمات', 'أكياس تغليف ومناديل', 950, 'cash', $3, $4, 'مصروفات تشغيلية', 'SUP-991', 'pending', null, null, now() - interval '1 days'),
        (current_date, 'صيانة', 'إصلاح باب الفرع', 430, 'cash', $3, $4, 'صيانة', 'MNT-140', 'pending', null, null, now() - interval '6 hours'),
        (current_date, 'تسويق', 'طباعة فلايرز', 700, 'cash', $3, $2, 'تسويق', 'MKT-355', 'pending', null, null, now() - interval '4 hours'),
        (current_date, 'مصاريف بنكية', 'عمولة تحويل بنكي', 120, 'card', $1, $2, 'مصروفات بنكية', 'BNK-12', 'pending', null, null, now() - interval '2 hours')`,
      [admin.id, mainBranch, cashiers[0] ? cashiers[0].id : admin.id, secondBranch]
    );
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
ALTER TABLE sales ADD COLUMN IF NOT EXISTS channel text NOT NULL DEFAULT 'pos';
ALTER TABLE sales ADD COLUMN IF NOT EXISTS fulfillment text;
ALTER TABLE sales ADD COLUMN IF NOT EXISTS customer_address text;
ALTER TABLE products ADD COLUMN IF NOT EXISTS image_url text;
ALTER TABLE products ADD COLUMN IF NOT EXISTS type text NOT NULL DEFAULT 'stock';
ALTER TABLE products ADD COLUMN IF NOT EXISTS description text;
ALTER TABLE products ADD COLUMN IF NOT EXISTS web_visible boolean NOT NULL DEFAULT true;
ALTER TABLE products ADD COLUMN IF NOT EXISTS price_group_id integer;
ALTER TABLE purchases ADD COLUMN IF NOT EXISTS branch_id integer REFERENCES branches(id) ON DELETE SET NULL;
ALTER TABLE expenses ADD COLUMN IF NOT EXISTS branch_id integer REFERENCES branches(id) ON DELETE SET NULL;
CREATE TABLE IF NOT EXISTS employees (
  id serial PRIMARY KEY,
  name text NOT NULL,
  phone text,
  position text,
  branch_id integer REFERENCES branches(id) ON DELETE SET NULL,
  user_id integer REFERENCES users(id) ON DELETE SET NULL,
  salary numeric(12,2) NOT NULL DEFAULT 0,
  commission_percent numeric(6,2) NOT NULL DEFAULT 0,
  hire_date date,
  active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS accounts (
  id serial PRIMARY KEY,
  code text UNIQUE NOT NULL,
  name text NOT NULL,
  name_en text,
  type text NOT NULL,
  parent_id integer REFERENCES accounts(id) ON DELETE SET NULL,
  is_cash boolean NOT NULL DEFAULT false,
  active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS journal_entries (
  id serial PRIMARY KEY,
  number text UNIQUE NOT NULL,
  entry_date date NOT NULL DEFAULT current_date,
  memo text,
  source text,
  ref text,
  branch_id integer REFERENCES branches(id) ON DELETE SET NULL,
  user_id integer REFERENCES users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS journal_lines (
  id serial PRIMARY KEY,
  entry_id integer NOT NULL REFERENCES journal_entries(id) ON DELETE CASCADE,
  account_id integer NOT NULL REFERENCES accounts(id),
  debit numeric(14,2) NOT NULL DEFAULT 0,
  credit numeric(14,2) NOT NULL DEFAULT 0,
  memo text
);
CREATE TABLE IF NOT EXISTS payroll_runs (
  id serial PRIMARY KEY,
  period text NOT NULL UNIQUE,
  status text NOT NULL DEFAULT 'draft',
  total numeric(14,2) NOT NULL DEFAULT 0,
  note text,
  created_by integer REFERENCES users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  approved_at timestamptz,
  paid_at timestamptz
);
CREATE TABLE IF NOT EXISTS payroll_lines (
  id serial PRIMARY KEY,
  run_id integer NOT NULL REFERENCES payroll_runs(id) ON DELETE CASCADE,
  employee_id integer REFERENCES employees(id) ON DELETE SET NULL,
  name text,
  position text,
  base numeric(12,2) NOT NULL DEFAULT 0,
  commission numeric(12,2) NOT NULL DEFAULT 0,
  bonus numeric(12,2) NOT NULL DEFAULT 0,
  deduction numeric(12,2) NOT NULL DEFAULT 0,
  net numeric(12,2) NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS attendance (
  id serial PRIMARY KEY,
  employee_id integer NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
  work_date date NOT NULL DEFAULT current_date,
  check_in timestamptz,
  check_out timestamptz,
  note text,
  UNIQUE (employee_id, work_date)
);
CREATE TABLE IF NOT EXISTS supplier_payments (
  id serial PRIMARY KEY,
  supplier_id integer NOT NULL REFERENCES suppliers(id) ON DELETE CASCADE,
  amount numeric(14,2) NOT NULL,
  method text NOT NULL DEFAULT 'cash',
  note text,
  user_id integer REFERENCES users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS customer_payments (
  id serial PRIMARY KEY,
  customer_id integer NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
  amount numeric(14,2) NOT NULL,
  method text NOT NULL DEFAULT 'cash',
  note text,
  user_id integer REFERENCES users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE SEQUENCE IF NOT EXISTS je_no_seq;
CREATE INDEX IF NOT EXISTS journal_entries_date_idx ON journal_entries (entry_date DESC);
CREATE INDEX IF NOT EXISTS journal_lines_entry_idx ON journal_lines (entry_id);
CREATE INDEX IF NOT EXISTS journal_lines_account_idx ON journal_lines (account_id);
CREATE SEQUENCE IF NOT EXISTS transfer_no_seq;
CREATE INDEX IF NOT EXISTS expenses_date_idx ON expenses (spent_on DESC);
CREATE INDEX IF NOT EXISTS branch_stock_branch_idx ON branch_stock (branch_id);
ALTER TABLE sale_items ADD COLUMN IF NOT EXISTS returned_qty numeric(14,3) NOT NULL DEFAULT 0;
ALTER TABLE sales ADD COLUMN IF NOT EXISTS returned_amount numeric(12,2) NOT NULL DEFAULT 0;
CREATE SEQUENCE IF NOT EXISTS ret_no_seq;
CREATE TABLE IF NOT EXISTS sale_returns (
  id serial PRIMARY KEY,
  sale_id integer NOT NULL REFERENCES sales(id) ON DELETE CASCADE,
  number text NOT NULL,
  subtotal numeric(12,2) NOT NULL DEFAULT 0,
  discount numeric(12,2) NOT NULL DEFAULT 0,
  tax numeric(12,2) NOT NULL DEFAULT 0,
  total numeric(12,2) NOT NULL DEFAULT 0,
  cogs numeric(12,2) NOT NULL DEFAULT 0,
  method text NOT NULL DEFAULT 'cash',
  reason text,
  user_id integer REFERENCES users(id) ON DELETE SET NULL,
  branch_id integer REFERENCES branches(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS sale_return_items (
  id serial PRIMARY KEY,
  return_id integer NOT NULL REFERENCES sale_returns(id) ON DELETE CASCADE,
  sale_item_id integer,
  product_id integer,
  name text,
  qty numeric(14,3) NOT NULL DEFAULT 0,
  price numeric(12,2) NOT NULL DEFAULT 0,
  cost numeric(12,2) NOT NULL DEFAULT 0,
  total numeric(12,2) NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS sale_returns_sale_idx ON sale_returns (sale_id);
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
    try {
      await accounting.ensureChart(client);
      await accounting.backfill(client, { opening: withDemoData });
    } catch (err) {
      console.error('[accounting] init skipped:', err && err.message);
    }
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
      attendance, supplier_payments, customer_payments, payroll_lines, payroll_runs, journal_lines, journal_entries, stock_transfer_items, stock_transfers, expenses, shifts, employees,
      branch_stock, products, categories, customers, suppliers, price_groups RESTART IDENTITY CASCADE`);
    await client.query('ALTER SEQUENCE IF EXISTS sale_no_seq RESTART WITH 1');
    await client.query('ALTER SEQUENCE IF EXISTS purchase_no_seq RESTART WITH 1');
    await client.query('ALTER SEQUENCE IF EXISTS transfer_no_seq RESTART WITH 1');
    await seed(client);
    await seedBranches(client);
    await client.query(`ALTER SEQUENCE IF EXISTS je_no_seq RESTART WITH 1`);
    await accounting.backfill(client, { opening: true });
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
    await ensureControl();
    await ensureRealOwner(pools.real);
    await pools.real.query(`DELETE FROM journal_entries WHERE source = 'opening'`).catch(() => {});
    for (const key of ['demo', 'real']) {
      await pools[key].query(
        `UPDATE sales SET channel = 'store', fulfillment = 'new' WHERE number LIKE 'WEB-%' AND channel = 'pos'`
      ).catch(() => {});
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

/* ---------------- self-serve tenants ---------------- */

async function ensureControl() {
  await pools.demo.query('CREATE SCHEMA IF NOT EXISTS control');
  await pools.demo.query(`CREATE TABLE IF NOT EXISTS control.tenants (
    slug text PRIMARY KEY,
    company text NOT NULL,
    owner_name text,
    email text,
    phone text,
    plan text NOT NULL DEFAULT 'basic',
    status text NOT NULL DEFAULT 'trial',
    trial_ends_at timestamptz,
    created_at timestamptz NOT NULL DEFAULT now()
  )`);
  await pools.demo.query(`CREATE TABLE IF NOT EXISTS control.tenant_users (
    email text PRIMARY KEY,
    tenant text NOT NULL,
    role text,
    created_at timestamptz NOT NULL DEFAULT now()
  )`);
  await pools.demo.query(`CREATE TABLE IF NOT EXISTS control.leads (
    id serial PRIMARY KEY,
    company text, name text, email text, phone text, plan text, message text,
    created_at timestamptz NOT NULL DEFAULT now()
  )`);
}

function tenantSlug(company) {
  const base = String(company || 'company').toLowerCase()
    .replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 20) || 'company';
  const safe = /^[a-z]/.test(base) ? base : 't_' + base;
  return (safe + '_' + Math.random().toString(36).slice(2, 7)).slice(0, 40);
}

// The schema scripts mix CREATE and ALTER statements written for an existing
// database, so a brand-new schema needs them applied statement by statement
// (later statements assume tables that earlier versions already had), then a
// second full pass once every table exists.
async function applyStatements(client, sql) {
  const parts = String(sql).split(/;\s*\n/).map((x) => x.trim()).filter(Boolean);
  for (const stmt of parts) {
    try {
      await client.query('SAVEPOINT ddl_step');
      await client.query(stmt);
      await client.query('RELEASE SAVEPOINT ddl_step');
    } catch (err) {
      await client.query('ROLLBACK TO SAVEPOINT ddl_step');
    }
  }
}

async function buildFreshSchema(slug) {
  const client = await getPool(slug).connect();
  try {
    await client.query('BEGIN');
    await client.query(`CREATE SCHEMA IF NOT EXISTS ${slug}`);
    await client.query(`SET search_path TO ${slug}`);
    await applyStatements(client, SCHEMA);
    await applyStatements(client, SCHEMA_V2);
    await applyStatements(client, SCHEMA);
    await applyStatements(client, SCHEMA_V2);
    await ensureSettings(client);
    await accounting.ensureChart(client);
    await client.query('COMMIT');
  } catch (err) {
    await client.query('ROLLBACK').catch(() => {});
    throw err;
  } finally {
    client.release();
  }
}

async function createTenant({ company, ownerName, email, password, phone, plan }) {
  await ensureControl();
  const mail = String(email || '').trim().toLowerCase();
  const slug = tenantSlug(company);
  const target = getPool(slug);
  await buildFreshSchema(slug);
  await target.query(
    `INSERT INTO branches (name, name_en, address, is_default) VALUES ('الفرع الرئيسي','Main branch','', true)`
  );
  const { rows: br } = await target.query('SELECT id FROM branches ORDER BY id LIMIT 1');
  const branchId = br[0] ? br[0].id : null;
  const name = String(company || '').slice(0, 120);
  const patch = {
    brand_name: name,
    brand_name_ar: name,
    tax_rate: '14',
    currency: 'EGP',
    currency_symbol: 'ج.م'
  };
  for (const [key, value] of Object.entries(patch)) {
    await target.query('INSERT INTO settings (key, value) VALUES ($1,$2) ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value', [key, value]);
  }
  await target.query(
    'INSERT INTO users (name, email, pass_hash, role, branch_id) VALUES ($1,$2,$3,$4,$5)',
    [String(ownerName || company || 'Owner').slice(0, 120), mail, hashPassword(String(password)), 'admin', branchId]
  );
  const { rows: created } = await pools.demo.query(
    `INSERT INTO control.tenants (slug, company, owner_name, email, phone, plan, status, trial_ends_at)
     VALUES ($1,$2,$3,$4,$5,$6,'trial', now() + interval '14 days') RETURNING *`,
    [slug, String(company || '').slice(0, 120), String(ownerName || '').slice(0, 120), mail, String(phone || '').slice(0, 40), plan || 'basic']
  );
  await pools.demo.query(
    `INSERT INTO control.tenant_users (email, tenant, role) VALUES ($1,$2,'admin')
     ON CONFLICT (email) DO UPDATE SET tenant = EXCLUDED.tenant, role = 'admin'`,
    [mail, slug]
  );
  return { tenant: created[0], slug };
}

async function findTenantByEmail(email) {
  await ensureControl();
  const { rows } = await pools.demo.query('SELECT tenant FROM control.tenant_users WHERE lower(email) = $1', [String(email || '').trim().toLowerCase()]);
  return rows[0] ? rows[0].tenant : null;
}

async function registerTenantUser(tenant, email, role) {
  await ensureControl();
  await pools.demo.query(
    `INSERT INTO control.tenant_users (email, tenant, role) VALUES ($1,$2,$3)
     ON CONFLICT (email) DO UPDATE SET tenant = EXCLUDED.tenant, role = EXCLUDED.role`,
    [String(email || '').trim().toLowerCase(), tenant, role || 'admin']
  );
}

async function getTenantRecord(slug) {
  await ensureControl();
  const { rows } = await pools.demo.query('SELECT * FROM control.tenants WHERE slug = $1', [slug]);
  return rows[0] || null;
}

async function listTenants() {
  await ensureControl();
  const { rows } = await pools.demo.query('SELECT * FROM control.tenants ORDER BY created_at DESC');
  return rows;
}

module.exports = { pool, pools, als, asTenant, currentTenant, init, resetDemo, getSettings, setSettings, DEFAULT_SETTINGS, accounting,
  getPool, createTenant, findTenantByEmail, registerTenantUser, getTenantRecord, listTenants, ensureControl };
