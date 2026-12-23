const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const T = {
  ar: {
    dir: 'rtl',
    home: 'الرئيسية',
    store: 'المتجر',
    cart: 'السلة',
    empty: 'السلة فاضية',
    emptyHint: 'اختار صنف من المتجر وابدأ الطلب.',
    add: 'أضف للسلة',
    checkout: 'إتمام الطلب',
    name: 'الاسم',
    phone: 'الموبايل',
    address: 'العنوان',
    notes: 'ملاحظات',
    total: 'الإجمالي',
    subtotal: 'الإجمالي قبل الضريبة',
    tax: 'الضريبة',
    send: 'تأكيد الطلب',
    cancel: 'إلغاء',
    thanks: 'طلبك اتسجل',
    thanksSub: 'هنكلمك على الموبايل لتأكيد التوصيل.',
    orderNo: 'رقم الطلب',
    out: 'خلص',
    search: 'دوّر على صنف',
    all: 'كل الأصناف',
    qty: 'الكمية',
    login: 'دخول النظام',
    required: 'اكتب الاسم والموبايل والعنوان عشان نأكد الطلب',
    failed: 'حصلت مشكلة، جرب تاني',
    cod: 'الدفع عند الاستلام'
  },
  en: {
    dir: 'ltr',
    home: 'Home',
    store: 'Store',
    cart: 'Cart',
    empty: 'Your cart is empty',
    emptyHint: 'Pick a product to start an order.',
    add: 'Add to cart',
    checkout: 'Checkout',
    name: 'Name',
    phone: 'Phone',
    address: 'Address',
    notes: 'Notes',
    total: 'Total',
    subtotal: 'Subtotal',
    tax: 'Tax',
    send: 'Place order',
    cancel: 'Cancel',
    thanks: 'Order placed',
    thanksSub: 'We will call you to confirm delivery.',
    orderNo: 'Order #',
    out: 'Out of stock',
    search: 'Search products',
    all: 'All products',
    qty: 'Qty',
    login: 'Open the app',
    required: 'Name, phone and address are required',
    failed: 'Something went wrong, try again',
    cod: 'Cash on delivery'
  }
};

const CSS = `
.store-top{position:sticky;top:0;z-index:30;background:var(--white);border-bottom:1px solid var(--line)}
.store-top .row{display:flex;align-items:center;gap:12px;padding:12px 0}
.store-brand{display:flex;align-items:center;gap:10px;font-weight:700;font-family:var(--display);font-size:19px}
.store-brand .logo{width:38px;height:38px;border-radius:12px;background:linear-gradient(135deg,var(--orange),var(--orange-2));color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800}
.store-hero{padding:26px 0 8px}
.store-hero h1{font-size:26px;margin:0 0 6px}
.store-hero p{margin:0;color:var(--soft);font-size:14px}
.store-bar{display:flex;gap:8px;align-items:center;margin:16px 0;flex-wrap:wrap}
.store-bar input{flex:1;min-width:180px;padding:11px 14px;border:1px solid var(--line);border-radius:12px;font-family:var(--body);font-size:14px;background:var(--white);color:var(--ink)}
.cats{display:flex;gap:8px;overflow:auto;padding-bottom:4px}
.cats button{border:1px solid var(--line);background:var(--white);color:var(--soft);border-radius:999px;padding:8px 14px;font-size:13px;font-weight:600;white-space:nowrap;cursor:pointer}
.cats button.active{background:var(--tint);border-color:var(--orange);color:var(--orange)}
.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin:14px 0 40px}
.pcard{border:1px solid var(--line);border-radius:16px;overflow:hidden;background:var(--white);display:flex;flex-direction:column}
.pcard .thumb{aspect-ratio:1/1;background:var(--grey);display:flex;align-items:center;justify-content:center;color:var(--soft);font-size:26px;overflow:hidden}
.pcard .thumb img{width:100%;height:100%;object-fit:cover}
.pcard .body{padding:10px 12px 12px;display:flex;flex-direction:column;gap:6px;flex:1}
.pcard .nm{font-weight:600;font-size:14px;line-height:1.4;min-height:38px}
.pcard .pr{font-weight:800;color:var(--orange);font-size:15px}
.pcard .cat{font-size:11px;color:var(--soft)}
.pcard button{margin-top:auto}
.pcard.out{opacity:.55}
.cart-fab{position:fixed;inset-inline-end:16px;bottom:16px;z-index:40;background:var(--orange);color:#fff;border:0;border-radius:999px;padding:14px 20px;font-weight:700;font-family:var(--body);box-shadow:var(--shadow);cursor:pointer;display:flex;align-items:center;gap:8px}
.cart-fab .n{background:#fff;color:var(--orange);border-radius:999px;min-width:22px;height:22px;display:inline-flex;align-items:center;justify-content:center;font-size:12px}
.sheet{position:fixed;inset:0;z-index:50;display:none}
.sheet.open{display:block}
.sheet .scrim{position:absolute;inset:0;background:rgba(20,20,24,.45)}
.sheet .panel{position:absolute;inset-inline:0;bottom:0;background:var(--white);border-radius:18px 18px 0 0;max-height:86vh;overflow:auto;padding:16px 16px 22px}
.sheet h3{font-size:17px;margin:0 0 10px}
.line{display:flex;align-items:center;gap:10px;padding:9px 0;border-bottom:1px solid var(--line)}
.line .nm{flex:1;font-size:14px}
.line .q{display:flex;align-items:center;gap:6px}
.line .q button{width:26px;height:26px;border-radius:8px;border:1px solid var(--line);background:var(--white);cursor:pointer}
.line .q span{min-width:18px;text-align:center;font-weight:600}
.sum{display:flex;justify-content:space-between;padding:6px 0;font-size:14px}
.sum.big{font-weight:800;font-size:17px;padding-top:10px}
.fieldx{display:flex;flex-direction:column;gap:4px;margin-bottom:10px}
.fieldx label{font-size:12px;color:var(--soft);font-weight:600}
.fieldx input,.fieldx textarea{padding:11px 12px;border:1px solid var(--line);border-radius:11px;font-family:var(--body);font-size:14px;background:var(--white);color:var(--ink)}
.ok-card{max-width:420px;margin:40px auto;border:1px solid var(--line);border-radius:18px;padding:22px;text-align:center}
.ok-card .big{font-size:34px;color:#1a9c63}
@media(max-width:900px){.grid{grid-template-columns:repeat(2,1fr)}}
@media(max-width:430px){.store-hero h1{font-size:22px}.grid{gap:10px}.pcard .nm{font-size:13px;min-height:34px}}
`;

function page(lang, s, products) {
  const t = T[lang] || T.ar;
  if (lang === 'en') {
    products = products.map((p) => ({
      ...p,
      name: p.name_en || p.name,
      category: p.category_en || p.category
    }));
  }
  const brand = lang === 'ar' ? (s.brand_name_ar || s.brand_name) : s.brand_name;
  const cur = s.currency_symbol || 'EGP';
  const cats = [...new Set(products.map((p) => p.category).filter(Boolean))];
  return `<!doctype html>
<html lang="${lang}" dir="${t.dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(brand)} · ${esc(t.store)}</title>
<meta name="theme-color" content="#f0512a">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Changa:wght@500;600;700;800&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@3.19.0/dist/tabler-icons.min.css">
<link rel="stylesheet" href="/css/site.css">
<style>${CSS}</style>
</head>
<body>
<div class="store-top"><div class="wrap"><div class="row">
  <a class="store-brand" href="/store"><span class="logo">${esc((s.logo_text || brand || 'S').slice(0, 1))}</span><span>${esc(brand)}</span></a>
  <div style="flex:1"></div>
  <a class="btn ghost sm" href="/app"><i class="ti ti-login"></i>${esc(t.login)}</a>
</div></div></div>
<div class="wrap">
  <div class="store-hero">
    <h1>${esc(t.store)}</h1>
    <p>${esc(t.cod)} · ${esc(cur)}</p>
  </div>
  <div class="store-bar">
    <input id="q" placeholder="${esc(t.search)}">
  </div>
  <div class="cats" id="cats">
    <button class="active" data-cat="">${esc(t.all)}</button>
    ${cats.map((c) => `<button data-cat="${esc(c)}">${esc(c)}</button>`).join('')}
  </div>
  <div class="grid" id="grid"></div>
</div>
<button class="cart-fab" id="fab"><i class="ti ti-shopping-cart"></i>${esc(t.cart)}<span class="n" id="fabN">0</span></button>
<div class="sheet" id="sheet"><div class="scrim" data-close></div><div class="panel">
  <h3>${esc(t.cart)}</h3>
  <div id="lines"></div>
  <div id="totals"></div>
  <div id="form" hidden>
    <div class="fieldx"><label>${esc(t.name)}</label><input id="cName"></div>
    <div class="fieldx"><label>${esc(t.phone)}</label><input id="cPhone" inputmode="tel"></div>
    <div class="fieldx"><label>${esc(t.address)} *</label><textarea id="cAddr" rows="2" required></textarea></div>
    <div class="fieldx"><label>${esc(t.notes)}</label><input id="cNote"></div>
  </div>
  <div class="row" style="display:flex;gap:8px;margin-top:12px">
    <button class="btn ghost" data-close style="flex:1">${esc(t.cancel)}</button>
    <button class="btn solid" id="go" style="flex:2">${esc(t.checkout)}</button>
  </div>
</div></div>
<script>
const DATA = ${JSON.stringify(products)};
const T = ${JSON.stringify(t)};
const CUR = ${JSON.stringify(cur)};
const TAX = ${JSON.stringify(Number(s.tax_rate) || 0)};
const money = (n) => Number(n || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' ' + CUR;
let cart = {};
try { cart = JSON.parse(localStorage.getItem('store_cart') || '{}'); } catch (e) { cart = {}; }
const save = () => localStorage.setItem('store_cart', JSON.stringify(cart));
let cat = '';
let q = '';
const grid = document.getElementById('grid');
const linesEl = document.getElementById('lines');
const totalsEl = document.getElementById('totals');

function renderGrid() {
  const list = DATA.filter((p) => (!cat || p.category === cat) && (!q || (p.name + ' ' + (p.name_en || '')).toLowerCase().includes(q)));
  grid.innerHTML = list.map((p) => {
    const soldOut = Number(p.qty) <= 0;
    return '<div class="pcard ' + (soldOut ? 'out' : '') + '">' +
      '<div class="thumb">' + (p.image_url ? '<img src="' + p.image_url + '" alt="">' : '<i class="ti ti-photo"></i>') + '</div>' +
      '<div class="body"><div class="cat">' + (p.category || '') + '</div>' +
      '<div class="nm">' + p.name + '</div>' +
      '<div class="pr">' + money(p.price) + '</div>' +
      '<button class="btn solid sm" data-add="' + p.id + '"' + (soldOut ? ' disabled' : '') + '>' + (soldOut ? T.out : T.add) + '</button>' +
      '</div></div>';
  }).join('') || '<div style="padding:30px;color:var(--soft)">' + T.emptyHint + '</div>';
}
function totals() {
  let sub = 0;
  Object.keys(cart).forEach((id) => {
    const p = DATA.find((x) => String(x.id) === String(id));
    if (p) sub += Number(p.price) * cart[id];
  });
  const tax = Math.round(sub * TAX) / 100;
  return { sub, tax, total: Math.round((sub + tax) * 100) / 100 };
}
function renderCart() {
  const ids = Object.keys(cart);
  document.getElementById('fabN').textContent = ids.reduce((a, id) => a + cart[id], 0);
  linesEl.innerHTML = ids.map((id) => {
    const p = DATA.find((x) => String(x.id) === String(id));
    if (!p) return '';
    return '<div class="line"><div class="nm">' + p.name + '<div style="font-size:12px;color:var(--soft)">' + money(p.price) + '</div></div>' +
      '<div class="q"><button data-dec="' + id + '">−</button><span>' + cart[id] + '</span><button data-inc="' + id + '">+</button></div></div>';
  }).join('') || '<div style="padding:16px;color:var(--soft)">' + T.empty + '</div>';
  const t = totals();
  totalsEl.innerHTML = '<div class="sum"><span>' + T.subtotal + '</span><b>' + money(t.sub) + '</b></div>' +
    '<div class="sum"><span>' + T.tax + ' ' + TAX + '%</span><b>' + money(t.tax) + '</b></div>' +
    '<div class="sum big"><span>' + T.total + '</span><b>' + money(t.total) + '</b></div>';
}
grid.addEventListener('click', (e) => {
  const id = e.target.getAttribute && e.target.getAttribute('data-add');
  if (!id) return;
  cart[id] = (cart[id] || 0) + 1; save(); renderCart();
  document.getElementById('sheet').classList.add('open');
});
linesEl.addEventListener('click', (e) => {
  const inc = e.target.getAttribute && e.target.getAttribute('data-inc');
  const dec = e.target.getAttribute && e.target.getAttribute('data-dec');
  if (inc) { cart[inc] += 1; }
  if (dec) { cart[dec] -= 1; if (cart[dec] <= 0) delete cart[dec]; }
  if (inc || dec) { save(); renderCart(); }
});
document.querySelectorAll('#cats button').forEach((b) => {
  b.onclick = () => {
    document.querySelectorAll('#cats button').forEach((x) => x.classList.remove('active'));
    b.classList.add('active'); cat = b.getAttribute('data-cat'); renderGrid();
  };
});
document.getElementById('q').addEventListener('input', (e) => { q = e.target.value.trim().toLowerCase(); renderGrid(); });
document.getElementById('fab').onclick = () => {
  document.getElementById('sheet').classList.add('open');
  document.getElementById('form').hidden = Object.keys(cart).length === 0;
};
document.querySelectorAll('[data-close]').forEach((b) => b.onclick = () => document.getElementById('sheet').classList.remove('open'));
document.getElementById('go').onclick = async () => {
  const ids = Object.keys(cart);
  if (!ids.length) return;
  const name = document.getElementById('cName').value.trim();
  const phone = document.getElementById('cPhone').value.trim();
  const addr = document.getElementById('cAddr').value.trim();
  if (!name || !phone || !addr) { alert(T.required); document.getElementById('form').hidden = false; return; }
  const btn = document.getElementById('go');
  btn.disabled = true;
  try {
    const res = await fetch('/api/store/checkout', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        customer: { name, phone, address: addr, note: document.getElementById('cNote').value },
        items: ids.map((id) => ({ product_id: Number(id), qty: cart[id] }))
      })
    });
    const out = await res.json();
    if (!res.ok) throw new Error(out.error || 'failed');
    cart = {}; save();
    document.querySelector('.panel').innerHTML = '<div class="ok-card"><div class="big"><i class="ti ti-circle-check"></i></div>' +
      '<h3>' + T.thanks + '</h3><p style="color:var(--soft)">' + T.thanksSub + '</p>' +
      '<p><b>' + T.orderNo + '</b> ' + out.order + '</p>' +
      '<p><b>' + T.total + '</b> ' + money(out.total) + '</p>' +
      '<a class="btn solid" href="/store">' + T.store + '</a></div>';
    renderCart();
  } catch (err) {
    alert(T.failed); btn.disabled = false;
  }
};
renderGrid(); renderCart();
</script>
</body>
</html>`;
}

module.exports = { page, T };
