const crypto = require('crypto');

const SECRET = process.env.SESSION_SECRET || 'dev-secret-change-me';

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(String(password), salt, 64).toString('hex');
  return `scrypt$${salt}$${hash}`;
}

function verifyPassword(password, stored) {
  if (!stored || typeof stored !== 'string') return false;
  const parts = stored.split('$');
  if (parts.length !== 3 || parts[0] !== 'scrypt') return false;
  const [, salt, hash] = parts;
  const test = crypto.scryptSync(String(password), salt, 64).toString('hex');
  const a = Buffer.from(hash, 'hex');
  const b = Buffer.from(test, 'hex');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function sign(value) {
  return crypto.createHmac('sha256', SECRET).update(value).digest('base64url');
}

function makeToken(payload, days = 14) {
  const body = Buffer.from(JSON.stringify({ ...payload, exp: Date.now() + days * 864e5 })).toString('base64url');
  return `${body}.${sign(body)}`;
}

function readToken(token) {
  if (!token || typeof token !== 'string') return null;
  const idx = token.lastIndexOf('.');
  if (idx < 1) return null;
  const body = token.slice(0, idx);
  const mac = token.slice(idx + 1);
  const expected = sign(body);
  if (mac.length !== expected.length) return null;
  if (!crypto.timingSafeEqual(Buffer.from(mac), Buffer.from(expected))) return null;
  try {
    const payload = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
    if (!payload.exp || payload.exp < Date.now()) return null;
    return payload;
  } catch {
    return null;
  }
}

const CAPS = {
  admin: ['*'],
  manager: [
    'products.read', 'products.write', 'inventory.read', 'inventory.write',
    'purchases.read', 'purchases.write', 'sales.read', 'sales.write', 'pos.use',
    'customers.read', 'customers.write', 'suppliers.read', 'suppliers.write',
    'reports.read', 'accounting.read'
  ],
  cashier: ['products.read', 'pos.use', 'sales.read', 'sales.write', 'customers.read', 'customers.write', 'inventory.read', 'reports.read'],
  viewer: ['products.read', 'inventory.read', 'sales.read', 'purchases.read', 'customers.read', 'suppliers.read', 'reports.read', 'accounting.read']
};

function can(role, cap) {
  const list = CAPS[role] || [];
  return list.includes('*') || list.includes(cap);
}

module.exports = { hashPassword, verifyPassword, makeToken, readToken, can, CAPS };
