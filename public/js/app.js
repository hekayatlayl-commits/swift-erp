/* Swift ERP app shell + SPA */
(function () {
  'use strict';

  const L = {
    ar: {
      app: 'التطبيق', dashboard: 'لوحة التحكم', pos: 'شاشة الكاشير', products: 'الأصناف', inventory: 'المخزون',
      purchases: 'المشتريات', sales: 'المبيعات', customers: 'العملاء', suppliers: 'الموردون', reports: 'التقارير',
      users: 'المستخدمون', settings: 'الإعدادات', logout: 'خروج', search: 'بحث', add: 'إضافة', save: 'حفظ',
      cancel: 'إلغاء', delete: 'حذف', edit: 'تعديل', close: 'إغلاق', name: 'الاسم', nameEn: 'الاسم بالإنجليزية',
      sku: 'الكود', barcode: 'الباركود', category: 'التصنيف', unit: 'الوحدة', cost: 'التكلفة', price: 'السعر',
      qty: 'الكمية', reorder: 'حد الطلب', stock: 'المخزون', actions: 'إجراءات', phone: 'الموبايل', email: 'الإيميل',
      address: 'العنوان', total: 'الإجمالي', subtotal: 'قبل الضريبة', tax: 'الضريبة', discount: 'خصم', paid: 'المدفوع',
      change: 'الباقي', date: 'التاريخ', invoice: 'فاتورة', cashier: 'الكاشير', payment: 'الدفع', cash: 'نقدي',
      card: 'بطاقة', credit: 'آجل', status: 'الحالة', completed: 'مكتملة', void: 'ملغاة', items: 'الأصناف',
      today: 'اليوم', week: 'آخر 7 أيام', period: 'الفترة', avgTicket: 'متوسط الفاتورة', salesCount: 'عدد الفواتير',
      grossProfit: 'الربح الإجمالي', stockValue: 'قيمة المخزون', lowStock: 'أصناف تحت حد الطلب', productsCount: 'عدد المنتجات',
      topProducts: 'أفضل الأصناف', byPayment: 'حسب طريقة الدفع', byCashier: 'أداء الكاشيرين', recentSales: 'أحدث الفواتير',
      noData: 'لا توجد بيانات بعد', emptyCart: 'السلة فارغة', addToCart: 'اضغط على منتج لإضافته', checkout: 'إتمام البيع',
      clear: 'تفريغ', customer: 'العميل', walkIn: 'عميل نقدي', pay: 'دفع', print: 'طباعة', view: 'عرض',
      role: 'الصلاحية', active: 'مفعل', inactive: 'موقوف', password: 'كلمة المرور', addUser: 'إضافة مستخدم',
      store: 'المتجر', storeOrders: 'طلبات المتجر', orderNew: 'جديد', orderPreparing: 'بيتجهز', orderDelivered: 'اتسلّم', orderCancelled: 'ملغي', receivables: 'التحصيل والمديونيات', outstanding: 'إجمالي المديونية', collect: 'تحصيل', collected: 'المحصّل', paymentsHistory: 'سجل التحصيلات', lastPayment: 'آخر تحصيل', amountExceeds: 'المبلغ أكبر من المديونية', profitReports: 'تقارير الأرباح', profitByItem: 'الربح لكل صنف', profitByBranch: 'الربح لكل فرع', supplierPayments: 'مدفوعات الموردين', paySupplier: 'سداد', supplierDue: 'مستحقات الموردين', aging: 'أعمار الديون', b30: '0-30 يوم', b60: '31-60 يوم', b90: '61-90 يوم', b90p: 'أكثر من 90 يوم', agingNote: 'المستحق لكل فاتورة أو أمر شراء مقسّم على عمر الدين من تاريخ المستند.', cashflow: 'حركة الخزنة والبنك', openingBalance: 'رصيد افتتاحي', inflow: 'داخل', outflow: 'خارج', closingBalance: 'رصيد الإقفال', absenceDays: 'أيام غياب', autoDeduction: 'خصم الغياب', demoLogin: 'دخول الديمو', demoLoginSub: 'ادخل على حساب تجربة مليان بيانات جاهزة — من غير بيانات دخول.', demoBanner: 'انت في حساب تجربة', exitDemo: 'الخروج للحساب الحقيقي', startHere: 'ابدأ من هنا', startHereSub: 'حسابك لسه فاضي. اعمل الأربع خطوات دول بالترتيب وهتلاقي النظام شغال على بياناتك.', stepProducts: 'ضيف أصنافك (أو استوردها من CSV)', stepCustomers: 'ضيف عملاءك وموردينك', stepSale: 'سجّل أول بيعة من الكاشير', stepUsers: 'ضيف فريقك بصلاحياته', firstProduct: 'ضيف أول صنف عندك', firstProductSub: 'اكتب اسم الصنف وسعره وتكلفته، أو استورد قايمة أصناف كاملة من ملف CSV.', entryBalanced: 'القيد متوازن', entryUnbalanced: 'القيد غير متوازن', resetDemoShort: 'مسح وإعادة تعيين البيانات', demoNote: 'البيانات هنا ديمو فقط ومفيش أي بيانات حقيقية.', employees: 'الموظفين', attendance: 'الحضور والانصراف', checkIn: 'تسجيل حضور', checkOut: 'تسجيل انصراف', hours: 'ساعات', days: 'أيام', lateDays: 'أيام تأخير', todayStatus: 'حالة اليوم', accounting: 'المحاسبة', trialBalance: 'ميزان المراجعة', incomeStatement: 'قائمة الدخل', balanceSheet: 'الميزانية العمومية', chartOfAccounts: 'دليل الحسابات', journal: 'القيود اليومية', debit: 'مدين', credit: 'دائن', account: 'الحساب', code: 'الكود', totalAssets: 'إجمالي الأصول', retainedEarnings: 'أرباح محتجزة', manualEntry: 'قيد يدوي', payroll: 'مسير الرواتب', periodLabel: 'الفترة', base: 'الراتب', commission: 'العمولة', bonus: 'إضافات', deduction: 'خصومات', netPay: 'الصافي', generate: 'إنشاء المسير', approvePayroll: 'اعتماد المسير', payPayroll: 'تم الصرف', draft: 'مسودة', approved: 'معتمد', paidRun: 'مصروف', payrollNote: 'العمولة بتتحسب أوتوماتيك من مبيعات الموظف في الشهر.', taxReports: 'التقارير الضريبية', outputVat: 'ضريبة المبيعات', inputVat: 'ضريبة المشتريات', vatDue: 'الصافي المستحق للمصلحة', taxableSales: 'مبيعات خاضعة للضريبة', taxablePurchases: 'مشتريات خاضعة للضريبة', month: 'الشهر', vatNote: 'محسوبة من فواتير البيع وأوامر الشراء المستلمة في الفترة.', noSales30: 'مفيش مبيعات في آخر ٣٠ يوم', dayOne: 'يوم', subscription: 'الاشتراك', planLabel: 'الباقة', planBasic: 'أساسي', planPro: 'متقدم', planMulti: 'متعدد الفروع', trialActive: 'تجربة مجانية', subActive: 'مفعّل', trialEnds: 'تاريخ انتهاء التجربة', brand: 'اسم البراند', brandAr: 'اسم البراند بالعربي', currency: 'العملة', currencySymbol: 'رمز العملة',
      taxRate: 'نسبة الضريبة %', supportPhone: 'تليفون الدعم', supportEmail: 'إيميل الدعم', receiptFooter: 'تذييل الفاتورة',
      saved: 'تم الحفظ', settingsNote: 'الاسم هنا يظهر على الموقع واللوجو وعنوان الصفحة والفواتير.',
      newPurchase: 'أمر شراء', supplier: 'المورد', receive: 'استلام', addItem: 'إضافة صنف', purchaseTotal: 'إجمالي الشراء',
      adjust: 'تسوية مخزون', delta: 'الفرق (+/-)', note: 'ملاحظات', movements: 'حركات المخزون', type: 'النوع',
      login: 'تسجيل الدخول', loginSub: 'سجل دخولك عشان تكمل شغلك', loginBtn: 'دخول', demo: 'حساب تجريبي',
      badLogin: 'الإيميل أو كلمة المرور غير صحيحة', welcome: 'أهلاً', quickActions: 'اختصارات',
      days: 'أيام', last30: 'آخر 30 يوم', last7: 'آخر 7 أيام', all: 'الكل', filter: 'تصفية', from: 'من', to: 'إلى',
      stockIn: 'دخول', stockOut: 'خروج', sale: 'بيع', purchase: 'شراء', opening: 'رصيد افتتاحي', manual: 'يدوي', return: 'مرتجع',
      noPermission: 'مش عندك صلاحية لهذا الجزء', low: 'قرب يخلص', ok: 'متاح', out: 'خلص',
      invoiceNo: 'رقم الفاتورة', customerName: 'اسم العميل', creditNeedsCustomer: 'البيع الآجل يحتاج عميل',
      insufficient: 'الكمية غير متاحة في المخزون', added: 'تم', updated: 'تم التحديث', deleted: 'تم الحذف',
      confirmDelete: 'متأكد من الحذف؟', language: 'English', overview: 'نظرة عامة', modules: 'الوحدات', cart: 'السلة', branches: 'الفروع', expenses: 'المصروفات', financials: 'القوائم المالية', transfer: 'نقل مخزون', transfers: 'حركات النقل', fromBranch: 'من فرع', toBranch: 'إلى فرع', cash: 'نقدي', cashDrawer: 'الخزنة', expectedDrawer: 'المتوقع في الدرج', cashIn: 'دخل نقدي', cashOut: 'مصروف نقدي', revenue: 'الإيراد الصافي', taxCollected: 'ضريبة محصّلة', discounts: 'خصومات', cogs: 'تكلفة المبيعات', netProfit: 'صافي الربح', expensesTotal: 'إجمالي المصروفات', margin: 'هامش الربح', amount: 'المبلغ', description: 'البيان', addExpense: 'إضافة مصروف', periodFrom: 'من', periodTo: 'إلى', branch: 'الفرع', apply: 'تطبيق', defaultBranch: 'الفرع الافتراضي', more: 'المزيد', shifts: 'الشيفتات', returns: 'المرتجعات', import: 'استيراد المبيعات', hr: 'HR', soon: 'قريبًا', comingSoon: 'الشاشة دي قيد التنفيذ وهتكون متاحة قريب.', hold: 'تعليق', saveDraft: 'حفظ', shipping: 'الشحن والتوصيل', remaining: 'المتبقي', dueAmount: 'المطلوب دفعه', invoiceNoShort: 'رقم الفاتورة', export: 'تصدير', filterBtn: 'تصفية', type: 'النوع', statusCol: 'الحالة', imageUrl: 'رابط صورة المنتج', storeName: 'اسم المتجر', storeAddress: 'العنوان', storePhone: 'التليفون', taxNumber: 'الرقم الضريبي', logo: 'الشعار', general: 'عام', invoiceSettings: 'إعدادات الفاتورة والإيصال', currencyTab: 'العملات', paymentMethods: 'طرق الدفع', branchesTab: 'الفروع', categoriesTab: 'الفئات', modulesTab: 'الوحدات', taxTab: 'الضريبة', warehousesTab: 'المخازن', advanced: 'الضبط العام', addCategory: 'إضافة تصنيف', categories: 'التصنيفات', invoicesCount: 'عدد الفواتير', balance: 'الرصيد', importProducts: 'استيراد منتجات', downloadTemplate: 'تحميل القالب', chooseFile: 'اختيار ملف CSV', importRun: 'استيراد', imported: 'تم الاستيراد', heldCarts: 'المعلّقة', resume: 'استئناف'
    },
    en: {
      app: 'App', dashboard: 'Dashboard', pos: 'Cashier screen', products: 'Items', inventory: 'Inventory',
      purchases: 'Purchases', sales: 'Sales', customers: 'Customers', suppliers: 'Suppliers', reports: 'Reports',
      users: 'Users', settings: 'Settings', logout: 'Log out', search: 'Search', add: 'Add', save: 'Save',
      cancel: 'Cancel', delete: 'Delete', edit: 'Edit', close: 'Close', name: 'Name', nameEn: 'English name',
      sku: 'SKU', barcode: 'Barcode', category: 'Category', unit: 'Unit', cost: 'Cost', price: 'Price',
      qty: 'Qty', reorder: 'Reorder level', stock: 'Stock', actions: 'Actions', phone: 'Phone', email: 'Email',
      address: 'Address', total: 'Total', subtotal: 'Subtotal', tax: 'Tax', discount: 'Discount', paid: 'Paid',
      change: 'Change', date: 'Date', invoice: 'Invoice', cashier: 'Cashier', payment: 'Payment', cash: 'Cash',
      card: 'Card', credit: 'Credit', status: 'Status', completed: 'Completed', void: 'Voided', items: 'Items',
      today: 'Today', week: 'Last 7 days', period: 'Period', avgTicket: 'Average ticket', salesCount: 'Invoices',
      grossProfit: 'Gross profit', stockValue: 'Stock value', lowStock: 'Below reorder', productsCount: 'Products',
      topProducts: 'Top products', byPayment: 'By payment method', byCashier: 'Cashier performance', recentSales: 'Recent invoices',
      noData: 'No data yet', emptyCart: 'Cart is empty', addToCart: 'Tap a product to add it', checkout: 'Checkout',
      clear: 'Clear', customer: 'Customer', walkIn: 'Walk-in customer', pay: 'Pay', print: 'Print', view: 'View',
      role: 'Role', active: 'Active', inactive: 'Disabled', password: 'Password', addUser: 'Add user',
      store: 'Store', storeOrders: 'Store orders', orderNew: 'New', orderPreparing: 'Preparing', orderDelivered: 'Delivered', orderCancelled: 'Cancelled', receivables: 'Receivables', outstanding: 'Total outstanding', collect: 'Collect', collected: 'Collected', paymentsHistory: 'Collections history', lastPayment: 'Last payment', amountExceeds: 'Amount is more than the balance', profitReports: 'Profit reports', profitByItem: 'Profit per item', profitByBranch: 'Profit per branch', supplierPayments: 'Supplier payments', paySupplier: 'Pay', supplierDue: 'Payables', aging: 'Aging report', b30: '0-30 days', b60: '31-60 days', b90: '61-90 days', b90p: 'Over 90 days', agingNote: 'Outstanding per invoice or purchase order, bucketed by document age.', cashflow: 'Cash & bank movement', openingBalance: 'Opening balance', inflow: 'In', outflow: 'Out', closingBalance: 'Closing balance', absenceDays: 'Absence days', autoDeduction: 'Absence deduction', demoLogin: 'Enter the demo', demoLoginSub: 'Open a demo account full of ready data — no credentials needed.', demoBanner: 'You are in the demo account', exitDemo: 'Go to the real account', startHere: 'Start here', startHereSub: 'Your account is empty. Do these four steps and the system runs on your own data.', stepProducts: 'Add your products (or import a CSV)', stepCustomers: 'Add your customers and suppliers', stepSale: 'Make your first sale at the POS', stepUsers: 'Invite your team with roles', firstProduct: 'Add your first product', firstProductSub: 'Type a name, price and cost, or import a full product list from a CSV file.', entryBalanced: 'Entry is balanced', entryUnbalanced: 'Entry is not balanced', resetDemoShort: 'Reset demo data', demoNote: 'This data is demo only, nothing here is real.', employees: 'Employees', attendance: 'Attendance', checkIn: 'Check in', checkOut: 'Check out', hours: 'Hours', days: 'Days', lateDays: 'Late days', todayStatus: 'Today', accounting: 'Accounting', trialBalance: 'Trial balance', incomeStatement: 'Income statement', balanceSheet: 'Balance sheet', chartOfAccounts: 'Chart of accounts', journal: 'Journal entries', debit: 'Debit', credit: 'Credit', account: 'Account', code: 'Code', totalAssets: 'Total assets', retainedEarnings: 'Retained earnings', manualEntry: 'Manual entry', payroll: 'Payroll', periodLabel: 'Period', base: 'Base salary', commission: 'Commission', bonus: 'Bonus', deduction: 'Deductions', netPay: 'Net', generate: 'Generate run', approvePayroll: 'Approve run', payPayroll: 'Mark paid', draft: 'Draft', approved: 'Approved', paidRun: 'Paid', payrollNote: 'Commission is calculated automatically from the employee sales in the month.', taxReports: 'Tax reports', outputVat: 'Output VAT', inputVat: 'Input VAT', vatDue: 'Net VAT due', taxableSales: 'Taxable sales', taxablePurchases: 'Taxable purchases', month: 'Month', vatNote: 'Calculated from sales invoices and received purchase orders in the period.', noSales30: 'No sales in the last 30 days', dayOne: 'day', subscription: 'Subscription', planLabel: 'Plan', planBasic: 'Basic', planPro: 'Pro', planMulti: 'Multi-branch', trialActive: 'Free trial', subActive: 'Active', trialEnds: 'Trial ends', brand: 'Brand name', brandAr: 'Brand name (Arabic)', currency: 'Currency', currencySymbol: 'Currency symbol',
      taxRate: 'Tax rate %', supportPhone: 'Support phone', supportEmail: 'Support email', receiptFooter: 'Receipt footer',
      saved: 'Saved', settingsNote: 'This name shows on the website, logo, page title and invoices.',
      newPurchase: 'New purchase', supplier: 'Supplier', receive: 'Receive', addItem: 'Add item', purchaseTotal: 'Purchase total',
      adjust: 'Stock adjustment', delta: 'Change (+/-)', note: 'Notes', movements: 'Stock movements', type: 'Type',
      login: 'Sign in', loginSub: 'Sign in to continue your work', loginBtn: 'Sign in', demo: 'Demo account',
      badLogin: 'Wrong email or password', welcome: 'Welcome', quickActions: 'Quick actions',
      days: 'days', last30: 'Last 30 days', last7: 'Last 7 days', all: 'All', filter: 'Filter', from: 'From', to: 'To',
      stockIn: 'In', stockOut: 'Out', sale: 'Sale', purchase: 'Purchase', opening: 'Opening', manual: 'Manual', return: 'Return',
      noPermission: 'You do not have access to this part', low: 'Low', ok: 'In stock', out: 'Out',
      invoiceNo: 'Invoice #', customerName: 'Customer name', creditNeedsCustomer: 'Credit sales need a customer',
      insufficient: 'Not enough stock for this quantity', added: 'Added', updated: 'Updated', deleted: 'Deleted',
      confirmDelete: 'Delete this item?', language: 'العربية', overview: 'Overview', modules: 'Modules', cart: 'Cart', branches: 'Branches', expenses: 'Expenses', financials: 'Financials', transfer: 'Stock transfer', transfers: 'Transfers', fromBranch: 'From branch', toBranch: 'To branch', cash: 'Cash', cashDrawer: 'Cash drawer', expectedDrawer: 'Expected in drawer', cashIn: 'Cash in', cashOut: 'Cash out', revenue: 'Net revenue', taxCollected: 'Tax collected', discounts: 'Discounts', cogs: 'Cost of goods', netProfit: 'Net profit', expensesTotal: 'Total expenses', margin: 'Margin', amount: 'Amount', description: 'Description', addExpense: 'Add expense', periodFrom: 'From', periodTo: 'To', branch: 'Branch', apply: 'Apply', defaultBranch: 'Default branch', more: 'More', shifts: 'Shifts', returns: 'Returns', import: 'Import sales', hr: 'HR', soon: 'Coming soon', comingSoon: 'This screen is in progress and will be available soon.', hold: 'Hold', saveDraft: 'Save', shipping: 'Shipping', remaining: 'Remaining', dueAmount: 'Amount due', invoiceNoShort: 'Invoice #', export: 'Export', filterBtn: 'Filter', type: 'Type', statusCol: 'Status', imageUrl: 'Product image URL', storeName: 'Store name', storeAddress: 'Address', storePhone: 'Phone', taxNumber: 'Tax number', logo: 'Logo', general: 'General', invoiceSettings: 'Invoice & receipt', currencyTab: 'Currencies', paymentMethods: 'Payment methods', branchesTab: 'Branches', categoriesTab: 'Categories', modulesTab: 'Modules', taxTab: 'Tax', warehousesTab: 'Warehouses', advanced: 'Advanced', addCategory: 'Add category', categories: 'Categories', invoicesCount: 'Invoices', balance: 'Balance', importProducts: 'Import products', downloadTemplate: 'Download template', chooseFile: 'Choose CSV file', importRun: 'Import', imported: 'Imported', heldCarts: 'Held carts', resume: 'Resume', approvals: 'Approvals'
    }
  };

  const state = { user: null, cfg: null, lang: localStorage.getItem('sw_lang') || 'ar', theme: localStorage.getItem('sw_theme') || 'light', cache: {} };

  const t = (k) => (L[state.lang] && L[state.lang][k]) || k;
  const e = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // one numeric convention everywhere: Latin digits, comma thousands, dot decimals
  const money = (n) => {
    const v = Number(n || 0);
    const txt = Math.abs(v).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return v < 0 ? '\u200e-' + txt + '\u200e' : txt;
  };
  const cur = () => (state.cfg && state.cfg.currencySymbol) || 'EGP';
  const fmtDate = (d) => new Date(d).toLocaleString(state.lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-US', { day: '2-digit', month: '2-digit', year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true });
  const fmtDay = (d) => new Date(d).toLocaleDateString(state.lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', { day: '2-digit', month: '2-digit' });

  const root = document.documentElement;
  const appEl = document.getElementById('app');
  const bootEl = document.getElementById('boot');

  function applyTheme() {
    root.setAttribute('data-theme', state.theme);
    root.setAttribute('lang', state.lang);
    root.setAttribute('dir', state.lang === 'ar' ? 'rtl' : 'ltr');
    document.title = (state.cfg && state.cfg.brand ? state.cfg.brand : 'ERP') + ' · ' + t('app');
  }

  function toast(msg, isErr) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.className = 'toast' + (isErr ? ' err' : '');
    el.hidden = false;
    clearTimeout(el._t);
    el._t = setTimeout(() => { el.hidden = true; }, 2600);
  }

  function openModal(html) {
    const m = document.getElementById('modal');
    document.getElementById('modalBox').innerHTML = html;
    m.hidden = false;
    m.onclick = (ev) => { if (ev.target === m) closeModal(); };
  }
  function closeModal() { document.getElementById('modal').hidden = true; }

  const memo = new Map();
  async function api(path, opts) {
    const isGet = !opts || !opts.method || opts.method === 'GET';
    if (isGet) {
      const hit = memo.get(path);
      if (hit && Date.now() - hit.at < 8000) return await hit.data;
    } else {
      memo.clear();
    }
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 20000);
    let res;
    try {
      res = await fetch(path, {
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        signal: ctrl.signal,
        ...opts,
        body: opts && opts.body ? JSON.stringify(opts.body) : undefined
      });
    } finally {
      clearTimeout(timer);
    }
    if (res.status === 401) { state.user = null; renderLogin(); throw new Error('unauthorized'); }
    let data = null;
    try { data = await res.json(); } catch (err) { data = null; }
    if (!res.ok) {
      const code = (data && data.error) || 'error';
      throw Object.assign(new Error(code), { code, data });
    }
    const out = data || {};
    if (isGet) memo.set(path, { at: Date.now(), data: Promise.resolve(out) });
    return out;
  }

  function prefetch(path) {
    if (!path || memo.has(path)) return;
    const p = (async () => {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 20000);
      try {
        const res = await fetch(path, { credentials: 'same-origin', signal: ctrl.signal });
        if (!res.ok) throw new Error('prefetch_failed');
        return await res.json();
      } finally {
        clearTimeout(timer);
      }
    })();
    memo.set(path, { at: Date.now(), data: p });
    p.catch(() => memo.delete(path));
  }

  function errMsg(err) {
    const map = { demo_readonly: 'الحساب التجريبي للعرض فقط — الإعدادات مقفولة', insufficient_stock: t('insufficient'), customer_required_for_credit: t('creditNeedsCustomer'), email_taken: 'Email already used', invalid_fields: 'Invalid fields', forbidden: t('noPermission') };
    return map[err.code] || err.message || 'Error';
  }

  /* ---------- login ---------- */
  function renderLogin() {
    applyTheme();
    appEl.hidden = false;
    bootEl.hidden = true;
    const brand = (state.cfg && state.cfg.brand) || 'ERP';
    appEl.innerHTML = `
      <div class="auth-top">
        <button class="chip-btn" id="langBtn">${t('language')}</button>
        <button class="chip-btn" id="themeBtn"><i class="ti ti-${state.theme === 'dark' ? 'sun' : 'moon'}"></i></button>
      </div>
      <div class="auth">
        <div class="auth-card">
          <div class="auth-brand"><span class="mark">${e(brand.slice(0, 1))}</span>${e(brand)}</div>
          <h1>${t('login')}</h1>
          <p class="sub">${t('loginSub')}</p>
          <button class="btn primary full" id="demoBtn" type="button" style="margin-bottom:6px"><i class="ti ti-player-play"></i>${t('demoLogin')}</button>
          <p class="sub" style="margin:0 0 16px;font-size:12.5px">${t('demoLoginSub')}</p>
          <form id="loginForm">
            <div class="field"><label>${t('email')}</label><input name="email" type="email" autocomplete="username" required></div>
            <div class="field"><label>${t('password')}</label><input name="password" type="password" autocomplete="current-password" required></div>
            <button class="btn primary full" type="submit">${t('loginBtn')}</button>
            <p class="form-msg" id="loginMsg" style="color:var(--red);font-size:13px;min-height:18px;margin:10px 0 0"></p>
          </form>

        </div>
      </div>`;
    document.getElementById('langBtn').onclick = () => { state.lang = state.lang === 'ar' ? 'en' : 'ar'; localStorage.setItem('sw_lang', state.lang); applyTheme(); renderLogin(); };
    document.getElementById('themeBtn').onclick = () => { state.theme = state.theme === 'dark' ? 'light' : 'dark'; localStorage.setItem('sw_theme', state.theme); applyTheme(); renderLogin(); };
    document.getElementById('demoBtn').onclick = async (ev) => {
      const btn = ev.currentTarget;
      btn.disabled = true;
      try {
        const out = await api('/api/auth/demo-login', { method: 'POST', body: {} });
        state.user = out.user;
        await boot();
      } catch (err) {
        const msg = document.getElementById('loginMsg');
        if (msg) msg.textContent = 'الديمو مش متاح دلوقتي — جرب تاني';
        btn.disabled = false;
      }
    };
    document.getElementById('loginForm').onsubmit = async (ev) => {
      ev.preventDefault();
      const fd = new FormData(ev.target);
      const msg = document.getElementById('loginMsg');
      msg.textContent = '';
      try {
        const out = await api('/api/auth/login', { method: 'POST', body: { email: fd.get('email'), password: fd.get('password') } });
        state.user = out.user;
        await boot();
      } catch (err) {
        msg.textContent = t('badLogin');
      }
    };
  }

  /* ---------- shell ---------- */
  const NAV = [
    { key: 'pos', path: '/app/pos', icon: 'ti-device-desktop', cap: 'pos.use', group: 'ops' },
    { key: 'sales', path: '/app/sales', icon: 'ti-file-invoice', cap: 'sales.read', group: 'ops' },
    { key: 'returns', path: '/app/returns', icon: 'ti-arrow-back-up', cap: 'sales.read', group: 'ops' },
    { key: 'shifts', path: '/app/shifts', icon: 'ti-clock-hour-4', cap: 'pos.use', group: 'ops' },
    { key: 'dashboard', path: '/app', icon: 'ti-layout-dashboard', cap: 'reports.read', group: 'ops' },
    { key: 'products', path: '/app/products', icon: 'ti-package', cap: 'products.read', group: 'stock' },
    { key: 'inventory', path: '/app/inventory', icon: 'ti-stack-2', cap: 'inventory.read', group: 'stock' },
    { key: 'purchases', path: '/app/purchases', icon: 'ti-truck-delivery', cap: 'purchases.read', group: 'stock' },
    { key: 'branches', path: '/app/branches', icon: 'ti-building-warehouse', cap: 'inventory.read', group: 'stock' },
    { key: 'customers', path: '/app/customers', icon: 'ti-users', cap: 'customers.read', group: 'people' },
    { key: 'receivables', path: '/app/receivables', icon: 'ti-wallet', cap: 'customers.read', group: 'people' },
    { key: 'suppliers', path: '/app/suppliers', icon: 'ti-building-store', cap: 'suppliers.read', group: 'people' },
    { key: 'supplierPayments', path: '/app/payables', icon: 'ti-credit-card', cap: 'suppliers.read', group: 'people' },
    { key: 'reports', path: '/app/reports', icon: 'ti-chart-histogram', cap: 'reports.read', group: 'money' },
    { key: 'financials', path: '/app/financials', icon: 'ti-report-analytics', cap: 'reports.read', group: 'money' },
    { key: 'profitReports', path: '/app/profit', icon: 'ti-chart-pie', cap: 'reports.read', group: 'money' },
    { key: 'aging', path: '/app/aging', icon: 'ti-hourglass', cap: 'reports.read', group: 'money' },
    { key: 'cashflow', path: '/app/cashflow', icon: 'ti-cash-banknote', cap: 'reports.read', group: 'money' },
    { key: 'expenses', path: '/app/expenses', icon: 'ti-cash-banknote', cap: 'reports.read', group: 'money' },
    { key: 'accounting', path: '/app/accounting', icon: 'ti-scale', cap: 'accounting.read', group: 'money' },
    { key: 'tax', path: '/app/tax', icon: 'ti-receipt-tax', cap: 'reports.read', group: 'money' },
    { key: 'approvals', path: '/app/approvals', icon: 'ti-checkup-list', cap: 'reports.read', group: 'money' },
    { key: 'import', path: '/app/import', icon: 'ti-file-import', cap: 'products.write', group: 'setup' },
    { key: 'settings', path: '/app/settings', icon: 'ti-settings', cap: 'settings.manage', group: 'setup' },
    { key: 'users', path: '/app/users', icon: 'ti-shield-lock', cap: 'users.manage', group: 'setup' },
    { key: 'hr', path: '/app/hr', icon: 'ti-id-badge-2', cap: 'users.manage', group: 'setup' },
    { key: 'payroll', path: '/app/payroll', icon: 'ti-cash-register', cap: 'users.manage', group: 'setup' },
    { key: 'attendance', path: '/app/attendance', icon: 'ti-clock-hour-4', cap: 'users.manage', group: 'setup' }
  ];

  const CAPS = {
    admin: ['*'],
    manager: ['products.read','products.write','inventory.read','inventory.write','purchases.read','purchases.write','sales.read','sales.write','pos.use','customers.read','customers.write','suppliers.read','suppliers.write','reports.read','accounting.read'],
    cashier: ['products.read','pos.use','sales.read','sales.write','customers.read','customers.write','inventory.read','reports.read'],
    viewer: ['products.read','inventory.read','sales.read','purchases.read','customers.read','suppliers.read','reports.read','accounting.read']
  };
  const can = (cap) => {
    const list = CAPS[state.user && state.user.role] || [];
    return list.includes('*') || list.includes(cap);
  };

  function shell(activeKey, title, body) {
    const brand = (state.cfg && state.cfg.brand) || 'ERP';
    const initials = (state.user && state.user.name || '?').slice(0, 1).toUpperCase();
    const navItem = (n) => `<a href="${n.path}" data-nav class="${n.key === activeKey ? 'active' : ''}"><i class="ti ${n.icon}"></i><span>${t(n.key)}</span></a>`;
    const group = (g, label) => {
      const items = NAV.filter((n) => can(n.cap) && n.group === g);
      if (!items.length) return '';
      return `<div class="navgrp">${label}</div>${items.map(navItem).join('')}`;
    };
    const role = (state.user && state.user.role || '').toUpperCase();
    return `
      <div class="shell">
        <aside class="side" id="side">
          <div class="side-brand">
            <span class="brand-logo">${esc((state.cfg && state.cfg.logo_text) || brand.slice(0, 1))}</span>
            <span class="brand-txt"><b>${esc(brand)}</b><small>${esc((state.cfg && state.cfg.brandAr) || '')}</small></span>
          </div>
          <nav class="sidenav">
            ${group('ops', 'العمليات اليومية')}
            ${group('stock', 'المخزون')}
            ${group('people', 'العملاء والموردون')}
            ${group('money', 'المال والتقارير')}
            ${group('setup', 'الإعدادات')}
          </nav>
          <div class="side-foot">
            <a href="#" id="logoutBtn2" class="logout"><i class="ti ti-logout"></i>${t('logout')}</a>
            <div class="side-meta">v1.5 · ${esc(state.user ? state.user.email : '')}</div>
          </div>
        </aside>
        <div class="scrim" id="scrim"></div>
        <div class="main">
          <header class="top">
            <button class="icon" id="menuBtn" aria-label="menu"><i class="ti ti-menu-2"></i></button>
            <h1><i class="ti ${((NAV.find((n) => n.key === activeKey) || {}).icon) || 'ti-point'}"></i>${e(title)}</h1>
            <div class="top-right">
              <button class="icon" id="bellBtn" title="إشعارات"><i class="ti ti-bell"></i></button>
              <div class="top-extra" id="topExtra">
                <span class="ws-chip"><i class="ti ti-building-warehouse"></i>مخزن ${esc((state.cfg && state.cfg.branch && state.cfg.branch.name) || 'الفرع الرئيسي')}</span>
                ${state.cfg && state.cfg.shift ? `<span class="ws-chip"><i class="ti ti-clock-hour-4"></i>وردية #${state.cfg.shift}</span>` : ''}
                ${state.cfg && state.cfg.branches && state.cfg.branches.length ? `<select id="branchSwitch" class="branch-switch" title="تبديل الفرع">
                  ${state.cfg.branches.map((b) => `<option value="${b.id}" ${state.cfg.branch && state.cfg.branch.id === b.id ? 'selected' : ''}>${esc(b.name)}</option>`).join('')}
                  <option value="all" ${S_branchAll() ? 'selected' : ''}>كل الفروع</option>
                </select>` : ''}
                <span class="role-chip">${esc(role)}</span>
                <button class="icon" id="langBtn" title="${t('language')}"><i class="ti ti-language"></i></button>
                <button class="icon" id="themeBtn" title="theme"><i class="ti ti-${state.theme === 'dark' ? 'sun' : 'moon'}"></i></button>
                <a class="icon" href="/store" title="${t('store')}"><i class="ti ti-shopping-bag"></i></a>
                <a class="icon" href="/${state.lang}" title="site"><i class="ti ti-world"></i></a>
                <button class="icon" id="logoutBtn" title="${t('logout')}"><i class="ti ti-logout"></i></button>
              </div>
              <button class="who" id="whoBtn"><span class="avatar">${e(initials)}</span><span class="who-name">${e(state.user ? state.user.name : '')}</span></button>
            </div>
            <div class="notif-panel" id="notifPanel" hidden></div>
          </header>
          ${state.user && state.user.tenant === 'demo' ? `<div class="demo-banner"><i class="ti ti-flask"></i><b>${t('demoBanner')}</b><span class="db-note">— ${t('demoNote')}</span><a href="#" id="resetDemo">${t('resetDemoShort')}</a><span class="db-sep">·</span><a href="#" id="exitDemo">${t('exitDemo')}</a></div>` : ''}
          <div class="content" id="content">${body}</div>
          <footer class="app-foot">${esc(brand)} ERP · v1.5 · ${new Date().getFullYear()}</footer>
        </div>
      </div>`;
  }

  function S_branchAll() {
    return document.cookie.split(';').some((c) => c.trim() === 'sw_branch=all');
  }

  function bindShell() {
    const side = document.getElementById('side');
    const mb = document.getElementById('menuBtn');
    const scrim = document.getElementById('scrim');
    if (mb) mb.onclick = () => {
      const open = side.classList.toggle('open');
      if (scrim) scrim.classList.toggle('on', open);
    };
    if (scrim) scrim.onclick = () => { side.classList.remove('open'); scrim.classList.remove('on'); };
    document.querySelectorAll('[data-nav]').forEach((a) => {
      a.onclick = (ev) => { ev.preventDefault(); navigate(a.getAttribute('href')); side.classList.remove('open'); const sc = document.getElementById('scrim'); if (sc) sc.classList.remove('on'); };
    });
    const who = document.getElementById('whoBtn');
    const extra = document.getElementById('topExtra');
    if (who && extra) who.onclick = (ev) => { ev.stopPropagation(); extra.classList.toggle('open'); };
    const bell = document.getElementById('bellBtn');
    if (bell) bell.onclick = async (ev) => {
      ev.stopPropagation();
      const panel = document.getElementById('notifPanel');
      panel.hidden = !panel.hidden;
      if (panel.hidden) return;
      panel.innerHTML = '<div class="muted" style="padding:8px">جاري التحميل…</div>';
      try {
        const data = await api('/api/notifications');
        const list = data.notifications || [];
        panel.innerHTML = `<div class="notif-head"><b>الإشعارات</b><span class="muted">${list.length}</span></div>` + (list.map((n) => `
          <a class="notif-row sev-${esc(n.severity || 'low')}" href="${esc(n.link)}" data-nav>
            <i class="ti ${esc(n.icon)}"></i>
            <span><b>${esc(n.title)}</b><small>${esc(n.detail || '')}</small></span>
          </a>`).join('') || '<div class="muted" style="padding:8px">مفيش إشعارات جديدة</div>');
        panel.querySelectorAll('[data-nav]').forEach((a) => {
          a.onclick = (ev) => { ev.preventDefault(); panel.hidden = true; navigate(a.getAttribute('href')); };
        });
      } catch (e) { panel.innerHTML = '<div class="muted" style="padding:8px">تعذر التحميل</div>'; }
    };
    document.addEventListener('click', (ev) => {
      const panel = document.getElementById('notifPanel');
      if (panel && !panel.hidden && !panel.contains(ev.target) && ev.target.id !== 'bellBtn') panel.hidden = true;
      if (extra && extra.classList.contains('open') && !extra.contains(ev.target) && ev.target.closest('#whoBtn') === null) extra.classList.remove('open');
    });
    const lb = document.getElementById('langBtn');
    if (lb) lb.onclick = () => { state.lang = state.lang === 'ar' ? 'en' : 'ar'; localStorage.setItem('sw_lang', state.lang); applyTheme(); render(); };
    const tb = document.getElementById('themeBtn');
    if (tb) tb.onclick = () => { state.theme = state.theme === 'dark' ? 'light' : 'dark'; localStorage.setItem('sw_theme', state.theme); applyTheme(); render(); };
    const doLogout = async () => { await api('/api/auth/logout', { method: 'POST' }); state.user = null; renderLogin(); };
    const ob = document.getElementById('logoutBtn');
    if (ob) ob.onclick = doLogout;
    const ob2 = document.getElementById('logoutBtn2');
    if (ob2) ob2.onclick = (ev) => { ev.preventDefault(); doLogout(); };
    const bs = document.getElementById('branchSwitch');
    if (bs) bs.onchange = async () => {
      await fetch('/api/session/branch', { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ branch: bs.value }) });
      memo.clear();
      const cfg = await api('/api/public/config');
      S.cfg = cfg; S.user = cfg.user;
      render();
    };
    const ex = document.getElementById('exitDemo');
    if (ex) ex.onclick = async (ev) => {
      ev.preventDefault();
      try { await api('/api/auth/logout', { method: 'POST', body: {} }); } catch (err) { /* ignore */ }
      S.user = null;
      renderLogin();
    };
    const rd = document.getElementById('resetDemo');
    if (rd) rd.onclick = async (ev) => {
      ev.preventDefault();
      if (!confirm('مسح كل بيانات الديمو وإرجاعها زي الأول؟')) return;
      try { await api('/api/demo/reset', { method: 'POST' }); toast(t('saved')); render(); }
      catch (err) { toast(errMsg(err), true); }
    };
  }

  function navigate(path) {
    if (location.pathname === path) { render(); return; }
    history.pushState({}, '', path);
    render();
  }
  window.addEventListener('popstate', () => render());

  window.SW = { state, t, e, money, cur, fmtDate, fmtDay, api, toast, openModal, closeModal, shell, bindShell, can, navigate, errMsg };

  const { state: S } = { state };
  const esc = e;

  function statCard(label, value, sub, cls) {
    return `<div class="stat ${cls || ''}"><div class="lbl">${esc(label)}</div><div class="val">${value}${sub ? ` <small>${esc(sub)}</small>` : ''}</div></div>`;
  }

  function arDigits(n) {
    return String(n).replace(/[0-9]/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]);
  }

  function chart(series) {
    if (!series.length) return `<div class="empty">${t('noData')}</div>`;
    const active = series.filter((s) => Number(s.total) > 0);
    if (active.length <= 1) {
      if (!active.length) return `<div class="chart-note"><span>${t('noSales30')}</span></div>`;
      const only = active[0];
      const n = Number(only.count) || 1;
      const dm = `${String(only.day).slice(8, 10)}/${String(only.day).slice(5, 7)}`;
      const label = S.lang === 'en'
        ? `${n} invoice${n === 1 ? '' : 's'} on ${dm}`
        : n === 1 ? `فاتورة واحدة يوم ${dm}` : n === 2 ? `فاتورتين يوم ${dm}` : `${arDigits(n)} فواتير يوم ${dm}`;
      return `<div class="chart-note"><b>${money(only.total)} ${esc(cur())}</b><span>${label}</span></div>`;
    }
    const max = Math.max.apply(null, series.map((s) => Number(s.total) || 0)) || 1;
    return `<div class="chart">${series.map((s) => {
      const h = Math.max(3, Math.round((Number(s.total) / max) * 130));
      return `<div class="bar" style="height:${h}px" title="${esc(s.day)}: ${money(s.total)}"><span>${esc(fmtDay(s.day))}</span></div>`;
    }).join('')}</div>`;
  }

  function barList(rows, labelKey, valueKey, fmt) {
    if (!rows.length) return `<div class="empty">${t('noData')}</div>`;
    const max = Math.max.apply(null, rows.map((r) => Number(r[valueKey]) || 0)) || 1;
    return `<div class="bar-list">${rows.map((r) => `
      <div class="bar-row"><span>${esc(r[labelKey])}</span><span class="num">${fmt ? fmt(r[valueKey]) : esc(r[valueKey])}</span>
      <div class="bar-track"><div class="bar-fill" style="width:${Math.round((Number(r[valueKey]) / max) * 100)}%"></div></div></div>`).join('')}</div>`;
  }

  /* ---------- dashboard ---------- */
  async function viewDashboard() {
    const d = await api('/api/reports/overview?days=30');
    const fresh = !d.stock.products && !d.totals.periodCount;
    const onboard = fresh ? `
      <div class="card" style="border-color:var(--orange)">
        <h3><i class="ti ti-rocket"></i>${t('startHere')}</h3>
        <p class="muted" style="margin:0 0 12px;font-size:13px">${t('startHereSub')}</p>
        <div class="grid g2" style="gap:10px">
          <a class="btn ghost" href="/app/products" style="justify-content:flex-start"><i class="ti ti-package"></i>1. ${t('stepProducts')}</a>
          <a class="btn ghost" href="/app/customers" style="justify-content:flex-start"><i class="ti ti-users"></i>2. ${t('stepCustomers')}</a>
          <a class="btn ghost" href="/app/pos" style="justify-content:flex-start"><i class="ti ti-device-desktop"></i>3. ${t('stepSale')}</a>
          <a class="btn ghost" href="/app/users" style="justify-content:flex-start"><i class="ti ti-shield-lock"></i>4. ${t('stepUsers')}</a>
        </div>
      </div>` : '';
    const quick = [
      { href: '/app/pos', icon: 'ti-device-desktop', label: t('pos'), cap: 'pos.use' },
      { href: '/app/sales', icon: 'ti-file-invoice', label: t('sales'), cap: 'sales.read' },
      { href: '/app/products', icon: 'ti-package', label: t('products'), cap: 'products.read' },
      { href: '/app/inventory', icon: 'ti-stack-2', label: t('inventory'), cap: 'inventory.read' },
      { href: '/app/accounting', icon: 'ti-scale', label: t('accounting'), cap: 'accounting.read' },
      { href: '/app/receivables', icon: 'ti-wallet', label: t('receivables'), cap: 'customers.read' },
      { href: '/app/orders', icon: 'ti-shopping-bag', label: t('storeOrders'), cap: 'sales.read' },
      { href: '/app/payroll', icon: 'ti-cash-register', label: t('payroll'), cap: 'users.manage' }
    ].filter((q) => can(q.cap));
    const quickCard = `<div class="card"><h3><i class="ti ti-bolt"></i>${t('quickActions')}</h3>
      <div class="grid g4" style="gap:8px">
        ${quick.map((q) => `<a class="btn ghost sm" href="${q.href}" style="justify-content:flex-start;gap:7px"><i class="ti ${q.icon}"></i>${q.label}</a>`).join('')}
      </div></div>`;
    const html = `
      ${onboard}
      ${quickCard}
      <div class="grid g4">
        ${statCard(t('today'), money(d.totals.today), cur())}
        ${statCard(t('last30'), money(d.totals.period), cur())}
        ${statCard(t('salesCount'), d.totals.periodCount, '')}
        ${statCard(t('grossProfit'), money(d.profit.gross), cur(), 'ok')}
      </div>
      <div class="grid g2">
        <div class="card"><h3><i class="ti ti-chart-bar"></i>${t('last30')}</h3>${chart(d.series)}</div>
        <div class="card"><h3><i class="ti ti-trending-up"></i>${t('topProducts')}</h3>${barList(d.topProducts, 'name', 'total', (v) => money(v) + ' ' + cur())}</div>
      </div>
      <div class="grid g2">
        <div class="card">
          <h3><i class="ti ti-alert-triangle"></i>${t('lowStock')}</h3>
          ${d.lowStock.length ? `<div class="tbl-wrap"><table><thead><tr><th>${t('name')}</th><th>${t('stock')}</th><th>${t('reorder')}</th></tr></thead><tbody>
            ${d.lowStock.map((p) => `<tr><td>${esc(S.lang === 'en' && p.name_en ? p.name_en : p.name)}</td><td class="num"><span class="tag warn">${esc(p.qty)}</span></td><td class="num">${esc(p.reorder)}</td></tr>`).join('')}
          </tbody></table></div>` : `<div class="empty">${t('noData')}</div>`}
        </div>
        <div class="card">
          <h3><i class="ti ti-receipt"></i>${t('recentSales')}</h3>
          ${d.recent.length ? `<div class="tbl-wrap"><table><thead><tr><th>${t('invoiceNo')}</th><th>${t('customer')}</th><th>${t('total')}</th><th>${t('date')}</th></tr></thead><tbody>
            ${d.recent.map((s) => `<tr><td class="num">${esc(s.number)}</td><td>${esc(s.customer_name || t('walkIn'))}</td><td class="num">${money(s.total)}</td><td class="muted">${fmtDate(s.created_at)}</td></tr>`).join('')}
          </tbody></table></div>` : `<div class="empty">${t('noData')}</div>`}
        </div>
      </div>
      <div class="grid g4">
        ${statCard(t('stockValue'), money(d.stock.value), cur())}
        ${statCard(t('productsCount'), d.stock.products, '')}
        ${statCard(t('customers'), d.counts.customers, '')}
        ${statCard(t('lowStock'), d.stock.lowCount, '', d.stock.lowCount ? 'warn' : '')}
      </div>`;
    return { title: t('dashboard'), html };
  }

  /* ---------- products ---------- */
  async function loadCategories() {
    if (!S.cache.categories) S.cache.categories = (await api('/api/categories')).categories;
    return S.cache.categories;
  }

  function productForm(p, categories) {
    const v = p || {};
    return `
      <h2>${v.id ? t('edit') : t('add')} · ${t('products')}</h2>
      <form id="prodForm" class="grid g2">
        <div class="field"><label>${t('name')}</label><input name="name" required value="${esc(v.name || '')}"></div>
        <div class="field"><label>${t('nameEn')}</label><input name="name_en" value="${esc(v.name_en || '')}"></div>
        <div class="field"><label>${t('sku')}</label><input name="sku" value="${esc(v.sku || '')}"></div>
        <div class="field"><label>${t('barcode')}</label><input name="barcode" value="${esc(v.barcode || '')}"></div>
        <div class="field"><label>${t('category')}</label><select name="category_id">
          <option value="">—</option>
          ${categories.map((c) => `<option value="${c.id}" ${Number(v.category_id) === c.id ? 'selected' : ''}>${esc(S.lang === 'en' && c.name_en ? c.name_en : c.name)}</option>`).join('')}
        </select></div>
        <div class="field"><label>${t('unit')}</label><input name="unit" value="${esc(v.unit || 'pc')}"></div>
        <div class="field"><label>${t('price')}</label><input name="price" type="number" step="0.01" min="0" value="${esc(v.price != null ? v.price : 0)}"></div>
        <div class="field"><label>${t('cost')}</label><input name="cost" type="number" step="0.01" min="0" value="${esc(v.cost != null ? v.cost : 0)}"></div>
        ${v.id ? '' : `<div class="field"><label>${t('qty')}</label><input name="qty" type="number" step="0.001" value="0"></div>`}
        <div class="field"><label>${t('reorder')}</label><input name="reorder" type="number" step="0.001" value="${esc(v.reorder != null ? v.reorder : 0)}"></div>
        <div class="row end" style="grid-column:1/-1">
          <button type="button" class="btn ghost" id="cancelBtn">${t('cancel')}</button>
          <button type="submit" class="btn primary">${t('save')}</button>
        </div>
      </form>`;
  }

  async function viewProducts() {
    const categories = await loadCategories();
    const products = (await api('/api/products')).products;
    const rows = products.map((p) => {
      const qty = Number(p.qty);
      const cls = qty <= 0 ? 'red' : qty <= Number(p.reorder) ? 'warn' : 'ok';
      return `<tr>
        <td><strong>${esc(S.lang === 'en' && p.name_en ? p.name_en : p.name)}</strong><div class="muted">${esc(p.sku || '')}</div></td>
        <td>${esc(p.category_name || '—')}</td>
        <td class="num">${money(p.price)}</td>
        <td class="num">${money(p.cost)}</td>
        <td class="num"><span class="tag ${cls}">${esc(qty)}</span></td>
        <td class="row end">
          ${can('products.write') ? `<button class="btn sm ghost" data-edit="${p.id}"><i class="ti ti-pencil"></i></button>` : ''}
          ${can('inventory.write') ? `<button class="btn sm ghost" data-adjust="${p.id}"><i class="ti ti-adjustments"></i></button>` : ''}
          ${can('products.write') ? `<button class="btn sm danger" data-del="${p.id}"><i class="ti ti-trash"></i></button>` : ''}
        </td></tr>`;
    }).join('');
    const html = `
      <div class="row">
        <div class="search"><i class="ti ti-search"></i><input id="prodSearch" placeholder="${t('search')}" value=""></div>
        ${can('products.write') ? `<button class="btn primary" id="addProd"><i class="ti ti-plus"></i>${t('add')}</button>` : ''}
      </div>
      <div class="card"><div class="tbl-wrap"><table>
        <thead><tr><th>${t('name')}</th><th>${t('category')}</th><th>${t('price')}</th><th>${t('cost')}</th><th>${t('stock')}</th><th></th></tr></thead>
        <tbody>${rows || `<tr><td colspan="6" class="empty">${t('noData')}</td></tr>`}</tbody>
      </table></div></div>`;
    const bind = () => {
      const byId = (id) => products.find((p) => p.id === Number(id));
      const first = document.getElementById('firstProd');
      if (first) first.onclick = () => { const a = document.getElementById('addProd'); if (a) a.click(); };
      const search = document.getElementById('prodSearch');
      if (search) search.oninput = () => {
        const q = search.value.toLowerCase();
        document.querySelectorAll('tbody tr').forEach((tr) => {
          tr.hidden = q && !tr.textContent.toLowerCase().includes(q);
        });
      };
      const add = document.getElementById('addProd');
      if (add) add.onclick = () => {
        openModal(productForm(null, categories));
        document.getElementById('cancelBtn').onclick = closeModal;
        document.getElementById('prodForm').onsubmit = async (ev) => {
          ev.preventDefault();
          const data = Object.fromEntries(new FormData(ev.target).entries());
          try { await api('/api/products', { method: 'POST', body: data }); closeModal(); toast(t('added')); S.cache.categories = null; render(); }
          catch (err) { toast(errMsg(err), true); }
        };
      };
      document.querySelectorAll('[data-edit]').forEach((b) => {
        b.onclick = () => {
          const p = byId(b.getAttribute('data-edit'));
          openModal(productForm(p, categories));
          document.getElementById('cancelBtn').onclick = closeModal;
          document.getElementById('prodForm').onsubmit = async (ev) => {
            ev.preventDefault();
            const data = Object.fromEntries(new FormData(ev.target).entries());
            try { await api('/api/products/' + p.id, { method: 'PUT', body: data }); closeModal(); toast(t('updated')); render(); }
            catch (err) { toast(errMsg(err), true); }
          };
        };
      });
      document.querySelectorAll('[data-adjust]').forEach((b) => {
        b.onclick = () => {
          const p = byId(b.getAttribute('data-adjust'));
          openModal(`<h2>${t('adjust')} · ${esc(p.name)}</h2>
            <form id="adjForm">
              <div class="field"><label>${t('delta')}</label><input name="delta" type="number" step="0.001" required autofocus></div>
              <div class="field"><label>${t('note')}</label><input name="note"></div>
              <div class="row end"><button type="button" class="btn ghost" id="cancelBtn">${t('cancel')}</button><button class="btn primary" type="submit">${t('save')}</button></div>
            </form>`);
          document.getElementById('cancelBtn').onclick = closeModal;
          document.getElementById('adjForm').onsubmit = async (ev) => {
            ev.preventDefault();
            const data = Object.fromEntries(new FormData(ev.target).entries());
            try { await api('/api/products/' + p.id + '/adjust', { method: 'POST', body: data }); closeModal(); toast(t('updated')); render(); }
            catch (err) { toast(errMsg(err), true); }
          };
        };
      });
      document.querySelectorAll('[data-del]').forEach((b) => {
        b.onclick = async () => {
          if (!confirm(t('confirmDelete'))) return;
          try { await api('/api/products/' + b.getAttribute('data-del'), { method: 'DELETE' }); toast(t('deleted')); render(); }
          catch (err) { toast(errMsg(err), true); }
        };
      });
    };
    return { title: t('products'), html, bind };
  }

  /* ---------- inventory ---------- */
  async function viewInventory() {
    const [ov, mv, stock, trs] = await Promise.all([
      api('/api/reports/overview?days=30'), api('/api/inventory/movements'),
      api('/api/inventory/stock'), api('/api/transfers').catch(() => ({ transfers: [] }))
    ]);
    const typeLabel = (ty) => ({ sale: t('sale'), purchase: t('purchase'), opening: t('opening'), adjust: 'تسوية جرد', return: t('return'), transfer: 'تحويل' }[ty] || ty);
    const branchName = (id) => {
      const b = (S.cfg && S.cfg.branches || []).find((x) => x.id === Number(id));
      return b ? b.name : ('#' + id);
    };
    const ledgerRows = (list) => list.map((m) => `<tr data-ledger="${m.product_id || ''}">
        <td>${esc(m.product_name || '—')}</td>
        <td>${esc(typeLabel(m.type))}</td>
        <td class="num">${esc(m.ref || '—')}</td>
        <td class="num"><span class="tag ${Number(m.delta) < 0 ? 'red' : 'ok'}">${Number(m.delta) > 0 ? '+' : ''}${esc(m.delta)}</span></td>
        <td class="muted">${esc(m.user_name || '—')}</td>
        <td class="muted">${fmtDate(m.created_at)}</td></tr>`).join('');
    const html = `
      <div class="grid g4">
        ${statCard(t('stockValue'), money(ov.stock.value), cur())}
        ${statCard(t('stock'), Math.round(ov.stock.units), '')}
        ${statCard(t('productsCount'), ov.stock.products, '')}
        ${statCard(t('lowStock'), ov.stock.lowCount, '', ov.stock.lowCount ? 'warn' : 'ok')}
      </div>
      <div class="tabs" id="invTabs">
        <button class="active" data-tab="stock">أرصدة المخزون</button>
        <button data-tab="movements">${t('movements')}</button>
        <button data-tab="transfers">التحويلات</button>
        <button data-tab="count">تسويات الجرد</button>
      </div>
      <div id="invBody">
        <div class="pane" data-pane="stock">
          <div class="card">
            <div class="row" style="margin-bottom:10px">
              <div class="search"><i class="ti ti-search"></i><input id="stkSearch" placeholder="ابحث بالاسم أو الباركود"></div>
              <span class="muted">اضغط على أي صنف تشوف حركته ورصيده بالتفصيل</span>
            </div>
            <div class="tbl-wrap"><table>
              <thead><tr><th>${t('name')}</th><th>الباركود</th><th>${t('stock')}</th><th>${t('reorder')}</th><th>القيمة</th></tr></thead>
              <tbody id="stkBody">${stock.products.map((p) => `<tr class="rowclick" data-pid="${p.id}">
                <td>${esc(S.lang === 'en' && p.name_en ? p.name_en : p.name)}</td>
                <td class="num muted">${esc(p.barcode || p.sku || '—')}</td>
                <td class="num"><span class="tag ${Number(p.branch_qty) <= Number(p.reorder) ? 'warn' : 'ok'}">${esc(p.branch_qty)}</span></td>
                <td class="num">${esc(p.reorder)}</td>
                <td class="num">${money(Number(p.branch_qty) * Number(p.cost))}</td></tr>`).join('')}
              </tbody></table></div>
          </div>
        </div>
        <div class="pane" data-pane="movements" hidden>
          <div class="card"><h3><i class="ti ti-arrows-exchange"></i>${t('movements')} — مع مصدر كل حركة</h3>
            <div class="tbl-wrap"><table>
              <thead><tr><th>${t('name')}</th><th>${t('type')}</th><th>المصدر</th><th>${t('delta')}</th><th>المستخدم</th><th>${t('date')}</th></tr></thead>
              <tbody>${ledgerRows(mv.movements.slice(0, 100)) || `<tr><td colspan="6" class="empty">${t('noData')}</td></tr>`}</tbody></table></div>
          </div>
        </div>
        <div class="pane" data-pane="transfers" hidden>
          <div class="card">
            <div class="row" style="margin-bottom:10px"><h3 style="margin:0"><i class="ti ti-arrows-transfer-up"></i>التحويلات بين الفروع</h3>
              <div class="spacer"></div>${can('inventory.write') ? `<button class="btn primary sm" id="newTransfer"><i class="ti ti-plus"></i>تحويل جديد</button>` : ''}</div>
            <div class="tbl-wrap"><table>
              <thead><tr><th>الرقم</th><th>من</th><th>إلى</th><th>${t('items')}</th><th>${t('date')}</th></tr></thead>
              <tbody>${(trs.transfers || []).map((x) => `<tr><td class="num">${esc(x.number)}</td><td>${esc(x.from_name || '—')}</td>
                <td>${esc(x.to_name || '—')}</td><td class="num">${x.items_count}</td><td class="muted">${fmtDate(x.created_at)}</td></tr>`).join('') || `<tr><td colspan="5" class="empty">لسه مفيش تحويلات بين الفروع</td></tr>`}</tbody></table></div>
          </div>
        </div>
        <div class="pane" data-pane="count" hidden>
          <div class="card">
            <h3><i class="ti ti-clipboard-check"></i>تسوية جرد — اكتب الكمية الفعلية اللي عدّيتها</h3>
            <div class="row" style="margin-bottom:10px">
              <div class="search"><i class="ti ti-search"></i><input id="cntSearch" placeholder="ابحث عن صنف"></div>
              <input id="cntReason" placeholder="سبب التسوية (مثال: جرد شهري)" style="max-width:260px">
            </div>
            <div class="tbl-wrap"><table>
              <thead><tr><th>${t('name')}</th><th>رصيد النظام</th><th>الكمية المعدودة</th><th>الفرق</th><th></th></tr></thead>
              <tbody id="cntBody">${stock.products.slice(0, 200).map((p) => `<tr data-crow="${p.id}" data-sys="${p.branch_qty}" data-name="${esc(p.name)}">
                <td>${esc(S.lang === 'en' && p.name_en ? p.name_en : p.name)}</td>
                <td class="num">${esc(p.branch_qty)}</td>
                <td class="num"><input class="cnt-input" type="number" step="0.001" placeholder="—" style="max-width:110px"></td>
                <td class="num cnt-diff muted">—</td>
                <td class="num"><button class="btn sm primary cnt-save" disabled>تسوية</button></td></tr>`).join('')}</tbody></table></div>
          </div>
        </div>
      </div>`;
    const bind = () => {
      document.querySelectorAll('#invTabs button').forEach((b) => {
        b.onclick = () => {
          document.querySelectorAll('#invTabs button').forEach((x) => x.classList.toggle('active', x === b));
          const tab = b.getAttribute('data-tab');
          document.querySelectorAll('#invBody .pane').forEach((p) => { p.hidden = p.getAttribute('data-pane') !== tab; });
        };
      });
      const stkSearch = document.getElementById('stkSearch');
      if (stkSearch) stkSearch.oninput = () => {
        const q = stkSearch.value.toLowerCase();
        document.querySelectorAll('#stkBody tr').forEach((tr) => { tr.hidden = q && !tr.innerText.toLowerCase().includes(q); });
      };
      const cntSearch = document.getElementById('cntSearch');
      if (cntSearch) cntSearch.oninput = () => {
        const q = cntSearch.value.toLowerCase();
        document.querySelectorAll('#cntBody tr').forEach((tr) => { tr.hidden = q && !tr.innerText.toLowerCase().includes(q); });
      };
      document.querySelectorAll('.cnt-input').forEach((inp) => {
        inp.oninput = () => {
          const tr = inp.closest('tr');
          const sys = Number(tr.getAttribute('data-sys'));
          const counted = inp.value === '' ? null : Number(inp.value);
          const diffEl = tr.querySelector('.cnt-diff');
          const btn = tr.querySelector('.cnt-save');
          if (counted === null || Number.isNaN(counted)) { diffEl.textContent = '—'; btn.disabled = true; return; }
          const diff = Math.round((counted - sys) * 1000) / 1000;
          diffEl.textContent = (diff > 0 ? '+' : '') + diff;
          diffEl.className = 'num cnt-diff ' + (diff === 0 ? 'muted' : (diff > 0 ? 'ok' : 'neg'));
          btn.disabled = diff === 0;
        };
      });
      document.querySelectorAll('.cnt-save').forEach((btn) => {
        btn.onclick = async () => {
          const tr = btn.closest('tr');
          const inp = tr.querySelector('.cnt-input');
          const counted = Number(inp.value);
          try {
            await api('/api/inventory/adjust', { method: 'POST', body: { product_id: Number(tr.getAttribute('data-crow')), counted, reason: (document.getElementById('cntReason') || {}).value || '' } });
            toast('اتسجلت تسوية: ' + tr.getAttribute('data-name'));
            render();
          } catch (err) { toast(errMsg(err), true); }
        };
      });
      document.querySelectorAll('[data-pid]').forEach((tr) => {
        tr.onclick = async () => {
          const pid = tr.getAttribute('data-pid');
          if (!pid) return;
          openModal('<h2>حركة الصنف</h2><div class="muted">جاري التحميل…</div>');
          try {
            const data = await api('/api/inventory/ledger?product_id=' + pid);
            const p = data.product;
            const rows = data.movements.map((m) => `<tr><td>${esc(typeLabel(m.type))}</td><td class="num muted">${esc(m.ref || '—')}</td>
              <td class="num"><span class="tag ${Number(m.delta) < 0 ? 'red' : 'ok'}">${Number(m.delta) > 0 ? '+' : ''}${esc(m.delta)}</span></td>
              <td class="num">${esc(m.balance)}</td><td class="muted">${fmtDate(m.created_at)}</td></tr>`).join('');
            openModal(`<h2>${esc(S.lang === 'en' && p.name_en ? p.name_en : p.name)}</h2>
              <div class="row" style="margin-bottom:10px"><span class="tag orange">${esc(p.barcode || p.sku || '')}</span>
                <span class="muted">الرصيد في الفرع: <b>${esc(data.branch_qty)}</b> ${esc(p.unit || '')}</span></div>
              <div class="tbl-wrap"><table><thead><tr><th>الحركة</th><th>المصدر</th><th>${t('delta')}</th><th>الرصيد بعدها</th><th>${t('date')}</th></tr></thead>
              <tbody>${rows || `<tr><td colspan="5" class="empty">${t('noData')}</td></tr>`}</tbody></table></div>
              <div class="row end" style="margin-top:12px"><button class="btn ghost" id="cancelBtn">${t('close')}</button></div>`);
            document.getElementById('cancelBtn').onclick = closeModal;
          } catch (err) { toast(errMsg(err), true); }
        };
      });
      const nt = document.getElementById('newTransfer');
      if (nt) nt.onclick = () => {
        const branches = (S.cfg && S.cfg.branches) || [];
        openModal(`<h2>تحويل مخزون بين الفروع</h2>
          <form id="trForm">
            <div class="field"><label>من فرع</label><select name="from_branch">${branches.map((b) => `<option value="${b.id}">${esc(b.name)}</option>`).join('')}</select></div>
            <div class="field"><label>إلى فرع</label><select name="to_branch">${branches.map((b) => `<option value="${b.id}">${esc(b.name)}</option>`).join('')}</select></div>
            <div class="field"><label>الصنف</label><select name="product_id">${stock.products.map((p) => `<option value="${p.id}">${esc(p.name)} (${esc(p.branch_qty)})</option>`).join('')}</select></div>
            <div class="field"><label>الكمية</label><input name="qty" type="number" min="0.001" step="0.001" required></div>
            <div class="field"><label>ملاحظة</label><input name="note"></div>
            <div class="row end"><button type="button" class="btn ghost" id="cancelBtn">${t('cancel')}</button><button class="btn primary" type="submit">تحويل</button></div>
          </form>`);
        document.getElementById('cancelBtn').onclick = closeModal;
        document.getElementById('trForm').onsubmit = async (ev) => {
          ev.preventDefault();
          const fd = Object.fromEntries(new FormData(ev.target).entries());
          try {
            await api('/api/transfers', { method: 'POST', body: { from_branch: Number(fd.from_branch), to_branch: Number(fd.to_branch), note: fd.note, items: [{ product_id: Number(fd.product_id), qty: Number(fd.qty) }] } });
            closeModal(); toast('اتعمل التحويل'); render();
          } catch (err) { toast(errMsg(err), true); }
        };
      };
    };
    return { title: t('inventory'), html, bind };
  }

  /* ---------- purchases ---------- */
  async function viewPurchases() {
    const [list, sup, prods] = await Promise.all([api('/api/purchases'), api('/api/suppliers'), api('/api/products')]);
    const rows = list.purchases.map((p) => `<tr>
      <td class="num">${esc(p.number)}</td><td>${esc(p.supplier_name || '—')}</td>
      <td class="num">${p.items_count}</td><td class="num">${money(p.total)}</td>
      <td><span class="tag ok">${esc(p.status === 'received' ? t('receive') : p.status)}</span></td>
      <td class="muted">${fmtDate(p.created_at)}</td></tr>`).join('');
    const html = `
      <div class="row">
        <div class="spacer"></div>
        ${can('purchases.write') ? `<button class="btn primary" id="newPurchase"><i class="ti ti-plus"></i>${t('newPurchase')}</button>` : ''}
      </div>
      <div class="card"><div class="tbl-wrap"><table>
        <thead><tr><th>${t('invoiceNo')}</th><th>${t('supplier')}</th><th>${t('items')}</th><th>${t('total')}</th><th>${t('status')}</th><th>${t('date')}</th></tr></thead>
        <tbody>${rows || `<tr><td colspan="6" class="empty">${t('noData')}</td></tr>`}</tbody>
      </table></div></div>`;
    const bind = () => {
      const btn = document.getElementById('newPurchase');
      if (!btn) return;
      btn.onclick = () => {
        const lines = [{ id: Date.now() }];
        const lineHtml = () => lines.map((l) => `
          <div class="row" data-line="${l.id}" style="margin-bottom:8px">
            <select data-p style="flex:2">${prods.products.map((p) => `<option value="${p.id}">${esc(p.name)}</option>`).join('')}</select>
            <input data-q type="number" min="1" step="1" value="1" style="width:80px" title="${t('qty')}">
            <input data-c type="number" min="0" step="0.01" placeholder="${t('cost')}" style="width:110px">
            <button type="button" class="btn sm danger" data-rm><i class="ti ti-trash"></i></button>
          </div>`).join('');
        openModal(`<h2>${t('newPurchase')}</h2>
          <form id="poForm">
            <div class="field"><label>${t('supplier')}</label><select name="supplier_id">
              ${sup.suppliers.map((s) => `<option value="${s.id}">${esc(s.name)}</option>`).join('')}</select></div>
            <div id="lines">${lineHtml()}</div>
            <button type="button" class="btn ghost sm" id="addLine"><i class="ti ti-plus"></i>${t('addItem')}</button>
            <div class="field" style="margin-top:12px"><label>${t('paid')}</label><input name="paid" type="number" step="0.01" value="0"></div>
            <div class="row end"><button type="button" class="btn ghost" id="cancelBtn">${t('cancel')}</button><button class="btn primary" type="submit">${t('save')}</button></div>
          </form>`);
        const rerender = () => { document.getElementById('lines').innerHTML = lineHtml(); bindLines(); };
        const bindLines = () => {
          document.querySelectorAll('#lines [data-rm]').forEach((b) => {
            b.onclick = () => { const row = b.closest('[data-line]'); const id = Number(row.getAttribute('data-line')); const i = lines.findIndex((x) => x.id === id); lines.splice(i, 1); if (!lines.length) lines.push({ id: Date.now() }); rerender(); };
          });
        };
        bindLines();
        document.getElementById('addLine').onclick = () => { lines.push({ id: Date.now() }); rerender(); };
        document.getElementById('cancelBtn').onclick = closeModal;
        document.getElementById('poForm').onsubmit = async (ev) => {
          ev.preventDefault();
          const fd = new FormData(ev.target);
          const items = [];
          document.querySelectorAll('#lines [data-line]').forEach((row) => {
            items.push({ product_id: row.querySelector('[data-p]').value, qty: row.querySelector('[data-q]').value, cost: row.querySelector('[data-c]').value || undefined });
          });
          try {
            await api('/api/purchases', { method: 'POST', body: { supplier_id: fd.get('supplier_id'), paid: fd.get('paid'), items } });
            closeModal(); toast(t('added')); render();
          } catch (err) { toast(errMsg(err), true); }
        };
      };
    };
    return { title: t('purchases'), html, bind };
  }

  /* ---------- sales ---------- */
  function receiptHtml(sale, items) {
    const brand = (S.cfg && S.cfg.brand) || 'ERP';
    return `<div class="receipt-paper" id="receiptPaper">
      <h3>${esc(brand)}</h3>
      <div class="rc-meta">${esc(sale.number)} · ${fmtDate(sale.created_at)}<br>${t('cashier')}: ${esc(sale.user_name || '—')} · ${esc(sale.customer_name || t('walkIn'))}</div>
      <table><tbody>
        ${items.map((it) => `<tr><td>${esc(it.name)}<div style="font-size:11px;color:#666">${esc(it.qty)} × ${money(it.price)}</div></td><td class="num" style="text-align:end">${money(it.total)}</td></tr>`).join('')}
      </tbody></table>
      <div class="rc-tot"><span>${t('subtotal')}</span><span>${money(sale.subtotal)}</span></div>
      ${Number(sale.discount) ? `<div class="rc-tot"><span>${t('discount')}</span><span>${money(-sale.discount)}</span></div>` : ''}
      <div class="rc-tot"><span>${t('tax')}</span><span>${money(sale.tax)}</span></div>
      <div class="rc-tot rc-grand"><span>${t('total')}</span><span>${money(sale.total)} ${esc(cur())}</span></div>
      <div class="rc-tot"><span>${t('paid')} (${esc(sale.payment_method)})</span><span>${money(sale.paid)}</span></div>
      ${Number(sale.change_due) ? `<div class="rc-tot"><span>${t('change')}</span><span>${money(sale.change_due)}</span></div>` : ''}
      <p style="text-align:center;font-size:11px;color:#666;margin-top:10px">${esc(S.lang === 'ar' ? 'شكرًا لتعاملكم معنا' : 'Thank you for your business')}</p>
    </div>`;
  }

  function showReceipt(sale, items) {
    openModal(`<h2>${t('invoice')} ${esc(sale.number)}</h2>${receiptHtml(sale, items)}
      <div class="row end" style="margin-top:14px">
        <button class="btn ghost" id="closeRc">${t('close')}</button>
        <button class="btn primary" id="printRc"><i class="ti ti-printer"></i>${t('print')}</button>
      </div>`);
    document.getElementById('closeRc').onclick = closeModal;
    document.getElementById('printRc').onclick = () => window.print();
  }

  function showReturnForm(sale, items) {
    const box = document.getElementById('modalBox');
    const left = (it) => Math.max(0, Number(it.qty) - Number(it.returned_qty || 0));
    const rows = items.map((it) => `<div class="row" style="justify-content:space-between;gap:8px;padding:6px 0;border-bottom:1px solid var(--line,#eee)">
        <span>${esc(it.name)}</span>
        <span class="muted">${left(it)} / ${it.qty}</span>
        <input type="number" min="0" max="${left(it)}" step="1" value="0" data-ret="${it.id}" style="width:76px" ${left(it) ? '' : 'disabled'}>
      </div>`).join('');
    box.innerHTML = `<div class="row" style="justify-content:space-between"><h3 style="margin:0"><i class="ti ti-arrow-back-up"></i>${t('returns')} — ${esc(sale.number)}</h3>
        <button class="btn sm ghost" id="retClose"><i class="ti ti-x"></i></button></div>
      <p class="muted">${t('items')}: ${items.length}</p>
      <div>${rows}</div>
      <div class="row" style="margin-top:10px;gap:8px">
        <select id="retMethod"><option value="cash">${t('cash')}</option><option value="card">${t('card')}</option></select>
        <input id="retReason" placeholder="${t('description')}">
      </div>
      <div class="row end" style="margin-top:12px"><button class="btn primary" id="retGo">${t('save')}</button></div>`;
    document.getElementById('retClose').onclick = () => closeModal();
    document.getElementById('retGo').onclick = async () => {
      const picked = [...box.querySelectorAll('[data-ret]')]
        .map((i) => ({ sale_item_id: Number(i.getAttribute('data-ret')), qty: Number(i.value) }))
        .filter((x) => x.qty > 0);
      if (!picked.length) return toast(t('noData'), true);
      try {
        await api('/api/sales/' + sale.id + '/return', {
          method: 'POST',
          body: { items: picked, method: document.getElementById('retMethod').value, reason: document.getElementById('retReason').value }
        });
        closeModal(); toast(t('saved')); render();
      } catch (err) { toast(errMsg(err), true); }
    };
  }

  async function viewSales() {
    const list = await api('/api/sales');
    const rows = list.sales.map((s) => `<tr>
      <td class="num">${esc(s.number)}</td>
      <td>${esc(s.customer_name || t('walkIn'))}</td>
      <td class="num">${money(s.total)}</td>
      <td><span class="tag ${s.status === 'void' ? 'red' : 'ok'}">${esc(s.status === 'void' ? t('void') : t('completed'))}</span></td>
      <td><span class="tag">${esc(s.payment_method === 'cash' ? t('cash') : s.payment_method === 'card' ? t('card') : t('credit'))}</span></td>
      <td class="muted">${fmtDate(s.created_at)}</td>
      <td class="row end"><button class="btn sm ghost" data-view="${s.id}"><i class="ti ti-eye"></i></button></td>
    </tr>`).join('');
    const html = `
      <div class="row"><div class="search"><i class="ti ti-search"></i><input id="saleSearch" placeholder="${t('search')}"></div></div>
      <div class="card"><div class="tbl-wrap"><table>
        <thead><tr><th>${t('invoiceNo')}</th><th>${t('customer')}</th><th>${t('total')}</th><th>${t('status')}</th><th>${t('payment')}</th><th>${t('date')}</th><th></th></tr></thead>
        <tbody>${rows || `<tr><td colspan="7" class="empty">${t('noData')}</td></tr>`}</tbody>
      </table></div></div>`;
    const bind = () => {
      const search = document.getElementById('saleSearch');
      if (search) search.oninput = () => {
        const q = search.value.toLowerCase();
        document.querySelectorAll('tbody tr').forEach((tr) => { tr.hidden = q && !tr.textContent.toLowerCase().includes(q); });
      };
      document.querySelectorAll('[data-view]').forEach((b) => {
        b.onclick = async () => {
          try {
            const out = await api('/api/sales/' + b.getAttribute('data-view'));
            showReceipt(out.sale, out.items);
            if (can('sales.write') && out.sale.status !== 'void') {
              const box = document.getElementById('modalBox');
              const rbtn = document.createElement('button');
              rbtn.className = 'btn';
              rbtn.textContent = t('returns');
              rbtn.style.marginInlineEnd = '8px';
              rbtn.onclick = () => showReturnForm(out.sale, out.items);
              box.querySelector('.row.end').prepend(rbtn);
              const btn = document.createElement('button');
              btn.className = 'btn danger';
              btn.textContent = t('void');
              btn.style.marginInlineEnd = '8px';
              btn.onclick = async () => {
                if (!confirm(t('confirmDelete'))) return;
                try { await api('/api/sales/' + out.sale.id + '/void', { method: 'POST' }); closeModal(); toast(t('updated')); render(); }
                catch (err) { toast(errMsg(err), true); }
              };
              box.querySelector('.row.end').prepend(btn);
            }
          } catch (err) { toast(errMsg(err), true); }
        };
      });
    };
    return { title: t('sales'), html, bind };
  }

  /* ---------- POS ---------- */
  async function viewPOS() {
    const [prods, custs] = await Promise.all([api('/api/products'), api('/api/customers')]);
    const cart = [];
    const html = `
      <div class="pos">
        <div class="card">
          <div class="row" style="margin-bottom:12px">
            <div class="search"><i class="ti ti-search"></i><input id="posSearch" placeholder="${t('search')}"></div>
            <input id="posBarcode" placeholder="${t('barcode')}" style="max-width:170px">
          </div>
          <div class="pos-grid" id="posGrid">
            ${prods.products.map((p) => `<button class="prod-btn" data-add="${p.id}">
              <strong>${esc(S.lang === 'en' && p.name_en ? p.name_en : p.name)}</strong>
              <span class="p">${money(p.price)} ${esc(cur())}</span>
              <span class="q">${t('stock')}: ${esc(p.qty)}</span>
            </button>`).join('') || `<div class="empty">${t('noData')}</div>`}
          </div>
        </div>
        <div class="cart">
          <h3 style="display:flex;align-items:center;gap:8px;font-size:15px"><i class="ti ti-shopping-cart" style="color:var(--orange)"></i>${t('cart') || t('checkout')}</h3>
          <div id="cartLines"></div>
          <div class="field" style="margin-top:10px"><label>${t('customer')}</label>
            <select id="posCustomer"><option value="">${t('walkIn')}</option>
              ${custs.customers.map((c) => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}
            </select>
          </div>
          <div class="row" style="gap:8px">
            <div class="field" style="flex:1;margin:0"><label>${t('discount')}</label><input id="posDiscount" type="number" min="0" step="0.01" value="0"></div>
            <div class="field" style="flex:1;margin:0"><label>${t('paid')}</label><input id="posPaid" type="number" min="0" step="0.01" placeholder=""></div>
          </div>
          <div class="totals" id="posTotals"></div>
          <div class="pay-methods" id="payMethods">
            <button data-method="cash" class="active">${t('cash')}</button>
            <button data-method="card">${t('card')}</button>
            <button data-method="credit">${t('credit')}</button>
          </div>
          <div class="row" style="margin-top:12px;gap:8px">
            <button class="btn ghost" id="clearCart" style="flex:1">${t('clear')}</button>
            <button class="btn primary" id="checkout" style="flex:2">${t('checkout')}</button>
          </div>
        </div>
      </div>`;
    let method = 'cash';

    const bind = () => {
      const grid = document.getElementById('posGrid');
      const linesEl = document.getElementById('cartLines');
      const totalsEl = document.getElementById('posTotals');
      const taxRate = Number(S.cfg ? S.cfg.taxRate : 0);

      const totals = () => {
        const sub = cart.reduce((s, l) => s + l.price * l.qty, 0);
        const disc = Math.min(Number(document.getElementById('posDiscount').value) || 0, sub);
        const tax = (sub - disc) * taxRate / 100;
        return { sub, disc, tax, total: sub - disc + tax };
      };
      const paint = () => {
        linesEl.innerHTML = cart.length ? cart.map((l, i) => `
          <div class="cart-line">
            <span class="n">${esc(l.name)}</span>
            <span class="qty"><button data-minus="${i}">−</button><b>${esc(l.qty)}</b><button data-plus="${i}">+</button></span>
            <span class="m">${money(l.price)} × ${esc(l.qty)} = <b>${money(l.price * l.qty)}</b></span>
          </div>`).join('') : `<div class="empty">${t('emptyCart')}<br><small>${t('addToCart')}</small></div>`;
        const tt = totals();
        totalsEl.innerHTML = `
          <div class="line"><span>${t('subtotal')}</span><span class="num">${money(tt.sub)}</span></div>
          ${tt.disc ? `<div class="line"><span>${t('discount')}</span><span class="num">${money(-tt.disc)}</span></div>` : ''}
          <div class="line"><span>${t('tax')} (${taxRate}%)</span><span class="num">${money(tt.tax)}</span></div>
          <div class="line big"><span>${t('total')}</span><span class="num">${money(tt.total)} ${esc(cur())}</span></div>`;
        linesEl.querySelectorAll('[data-plus]').forEach((b) => { b.onclick = () => { const l = cart[Number(b.getAttribute('data-plus'))]; l.qty += 1; paint(); }; });
        linesEl.querySelectorAll('[data-minus]').forEach((b) => { b.onclick = () => { const i = Number(b.getAttribute('data-minus')); cart[i].qty -= 1; if (cart[i].qty <= 0) cart.splice(i, 1); paint(); }; });
      };

      const addProduct = (p) => {
        const found = cart.find((l) => l.product_id === p.id);
        if (found) found.qty += 1;
        else cart.push({ product_id: p.id, name: S.lang === 'en' && p.name_en ? p.name_en : p.name, price: Number(p.price), qty: 1, stock: Number(p.qty) });
        paint();
      };
      grid.querySelectorAll('[data-add]').forEach((b) => {
        b.onclick = () => { const p = prods.products.find((x) => x.id === Number(b.getAttribute('data-add'))); if (p) addProduct(p); };
      });
      document.getElementById('posSearch').oninput = (ev) => {
        const q = ev.target.value.toLowerCase();
        grid.querySelectorAll('[data-add]').forEach((b) => {
          const p = prods.products.find((x) => x.id === Number(b.getAttribute('data-add')));
          b.hidden = q && !(p.name + ' ' + (p.name_en || '') + ' ' + (p.sku || '') + ' ' + (p.barcode || '')).toLowerCase().includes(q);
        });
      };
      const bc = document.getElementById('posBarcode');
      bc.onkeydown = async (ev) => {
        if (ev.key !== 'Enter') return;
        const code = bc.value.trim();
        if (!code) return;
        try {
          const out = await api('/api/products/barcode/' + encodeURIComponent(code));
          addProduct(out.product);
          bc.value = '';
        } catch (err) { toast('Not found', true); }
      };
      document.getElementById('posDiscount').oninput = paint;
      document.querySelectorAll('#payMethods button').forEach((b) => {
        b.onclick = () => {
          method = b.getAttribute('data-method');
          document.querySelectorAll('#payMethods button').forEach((x) => x.classList.toggle('active', x === b));
        };
      });
      document.getElementById('clearCart').onclick = () => { cart.length = 0; paint(); };
      document.getElementById('checkout').onclick = async () => {
        if (!cart.length) return toast(t('emptyCart'), true);
        const tt = totals();
        const paidEl = document.getElementById('posPaid');
        const body = {
          items: cart.map((l) => ({ product_id: l.product_id, qty: l.qty, price: l.price })),
          discount: tt.disc,
          customer_id: document.getElementById('posCustomer').value || null,
          payment_method: method,
          paid: method === 'credit' ? 0 : (paidEl.value ? Number(paidEl.value) : tt.total)
        };
        try {
          const out = await api('/api/sales', { method: 'POST', body });
          cart.length = 0;
          paidEl.value = '';
          document.getElementById('posDiscount').value = '0';
          paint();
          showReceipt(out.sale, out.items);
        } catch (err) { toast(errMsg(err), true); }
      };
      paint();
    };
    return { title: t('pos'), html, bind };
  }

  /* ---------- customers / suppliers ---------- */
  async function viewCustomers() {
    const list = await api('/api/customers');
    const rows = list.customers.map((c) => `<tr>
      <td><strong>${esc(c.name)}</strong></td><td>${esc(c.phone || '—')}</td><td>${esc(c.email || '—')}</td>
      <td class="num">${money(c.balance)}</td>
      <td class="row end">${can('customers.write') ? `<button class="btn sm ghost" data-edit="${c.id}"><i class="ti ti-pencil"></i></button>` : ''}
      ${can('customers.write') ? `<button class="btn sm danger" data-del="${c.id}"><i class="ti ti-trash"></i></button>` : ''}</td>
    </tr>`).join('');
    const html = `
      <div class="row"><div class="search"><i class="ti ti-search"></i><input id="cSearch" placeholder="${t('search')}"></div>
        ${can('customers.write') ? `<button class="btn primary" id="addC"><i class="ti ti-plus"></i>${t('add')}</button>` : ''}</div>
      <div class="card"><div class="tbl-wrap"><table>
        <thead><tr><th>${t('name')}</th><th>${t('phone')}</th><th>${t('email')}</th><th>${t('total')}</th><th></th></tr></thead>
        <tbody>${rows || `<tr><td colspan="5" class="empty">${t('noData')}</td></tr>`}</tbody></table></div></div>`;
    const bind = () => {
      const search = document.getElementById('cSearch');
      if (search) search.oninput = () => { const q = search.value.toLowerCase(); document.querySelectorAll('tbody tr').forEach((tr) => { tr.hidden = q && !tr.textContent.toLowerCase().includes(q); }); };
      const form = (c) => `<h2>${c ? t('edit') : t('add')} · ${t('customers')}</h2>
        <form id="cForm">
          <div class="field"><label>${t('name')}</label><input name="name" required value="${esc(c ? c.name : '')}"></div>
          <div class="field"><label>${t('phone')}</label><input name="phone" value="${esc(c ? c.phone || '' : '')}"></div>
          <div class="field"><label>${t('email')}</label><input name="email" type="email" value="${esc(c ? c.email || '' : '')}"></div>
          <div class="field"><label>${t('address')}</label><input name="address" value="${esc(c ? c.address || '' : '')}"></div>
          <div class="row end"><button type="button" class="btn ghost" id="cancelBtn">${t('cancel')}</button><button class="btn primary" type="submit">${t('save')}</button></div>
        </form>`;
      const add = document.getElementById('addC');
      if (add) add.onclick = () => {
        openModal(form(null));
        document.getElementById('cancelBtn').onclick = closeModal;
        document.getElementById('cForm').onsubmit = async (ev) => {
          ev.preventDefault();
          try { await api('/api/customers', { method: 'POST', body: Object.fromEntries(new FormData(ev.target).entries()) }); closeModal(); toast(t('added')); render(); }
          catch (err) { toast(errMsg(err), true); }
        };
      };
      document.querySelectorAll('[data-edit]').forEach((b) => {
        b.onclick = () => {
          const c = list.customers.find((x) => x.id === Number(b.getAttribute('data-edit')));
          openModal(form(c));
          document.getElementById('cancelBtn').onclick = closeModal;
          document.getElementById('cForm').onsubmit = async (ev) => {
            ev.preventDefault();
            try { await api('/api/customers/' + c.id, { method: 'PUT', body: Object.fromEntries(new FormData(ev.target).entries()) }); closeModal(); toast(t('updated')); render(); }
            catch (err) { toast(errMsg(err), true); }
          };
        };
      });
      document.querySelectorAll('[data-del]').forEach((b) => {
        b.onclick = async () => {
          if (!confirm(t('confirmDelete'))) return;
          try { await api('/api/customers/' + b.getAttribute('data-del'), { method: 'DELETE' }); toast(t('deleted')); render(); }
          catch (err) { toast(errMsg(err), true); }
        };
      });
    };
    return { title: t('customers'), html, bind };
  }

  async function viewSuppliers() {
    const list = await api('/api/suppliers');
    const rows = list.suppliers.map((s) => `<tr>
      <td><strong>${esc(s.name)}</strong></td><td>${esc(s.phone || '—')}</td><td>${esc(s.email || '—')}</td><td>${esc(s.address || '—')}</td>
      <td class="row end">${can('suppliers.write') ? `<button class="btn sm ghost" data-edit="${s.id}"><i class="ti ti-pencil"></i></button>` : ''}
      ${can('suppliers.write') ? `<button class="btn sm danger" data-del="${s.id}"><i class="ti ti-trash"></i></button>` : ''}</td></tr>`).join('');
    const html = `
      <div class="row"><div class="spacer"></div>
        ${can('suppliers.write') ? `<button class="btn primary" id="addS"><i class="ti ti-plus"></i>${t('add')}</button>` : ''}</div>
      <div class="card"><div class="tbl-wrap"><table>
        <thead><tr><th>${t('name')}</th><th>${t('phone')}</th><th>${t('email')}</th><th>${t('address')}</th><th></th></tr></thead>
        <tbody>${rows || `<tr><td colspan="5" class="empty">${t('noData')}</td></tr>`}</tbody></table></div></div>`;
    const bind = () => {
      const form = (s) => `<h2>${s ? t('edit') : t('add')} · ${t('suppliers')}</h2>
        <form id="sForm">
          <div class="field"><label>${t('name')}</label><input name="name" required value="${esc(s ? s.name : '')}"></div>
          <div class="field"><label>${t('phone')}</label><input name="phone" value="${esc(s ? s.phone || '' : '')}"></div>
          <div class="field"><label>${t('email')}</label><input name="email" value="${esc(s ? s.email || '' : '')}"></div>
          <div class="field"><label>${t('address')}</label><input name="address" value="${esc(s ? s.address || '' : '')}"></div>
          <div class="row end"><button type="button" class="btn ghost" id="cancelBtn">${t('cancel')}</button><button class="btn primary" type="submit">${t('save')}</button></div>
        </form>`;
      const add = document.getElementById('addS');
      if (add) add.onclick = () => {
        openModal(form(null));
        document.getElementById('cancelBtn').onclick = closeModal;
        document.getElementById('sForm').onsubmit = async (ev) => {
          ev.preventDefault();
          try { await api('/api/suppliers', { method: 'POST', body: Object.fromEntries(new FormData(ev.target).entries()) }); closeModal(); toast(t('added')); render(); }
          catch (err) { toast(errMsg(err), true); }
        };
      };
      document.querySelectorAll('[data-edit]').forEach((b) => {
        b.onclick = () => {
          const s = list.suppliers.find((x) => x.id === Number(b.getAttribute('data-edit')));
          openModal(form(s));
          document.getElementById('cancelBtn').onclick = closeModal;
          document.getElementById('sForm').onsubmit = async (ev) => {
            ev.preventDefault();
            try { await api('/api/suppliers/' + s.id, { method: 'PUT', body: Object.fromEntries(new FormData(ev.target).entries()) }); closeModal(); toast(t('updated')); render(); }
            catch (err) { toast(errMsg(err), true); }
          };
        };
      });
      document.querySelectorAll('[data-del]').forEach((b) => {
        b.onclick = async () => {
          if (!confirm(t('confirmDelete'))) return;
          try { await api('/api/suppliers/' + b.getAttribute('data-del'), { method: 'DELETE' }); toast(t('deleted')); render(); }
          catch (err) { toast(errMsg(err), true); }
        };
      });
    };
    return { title: t('suppliers'), html, bind };
  }


  /* ---------- branches & transfers ---------- */
  async function viewBranches() {
    const [br, tr, prods] = await Promise.all([api('/api/branches'), api('/api/transfers'), api('/api/products')]);
    const cards = br.branches.map((b) => `
      <div class="stat">
        <div class="lbl"><i class="ti ti-building-warehouse"></i>${esc(S.lang === 'en' && b.name_en ? b.name_en : b.name)}${b.is_default ? ` · <span class="tag orange">${t('defaultBranch')}</span>` : ''}</div>
        <div class="val">${Math.round(b.units)} <small>${t('stock')}</small></div>
        <div class="muted">${money(b.value)} ${esc(cur())}</div>
      </div>`).join('');
    const rows = tr.transfers.map((x) => `<tr>
      <td class="num">${esc(x.number)}</td>
      <td>${esc(x.from_name || '—')}</td><td>${esc(x.to_name || '—')}</td>
      <td class="num">${x.items_count}</td><td class="muted">${fmtDate(x.created_at)}</td>
      <td class="row end">${can('inventory.write') ? `<button class="btn sm danger" data-del="${x.id}"><i class="ti ti-trash"></i></button>` : ''}</td>
    </tr>`).join('');
    const html = `
      <div class="grid g4">${cards}</div>
      <div class="row">
        <div class="spacer"></div>
        ${can('inventory.write') ? `<button class="btn primary" id="newTransfer"><i class="ti ti-arrows-exchange"></i>${t('transfer')}</button>` : ''}
      </div>
      <div class="card"><h3><i class="ti ti-arrows-exchange"></i>${t('transfers')}</h3>
        <div class="tbl-wrap"><table><thead><tr><th>#</th><th>${t('fromBranch')}</th><th>${t('toBranch')}</th><th>${t('items')}</th><th>${t('date')}</th><th></th></tr></thead>
        <tbody>${rows || `<tr><td colspan="6" class="empty">${t('noData')}</td></tr>`}</tbody></table></div>
      </div>`;
    const bind = () => {
      document.querySelectorAll('[data-del]').forEach((b) => {
        b.onclick = async () => {
          if (!confirm(t('confirmDelete'))) return;
          try { await api('/api/transfers/' + b.getAttribute('data-del'), { method: 'DELETE' }); toast(t('deleted')); render(); }
          catch (err) { toast(errMsg(err), true); }
        };
      });
      const btn = document.getElementById('newTransfer');
      if (!btn) return;
      btn.onclick = () => {
        const lines = [{ id: Date.now() }];
        const lineHtml = () => lines.map((l) => `
          <div class="row" data-line="${l.id}" style="margin-bottom:8px">
            <select data-p style="flex:2">${prods.products.map((p) => `<option value="${p.id}">${esc(p.name)}</option>`).join('')}</select>
            <input data-q type="number" min="1" step="1" value="1" style="width:90px" title="${t('qty')}">
            <button type="button" class="btn sm danger" data-rm><i class="ti ti-trash"></i></button>
          </div>`).join('');
        openModal(`<h2>${t('transfer')}</h2>
          <form id="trForm">
            <div class="row" style="gap:10px">
              <div class="field" style="flex:1"><label>${t('fromBranch')}</label><select name="from_branch">${br.branches.map((b) => `<option value="${b.id}">${esc(b.name)}</option>`).join('')}</select></div>
              <div class="field" style="flex:1"><label>${t('toBranch')}</label><select name="to_branch">${br.branches.map((b) => `<option value="${b.id}">${esc(b.name)}</option>`).join('')}</select></div>
            </div>
            <div id="lines">${lineHtml()}</div>
            <button type="button" class="btn ghost sm" id="addLine"><i class="ti ti-plus"></i>${t('addItem')}</button>
            <div class="field" style="margin-top:12px"><label>${t('note')}</label><input name="note"></div>
            <div class="row end"><button type="button" class="btn ghost" id="cancelBtn">${t('cancel')}</button><button class="btn primary" type="submit">${t('save')}</button></div>
          </form>`);
        const rerender = () => { document.getElementById('lines').innerHTML = lineHtml(); bindLines(); };
        const bindLines = () => {
          document.querySelectorAll('#lines [data-rm]').forEach((b) => {
            b.onclick = () => { const row = b.closest('[data-line]'); const id = Number(row.getAttribute('data-line')); const i = lines.findIndex((x) => x.id === id); lines.splice(i, 1); if (!lines.length) lines.push({ id: Date.now() }); rerender(); };
          });
        };
        bindLines();
        document.getElementById('addLine').onclick = () => { lines.push({ id: Date.now() }); rerender(); };
        document.getElementById('cancelBtn').onclick = closeModal;
        document.getElementById('trForm').onsubmit = async (ev) => {
          ev.preventDefault();
          const fd = new FormData(ev.target);
          const items = [];
          document.querySelectorAll('#lines [data-line]').forEach((row) => {
            items.push({ product_id: row.querySelector('[data-p]').value, qty: row.querySelector('[data-q]').value });
          });
          try {
            await api('/api/transfers', { method: 'POST', body: { from_branch: fd.get('from_branch'), to_branch: fd.get('to_branch'), note: fd.get('note'), items } });
            closeModal(); toast(t('added')); render();
          } catch (err) { toast(errMsg(err), true); }
        };
      };
    };
    return { title: t('branches'), html, bind };
  }

  /* ---------- expenses + cash drawer ---------- */
  async function viewExpenses() {
    const today = new Date().toISOString().slice(0, 10);
    const [cash, exp] = await Promise.all([api('/api/reports/cash'), api('/api/expenses')]);
    const rows = exp.expenses.map((x) => `<tr>
      <td class="muted">${esc(x.spent_on)}</td><td>${esc(x.category || '—')}</td><td>${esc(x.description || '')}</td>
      <td class="num">${money(x.amount)}</td><td><span class="tag">${esc(x.method === 'card' ? t('card') : t('cash'))}</span></td>
      <td class="row end"><button class="btn sm danger" data-del="${x.id}"><i class="ti ti-trash"></i></button></td></tr>`).join('');
    const html = `
      <div class="grid g4">
        ${statCard(t('cashIn') + ' (' + t('today') + ')', money(cash.cashIn), cur())}
        ${statCard(t('cardIn') + ' (' + t('today') + ')', money(cash.cardIn), cur())}
        ${statCard(t('cashOut') + ' (' + t('today') + ')', money(cash.cashOut), cur(), cash.cashOut ? 'warn' : '')}
        ${statCard(t('expectedDrawer'), money(cash.expectedDrawer), cur(), 'ok')}
      </div>
      <div class="row"><div class="spacer"></div><button class="btn primary" id="addExp"><i class="ti ti-plus"></i>${t('addExpense')}</button></div>
      <div class="card"><h3><i class="ti ti-cash-banknote"></i>${t('expenses')}</h3>
        <div class="tbl-wrap"><table><thead><tr><th>${t('date')}</th><th>${t('category')}</th><th>${t('description')}</th><th>${t('amount')}</th><th>${t('payment')}</th><th></th></tr></thead>
        <tbody>${rows || `<tr><td colspan="6" class="empty">${t('noData')}</td></tr>`}</tbody></table></div></div>`;
    const bind = () => {
      document.getElementById('addExp').onclick = () => {
        openModal(`<h2>${t('addExpense')}</h2>
          <form id="expForm">
            <div class="field"><label>${t('date')}</label><input name="spent_on" type="date" value="${today}"></div>
            <div class="field"><label>${t('category')}</label><input name="category" placeholder="إيجار / كهرباء / مرتبات"></div>
            <div class="field"><label>${t('description')}</label><input name="description"></div>
            <div class="field"><label>${t('amount')}</label><input name="amount" type="number" min="0" step="0.01" required></div>
            <div class="field"><label>${t('payment')}</label><select name="method"><option value="cash">${t('cash')}</option><option value="card">${t('card')}</option></select></div>
            <div class="row end"><button type="button" class="btn ghost" id="cancelBtn">${t('cancel')}</button><button class="btn primary" type="submit">${t('save')}</button></div>
          </form>`);
        document.getElementById('cancelBtn').onclick = closeModal;
        document.getElementById('expForm').onsubmit = async (ev) => {
          ev.preventDefault();
          try { await api('/api/expenses', { method: 'POST', body: Object.fromEntries(new FormData(ev.target).entries()) }); closeModal(); toast(t('added')); render(); }
          catch (err) { toast(errMsg(err), true); }
        };
      };
      document.querySelectorAll('[data-del]').forEach((b) => {
        b.onclick = async () => {
          if (!confirm(t('confirmDelete'))) return;
          try { await api('/api/expenses/' + b.getAttribute('data-del'), { method: 'DELETE' }); toast(t('deleted')); render(); }
          catch (err) { toast(errMsg(err), true); }
        };
      });
    };
    return { title: t('expenses'), html, bind };
  }

  /* ---------- financials ---------- */
  async function viewFinancials() {
    const d = await api('/api/reports/financials');
    const margin = d.revenue ? Math.round((d.netProfit / d.revenue) * 100) : 0;
    const expRows = d.expenses.map((x) => `<tr><td>${esc(x.category)}</td><td class="num">${money(x.total)}</td></tr>`).join('');
    const html = `
      <div class="grid g4">
        ${statCard(t('revenue'), money(d.revenue), cur())}
        ${statCard(t('grossProfit'), money(d.grossProfit), cur(), 'ok')}
        ${statCard(t('expensesTotal'), money(d.expensesTotal), cur(), d.expensesTotal ? 'warn' : '')}
        ${statCard(t('netProfit'), money(d.netProfit), cur(), d.netProfit >= 0 ? 'ok' : 'warn')}
      </div>
      <div class="grid g2">
        <div class="card"><h3><i class="ti ti-receipt"></i>${t('financials')}</h3>
          <table><tbody>
            <tr><td>${t('revenue')}</td><td class="num">${money(d.revenue)}</td></tr>
            <tr><td>${t('discounts')}</td><td class="num">${money(d.discounts)}</td></tr>
            <tr><td>${t('taxCollected')}</td><td class="num">${money(d.taxCollected)}</td></tr>
            <tr><td>${t('cogs')}</td><td class="num">${money(-d.cogs)}</td></tr>
            <tr><td><b>${t('grossProfit')}</b></td><td class="num"><b>${money(d.grossProfit)}</b></td></tr>
            <tr><td>${t('expensesTotal')}</td><td class="num">${money(-d.expensesTotal)}</td></tr>
            <tr><td><b>${t('netProfit')}</b></td><td class="num"><b>${money(d.netProfit)}</b></td></tr>
            <tr><td>${t('margin')}</td><td class="num">${margin}%</td></tr>
            <tr><td>${t('salesCount')}</td><td class="num">${d.invoices}</td></tr>
          </tbody></table>
        </div>
        <div class="card"><h3><i class="ti ti-cash-banknote"></i>${t('expenses')}</h3>
          ${d.expenses.length ? `<table><tbody>${expRows}</tbody></table>` : `<div class="empty">${t('noData')}</div>`}
        </div>
      </div>`;
    return { title: t('financials'), html };
  }

  /* ---------- reports ---------- */
  async function viewReports() {
    const d = await api('/api/reports/overview?days=30');
    const payLabel = (m) => (m === 'cash' ? t('cash') : m === 'card' ? t('card') : t('credit'));
    const html = `
      <div class="grid g4">
        ${statCard(t('last30'), money(d.totals.period), cur())}
        ${statCard(t('salesCount'), d.totals.periodCount, '')}
        ${statCard(t('avgTicket'), money(d.totals.avgTicket), cur())}
        ${statCard(t('grossProfit'), money(d.profit.gross), cur(), 'ok')}
      </div>
      <div class="card"><h3><i class="ti ti-chart-bar"></i>${t('last30')}</h3>${chart(d.series)}</div>
      <div class="grid g3">
        <div class="card"><h3><i class="ti ti-trending-up"></i>${t('topProducts')}</h3>${barList(d.topProducts, 'name', 'total', (v) => money(v))}</div>
        <div class="card"><h3><i class="ti ti-credit-card"></i>${t('byPayment')}</h3>${barList(d.payments.map((p) => ({ name: payLabel(p.payment_method), total: p.total })), 'name', 'total', (v) => money(v))}</div>
        <div class="card"><h3><i class="ti ti-user-check"></i>${t('byCashier')}</h3>${barList(d.cashiers, 'name', 'total', (v) => money(v))}</div>
      </div>
      <div class="grid g4">
        ${statCard(t('stockValue'), money(d.stock.value), cur())}
        ${statCard(t('grossProfit'), money(d.profit.gross), cur(), 'ok')}
        ${statCard(t('purchases'), money(d.counts.purchasesTotal), cur())}
        ${statCard(t('lowStock'), d.stock.lowCount, '', d.stock.lowCount ? 'warn' : 'ok')}
      </div>`;
    return { title: t('reports'), html };
  }

  /* ---------- users ---------- */
  async function viewUsers() {
    const list = await api('/api/users');
    const rows = list.users.map((u) => `<tr>
      <td><strong>${esc(u.name)}</strong><div class="muted">${esc(u.email)}</div></td>
      <td><span class="tag orange">${esc(u.role)}</span></td>
      <td>${esc(u.branch_name || '—')}${u.branch_default ? ' <span class="muted" style="font-size:11px">(افتراضي)</span>' : ''}</td>
      <td><span class="tag ${u.active ? 'ok' : 'red'}">${esc(u.active ? t('active') : t('inactive'))}</span></td>
      <td class="row end"><button class="btn sm ghost" data-edit="${u.id}"><i class="ti ti-pencil"></i></button>
      <button class="btn sm danger" data-del="${u.id}"><i class="ti ti-trash"></i></button></td></tr>`).join('');
    const html = `
      <div class="row"><div class="spacer"></div><button class="btn primary" id="addU"><i class="ti ti-plus"></i>${t('addUser')}</button></div>
      <div class="card"><div class="tbl-wrap"><table>
        <thead><tr><th>${t('name')}</th><th>${t('role')}</th><th>الفرع</th><th>${t('status')}</th><th></th></tr></thead>
        <tbody>${rows}</tbody></table></div></div>`;
    const bind = () => {
      const roleOpts = (sel) => ['admin', 'manager', 'cashier', 'viewer'].map((r) => `<option value="${r}" ${sel === r ? 'selected' : ''}>${r}</option>`).join('');
      const form = (u) => `<h2>${u ? t('edit') : t('addUser')}</h2>
        <form id="uForm">
          <div class="field"><label>${t('name')}</label><input name="name" required value="${esc(u ? u.name : '')}"></div>
          ${u ? '' : `<div class="field"><label>${t('email')}</label><input name="email" type="email" required></div>`}
          <div class="field"><label>${t('role')}</label><select name="role">${roleOpts(u ? u.role : 'cashier')}</select></div>
          <div class="field"><label>الفرع</label><select name="branch_id"><option value="">—</option>
            ${(S.cfg && S.cfg.branches ? S.cfg.branches : []).map((b) => `<option value="${b.id}" ${u && Number(u.branch_id) === b.id ? 'selected' : ''}>${esc(b.name)}</option>`).join('')}</select></div>
          <div class="field"><label>${t('password')}${u ? ' (اتركه فاضي للتغيير)' : ''}</label><input name="password" type="password" ${u ? '' : 'required minlength="6"'}></div>
          ${u ? `<div class="field"><label>${t('active')}</label><select name="active"><option value="true" ${u.active ? 'selected' : ''}>${t('active')}</option><option value="false" ${!u.active ? 'selected' : ''}>${t('inactive')}</option></select></div>` : ''}
          <div class="row end"><button type="button" class="btn ghost" id="cancelBtn">${t('cancel')}</button><button class="btn primary" type="submit">${t('save')}</button></div>
        </form>`;
      document.getElementById('addU').onclick = () => {
        openModal(form(null));
        document.getElementById('cancelBtn').onclick = closeModal;
        document.getElementById('uForm').onsubmit = async (ev) => {
          ev.preventDefault();
          try { await api('/api/users', { method: 'POST', body: Object.fromEntries(new FormData(ev.target).entries()) }); closeModal(); toast(t('added')); render(); }
          catch (err) { toast(errMsg(err), true); }
        };
      };
      document.querySelectorAll('[data-edit]').forEach((b) => {
        b.onclick = () => {
          const u = list.users.find((x) => x.id === Number(b.getAttribute('data-edit')));
          openModal(form(u));
          document.getElementById('cancelBtn').onclick = closeModal;
          document.getElementById('uForm').onsubmit = async (ev) => {
            ev.preventDefault();
            const body = Object.fromEntries(new FormData(ev.target).entries());
            if (!body.password) delete body.password;
            body.active = body.active === 'true';
            try { await api('/api/users/' + u.id, { method: 'PUT', body }); closeModal(); toast(t('updated')); render(); }
            catch (err) { toast(errMsg(err), true); }
          };
        };
      });
      document.querySelectorAll('[data-del]').forEach((b) => {
        b.onclick = async () => {
          if (!confirm(t('confirmDelete'))) return;
          try { await api('/api/users/' + b.getAttribute('data-del'), { method: 'DELETE' }); toast(t('deleted')); render(); }
          catch (err) { toast(errMsg(err), true); }
        };
      });
    };
    return { title: t('users'), html, bind };
  }

  /* ---------- settings ---------- */
  async function viewSettings() {
    const out = await api('/api/settings');
    const s = out.settings;
    const field = (name, label, type) => `<div class="field"><label>${esc(label)}</label><input name="${name}" type="${type || 'text'}" value="${esc(s[name] || '')}"></div>`;
    const html = `
      <div class="card">
        <h3><i class="ti ti-palette"></i>${t('brand')}</h3>
        <p class="muted" style="margin-top:-6px">${t('settingsNote')}</p>
        <form id="setForm" class="grid g2">
          ${field('brand_name', t('brand'))}
          ${field('brand_name_ar', t('brandAr'))}
          ${field('brand_tagline_ar', 'الشعار (عربي)')}
          ${field('brand_tagline_en', 'Tagline (EN)')}
          ${field('currency', t('currency'))}
          ${field('currency_symbol', t('currencySymbol'))}
          ${field('tax_rate', t('taxRate'), 'number')}
          ${field('support_phone', t('supportPhone'))}
          ${field('support_email', t('supportEmail'))}
          ${field('address_ar', 'العنوان (عربي)')}
          ${field('address_en', 'Address (EN)')}
          ${field('receipt_footer_ar', t('receiptFooter') + ' (AR)')}
          <div class="row end" style="grid-column:1/-1"><button class="btn primary" type="submit">${t('save')}</button></div>
        </form>
      </div>`;
    const bind = () => {
      document.getElementById('setForm').onsubmit = async (ev) => {
        ev.preventDefault();
        try {
          const out2 = await api('/api/settings', { method: 'PUT', body: Object.fromEntries(new FormData(ev.target).entries()) });
          S.cfg = { ...S.cfg, brand: out2.settings.brand_name, currency: out2.settings.currency, currencySymbol: out2.settings.currency_symbol, taxRate: Number(out2.settings.tax_rate) };
          toast(t('saved'));
          render();
        } catch (err) { toast(errMsg(err), true); }
      };
    };
    return { title: t('settings'), html, bind };
  }


  /* ================= v2 views (matched to reference screens) ================= */

  function productImage(p) {
    if (p.image_url) return `<img src="${esc(p.image_url)}" alt="" onerror="this.style.display='none'">`;
    const ch = (p.name || '?').trim().slice(0, 1);
    return `<span class="ph">${esc(ch)}</span>`;
  }

  async function viewPOS() {
    const [prods, custs] = await Promise.all([api('/api/products'), api('/api/customers')]);
    const cats = [];
    prods.products.forEach((p) => { if (p.category_name && !cats.includes(p.category_name)) cats.push(p.category_name); });
    const cart = [];
    let activeCat = '';
    const html = `
      <div class="posv2">
        <div class="card pos-main">
          <div class="row" style="margin-bottom:10px;gap:8px">
            <div class="search"><i class="ti ti-search"></i><input id="posSearch" placeholder="${t('search')}"></div>
            <input id="posBarcode" placeholder="${t('barcode')}" style="max-width:190px">
          </div>
          <div class="chips smart-chips" id="posSmart">
            <button class="chip active" data-smart="">الكل</button>
            <button class="chip" data-smart="quick"><i class="ti ti-bolt"></i> السريعة</button>
            <button class="chip" data-smart="best"><i class="ti ti-flame"></i> الأكثر مبيعًا</button>
          </div>
          <div class="chips" id="posCats">
            ${cats.map((c) => `<button class="chip" data-cat="${esc(c)}">${esc(c)}</button>`).join('')}
          </div>
          <div class="pos-grid" id="posGrid">
            ${prods.products.map((p) => `<button class="pcard" data-add="${p.id}" data-cat="${esc(p.category_name || '')}" data-quick="${quickSet.has(p.id) ? 1 : 0}" data-best="${bestSet.has(p.id) ? 1 : 0}">
              <span class="pimg">${productImage(p)}</span>
              <strong>${esc(S.lang === 'en' && p.name_en ? p.name_en : p.name)}</strong>
              <span class="pp">${money(p.price)}</span>
              <span class="pq">${esc(p.qty)} ${esc(p.unit || '')}</span>
            </button>`).join('') || `<div class="empty">${t('noData')}</div>`}
          </div>
        </div>
        <div class="card cartv2">
          <div class="cart-bar" id="cartBar"><i class="ti ti-shopping-cart"></i> <span>السلة (<b id="cartCountBar">0</b>)</span><span class="spacer"></span><b id="cartTotalBar">0</b><i class="ti ti-chevron-up"></i></div>
          <div class="row" style="margin-bottom:8px">
            <h3 style="margin:0"><i class="ti ti-shopping-cart"></i>${t('cart')}</h3>
            <div class="spacer"></div>
            <button class="btn sm ghost" id="heldBtn" title="${t('heldCarts')}"><i class="ti ti-bookmark"></i> <span id="heldCount">0</span></button>
          </div>
          <div id="cartLines" class="cartlines"></div>
          <div class="field" style="margin-top:8px"><label>${t('customer')}</label>
            <select id="posCustomer"><option value="">${t('walkIn')}</option>
              ${custs.customers.map((c) => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}
            </select>
          </div>
          <div class="row" style="gap:8px">
            <div class="field" style="flex:1;margin:0"><label>${t('discount')}</label><input id="posDiscount" type="number" min="0" step="0.01" value="0"></div>
            <div class="field" style="flex:1;margin:0"><label>${t('shipping')}</label><input id="posShipping" type="number" min="0" step="0.01" value="0"></div>
          </div>
          <div class="totals" id="posTotals"></div>
          <div class="field" style="margin-top:8px"><label>${t('paid')}</label><input id="posPaid" type="number" min="0" step="0.01" placeholder=""></div>
          <div class="pay-methods" id="payMethods">
            <button data-method="cash" class="active">${t('cash')}</button>
            <button data-method="card">${t('card')}</button>
            <button data-method="credit">${t('credit')}</button>
          </div>
          <div class="row" style="margin-top:10px;gap:6px">
            <button class="btn ghost sm" id="holdBtn" style="flex:1">${t('hold')}</button>
            <button class="btn ghost sm" id="saveBtn" style="flex:1">${t('saveDraft')}</button>
            <button class="btn primary" id="checkout" style="flex:1.4">${t('pay')}</button>
          </div>
        </div>
      </div>`;
    let method = 'cash';
    const bind = () => {
      const grid = document.getElementById('posGrid');
      const linesEl = document.getElementById('cartLines');
      const totalsEl = document.getElementById('posTotals');
      const taxRate = Number(S.cfg ? S.cfg.taxRate : 0);
      const HKEY = 'sw_held_carts';
      const held = () => { try { return JSON.parse(localStorage.getItem(HKEY) || '[]'); } catch (e) { return []; } };
      const setHeld = (arr) => { localStorage.setItem(HKEY, JSON.stringify(arr)); paintHeld(); };
      const paintHeld = () => { const el = document.getElementById('heldCount'); if (el) el.textContent = String(held().length); };

      const totals = () => {
        const sub = cart.reduce((x, l) => x + l.price * l.qty, 0);
        const disc = Math.min(Number(document.getElementById('posDiscount').value) || 0, sub);
        const ship = Number(document.getElementById('posShipping').value) || 0;
        const tax = (sub - disc) * taxRate / 100;
        const total = sub - disc + tax + ship;
        const paidRaw = document.getElementById('posPaid').value;
        const paid = paidRaw === '' ? (method === 'credit' ? 0 : total) : Number(paidRaw) || 0;
        return { sub, disc, ship, tax, total, paid, remaining: Math.max(0, total - paid) };
      };
      const paint = () => {
        linesEl.innerHTML = cart.length ? cart.map((l, i) => `
          <div class="cart-line">
            <span class="n">${esc(l.name)}</span>
            <span class="qty"><button data-minus="${i}">−</button><b>${esc(l.qty)}</b><button data-plus="${i}">+</button></span>
            <span class="m">${money(l.price)} × ${esc(l.qty)} = <b>${money(l.price * l.qty)}</b></span>
          </div>`).join('') : `<div class="empty">${t('emptyCart')}<br><small>${t('addToCart')}</small></div>`;
        const tt = totals();
        totalsEl.innerHTML = `
          <div class="line"><span>${t('subtotal')}</span><span class="num">${money(tt.sub)}</span></div>
          ${tt.disc ? `<div class="line"><span>${t('discount')}</span><span class="num">${money(-tt.disc)}</span></div>` : ''}
          <div class="line"><span>${t('tax')} (${taxRate}%)</span><span class="num">${money(tt.tax)}</span></div>
          ${tt.ship ? `<div class="line"><span>${t('shipping')}</span><span class="num">${money(tt.ship)}</span></div>` : ''}
          <div class="line big"><span>${t('total')}</span><span class="num">${money(tt.total)} ${esc(cur())}</span></div>
          <div class="line"><span>${t('remaining')}</span><span class="num">${money(tt.remaining)}</span></div>`;
        linesEl.querySelectorAll('[data-plus]').forEach((b) => { b.onclick = () => { cart[Number(b.getAttribute('data-plus'))].qty += 1; paint(); }; });
        linesEl.querySelectorAll('[data-minus]').forEach((b) => { b.onclick = () => { const i = Number(b.getAttribute('data-minus')); cart[i].qty -= 1; if (cart[i].qty <= 0) cart.splice(i, 1); paint(); }; });
        paintHeld();
      };
      const addProduct = (p) => {
        const found = cart.find((l) => l.product_id === p.id);
        if (found) found.qty += 1;
        else cart.push({ product_id: p.id, name: S.lang === 'en' && p.name_en ? p.name_en : p.name, price: Number(p.price), qty: 1 });
        paint();
      };
      grid.querySelectorAll('[data-add]').forEach((b) => {
        b.onclick = () => { const p = prods.products.find((x) => x.id === Number(b.getAttribute('data-add'))); if (p) addProduct(p); };
      });
      let smart = '';
      const applyFilter = () => {
        const q = (document.getElementById('posSearch').value || '').toLowerCase();
        grid.querySelectorAll('[data-add]').forEach((b) => {
          const p = prods.products.find((x) => x.id === Number(b.getAttribute('data-add')));
          const hay = ((p.name || '') + ' ' + (p.name_en || '') + ' ' + (p.sku || '') + ' ' + (p.barcode || '')).toLowerCase();
          let show = true;
          if (activeCat && b.getAttribute('data-cat') !== activeCat) show = false;
          if (smart === 'quick' && b.getAttribute('data-quick') !== '1') show = false;
          if (smart === 'best' && b.getAttribute('data-best') !== '1') show = false;
          if (q && !hay.includes(q)) show = false;
          b.hidden = !show;
        });
      };
      document.querySelectorAll('#posSmart .chip').forEach((c) => {
        c.onclick = () => {
          smart = c.getAttribute('data-smart');
          document.querySelectorAll('#posSmart .chip').forEach((x) => x.classList.toggle('active', x === c));
          activeCat = '';
          document.querySelectorAll('#posCats .chip').forEach((x) => x.classList.remove('active'));
          applyFilter();
        };
      });
      document.querySelectorAll('#posCats .chip').forEach((c) => {
        c.onclick = () => {
          activeCat = c.getAttribute('data-cat');
          document.querySelectorAll('#posCats .chip').forEach((x) => x.classList.toggle('active', x === c));
          if (activeCat) {
            smart = '';
            document.querySelectorAll('#posSmart .chip').forEach((x) => x.classList.remove('active'));
          }
          applyFilter();
        };
      });
      document.getElementById('posSearch').oninput = applyFilter;
      const bc = document.getElementById('posBarcode');
      bc.onkeydown = async (ev) => {
        if (ev.key !== 'Enter') return;
        const code = bc.value.trim(); if (!code) return;
        try { const out = await api('/api/products/barcode/' + encodeURIComponent(code)); addProduct(out.product); bc.value = ''; }
        catch (err) { toast('Not found', true); }
      };
      ['posDiscount', 'posShipping', 'posPaid'].forEach((id) => { document.getElementById(id).oninput = paint; });
      document.querySelectorAll('#payMethods button').forEach((b) => {
        b.onclick = () => { method = b.getAttribute('data-method'); document.querySelectorAll('#payMethods button').forEach((x) => x.classList.toggle('active', x === b)); paint(); };
      });
      const holdCart = (label) => {
        if (!cart.length) { toast(t('emptyCart'), true); return; }
        const arr = held();
        arr.push({ at: Date.now(), label: label || '', items: cart.slice(), customer: document.getElementById('posCustomer').value, discount: document.getElementById('posDiscount').value, shipping: document.getElementById('posShipping').value });
        setHeld(arr);
        cart.length = 0; paint();
        toast(t('saved'));
      };
      document.getElementById('holdBtn').onclick = () => holdCart(t('hold'));
      document.getElementById('saveBtn').onclick = () => holdCart(t('saveDraft'));
      document.getElementById('heldBtn').onclick = () => {
        const arr = held();
        openModal(`<h2>${t('heldCarts')}</h2>
          ${arr.length ? arr.map((h, i) => `<div class="row" style="border-bottom:1px solid var(--line);padding:8px 0">
            <span>${fmtDate(h.at)} · ${h.items.length} ${t('items')} · ${money(h.items.reduce((x, l) => x + l.price * l.qty, 0))}</span>
            <div class="spacer"></div>
            <button class="btn sm primary" data-resume="${i}">${t('resume')}</button>
            <button class="btn sm danger" data-drop="${i}"><i class="ti ti-trash"></i></button></div>`).join('') : `<div class="empty">${t('noData')}</div>`}
          <div class="row end" style="margin-top:12px"><button class="btn ghost" id="cancelBtn">${t('close')}</button></div>`);
        document.getElementById('cancelBtn').onclick = closeModal;
        document.querySelectorAll('[data-resume]').forEach((b) => {
          b.onclick = () => {
            const i = Number(b.getAttribute('data-resume'));
            const arr2 = held(); const h = arr2[i]; if (!h) return;
            cart.length = 0;
            h.items.forEach((it) => cart.push(it));
            document.getElementById('posCustomer').value = h.customer || '';
            document.getElementById('posDiscount').value = h.discount || 0;
            document.getElementById('posShipping').value = h.shipping || 0;
            arr2.splice(i, 1); setHeld(arr2);
            closeModal(); paint();
          };
        });
        document.querySelectorAll('[data-drop]').forEach((b) => {
          b.onclick = () => { const i = Number(b.getAttribute('data-drop')); const arr2 = held(); arr2.splice(i, 1); setHeld(arr2); closeModal(); };
        });
      };
      document.getElementById('checkout').onclick = async () => {
        if (!cart.length) return toast(t('emptyCart'), true);
        const tt = totals();
        const body = {
          items: cart.map((l) => ({ product_id: l.product_id, qty: l.qty, price: l.price })),
          discount: tt.disc, shipping: tt.ship,
          customer_id: document.getElementById('posCustomer').value || null,
          payment_method: method, paid: method === 'credit' ? tt.paid : tt.paid
        };
        try {
          const out = await api('/api/sales', { method: 'POST', body });
          cart.length = 0;
          document.getElementById('posPaid').value = '';
          document.getElementById('posDiscount').value = '0';
          document.getElementById('posShipping').value = '0';
          paint();
          showReceipt(out.sale, out.items);
        } catch (err) { toast(errMsg(err), true); }
      };
      paint();
    };
    return { title: t('pos'), html, bind };
  }

  async function viewProducts() {
    const categories = await loadCategories();
    const products = (await api('/api/products')).products;
    const rows = products.map((p) => `<tr>
      <td><div class="row" style="gap:8px"><span class="pimg sm">${productImage(p)}</span><strong>${esc(S.lang === 'en' && p.name_en ? p.name_en : p.name)}</strong></div><div class="muted">${esc(p.sku || '')}</div></td>
      <td>${esc(p.unit || 'pc')}</td>
      <td>${esc(p.category_name || '—')}</td>
      <td class="num">${money(p.price)}</td>
      <td class="num">${money(p.cost)}</td>
      <td class="num"><span class="tag ${Number(p.qty) <= 0 ? 'red' : Number(p.qty) <= Number(p.reorder) ? 'warn' : 'ok'}">${esc(p.qty)}</span></td>
      <td><span class="tag ${p.active ? 'ok' : 'red'}">${p.active ? t('active') : t('inactive')}</span></td>
      <td class="row end">
        ${can('products.write') ? `<button class="btn sm ghost" data-edit="${p.id}"><i class="ti ti-pencil"></i></button>` : ''}
        ${can('inventory.write') ? `<button class="btn sm ghost" data-adjust="${p.id}"><i class="ti ti-adjustments"></i></button>` : ''}
        ${can('products.write') ? `<button class="btn sm danger" data-del="${p.id}"><i class="ti ti-trash"></i></button>` : ''}
      </td></tr>`).join('');
    const html = `
      <div class="row">
        <div class="search"><i class="ti ti-search"></i><input id="prodSearch" placeholder="${t('search')}"></div>
        ${can('products.write') ? `<button class="btn ghost" id="catBtn"><i class="ti ti-tags"></i>${t('categories')}</button>` : ''}
        ${can('products.write') ? `<button class="btn primary" id="addProd"><i class="ti ti-plus"></i>${t('add')}</button>` : ''}
      </div>
      <div class="card"><div class="tbl-wrap"><table>
        <thead><tr><th>${t('name')}</th><th>${t('unit')}</th><th>${t('category')}</th><th>${t('price')}</th><th>${t('cost')}</th><th>${t('stock')}</th><th>${t('statusCol')}</th><th></th></tr></thead>
        <tbody>${rows || `<tr><td colspan="8" class="empty">${t('noData')}</td></tr>`}</tbody>
      </table></div></div>`;
    const form = (v) => `
      <h2>${v && v.id ? t('edit') : t('add')} · ${t('products')}</h2>
      <form id="prodForm" class="grid g2">
        <div class="field"><label>${t('name')}</label><input name="name" required value="${esc(v ? v.name : '')}"></div>
        <div class="field"><label>${t('unit')}</label><input name="unit" value="${esc(v ? v.unit || 'pc' : 'pc')}" placeholder="pc / كجم / علبة"></div>
        <div class="field"><label>${t('category')}</label><select name="category_id"><option value="">—</option>
          ${categories.map((c) => `<option value="${c.id}" ${v && Number(v.category_id) === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}</select></div>
        <div class="field"><label>كود المنتج</label><input name="sku" value="${esc(v ? v.sku || '' : '')}"></div>
        <div class="field"><label>${t('price')}</label><input name="price" type="number" step="0.01" min="0" value="${esc(v ? v.price : 0)}"></div>
        <div class="field"><label>${t('cost')}</label><input name="cost" type="number" step="0.01" min="0" value="${esc(v ? v.cost : 0)}"></div>
        ${v && v.id ? '' : `<div class="field"><label>${t('stock')}</label><input name="qty" type="number" step="0.001" value="0"></div>`}
        <div class="field"><label>${t('barcode')}</label><input name="barcode" value="${esc(v ? v.barcode || '' : '')}"></div>
        <div class="field"><label>أقل كمية</label><input name="reorder" type="number" step="0.001" value="${esc(v ? v.reorder : 0)}"></div>
        <div class="field"><label>${t('imageUrl')}</label><input name="image_url" value="${esc(v ? v.image_url || '' : '')}" placeholder="https://..."></div>
        <div class="field"><label>${t('nameEn')}</label><input name="name_en" value="${esc(v ? v.name_en || '' : '')}"></div>
        <div class="row end" style="grid-column:1/-1"><button type="button" class="btn ghost" id="cancelBtn">${t('cancel')}</button><button class="btn primary" type="submit">${t('save')}</button></div>
      </form>`;
    const bind = () => {
      const byId = (id) => products.find((p) => p.id === Number(id));
      document.getElementById('prodSearch').oninput = (ev) => {
        const q = ev.target.value.toLowerCase();
        document.querySelectorAll('tbody tr').forEach((tr) => { tr.hidden = q && !tr.textContent.toLowerCase().includes(q); });
      };
      const add = document.getElementById('addProd');
      if (add) add.onclick = () => {
        openModal(form(null));
        document.getElementById('cancelBtn').onclick = closeModal;
        document.getElementById('prodForm').onsubmit = async (ev) => {
          ev.preventDefault();
          try { await api('/api/products', { method: 'POST', body: Object.fromEntries(new FormData(ev.target).entries()) }); closeModal(); toast(t('added')); S.cache.categories = null; render(); }
          catch (err) { toast(errMsg(err), true); }
        };
      };
      const catBtn = document.getElementById('catBtn');
      if (catBtn) catBtn.onclick = () => {
        openModal(`<h2>${t('categories')}</h2>
          <div>${categories.map((c) => `<div class="row" style="border-bottom:1px solid var(--line);padding:8px 0"><span>${esc(c.name)}</span><div class="spacer"></div><button class="btn sm danger" data-delcat="${c.id}"><i class="ti ti-trash"></i></button></div>`).join('') || `<div class="empty">${t('noData')}</div>`}</div>
          <form id="catForm" class="row" style="margin-top:12px;gap:8px"><input name="name" placeholder="${t('addCategory')}" required style="flex:1"><button class="btn primary" type="submit">${t('add')}</button></form>`);
        document.getElementById('catForm').onsubmit = async (ev) => {
          ev.preventDefault();
          try { await api('/api/categories', { method: 'POST', body: Object.fromEntries(new FormData(ev.target).entries()) }); S.cache.categories = null; closeModal(); toast(t('added')); render(); }
          catch (err) { toast(errMsg(err), true); }
        };
        document.querySelectorAll('[data-delcat]').forEach((b) => {
          b.onclick = async () => {
            if (!confirm(t('confirmDelete'))) return;
            try { await api('/api/categories/' + b.getAttribute('data-delcat'), { method: 'DELETE' }); S.cache.categories = null; closeModal(); render(); }
            catch (err) { toast(errMsg(err), true); }
          };
        });
      };
      document.querySelectorAll('[data-edit]').forEach((b) => {
        b.onclick = () => {
          const p = byId(b.getAttribute('data-edit'));
          openModal(form(p));
          document.getElementById('cancelBtn').onclick = closeModal;
          document.getElementById('prodForm').onsubmit = async (ev) => {
            ev.preventDefault();
            try { await api('/api/products/' + p.id, { method: 'PUT', body: Object.fromEntries(new FormData(ev.target).entries()) }); closeModal(); toast(t('updated')); render(); }
            catch (err) { toast(errMsg(err), true); }
          };
        };
      });
      document.querySelectorAll('[data-adjust]').forEach((b) => {
        b.onclick = () => {
          const p = byId(b.getAttribute('data-adjust'));
          openModal(`<h2>${t('adjust')} · ${esc(p.name)}</h2>
            <form id="adjForm"><div class="field"><label>${t('delta')}</label><input name="delta" type="number" step="0.001" required autofocus></div>
            <div class="field"><label>${t('note')}</label><input name="note"></div>
            <div class="row end"><button type="button" class="btn ghost" id="cancelBtn">${t('cancel')}</button><button class="btn primary" type="submit">${t('save')}</button></div></form>`);
          document.getElementById('cancelBtn').onclick = closeModal;
          document.getElementById('adjForm').onsubmit = async (ev) => {
            ev.preventDefault();
            try { await api('/api/products/' + p.id + '/adjust', { method: 'POST', body: Object.fromEntries(new FormData(ev.target).entries()) }); closeModal(); toast(t('updated')); render(); }
            catch (err) { toast(errMsg(err), true); }
          };
        };
      });
      document.querySelectorAll('[data-del]').forEach((b) => {
        b.onclick = async () => {
          if (!confirm(t('confirmDelete'))) return;
          try { await api('/api/products/' + b.getAttribute('data-del'), { method: 'DELETE' }); toast(t('deleted')); render(); }
          catch (err) { toast(errMsg(err), true); }
        };
      });
    };
    return { title: t('products'), html, bind };
  }


  function soonCard() {
    return `<div class="card"><div class="soon"><i class="ti ti-tools"></i><b>${t('soon')}</b><span>${t('comingSoon')}</span></div></div>`;
  }

  /* ---- sales / invoices v2 ---- */
  async function viewSales() {
    const list = await api('/api/sales');
    const rows = list.sales.map((x) => {
      const paid = Number(x.paid) || 0;
      const total = Number(x.total) || 0;
      const remaining = Math.max(0, total - paid);
      return `<tr>
        <td class="num">${esc(x.number)}</td>
        <td class="muted">${fmtDate(x.created_at)}</td>
        <td>${esc(x.customer_name || t('walkIn'))}</td>
        <td class="num">${money(total)}</td>
        <td class="num">${money(paid)}</td>
        <td class="num">${remaining ? `<span class="tag warn">${money(remaining)}</span>` : '0.00'}</td>
        <td><span class="tag ${x.status === 'void' ? 'red' : 'ok'}">${esc(x.status === 'void' ? t('void') : t('completed'))}</span></td>
        <td class="row end"><button class="btn sm ghost" data-view="${x.id}"><i class="ti ti-eye"></i></button></td>
      </tr>`;
    }).join('');
    const html = `
      <div class="row">
        <div class="search"><i class="ti ti-search"></i><input id="saleSearch" placeholder="${t('search')}"></div>
        <input type="date" id="saleFrom" style="max-width:160px">
        <input type="date" id="saleTo" style="max-width:160px">
        <button class="btn ghost" id="filterBtn"><i class="ti ti-filter"></i>${t('filterBtn')}</button>
        <button class="btn ghost" id="exportBtn"><i class="ti ti-download"></i>${t('export')}</button>
      </div>
      <div class="card"><div class="tbl-wrap"><table>
        <thead><tr><th>${t('invoiceNo')}</th><th>${t('date')}</th><th>${t('customer')}</th><th>${t('total')}</th><th>${t('paid')}</th><th>${t('remaining')}</th><th>${t('statusCol')}</th><th></th></tr></thead>
        <tbody>${rows || `<tr><td colspan="8" class="empty">${t('noData')}</td></tr>`}</tbody>
      </table></div></div>`;
    const bind = () => {
      const search = document.getElementById('saleSearch');
      search.oninput = () => { const q = search.value.toLowerCase(); document.querySelectorAll('tbody tr').forEach((tr) => { tr.hidden = q && !tr.textContent.toLowerCase().includes(q); }); };
      const load = async () => {
        const from = document.getElementById('saleFrom').value;
        const to = document.getElementById('saleTo').value;
        const qs = [];
        if (from) qs.push('from=' + encodeURIComponent(from));
        if (to) qs.push('to=' + encodeURIComponent(to + 'T23:59:59'));
        try { const out = await api('/api/sales' + (qs.length ? '?' + qs.join('&') : '')); S.cache.sales = out.sales; render(); }
        catch (err) { toast(errMsg(err), true); }
      };
      document.getElementById('filterBtn').onclick = load;
      document.getElementById('exportBtn').onclick = () => {
        const head = ['invoice', 'date', 'customer', 'total', 'paid', 'remaining', 'status'];
        const lines = [head.join(',')].concat(list.sales.map((x) => [
          x.number, new Date(x.created_at).toISOString().slice(0, 19), (x.customer_name || 'walk-in'),
          Number(x.total).toFixed(2), Number(x.paid).toFixed(2), Math.max(0, Number(x.total) - Number(x.paid)).toFixed(2), x.status
        ].map((v) => '"' + String(v).replace(/"/g, '""') + '"').join(',')));
        const blob = new Blob(["\ufeff" + lines.join('\n')], { type: 'text/csv;charset=utf-8' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'invoices.csv';
        a.click();
      };
      document.querySelectorAll('[data-view]').forEach((b) => {
        b.onclick = async () => {
          try {
            const out = await api('/api/sales/' + b.getAttribute('data-view'));
            showReceipt(out.sale, out.items);
            if (can('sales.write') && out.sale.status !== 'void') {
              const box = document.getElementById('modalBox');
              const rbtn = document.createElement('button');
              rbtn.className = 'btn';
              rbtn.textContent = t('returns');
              rbtn.style.marginInlineEnd = '8px';
              rbtn.onclick = () => showReturnForm(out.sale, out.items);
              box.querySelector('.row.end').prepend(rbtn);
              const btn = document.createElement('button');
              btn.className = 'btn danger'; btn.textContent = t('void');
              btn.onclick = async () => {
                if (!confirm(t('confirmDelete'))) return;
                try { await api('/api/sales/' + out.sale.id + '/void', { method: 'POST' }); closeModal(); toast(t('updated')); render(); }
                catch (err) { toast(errMsg(err), true); }
              };
              box.querySelector('.row.end').prepend(btn);
            }
          } catch (err) { toast(errMsg(err), true); }
        };
      });
    };
    return { title: t('sales'), html, bind };
  }

  /* ---- customers v2 ---- */
  async function viewCustomers() {
    const list = await api('/api/customers');
    const rows = list.customers.map((c) => `<tr>
      <td><strong>${esc(c.name)}</strong></td>
      <td>${esc(c.phone || '—')}</td><td>${esc(c.email || '—')}</td>
      <td class="num">${c.invoices_count}</td>
      <td class="num">${money(c.remaining || 0)}</td>
      <td class="num">${money(c.balance)}</td>
      <td class="muted">${c.created_at ? new Date(c.created_at).toLocaleDateString(S.lang === 'ar' ? 'ar-EG' : 'en-GB') : '—'}</td>
      <td class="row end">${can('customers.write') ? `<button class="btn sm ghost" data-edit="${c.id}"><i class="ti ti-pencil"></i></button><button class="btn sm danger" data-del="${c.id}"><i class="ti ti-trash"></i></button>` : ''}</td>
    </tr>`).join('');
    const html = `
      <div class="row"><div class="search"><i class="ti ti-search"></i><input id="cSearch" placeholder="${t('search')}"></div>
        ${can('customers.write') ? `<button class="btn primary" id="addC"><i class="ti ti-plus"></i>${t('add')}</button>` : ''}</div>
      <div class="card"><div class="tbl-wrap"><table>
        <thead><tr><th>${t('name')}</th><th>${t('phone')}</th><th>${t('email')}</th><th>${t('invoicesCount')}</th><th>${t('remaining')}</th><th>${t('balance')}</th><th>${t('date')}</th><th></th></tr></thead>
        <tbody>${rows || `<tr><td colspan="8" class="empty">${t('noData')}</td></tr>`}</tbody></table></div></div>`;
    const form = (c) => `<h2>${c ? t('edit') : t('add')} · ${t('customers')}</h2>
      <form id="cForm">
        <div class="field"><label>${t('name')}</label><input name="name" required value="${esc(c ? c.name : '')}"></div>
        <div class="field"><label>${t('phone')}</label><input name="phone" value="${esc(c ? c.phone || '' : '')}"></div>
        <div class="field"><label>${t('email')}</label><input name="email" type="email" value="${esc(c ? c.email || '' : '')}"></div>
        <div class="field"><label>${t('address')}</label><input name="address" value="${esc(c ? c.address || '' : '')}"></div>
        <div class="row end"><button type="button" class="btn ghost" id="cancelBtn">${t('cancel')}</button><button class="btn primary" type="submit">${t('save')}</button></div>
      </form>`;
    const bind = () => {
      const search = document.getElementById('cSearch');
      search.oninput = () => { const q = search.value.toLowerCase(); document.querySelectorAll('tbody tr').forEach((tr) => { tr.hidden = q && !tr.textContent.toLowerCase().includes(q); }); };
      const add = document.getElementById('addC');
      if (add) add.onclick = () => {
        openModal(form(null));
        document.getElementById('cancelBtn').onclick = closeModal;
        document.getElementById('cForm').onsubmit = async (ev) => {
          ev.preventDefault();
          try { await api('/api/customers', { method: 'POST', body: Object.fromEntries(new FormData(ev.target).entries()) }); closeModal(); toast(t('added')); render(); }
          catch (err) { toast(errMsg(err), true); }
        };
      };
      document.querySelectorAll('[data-edit]').forEach((b) => {
        b.onclick = () => {
          const c = list.customers.find((x) => x.id === Number(b.getAttribute('data-edit')));
          openModal(form(c));
          document.getElementById('cancelBtn').onclick = closeModal;
          document.getElementById('cForm').onsubmit = async (ev) => {
            ev.preventDefault();
            try { await api('/api/customers/' + c.id, { method: 'PUT', body: Object.fromEntries(new FormData(ev.target).entries()) }); closeModal(); toast(t('updated')); render(); }
            catch (err) { toast(errMsg(err), true); }
          };
        };
      });
      document.querySelectorAll('[data-del]').forEach((b) => {
        b.onclick = async () => {
          if (!confirm(t('confirmDelete'))) return;
          try { await api('/api/customers/' + b.getAttribute('data-del'), { method: 'DELETE' }); toast(t('deleted')); render(); }
          catch (err) { toast(errMsg(err), true); }
        };
      });
    };
    return { title: t('customers'), html, bind };
  }

  /* ---- shifts ---- */
  async function viewShifts() {
    const [sh, br] = await Promise.all([api('/api/shifts'), api('/api/branches')]);
    const open = sh.shifts.find((x) => x.status === 'open');
    const rows = sh.shifts.map((x) => `<tr>
      <td class="num">#${x.id}</td><td>${esc(x.branch_name || '—')}</td><td>${esc(x.user_name || '—')}</td>
      <td class="num">${money(x.opening_cash)}</td><td class="num">${x.closing_cash == null ? '—' : money(x.closing_cash)}</td>
      <td class="muted">${fmtDate(x.opened_at)}</td>
      <td class="muted">${x.closed_at ? fmtDate(x.closed_at) : '—'}</td>
      <td><span class="tag ${x.status === 'open' ? 'ok' : ''}">${esc(x.status === 'open' ? t('active') : t('inactive'))}</span></td>
    </tr>`).join('');
    const html = `
      <div class="grid g2">
        <div class="card"><h3><i class="ti ti-clock-hour-4"></i>${t('shifts')}</h3>
          ${open ? `<p class="muted">${esc(open.branch_name || '')} · ${fmtDate(open.opened_at)} · ${money(open.opening_cash)} ${esc(cur())}</p>
            <form id="closeForm" class="row" style="gap:8px"><input name="closing_cash" type="number" step="0.01" placeholder="${t('cashIn')}" style="flex:1" required><button class="btn primary" type="submit">${t('close')}</button></form>`
            : `<form id="openForm"><div class="field"><label>${t('branch')}</label><select name="branch_id">${br.branches.map((b) => `<option value="${b.id}">${esc(b.name)}</option>`).join('')}</select></div>
               <div class="field"><label>${t('cashIn')} (${t('cash')})</label><input name="opening_cash" type="number" step="0.01" value="0"></div>
               <button class="btn primary full" type="submit">${t('shifts')} · ${t('add')}</button></form>`}
        </div>
        <div class="card"><h3><i class="ti ti-info-circle"></i>${t('cashDrawer')}</h3>
          <p class="muted">${t('expectedDrawer')}: ${money(0)} — ${t('soon')} (${t('reports')})</p></div>
      </div>
      <div class="card"><div class="tbl-wrap"><table>
        <thead><tr><th>#</th><th>${t('branch')}</th><th>${t('cashier')}</th><th>${t('cashIn')}</th><th>${t('cashOut')}</th><th>${t('from')}</th><th>${t('to')}</th><th>${t('statusCol')}</th></tr></thead>
        <tbody>${rows || `<tr><td colspan="8" class="empty">${t('noData')}</td></tr>`}</tbody></table></div></div>`;
    const bind = () => {
      const of = document.getElementById('openForm');
      if (of) of.onsubmit = async (ev) => {
        ev.preventDefault();
        try { await api('/api/shifts/open', { method: 'POST', body: Object.fromEntries(new FormData(ev.target).entries()) }); toast(t('added')); render(); }
        catch (err) { toast(errMsg(err), true); }
      };
      const cf = document.getElementById('closeForm');
      if (cf) cf.onsubmit = async (ev) => {
        ev.preventDefault();
        try { await api('/api/shifts/' + open.id + '/close', { method: 'POST', body: Object.fromEntries(new FormData(ev.target).entries()) }); toast(t('updated')); render(); }
        catch (err) { toast(errMsg(err), true); }
      };
    };
    return { title: t('shifts'), html, bind };
  }

  /* ---- returns ---- */
  async function viewReturns() {
    const [list, rets] = await Promise.all([api('/api/sales'), api('/api/returns')]);
    const voids = list.sales.filter((x) => x.status === 'void');
    const retRows = (rets.returns || []).map((r) => `<tr><td class="num">${esc(r.number)}</td>
      <td class="num">${esc(r.sale_number)}</td><td class="muted">${fmtDate(r.created_at)}</td>
      <td>${esc(r.customer_name || t('walkIn'))}</td><td class="num">${money(r.total)}</td>
      <td>${esc(r.reason || '')}</td><td><span class="tag">${esc(r.method === 'card' ? t('card') : t('cash'))}</span></td></tr>`).join('');
    const voidRows = voids.map((x) => `<tr><td class="num">${esc(x.number)}</td><td class="muted">${fmtDate(x.created_at)}</td>
      <td>${esc(x.customer_name || t('walkIn'))}</td><td class="num">${money(x.total)}</td>
      <td><span class="tag red">${t('void')}</span></td></tr>`).join('');
    const html = `<div class="card"><h3><i class="ti ti-arrow-back-up"></i>${t('returns')}</h3>
      <div class="tbl-wrap"><table><thead><tr><th>${t('invoiceNo')}</th><th>${t('sales')}</th><th>${t('date')}</th><th>${t('customer')}</th><th>${t('total')}</th><th>${t('description')}</th><th>${t('payment')}</th></tr></thead>
      <tbody>${retRows || `<tr><td colspan="7" class="empty">${t('noData')}</td></tr>`}</tbody></table></div></div>
      <div class="card"><h3><i class="ti ti-ban"></i>${t('void')}</h3>
      <div class="tbl-wrap"><table><thead><tr><th>${t('invoiceNo')}</th><th>${t('date')}</th><th>${t('customer')}</th><th>${t('total')}</th><th>${t('statusCol')}</th></tr></thead>
      <tbody>${voidRows || `<tr><td colspan="5" class="empty">${t('noData')}</td></tr>`}</tbody></table></div></div>`;
    return { title: t('returns'), html };
  }

  /* ---- import ---- */
  async function viewImport() {
    const html = `
      <div class="grid g2">
        <div class="card"><h3><i class="ti ti-file-import"></i>${t('importProducts')}</h3>
          <p class="muted">CSV: name, sku, barcode, price, cost, qty, unit, category</p>
          <div class="row" style="gap:8px;margin-bottom:10px">
            <button class="btn ghost" id="tplBtn"><i class="ti ti-download"></i>${t('downloadTemplate')}</button>
            <input type="file" id="csvFile" accept=".csv,text/csv" style="max-width:220px">
          </div>
          <button class="btn primary" id="runImport">${t('importRun')}</button>
          <p class="muted" id="importMsg" style="margin-top:8px"></p>
        </div>
        <div class="card"><h3><i class="ti ti-users"></i>${t('customers')}</h3>${soonCard()}</div>
      </div>`;
    const bind = () => {
      document.getElementById('tplBtn').onclick = () => {
        const csv = 'name,sku,barcode,price,cost,qty,unit,category\n' + 'منتج تجربة,SKU-9001,2000001,100,60,10,pc,قرطاسية\n';
        const blob = new Blob(["\ufeff" + csv], { type: 'text/csv;charset=utf-8' });
        const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'products-template.csv'; a.click();
      };
      document.getElementById('runImport').onclick = async () => {
        const file = document.getElementById('csvFile').files[0];
        const msg = document.getElementById('importMsg');
        if (!file) { msg.textContent = t('chooseFile'); return; }
        const text = await file.text();
        const lines = text.replace(/\r/g, '').split('\n').filter((l) => l.trim());
        const head = lines.shift().split(',').map((h) => h.trim().toLowerCase());
        let ok = 0, fail = 0;
        for (const line of lines) {
          const cells = line.match(/("[^"]*"|[^,]*)(,|$)/g).map((c) => c.replace(/,$/, '').replace(/^"|"$/g, '').trim());
          const row = {};
          head.forEach((h, i) => { row[h] = cells[i] || ''; });
          try {
            await api('/api/products', { method: 'POST', body: { name: row.name, sku: row.sku, barcode: row.barcode, price: row.price, cost: row.cost, qty: row.qty, unit: row.unit || 'pc' } });
            ok++;
          } catch (err) { fail++; }
        }
        msg.textContent = `${t('imported')}: ${ok} · ${t('error') || 'errors'}: ${fail}`;
        toast(t('imported'));
        render();
      };
    };
    return { title: t('import'), html, bind };
  }

  async function viewHR() {
    const [emp, comm] = await Promise.all([api('/api/hr/employees'), api('/api/hr/commissions')]);
    const branches = (S.cfg && S.cfg.branches) || [];
    const totalComm = (comm.rows || []).reduce((a, r) => a + Number(r.commission || 0), 0);
    const totalSales = (comm.rows || []).reduce((a, r) => a + Number(r.sales || 0), 0);
    const html = `
      <div class="grid g4">
        ${statCard('الموظفين', (emp.employees || []).filter((e) => e.active).length, '')}
        ${statCard('إجمالي المبيعات (الشهر)', money(totalSales), cur())}
        ${statCard('عمولات مستحقة', money(totalComm), cur())}
        ${statCard('متوسط العمولة %', ((emp.employees || []).reduce((a, e) => a + Number(e.commission_percent || 0), 0) / Math.max(1, (emp.employees || []).length)).toFixed(2), '')}
      </div>
      <div class="tabs" id="hrTabs">
        <button class="active" data-tab="emp">الموظفين</button>
        <button data-tab="comm">العمولات</button>
      </div>
      <div id="hrBody">
        <div class="pane" data-pane="emp">
          <div class="card">
            <div class="row" style="margin-bottom:10px"><h3 style="margin:0"><i class="ti ti-id-badge-2"></i>بيانات الموظفين</h3>
              <div class="spacer"></div><button class="btn primary sm" id="newEmp"><i class="ti ti-plus"></i>موظف جديد</button></div>
            <div class="tbl-wrap"><table>
              <thead><tr><th>الاسم</th><th>الوظيفة</th><th>الفرع</th><th>الراتب</th><th>العمولة</th><th>تاريخ التعيين</th><th></th></tr></thead>
              <tbody>${(emp.employees || []).map((e) => `<tr>
                <td>${esc(e.name)}${e.phone ? `<div class="muted" style="font-size:11px">${esc(e.phone)}</div>` : ''}</td>
                <td>${esc(e.position || '—')}</td><td>${esc(e.branch_name || '—')}</td>
                <td class="num">${money(e.salary)}</td><td class="num">${esc(e.commission_percent)}%</td>
                <td class="muted">${e.hire_date ? fmtDate(e.hire_date) : '—'}</td>
                <td class="num"><button class="btn sm ghost" data-edit="${e.id}"><i class="ti ti-pencil"></i></button>
                  <button class="btn sm danger" data-del="${e.id}"><i class="ti ti-trash"></i></button></td>
              </tr>`).join('') || `<tr><td colspan="7" class="empty">لسه مفيش موظفين مسجلين</td></tr>`}</tbody></table></div>
          </div>
        </div>
        <div class="pane" data-pane="comm" hidden>
          <div class="card">
            <h3><i class="ti ti-percentage"></i>عمولات الموظفين — محسوبة من مبيعاتهم الفعلية</h3>
            <div class="row" style="margin-bottom:10px">
              <div class="field" style="margin:0"><label>من</label><input type="date" id="commFrom"></div>
              <div class="field" style="margin:0"><label>إلى</label><input type="date" id="commTo"></div>
              <button class="btn ghost sm" id="commApply">${t('apply')}</button>
            </div>
            <div class="tbl-wrap"><table>
              <thead><tr><th>الموظف</th><th>الفرع</th><th>فواتير</th><th>إجمالي المبيعات</th><th>النسبة</th><th>العمولة</th></tr></thead>
              <tbody id="commBody">${(comm.rows || []).map((r) => `<tr>
                <td>${esc(r.name)}</td><td>${esc(r.branch_name || '—')}</td>
                <td class="num">${r.invoices}</td><td class="num">${money(r.sales)}</td>
                <td class="num">${esc(r.commission_percent)}%</td><td class="num"><b>${money(r.commission)}</b></td></tr>`).join('') || `<tr><td colspan="6" class="empty">${t('noData')}</td></tr>`}</tbody></table></div>
          </div>
        </div>
      </div>`;
    const empForm = (e) => {
      openModal(`<h2>${e ? 'تعديل موظف' : 'موظف جديد'}</h2>
        <form id="empForm" class="grid g2">
          <div class="field"><label>الاسم</label><input name="name" value="${esc(e ? e.name : '')}" required></div>
          <div class="field"><label>الموبايل</label><input name="phone" value="${esc(e && e.phone ? e.phone : '')}"></div>
          <div class="field"><label>الوظيفة</label><input name="position" value="${esc(e && e.position ? e.position : '')}"></div>
          <div class="field"><label>الفرع</label><select name="branch_id">${branches.map((b) => `<option value="${b.id}" ${e && Number(e.branch_id) === b.id ? 'selected' : ''}>${esc(b.name)}</option>`).join('')}</select></div>
          <div class="field"><label>الراتب</label><input name="salary" type="number" step="0.01" value="${esc(e ? e.salary : '0')}"></div>
          <div class="field"><label>نسبة العمولة %</label><input name="commission_percent" type="number" step="0.01" value="${esc(e ? e.commission_percent : '0')}"></div>
          <div class="field"><label>تاريخ التعيين</label><input name="hire_date" type="date" value="${e && e.hire_date ? String(e.hire_date).slice(0, 10) : ''}"></div>
          <div class="row end" style="grid-column:1/-1"><button type="button" class="btn ghost" id="cancelBtn">${t('cancel')}</button><button class="btn primary" type="submit">${t('save')}</button></div>
        </form>`);
      document.getElementById('cancelBtn').onclick = closeModal;
      document.getElementById('empForm').onsubmit = async (ev) => {
        ev.preventDefault();
        const fd = Object.fromEntries(new FormData(ev.target).entries());
        try {
          if (e) await api('/api/hr/employees/' + e.id, { method: 'PUT', body: fd });
          else await api('/api/hr/employees', { method: 'POST', body: fd });
          closeModal(); toast(t('saved')); render();
        } catch (err) { toast(errMsg(err), true); }
      };
    };
    const bind = () => {
      document.querySelectorAll('#hrTabs button').forEach((b) => {
        b.onclick = () => {
          document.querySelectorAll('#hrTabs button').forEach((x) => x.classList.toggle('active', x === b));
          const tab = b.getAttribute('data-tab');
          document.querySelectorAll('#hrBody .pane').forEach((p) => { p.hidden = p.getAttribute('data-pane') !== tab; });
        };
      });
      const ne = document.getElementById('newEmp');
      if (ne) ne.onclick = () => empForm(null);
      document.querySelectorAll('[data-edit]').forEach((b) => {
        b.onclick = () => empForm((emp.employees || []).find((x) => String(x.id) === b.getAttribute('data-edit')));
      });
      document.querySelectorAll('[data-del]').forEach((b) => {
        b.onclick = async () => {
          if (!confirm(t('confirmDelete'))) return;
          try { await api('/api/hr/employees/' + b.getAttribute('data-del'), { method: 'DELETE' }); toast(t('deleted')); render(); }
          catch (err) { toast(errMsg(err), true); }
        };
      });
      const apply = document.getElementById('commApply');
      if (apply) apply.onclick = async () => {
        const from = document.getElementById('commFrom').value;
        const to = document.getElementById('commTo').value;
        const q = new URLSearchParams();
        if (from) q.set('from', from);
        if (to) q.set('to', to);
        const out = await api('/api/hr/commissions?' + q.toString());
        document.getElementById('commBody').innerHTML = (out.rows || []).map((r) => `<tr>
          <td>${esc(r.name)}</td><td>${esc(r.branch_name || '—')}</td><td class="num">${r.invoices}</td>
          <td class="num">${money(r.sales)}</td><td class="num">${esc(r.commission_percent)}%</td>
          <td class="num"><b>${money(r.commission)}</b></td></tr>`).join('') || `<tr><td colspan="6" class="empty">${t('noData')}</td></tr>`;
        wireMobile();
      };
    };
    return { title: t('hr'), html, bind };
  }

  /* ---- settings v2 (tabbed) ---- */
  async function viewSettings() {
    const [out, sub] = await Promise.all([api('/api/settings'), api('/api/account/subscription').catch(() => null)]);
    const st = out.settings;
    const tabs = ['general', 'invoiceSettings', 'taxTab', 'currencyTab', 'paymentMethods', 'branchesTab', 'categoriesTab', 'modulesTab', 'warehousesTab', 'advanced'];
    const subCard = sub && sub.status !== 'demo' ? `<div class="card"><h3><i class="ti ti-clock"></i>${t('subscription')}</h3>
        <div class="grid g3">
          <div><span class="muted">${t('planLabel')}</span><div><b>${esc(sub.plan === 'pro' ? t('planPro') : sub.plan === 'multi' ? t('planMulti') : t('planBasic'))}</b></div></div>
          <div><span class="muted">${t('statusCol')}</span><div><span class="tag ${sub.status === 'trial' ? 'warn' : 'ok'}">${esc(sub.status === 'trial' ? t('trialActive') : t('subActive'))}</span></div></div>
          <div><span class="muted">${t('trialEnds')}</span><div class="num"><b>${sub.trialEndsAt ? fmtDate(sub.trialEndsAt) : '—'}</b>${sub.daysLeft !== null ? ` · ${S.lang === 'en' ? sub.daysLeft + ' ' + t('days') : arDigits(sub.daysLeft) + ' ' + t('dayOne')}` : ''}</div></div>
        </div></div>` : '';
    const html = `
      ${subCard}
      <div class="tabs" id="setTabs">${tabs.map((k, i) => `<button data-tab="${k}" class="${i === 0 ? 'active' : ''}">${t(k)}</button>`).join('')}</div>
      <div id="setBody"></div>`;
    const pane = (key) => {
      if (key === 'general') {
        return `<div class="card"><h3><i class="ti ti-settings"></i>${t('general')}</h3>
          <form id="setForm" class="grid g2">
            <div class="field"><label>${t('storeName')}</label><input name="brand_name" value="${esc(st.brand_name || '')}"></div>
            <div class="field"><label>${t('storeName')} (عربي)</label><input name="brand_name_ar" value="${esc(st.brand_name_ar || '')}"></div>
            <div class="field"><label>${t('storeAddress')}</label><input name="address_ar" value="${esc(st.address_ar || '')}"></div>
            <div class="field"><label>${t('storePhone')}</label><input name="support_phone" value="${esc(st.support_phone || '')}"></div>
            <div class="field"><label>${t('taxNumber')}</label><input name="tax_number" value="${esc(st.tax_number || '')}"></div>
            <div class="field"><label>${t('logo')} (حرف/نص)</label><input name="logo_text" value="${esc(st.logo_text || '')}" maxlength="4"></div>
            <div class="row end" style="grid-column:1/-1"><button class="btn primary" type="submit">${t('save')}</button></div>
          </form></div>`;
      }
      if (key === 'invoiceSettings') {
        return `<div class="card"><h3><i class="ti ti-receipt"></i>${t('invoiceSettings')}</h3>
          <form id="invForm" class="grid g2">
            <div class="field"><label>${t('receiptFooter')} (عربي)</label><input name="receipt_footer_ar" value="${esc(st.receipt_footer_ar || '')}"></div>
            <div class="field"><label>${t('receiptFooter')} (EN)</label><input name="receipt_footer_en" value="${esc(st.receipt_footer_en || '')}"></div>
            <div class="row end" style="grid-column:1/-1"><button class="btn primary" type="submit">${t('save')}</button></div>
          </form></div>`;
      }
      if (key === 'taxTab') {
        return `<div class="card"><h3><i class="ti ti-percentage"></i>${t('taxTab')}</h3>
          <form id="taxForm" class="grid g2">
            <div class="field"><label>${t('taxRate')}</label><input name="tax_rate" type="number" step="0.01" value="${esc(st.tax_rate || '0')}"></div>
            <div class="row end" style="grid-column:1/-1"><button class="btn primary" type="submit">${t('save')}</button></div>
          </form></div>`;
      }
      if (key === 'currencyTab') {
        return `<div class="card"><h3><i class="ti ti-currency-dollar"></i>${t('currencyTab')}</h3>
          <form id="curForm" class="grid g2">
            <div class="field"><label>${t('currency')}</label><input name="currency" value="${esc(st.currency || 'EGP')}"></div>
            <div class="field"><label>${t('currencySymbol')}</label><input name="currency_symbol" value="${esc(st.currency_symbol || '')}"></div>
            <div class="row end" style="grid-column:1/-1"><button class="btn primary" type="submit">${t('save')}</button></div>
          </form></div>`;
      }
      return soonCard();
    };
    const bind = () => {
      const body = document.getElementById('setBody');
      const show = (key) => {
        body.innerHTML = pane(key);
        const form = body.querySelector('form');
        if (form) form.onsubmit = async (ev) => {
          ev.preventDefault();
          try {
            const res = await api('/api/settings', { method: 'PUT', body: Object.fromEntries(new FormData(ev.target).entries()) });
            S.cfg = { ...S.cfg, brand: res.settings.brand_name, currency: res.settings.currency, currencySymbol: res.settings.currency_symbol, taxRate: Number(res.settings.tax_rate) };
            Object.assign(st, res.settings);
            toast(t('saved'));
            render();
          } catch (err) { toast(errMsg(err), true); }
        };
      };
      document.querySelectorAll('#setTabs button').forEach((b) => {
        b.onclick = () => {
          document.querySelectorAll('#setTabs button').forEach((x) => x.classList.toggle('active', x === b));
          show(b.getAttribute('data-tab'));
        };
      });
      show('general');
    };
    return { title: t('settings'), html, bind };
  }


  /* ================= v3: product types, price groups, labels, imports ================= */

  const TYPE_LABEL = { stock: 'مخزون', service: 'خدمة', offer: 'عرض' };

  function printLabels(items) {
    const w = window.open('', '_blank', 'width=900,height=700');
    if (!w) { toast('Popup blocked', true); return; }
    const rows = items.map((p) => `
      <div class="label">
        <div class="lname">${esc(p.name)}</div>
        <div class="lprice">${money(p.price)} ${esc(cur())}</div>
        <svg class="barcode" data-code="${esc(p.barcode || p.sku || String(p.id))}"></svg>
        <div class="lcode">${esc(p.barcode || p.sku || '')}</div>
      </div>`).join('');
    w.document.write(`<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>labels</title>
      <script src="https://cdn.jsdelivr.net/npm/jsbarcode@3.11.6/dist/JsBarcode.all.min.js"><\/script>
      <style>
        body{font-family:system-ui,sans-serif;margin:10px}
        .sheet{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
        .label{border:1px dashed #bbb;border-radius:6px;padding:8px;text-align:center;break-inside:avoid}
        .lname{font-size:11px;font-weight:700;margin-bottom:2px}
        .lprice{font-size:12px;color:#f0512a;font-weight:800}
        .barcode{width:100%;height:44px}
        .lcode{font-size:9px;color:#666;letter-spacing:1px}
      </style></head><body>
      <div class="sheet">${rows}</div>
      <script>
        document.querySelectorAll('.barcode').forEach(function(el){
          try { JsBarcode(el, el.getAttribute('data-code'), {format:'CODE128', displayValue:false, margin:0, height:44}); } catch(e) {}
        });
        setTimeout(function(){ window.print(); }, 600);
      <\/script></body></html>`);
    w.document.close();
  }

  function productFormV3(v, categories, groups) {
    return `
      <h2>${v && v.id ? t('edit') : t('add')} · ${t('products')}</h2>
      <form id="prodForm" class="grid g2">
        <div class="field"><label>${t('name')}</label><input name="name" required value="${esc(v ? v.name : '')}"></div>
        <div class="field"><label>${t('nameEn')}</label><input name="name_en" value="${esc(v ? v.name_en || '' : '')}"></div>
        <div class="field"><label>${t('unit')}</label><input name="unit" value="${esc(v ? v.unit || 'pc' : 'pc')}"></div>
        <div class="field"><label>${t('type')}</label><select name="type">
          <option value="stock" ${v && v.type === 'stock' ? 'selected' : ''}>مخزون</option>
          <option value="service" ${v && v.type === 'service' ? 'selected' : ''}>خدمة</option>
          <option value="offer" ${v && v.type === 'offer' ? 'selected' : ''}>عرض</option>
        </select></div>
        <div class="field"><label>${t('category')}</label><select name="category_id"><option value="">—</option>
          ${categories.map((c) => `<option value="${c.id}" ${v && Number(v.category_id) === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}</select></div>
        <div class="field"><label>${t('price')}</label><input name="price" type="number" step="0.01" min="0" value="${esc(v ? v.price : 0)}"></div>
        <div class="field"><label>${t('cost')}</label><input name="cost" type="number" step="0.01" min="0" value="${esc(v ? v.cost : 0)}"></div>
        <div class="field"><label>${t('barcode')}</label><div class="row" style="gap:6px"><input name="barcode" value="${esc(v ? v.barcode || '' : '')}" style="flex:1"><button type="button" class="btn sm ghost" id="genBarcode"><i class="ti ti-refresh"></i></button></div></div>
        <div class="field"><label>كود المنتج</label><input name="sku" value="${esc(v ? v.sku || '' : '')}"></div>
        ${v && v.id ? '' : `<div class="field"><label>${t('stock')}</label><input name="qty" type="number" step="0.001" value="0"></div>`}
        <div class="field"><label>أقل كمية</label><input name="reorder" type="number" step="0.001" value="${esc(v ? v.reorder : 0)}"></div>
        <div class="field"><label>مجموعة الأسعار</label><select name="price_group_id"><option value="">—</option>
          ${groups.map((g) => `<option value="${g.id}" ${v && Number(v.price_group_id) === g.id ? 'selected' : ''}>${esc(g.name)} (${esc(g.discount_percent)}%)</option>`).join('')}</select></div>
        <div class="field"><label>${t('imageUrl')}</label><input name="image_url" value="${esc(v ? v.image_url || '' : '')}" placeholder="https://..."></div>
        <div class="field" style="grid-column:1/-1"><label>${t('description')}</label><textarea name="description" rows="2">${esc(v ? v.description || '' : '')}</textarea></div>
        <div class="field" style="grid-column:1/-1"><label class="row" style="gap:8px;align-items:center"><input type="checkbox" name="web_visible" style="width:auto" ${!v || v.web_visible ? 'checked' : ''}> إظهار المنتج في المتجر الإلكتروني</label></div>
        <div class="row end" style="grid-column:1/-1"><button type="button" class="btn ghost" id="cancelBtn">${t('cancel')}</button><button class="btn primary" type="submit">${t('save')}</button></div>
      </form>`;
  }

  async function viewProductsV3() {
    const [categories, groups, list] = await Promise.all([loadCategories(), api('/api/price-groups'), api('/api/products')]);
    const products = list.products;
    const rows = products.map((p) => `<tr data-type="${esc(p.type || 'stock')}">
      <td><div class="row" style="gap:8px"><span class="pimg sm">${productImage(p)}</span><strong>${esc(S.lang === 'en' && p.name_en ? p.name_en : p.name)}</strong></div><div class="muted">${esc(p.sku || '')}</div></td>
      <td><span class="tag">${esc(TYPE_LABEL[p.type] || TYPE_LABEL.stock)}</span></td>
      <td>${esc(p.unit || 'pc')}</td>
      <td>${esc(p.category_name || '—')}</td>
      <td class="num">${money(p.price)}</td>
      <td class="num">${money(p.cost)}</td>
      <td class="num"><span class="tag ${Number(p.qty) <= 0 ? 'red' : Number(p.qty) <= Number(p.reorder) ? 'warn' : 'ok'}">${esc(p.qty)}</span></td>
      <td><span class="tag ${p.active ? 'ok' : 'red'}">${p.active ? t('active') : t('inactive')}</span></td>
      <td class="row end">
        ${can('products.write') ? `<button class="btn sm ghost" data-edit="${p.id}"><i class="ti ti-pencil"></i></button>` : ''}
        ${can('products.write') ? `<button class="btn sm ghost" data-label="${p.id}" title="باركود"><i class="ti ti-barcode"></i></button>` : ''}
        ${can('inventory.write') ? `<button class="btn sm ghost" data-adjust="${p.id}"><i class="ti ti-adjustments"></i></button>` : ''}
        ${can('products.write') ? `<button class="btn sm danger" data-del="${p.id}"><i class="ti ti-trash"></i></button>` : ''}
      </td></tr>`).join('');
    const html = `
      <div class="row">
        <div class="search"><i class="ti ti-search"></i><input id="prodSearch" placeholder="${t('search')}"></div>
        ${can('products.write') ? `<button class="btn ghost" id="groupBtn"><i class="ti ti-layers"></i>مجموعات الأسعار</button>` : ''}
        ${can('products.write') ? `<button class="btn ghost" id="catBtn"><i class="ti ti-tags"></i>${t('categories')}</button>` : ''}
        ${can('products.write') ? `<button class="btn primary" id="addProd"><i class="ti ti-plus"></i>${t('add')}</button>` : ''}
      </div>
      <div class="chips" id="typeChips">
        <button class="chip active" data-t="">${t('all')}</button>
        <button class="chip" data-t="stock">مخزون</button>
        <button class="chip" data-t="service">خدمة</button>
        <button class="chip" data-t="offer">عرض</button>
      </div>
      ${products.length ? `<div class="card"><div class="tbl-wrap"><table>
        <thead><tr><th>${t('name')}</th><th>${t('type')}</th><th>${t('unit')}</th><th>${t('category')}</th><th>${t('price')}</th><th>${t('cost')}</th><th>${t('stock')}</th><th>${t('statusCol')}</th><th></th></tr></thead>
        <tbody>${rows}</tbody>
      </table></div></div>` : `<div class="card"><div class="empty" style="padding:26px 14px">
        <div style="font-size:15px;font-weight:700;margin-bottom:6px">${t('firstProduct')}</div>
        <div class="muted" style="margin-bottom:14px;font-size:13px">${t('firstProductSub')}</div>
        <div class="row" style="justify-content:center;gap:8px;flex-wrap:wrap">
          ${can('products.write') ? `<button class="btn primary" id="firstProd"><i class="ti ti-plus"></i>${t('add')}</button>` : ''}
          ${can('products.write') ? `<a class="btn ghost" href="/app/import"><i class="ti ti-file-import"></i>${t('importProducts')}</a>` : ''}
        </div></div></div>`}`;
    const bind = () => {
      const byId = (id) => products.find((p) => p.id === Number(id));
      document.getElementById('prodSearch').oninput = (ev) => {
        const q = ev.target.value.toLowerCase();
        document.querySelectorAll('tbody tr').forEach((tr) => { tr.hidden = q && !tr.textContent.toLowerCase().includes(q); });
      };
      document.querySelectorAll('#typeChips .chip').forEach((c) => {
        c.onclick = () => {
          const ty = c.getAttribute('data-t');
          document.querySelectorAll('#typeChips .chip').forEach((x) => x.classList.toggle('active', x === c));
          document.querySelectorAll('tbody tr[data-type]').forEach((tr) => { tr.hidden = ty && tr.getAttribute('data-type') !== ty; });
        };
      });
      const openForm = (p) => {
        openModal(productFormV3(p, categories, groups.groups));
        const gen = document.getElementById('genBarcode');
        if (gen) gen.onclick = () => {
          const input = document.querySelector('#prodForm [name=barcode]');
          input.value = String(Date.now()).slice(-12);
        };
        document.getElementById('cancelBtn').onclick = closeModal;
        document.getElementById('prodForm').onsubmit = async (ev) => {
          ev.preventDefault();
          const body = Object.fromEntries(new FormData(ev.target).entries());
          body.web_visible = document.querySelector('#prodForm [name=web_visible]').checked;
          try {
            if (p && p.id) await api('/api/products/' + p.id, { method: 'PUT', body });
            else await api('/api/products', { method: 'POST', body });
            closeModal(); toast(t('saved')); S.cache.categories = null; render();
          } catch (err) { toast(errMsg(err), true); }
        };
      };
      const add = document.getElementById('addProd');
      if (add) add.onclick = () => openForm(null);
      document.querySelectorAll('[data-edit]').forEach((b) => { b.onclick = () => openForm(byId(b.getAttribute('data-edit'))); });
      document.querySelectorAll('[data-label]').forEach((b) => {
        b.onclick = () => {
          const p = byId(b.getAttribute('data-label'));
          openModal(`<h2>باركود · ${esc(p.name)}</h2>
            <div class="row" style="gap:8px;margin-bottom:10px">
              <label class="row" style="gap:6px;align-items:center"><input id="lblQty" type="number" min="1" max="60" value="6" style="width:80px"> نسخة</label>
              <button class="btn primary" id="printLbl"><i class="ti ti-printer"></i>${t('print')}</button>
              <button class="btn ghost" id="cancelBtn">${t('close')}</button>
            </div>
            <svg id="bcPreview" style="width:100%;height:70px"></svg>`);
          try { JsBarcode('#bcPreview', p.barcode || p.sku || String(p.id), { format: 'CODE128', displayValue: true, height: 50, margin: 4 }); } catch (e) {}
          document.getElementById('cancelBtn').onclick = closeModal;
          document.getElementById('printLbl').onclick = () => {
            const n = Math.max(1, Math.min(60, Number(document.getElementById('lblQty').value) || 1));
            printLabels(Array.from({ length: n }, () => p));
          };
        };
      });
      const groupBtn = document.getElementById('groupBtn');
      if (groupBtn) groupBtn.onclick = () => {
        openModal(`<h2>مجموعات الأسعار</h2>
          <div>${groups.groups.map((g) => `<div class="row" style="border-bottom:1px solid var(--line);padding:8px 0">
            <span>${esc(g.name)} · ${esc(g.discount_percent)}% · ${g.customers_count} عميل</span><div class="spacer"></div>
            <button class="btn sm danger" data-delgroup="${g.id}"><i class="ti ti-trash"></i></button></div>`).join('') || `<div class="empty">${t('noData')}</div>`}</div>
          <form id="groupForm" class="row" style="margin-top:12px;gap:8px">
            <input name="name" placeholder="اسم المجموعة" required style="flex:2">
            <input name="discount_percent" type="number" step="0.01" min="0" max="100" placeholder="خصم %" style="width:110px">
            <button class="btn primary" type="submit">${t('add')}</button>
          </form>`);
        document.getElementById('groupForm').onsubmit = async (ev) => {
          ev.preventDefault();
          try { await api('/api/price-groups', { method: 'POST', body: Object.fromEntries(new FormData(ev.target).entries()) }); closeModal(); toast(t('added')); render(); }
          catch (err) { toast(errMsg(err), true); }
        };
        document.querySelectorAll('[data-delgroup]').forEach((b) => {
          b.onclick = async () => {
            if (!confirm(t('confirmDelete'))) return;
            try { await api('/api/price-groups/' + b.getAttribute('data-delgroup'), { method: 'DELETE' }); closeModal(); render(); }
            catch (err) { toast(errMsg(err), true); }
          };
        });
      };
      const catBtn = document.getElementById('catBtn');
      if (catBtn) catBtn.onclick = () => {
        openModal(`<h2>${t('categories')}</h2>
          <div>${categories.map((c) => `<div class="row" style="border-bottom:1px solid var(--line);padding:8px 0"><span>${esc(c.name)}</span><div class="spacer"></div><button class="btn sm danger" data-delcat="${c.id}"><i class="ti ti-trash"></i></button></div>`).join('') || `<div class="empty">${t('noData')}</div>`}</div>
          <form id="catForm" class="row" style="margin-top:12px;gap:8px"><input name="name" placeholder="${t('addCategory')}" required style="flex:1"><button class="btn primary" type="submit">${t('add')}</button></form>`);
        document.getElementById('catForm').onsubmit = async (ev) => {
          ev.preventDefault();
          try { await api('/api/categories', { method: 'POST', body: Object.fromEntries(new FormData(ev.target).entries()) }); S.cache.categories = null; closeModal(); toast(t('added')); render(); }
          catch (err) { toast(errMsg(err), true); }
        };
        document.querySelectorAll('[data-delcat]').forEach((b) => {
          b.onclick = async () => {
            if (!confirm(t('confirmDelete'))) return;
            try { await api('/api/categories/' + b.getAttribute('data-delcat'), { method: 'DELETE' }); S.cache.categories = null; closeModal(); render(); }
            catch (err) { toast(errMsg(err), true); }
          };
        });
      };
      document.querySelectorAll('[data-adjust]').forEach((b) => {
        b.onclick = () => {
          const p = byId(b.getAttribute('data-adjust'));
          openModal(`<h2>${t('adjust')} · ${esc(p.name)}</h2>
            <form id="adjForm"><div class="field"><label>${t('delta')}</label><input name="delta" type="number" step="0.001" required autofocus></div>
            <div class="field"><label>${t('note')}</label><input name="note"></div>
            <div class="row end"><button type="button" class="btn ghost" id="cancelBtn">${t('cancel')}</button><button class="btn primary" type="submit">${t('save')}</button></div></form>`);
          document.getElementById('cancelBtn').onclick = closeModal;
          document.getElementById('adjForm').onsubmit = async (ev) => {
            ev.preventDefault();
            try { await api('/api/products/' + p.id + '/adjust', { method: 'POST', body: Object.fromEntries(new FormData(ev.target).entries()) }); closeModal(); toast(t('updated')); render(); }
            catch (err) { toast(errMsg(err), true); }
          };
        };
      });
      document.querySelectorAll('[data-del]').forEach((b) => {
        b.onclick = async () => {
          if (!confirm(t('confirmDelete'))) return;
          try { await api('/api/products/' + b.getAttribute('data-del'), { method: 'DELETE' }); toast(t('deleted')); render(); }
          catch (err) { toast(errMsg(err), true); }
        };
      });
    };
    return { title: t('products'), html, bind };
  }


  /* ================= v3: customers groups, purchases edit/delete, shift report, imports ================= */

  async function viewCustomersV3() {
    const [list, groups] = await Promise.all([api('/api/customers'), api('/api/price-groups')]);
    const rows = list.customers.map((c) => `<tr>
      <td><strong>${esc(c.name)}</strong></td>
      <td>${esc(c.group_name || '—')}</td>
      <td>${esc(c.phone || '—')}</td><td>${esc(c.email || '—')}</td>
      <td class="num">${c.invoices_count}</td>
      <td class="num">${money(c.remaining || 0)}</td>
      <td class="num">${money(c.balance)}</td>
      <td class="row end">${can('customers.write') ? `<button class="btn sm ghost" data-edit="${c.id}"><i class="ti ti-pencil"></i></button><button class="btn sm danger" data-del="${c.id}"><i class="ti ti-trash"></i></button>` : ''}</td>
    </tr>`).join('');
    const html = `
      <div class="row"><div class="search"><i class="ti ti-search"></i><input id="cSearch" placeholder="${t('search')}"></div>
        ${can('customers.write') ? `<button class="btn ghost" id="grpBtn"><i class="ti ti-layers"></i>مجموعات العملاء</button>` : ''}
        ${can('customers.write') ? `<button class="btn primary" id="addC"><i class="ti ti-plus"></i>${t('add')}</button>` : ''}</div>
      <div class="card"><div class="tbl-wrap"><table>
        <thead><tr><th>${t('name')}</th><th>المجموعة</th><th>${t('phone')}</th><th>${t('email')}</th><th>${t('invoicesCount')}</th><th>${t('remaining')}</th><th>${t('balance')}</th><th></th></tr></thead>
        <tbody>${rows || `<tr><td colspan="8" class="empty">${t('noData')}</td></tr>`}</tbody></table></div></div>`;
    const form = (c) => `<h2>${c ? t('edit') : t('add')} · ${t('customers')}</h2>
      <form id="cForm">
        <div class="field"><label>${t('name')}</label><input name="name" required value="${esc(c ? c.name : '')}"></div>
        <div class="field"><label>المجموعة (خصم / مجموعة أسعار)</label><select name="group_id"><option value="">—</option>
          ${groups.groups.map((g) => `<option value="${g.id}" ${c && Number(c.group_id) === g.id ? 'selected' : ''}>${esc(g.name)} (${esc(g.discount_percent)}%)</option>`).join('')}</select></div>
        <div class="field"><label>${t('phone')}</label><input name="phone" value="${esc(c ? c.phone || '' : '')}"></div>
        <div class="field"><label>${t('email')}</label><input name="email" type="email" value="${esc(c ? c.email || '' : '')}"></div>
        <div class="field"><label>${t('address')}</label><input name="address" value="${esc(c ? c.address || '' : '')}"></div>
        <div class="row end"><button type="button" class="btn ghost" id="cancelBtn">${t('cancel')}</button><button class="btn primary" type="submit">${t('save')}</button></div>
      </form>`;
    const bind = () => {
      const search = document.getElementById('cSearch');
      search.oninput = () => { const q = search.value.toLowerCase(); document.querySelectorAll('tbody tr').forEach((tr) => { tr.hidden = q && !tr.textContent.toLowerCase().includes(q); }); };
      const add = document.getElementById('addC');
      if (add) add.onclick = () => {
        openModal(form(null));
        document.getElementById('cancelBtn').onclick = closeModal;
        document.getElementById('cForm').onsubmit = async (ev) => {
          ev.preventDefault();
          try { await api('/api/customers', { method: 'POST', body: Object.fromEntries(new FormData(ev.target).entries()) }); closeModal(); toast(t('added')); render(); }
          catch (err) { toast(errMsg(err), true); }
        };
      };
      const grpBtn = document.getElementById('grpBtn');
      if (grpBtn) grpBtn.onclick = () => {
        openModal(`<h2>مجموعات العملاء</h2>
          <div>${groups.groups.map((g) => `<div class="row" style="border-bottom:1px solid var(--line);padding:8px 0"><span>${esc(g.name)} · خصم ${esc(g.discount_percent)}% · ${g.customers_count} عميل</span><div class="spacer"></div><button class="btn sm danger" data-delgroup="${g.id}"><i class="ti ti-trash"></i></button></div>`).join('') || `<div class="empty">${t('noData')}</div>`}</div>
          <form id="grpForm" class="row" style="margin-top:12px;gap:8px">
            <input name="name" placeholder="اسم المجموعة" required style="flex:2">
            <input name="discount_percent" type="number" step="0.01" min="0" max="100" placeholder="نسبة الخصم %" style="width:140px">
            <button class="btn primary" type="submit">${t('add')}</button>
          </form>`);
        document.getElementById('grpForm').onsubmit = async (ev) => {
          ev.preventDefault();
          try { await api('/api/price-groups', { method: 'POST', body: Object.fromEntries(new FormData(ev.target).entries()) }); closeModal(); toast(t('added')); render(); }
          catch (err) { toast(errMsg(err), true); }
        };
        document.querySelectorAll('[data-delgroup]').forEach((b) => {
          b.onclick = async () => {
            if (!confirm(t('confirmDelete'))) return;
            try { await api('/api/price-groups/' + b.getAttribute('data-delgroup'), { method: 'DELETE' }); closeModal(); render(); }
            catch (err) { toast(errMsg(err), true); }
          };
        });
      };
      document.querySelectorAll('[data-edit]').forEach((b) => {
        b.onclick = () => {
          const c = list.customers.find((x) => x.id === Number(b.getAttribute('data-edit')));
          openModal(form(c));
          document.getElementById('cancelBtn').onclick = closeModal;
          document.getElementById('cForm').onsubmit = async (ev) => {
            ev.preventDefault();
            try { await api('/api/customers/' + c.id, { method: 'PUT', body: Object.fromEntries(new FormData(ev.target).entries()) }); closeModal(); toast(t('updated')); render(); }
            catch (err) { toast(errMsg(err), true); }
          };
        };
      });
      document.querySelectorAll('[data-del]').forEach((b) => {
        b.onclick = async () => {
          if (!confirm(t('confirmDelete'))) return;
          try { await api('/api/customers/' + b.getAttribute('data-del'), { method: 'DELETE' }); toast(t('deleted')); render(); }
          catch (err) { toast(errMsg(err), true); }
        };
      });
    };
    return { title: t('customers'), html, bind };
  }

  async function viewPurchasesV3() {
    const [list, sup, prods] = await Promise.all([api('/api/purchases'), api('/api/suppliers'), api('/api/products')]);
    const rows = list.purchases.map((p) => `<tr>
      <td class="num">${esc(p.number)}</td><td>${esc(p.supplier_name || '—')}</td>
      <td class="num">${p.items_count}</td><td class="num">${money(p.total)}</td><td class="num">${money(p.paid)}</td>
      <td><span class="tag ok">${esc(p.status === 'received' ? t('receive') : p.status)}</span></td>
      <td class="muted">${fmtDate(p.created_at)}</td>
      <td class="row end">
        ${can('purchases.write') ? `<button class="btn sm ghost" data-edit="${p.id}"><i class="ti ti-pencil"></i></button>` : ''}
        ${can('purchases.write') ? `<button class="btn sm danger" data-del="${p.id}"><i class="ti ti-trash"></i></button>` : ''}
      </td></tr>`).join('');
    const html = `
      <div class="row"><div class="spacer"></div>${can('purchases.write') ? `<button class="btn primary" id="newPurchase"><i class="ti ti-plus"></i>${t('newPurchase')}</button>` : ''}</div>
      <div class="card"><div class="tbl-wrap"><table>
        <thead><tr><th>#</th><th>${t('supplier')}</th><th>${t('items')}</th><th>${t('total')}</th><th>${t('paid')}</th><th>${t('statusCol')}</th><th>${t('date')}</th><th></th></tr></thead>
        <tbody>${rows || `<tr><td colspan="8" class="empty">${t('noData')}</td></tr>`}</tbody></table></div></div>`;
    const bind = () => {
      const btn = document.getElementById('newPurchase');
      if (btn) btn.onclick = () => {
        const lines = [{ id: Date.now() }];
        const lineHtml = () => lines.map((l) => `
          <div class="row" data-line="${l.id}" style="margin-bottom:8px">
            <select data-p style="flex:2">${prods.products.map((p) => `<option value="${p.id}">${esc(p.name)}</option>`).join('')}</select>
            <input data-q type="number" min="1" step="1" value="1" style="width:80px">
            <input data-c type="number" min="0" step="0.01" placeholder="${t('cost')}" style="width:110px">
            <button type="button" class="btn sm danger" data-rm><i class="ti ti-trash"></i></button>
          </div>`).join('');
        openModal(`<h2>${t('newPurchase')}</h2>
          <form id="poForm">
            <div class="field"><label>${t('supplier')}</label><select name="supplier_id">${sup.suppliers.map((x) => `<option value="${x.id}">${esc(x.name)}</option>`).join('')}</select></div>
            <div id="lines">${lineHtml()}</div>
            <button type="button" class="btn ghost sm" id="addLine"><i class="ti ti-plus"></i>${t('addItem')}</button>
            <div class="field" style="margin-top:12px"><label>${t('paid')}</label><input name="paid" type="number" step="0.01" value="0"></div>
            <div class="row end"><button type="button" class="btn ghost" id="cancelBtn">${t('cancel')}</button><button class="btn primary" type="submit">${t('save')}</button></div>
          </form>`);
        const rerender = () => { document.getElementById('lines').innerHTML = lineHtml(); bindLines(); };
        const bindLines = () => {
          document.querySelectorAll('#lines [data-rm]').forEach((b) => {
            b.onclick = () => { const row = b.closest('[data-line]'); const id = Number(row.getAttribute('data-line')); const i = lines.findIndex((x) => x.id === id); lines.splice(i, 1); if (!lines.length) lines.push({ id: Date.now() }); rerender(); };
          });
        };
        bindLines();
        document.getElementById('addLine').onclick = () => { lines.push({ id: Date.now() }); rerender(); };
        document.getElementById('cancelBtn').onclick = closeModal;
        document.getElementById('poForm').onsubmit = async (ev) => {
          ev.preventDefault();
          const fd = new FormData(ev.target);
          const items = [];
          document.querySelectorAll('#lines [data-line]').forEach((row) => {
            items.push({ product_id: row.querySelector('[data-p]').value, qty: row.querySelector('[data-q]').value, cost: row.querySelector('[data-c]').value || undefined });
          });
          try { await api('/api/purchases', { method: 'POST', body: { supplier_id: fd.get('supplier_id'), paid: fd.get('paid'), items } }); closeModal(); toast(t('added')); render(); }
          catch (err) { toast(errMsg(err), true); }
        };
      };
      document.querySelectorAll('[data-edit]').forEach((b) => {
        b.onclick = () => {
          const p = list.purchases.find((x) => x.id === Number(b.getAttribute('data-edit')));
          openModal(`<h2>${t('edit')} · ${esc(p.number)}</h2>
            <form id="poEdit">
              <div class="field"><label>${t('paid')}</label><input name="paid" type="number" step="0.01" value="${esc(p.paid)}"></div>
              <div class="field"><label>${t('note')}</label><input name="note" value="${esc(p.note || '')}"></div>
              <div class="row end"><button type="button" class="btn ghost" id="cancelBtn">${t('cancel')}</button><button class="btn primary" type="submit">${t('save')}</button></div>
            </form>`);
          document.getElementById('cancelBtn').onclick = closeModal;
          document.getElementById('poEdit').onsubmit = async (ev) => {
            ev.preventDefault();
            try { await api('/api/purchases/' + p.id, { method: 'PUT', body: Object.fromEntries(new FormData(ev.target).entries()) }); closeModal(); toast(t('updated')); render(); }
            catch (err) { toast(errMsg(err), true); }
          };
        };
      });
      document.querySelectorAll('[data-del]').forEach((b) => {
        b.onclick = async () => {
          if (!confirm(t('confirmDelete') + ' — سيتم خصم الكميات من المخزون')) return;
          try { await api('/api/purchases/' + b.getAttribute('data-del'), { method: 'DELETE' }); toast(t('deleted')); render(); }
          catch (err) { toast(errMsg(err), true); }
        };
      });
    };
    return { title: t('purchases'), html, bind };
  }

  async function viewShiftsV3() {
    const [sh, br] = await Promise.all([api('/api/shifts'), api('/api/branches')]);
    const open = sh.shifts.find((x) => x.status === 'open');
    const rows = sh.shifts.map((x) => `<tr>
      <td class="num">#${x.id}</td><td>${esc(x.branch_name || '—')}</td><td>${esc(x.user_name || '—')}</td>
      <td class="num">${money(x.opening_cash)}</td><td class="num">${x.closing_cash == null ? '—' : money(x.closing_cash)}</td>
      <td class="muted">${fmtDate(x.opened_at)}</td><td class="muted">${x.closed_at ? fmtDate(x.closed_at) : '—'}</td>
      <td><span class="tag ${x.status === 'open' ? 'ok' : ''}">${esc(x.status === 'open' ? 'مفتوحة' : 'مغلقة')}</span></td>
      <td class="row end"><button class="btn sm ghost" data-report="${x.id}"><i class="ti ti-report"></i></button></td></tr>`).join('');
    const html = `
      <div class="grid g2">
        <div class="card"><h3><i class="ti ti-clock-hour-4"></i>${open ? 'وردية مفتوحة' : 'فتح وردية'}</h3>
          ${open ? `<p class="muted">${esc(open.branch_name || '')} · ${fmtDate(open.opened_at)} · نقدية ${money(open.opening_cash)} ${esc(cur())}</p>
            <form id="closeForm" class="row" style="gap:8px"><input name="closing_cash" type="number" step="0.01" placeholder="النقدية المعدودة" style="flex:1" required><button class="btn primary" type="submit">${t('close')}</button></form>`
            : `<form id="openForm"><div class="field"><label>${t('branch')}</label><select name="branch_id">${br.branches.map((b) => `<option value="${b.id}">${esc(b.name)}</option>`).join('')}</select></div>
               <div class="field"><label>النقدية في الدرج</label><input name="opening_cash" type="number" step="0.01" value="0"></div>
               <button class="btn primary full" type="submit">فتح الوردية</button></form>`}
        </div>
        <div class="card"><h3><i class="ti ti-cash-banknote"></i>تقرير الدرج</h3>
          <p class="muted">اضغط على أيقونة التقرير في أي وردية لعرض المبيعات النقدية والبطاقة والآجل والمصروفات والمتوقع في الدرج والفرق.</p></div>
      </div>
      <div class="card"><div class="tbl-wrap"><table>
        <thead><tr><th>#</th><th>${t('branch')}</th><th>${t('cashier')}</th><th>نقدية افتتاح</th><th>نقدية إغلاق</th><th>${t('from')}</th><th>${t('to')}</th><th>${t('statusCol')}</th><th></th></tr></thead>
        <tbody>${rows || `<tr><td colspan="9" class="empty">${t('noData')}</td></tr>`}</tbody></table></div></div>`;
    const bind = () => {
      const of = document.getElementById('openForm');
      if (of) of.onsubmit = async (ev) => {
        ev.preventDefault();
        try { await api('/api/shifts/open', { method: 'POST', body: Object.fromEntries(new FormData(ev.target).entries()) }); toast(t('added')); render(); }
        catch (err) { toast(errMsg(err), true); }
      };
      const cf = document.getElementById('closeForm');
      if (cf) cf.onsubmit = async (ev) => {
        ev.preventDefault();
        try { await api('/api/shifts/' + open.id + '/close', { method: 'POST', body: Object.fromEntries(new FormData(ev.target).entries()) }); toast(t('updated')); render(); }
        catch (err) { toast(errMsg(err), true); }
      };
      document.querySelectorAll('[data-report]').forEach((b) => {
        b.onclick = async () => {
          try {
            const r = await api('/api/reports/shift/' + b.getAttribute('data-report'));
            openModal(`<h2>تقرير درج الوردية #${r.shift.id}</h2>
              <table><tbody>
                <tr><td>نقدية الافتتاح</td><td class="num">${money(r.opening)}</td></tr>
                <tr><td>مبيعات نقدية</td><td class="num">${money(r.sales.cash)}</td></tr>
                <tr><td>مبيعات بطاقة</td><td class="num">${money(r.sales.card)}</td></tr>
                <tr><td>مبيعات آجلة</td><td class="num">${money(r.sales.credit)}</td></tr>
                <tr><td>عدد الفواتير</td><td class="num">${r.sales.invoices}</td></tr>
                <tr><td>مصروفات نقدية</td><td class="num">${money(-r.expenses)}</td></tr>
                <tr><td><b>المتوقع في الدرج</b></td><td class="num"><b>${money(r.expected)}</b></td></tr>
                <tr><td>المعدود</td><td class="num">${r.counted == null ? '—' : money(r.counted)}</td></tr>
                <tr><td>الفرق</td><td class="num">${r.difference == null ? '—' : money(r.difference)}</td></tr>
              </tbody></table>
              <div class="row end" style="margin-top:12px"><button class="btn ghost" id="cancelBtn">${t('close')}</button></div>`);
            document.getElementById('cancelBtn').onclick = closeModal;
          } catch (err) { toast(errMsg(err), true); }
        };
      });
    };
    return { title: t('shifts'), html, bind };
  }

  async function viewImportV3() {
    const tabs = [['products', 'المنتجات'], ['customers', 'جهات الاتصال'], ['prices', 'تحديث الأسعار']];
    const html = `
      <div class="tabs" id="impTabs">${tabs.map(([k, l], i) => `<button data-tab="${k}" class="${i === 0 ? 'active' : ''}">${l}</button>`).join('')}</div>
      <div id="impBody"></div>`;
    const pane = (key) => {
      const conf = {
        products: { head: 'name,sku,barcode,price,cost,qty,unit,category', sample: 'منتج تجربة,SKU-9001,2000001,100,60,10,pc,قرطاسية', label: 'استيراد منتجات' },
        customers: { head: 'name,phone,email,address', sample: 'عميل تجربة,01000000000,c@example.com,الإسكندرية', label: 'استيراد جهات الاتصال' },
        prices: { head: 'sku,barcode,price', sample: 'SKU-9001,2000001,120', label: 'تحديث الأسعار' }
      }[key];
      return `<div class="card"><h3><i class="ti ti-file-import"></i>${conf.label}</h3>
        <p class="muted">${conf.head}</p>
        <div class="row" style="gap:8px;margin-bottom:10px">
          <button class="btn ghost" id="tplBtn"><i class="ti ti-download"></i>${t('downloadTemplate')}</button>
          <input type="file" id="csvFile" accept=".csv,text/csv" style="max-width:230px">
        </div>
        <button class="btn primary" id="runImport">${t('importRun')}</button>
        <p class="muted" id="importMsg" style="margin-top:8px"></p></div>`;
    };
    const bind = () => {
      const body = document.getElementById('impBody');
      const show = (key) => {
        body.innerHTML = pane(key);
        const conf = {
          products: { head: 'name,sku,barcode,price,cost,qty,unit,category', sample: 'منتج تجربة,SKU-9001,2000001,100,60,10,pc,قرطاسية' },
          customers: { head: 'name,phone,email,address', sample: 'عميل تجربة,01000000000,c@example.com,الإسكندرية' },
          prices: { head: 'sku,barcode,price', sample: 'SKU-9001,2000001,120' }
        }[key];
        document.getElementById('tplBtn').onclick = () => {
          const blob = new Blob(["\ufeff" + conf.head + '\n' + conf.sample + '\n'], { type: 'text/csv;charset=utf-8' });
          const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = key + '-template.csv'; a.click();
        };
        document.getElementById('runImport').onclick = async () => {
          const file = document.getElementById('csvFile').files[0];
          const msg = document.getElementById('importMsg');
          if (!file) { msg.textContent = t('chooseFile'); return; }
          const text = (await file.text()).replace(/\r/g, '');
          const lines = text.split('\n').filter((l) => l.trim());
          const head = lines.shift().split(',').map((h) => h.trim().toLowerCase());
          if (key === 'products') {
            const rows = lines.map((line) => {
              const cells = line.match(/("[^"]*"|[^,]*)(,|$)/g).map((c) => c.replace(/,$/, '').replace(/^"|"$/g, '').trim());
              const row = {};
              head.forEach((h, i) => { row[h] = cells[i] || ''; });
              return row;
            });
            msg.textContent = 'جاري الاستيراد…';
            try {
              const out = await api('/api/import/products', { method: 'POST', body: { rows } });
              msg.textContent = `تم إنشاء ${out.created} صنف · تحديث ${out.updated} · أخطاء ${out.failed.length}`;
              toast(t('imported'));
              render();
            } catch (err) {
              msg.textContent = errMsg(err);
            }
            return;
          }
          let ok = 0, fail = 0;
          for (const line of lines) {
            const cells = line.match(/("[^"]*"|[^,]*)(,|$)/g).map((c) => c.replace(/,$/, '').replace(/^"|"$/g, '').trim());
            const row = {};
            head.forEach((h, i) => { row[h] = cells[i] || ''; });
            try {
              if (key === 'products') {
                await api('/api/products', { method: 'POST', body: { name: row.name, sku: row.sku, barcode: row.barcode, price: row.price, cost: row.cost, qty: row.qty, unit: row.unit || 'pc' } });
              } else if (key === 'customers') {
                await api('/api/customers', { method: 'POST', body: { name: row.name, phone: row.phone, email: row.email, address: row.address } });
              } else {
                const found = await api('/api/products/barcode/' + encodeURIComponent(row.sku || row.barcode));
                await api('/api/products/' + found.product.id, { method: 'PUT', body: { ...found.product, price: row.price } });
              }
              ok++;
            } catch (err) { fail++; }
          }
          msg.textContent = `${t('imported')}: ${ok} · أخطاء: ${fail}`;
          toast(t('imported'));
          render();
        };
      };
      document.querySelectorAll('#impTabs button').forEach((b) => {
        b.onclick = () => {
          document.querySelectorAll('#impTabs button').forEach((x) => x.classList.toggle('active', x === b));
          show(b.getAttribute('data-tab'));
        };
      });
      show('products');
    };
    return { title: t('import'), html, bind };
  }


  /* ---------- approvals center ---------- */
  async function viewApprovals() {
    const data = await api('/api/approvals');
    const pending = data.pending || [];
    const total = pending.reduce((a, e) => a + Number(e.amount || 0), 0);
    const canAct = can('settings.manage');
    const statusTag = (st) => st === 'approved' ? `<span class="tag ok">معتمد</span>` : st === 'rejected' ? `<span class="tag red">مرفوض</span>` : `<span class="tag warn">بانتظار الاعتماد</span>`;
    const html = `
      <div class="grid g4">
        ${statCard('مستني موافقة', pending.length, '', pending.length ? 'warn' : 'ok')}
        ${statCard('إجمالي المبالغ', money(total), cur())}
        ${statCard('اتعتمدت آخر 14 يوم', (data.recent || []).filter((x) => x.status === 'approved').length, '', 'ok')}
        ${statCard('اترفضت آخر 14 يوم', (data.recent || []).filter((x) => x.status === 'rejected').length, '', '')}
      </div>
      <div class="card"><h3><i class="ti ti-checkup-list"></i>مصروفات مستنية موافقة</h3>
        <div class="tbl-wrap"><table><thead><tr><th>التاريخ</th><th>البند</th><th>الوصف</th><th>الفرع</th><th>طلبها</th><th>المبلغ</th><th></th></tr></thead>
        <tbody>${pending.map((e) => `<tr>
          <td class="muted">${fmtDate(e.spent_on)}</td>
          <td>${esc(e.category || '—')}</td>
          <td>${esc(e.description || '—')}${e.reference ? `<div class="muted" style="font-size:11px">${esc(e.reference)}</div>` : ''}</td>
          <td>${esc(e.branch_name || '—')}</td>
          <td>${esc(e.user_name || '—')}</td>
          <td class="num"><b>${money(e.amount)}</b></td>
          <td class="num">${canAct ? `<button class="btn sm primary" data-ok="${e.id}">اعتماد</button> <button class="btn sm danger" data-no="${e.id}">رفض</button>` : statusTag(e.status)}</td>
        </tr>`).join('') || `<tr><td colspan="7" class="empty">مفيش حاجة مستنية موافقة دلوقتي</td></tr>`}</tbody></table></div>
      </div>
      <div class="grid g2">
        <div class="card"><h3><i class="ti ti-history"></i>آخر القرارات</h3>
          <div class="tbl-wrap"><table><thead><tr><th>التاريخ</th><th>البند</th><th>المبلغ</th><th>الحالة</th></tr></thead>
          <tbody>${(data.recent || []).map((e) => `<tr><td class="muted">${fmtDate(e.approved_at)}</td><td>${esc(e.category || '')} — ${esc(e.description || '')}</td>
            <td class="num">${money(e.amount)}</td><td>${statusTag(e.status)}</td></tr>`).join('') || `<tr><td colspan="4" class="empty">${t('noData')}</td></tr>`}</tbody></table></div>
        </div>
        <div class="card"><h3><i class="ti ti-receipt"></i>فواتير كبيرة اتعملت بموافقة</h3>
          <div class="tbl-wrap"><table><thead><tr><th>الفاتورة</th><th>المبلغ</th><th>الكاشير</th><th>${t('date')}</th></tr></thead>
          <tbody>${(data.approvedSales || []).map((s) => `<tr><td class="num">${esc(s.number)}</td><td class="num">${money(s.total)}</td>
            <td>${esc(s.user_name || '—')}</td><td class="muted">${fmtDate(s.created_at)}</td></tr>`).join('') || `<tr><td colspan="4" class="empty">مفيش فواتير كبيرة محتاجة موافقة</td></tr>`}</tbody></table></div>
        </div>
      </div>`;
    const bind = () => {
      document.querySelectorAll('[data-ok]').forEach((b) => {
        b.onclick = async () => {
          try { await api('/api/expenses/' + b.getAttribute('data-ok') + '/approve', { method: 'POST' }); toast('اتعتمد'); render(); }
          catch (err) { toast(errMsg(err), true); }
        };
      });
      document.querySelectorAll('[data-no]').forEach((b) => {
        b.onclick = async () => {
          try { await api('/api/expenses/' + b.getAttribute('data-no') + '/reject', { method: 'POST' }); toast('اترفض'); render(); }
          catch (err) { toast(errMsg(err), true); }
        };
      });
    };
    return { title: 'الموافقات', html, bind };
  }

  /* ================= v5 cashier: split payments, hotkeys, live drawer, approvals ================= */

  async function viewPOSV5() {
    const [prods, custs, cash, chipData] = await Promise.all([
      api('/api/products'), api('/api/customers'), api('/api/reports/cash'), api('/api/pos/chips').catch(() => ({ quick: [], best: [] }))
    ]);
    const quickSet = new Set(chipData.quick || []);
    const bestSet = new Set(chipData.best || []);
    const cats = [];
    prods.products.forEach((p) => { if (p.category_name && !cats.includes(p.category_name)) cats.push(p.category_name); });
    const cart = [];
    let activeCat = '';
    const taxRate = Number(S.cfg ? S.cfg.taxRate : 0);
    const threshold = Number(S.cfg ? S.cfg.approvalThreshold : 5000) || 5000;
    const html = `
      <div class="drawerbar">
        <span class="drawer-chip"><i class="ti ti-cash"></i> النقدية في الدرج الآن: <b id="drawerNow">${money(cash.expectedDrawer)}</b> ${esc(cur())}</span>
        <div class="spacer"></div>
        <button class="btn sm ghost" id="drawerExpense"><i class="ti ti-cash-banknote"></i> مصروف من الدرج</button>
        <button class="btn sm ghost" id="heldBtn"><i class="ti ti-bookmark"></i> ${t('heldCarts')} (<span id="heldCount">0</span>)</button>
      </div>
      <div class="posv2">
        <div class="card pos-main">
          <div class="row" style="margin-bottom:10px;gap:8px">
            <div class="search"><i class="ti ti-search"></i><input id="posSearch" placeholder="امسح أو اكتب صنف للبيع (F2)"></div>
            <input id="posBarcode" placeholder="${t('barcode')} (F3)" style="max-width:200px">
          </div>
          <div class="chips smart-chips" id="posSmart">
            <button class="chip active" data-smart="">الكل</button>
            <button class="chip" data-smart="quick"><i class="ti ti-bolt"></i> السريعة</button>
            <button class="chip" data-smart="best"><i class="ti ti-flame"></i> الأكثر مبيعًا</button>
          </div>
          <div class="chips" id="posCats">
            ${cats.map((c) => `<button class="chip" data-cat="${esc(c)}">${esc(c)}</button>`).join('')}
          </div>
          <div class="pos-grid" id="posGrid">
            ${prods.products.map((p) => `<button class="pcard" data-add="${p.id}" data-cat="${esc(p.category_name || '')}" data-quick="${quickSet.has(p.id) ? 1 : 0}" data-best="${bestSet.has(p.id) ? 1 : 0}">
              <span class="pimg">${productImage(p)}</span>
              <strong>${esc(S.lang === 'en' && p.name_en ? p.name_en : p.name)}</strong>
              <span class="pp">${money(p.price)}</span>
              <span class="pq">${esc(p.qty)} ${esc(p.unit || '')}</span>
            </button>`).join('') || `<div class="empty">${t('noData')}</div>`}
          </div>
        </div>
        <div class="card cartv2">
          <div class="cart-bar" id="cartBar"><i class="ti ti-shopping-cart"></i> <span>السلة (<b id="cartCountBar">0</b>)</span><span class="spacer"></span><b id="cartTotalBar">0</b><i class="ti ti-chevron-up"></i></div>
          <h3 style="margin:0 0 8px"><i class="ti ti-shopping-cart"></i>${t('cart')}</h3>
          <div id="cartLines" class="cartlines"></div>
          <div class="field" style="margin-top:8px"><label>${t('customer')}</label>
            <select id="posCustomer"><option value="">${t('walkIn')}</option>
              ${custs.customers.map((c) => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}
            </select>
          </div>
          <div class="row" style="gap:8px">
            <div class="field" style="flex:1;margin:0"><label>${t('discount')}</label><input id="posDiscount" type="number" min="0" step="0.01" value="0"></div>
            <div class="field" style="flex:1;margin:0"><label>${t('shipping')}</label><input id="posShipping" type="number" min="0" step="0.01" value="0"></div>
          </div>
          <div class="totals" id="posTotals"></div>
          <div class="received-row">
            <div class="field"><label>المبلغ المستلم</label><input id="posReceived" type="number" min="0" step="0.01" placeholder="0"></div>
            <button class="btn ghost eq-btn" id="eqBtn" title="احسب الباقي">=</button>
            <div class="change-box"><span>الباقي</span><b id="posChange">0.00</b></div>
          </div>
          <div class="pay-split">
            <div class="field"><label>نقدي (F4)</label><input id="payCash" type="number" min="0" step="0.01" placeholder="0"></div>
            <div class="field"><label>بطاقة</label><input id="payCard" type="number" min="0" step="0.01" placeholder="0"></div>
            <div class="field"><label>آجل</label><input id="payCredit" type="number" min="0" step="0.01" placeholder="0"></div>
          </div>
          <div class="row" style="margin-top:10px;gap:6px">
            <button class="btn ghost sm" id="holdBtn" style="flex:1">تعليق (F8)</button>
            <button class="btn primary" id="checkout" style="flex:1.6">اتمام البيع (F9)</button>
          </div>
        </div>
      </div>`;
    const bind = () => {
      const grid = document.getElementById('posGrid');
      const linesEl = document.getElementById('cartLines');
      const totalsEl = document.getElementById('posTotals');
      const HKEY = 'sw_held_carts';
      const held = () => { try { return JSON.parse(localStorage.getItem(HKEY) || '[]'); } catch (e) { return []; } };
      const setHeld = (arr) => { localStorage.setItem(HKEY, JSON.stringify(arr)); paintHeld(); };
      const paintHeld = () => { const el = document.getElementById('heldCount'); if (el) el.textContent = String(held().length); };
      const numv = (id) => Number(document.getElementById(id).value) || 0;

      const totals = () => {
        const sub = cart.reduce((x, l) => x + l.price * l.qty, 0);
        const disc = Math.min(numv('posDiscount'), sub);
        const ship = numv('posShipping');
        const tax = (sub - disc) * taxRate / 100;
        const total = sub - disc + tax + ship;
        const cash = numv('payCash'); const card = numv('payCard'); const credit = numv('payCredit');
        const paid = cash + card + credit;
        return { sub, disc, ship, tax, total, cash, card, credit, paid, remaining: Math.round((total - paid) * 100) / 100 };
      };
      const paint = () => {
        linesEl.innerHTML = cart.length ? cart.map((l, i) => `
          <div class="cart-line">
            <span class="n">${esc(l.name)}</span>
            <span class="qty"><button data-minus="${i}">−</button><b>${esc(l.qty)}</b><button data-plus="${i}">+</button></span>
            <span class="m">${money(l.price)} × ${esc(l.qty)} = <b>${money(l.price * l.qty)}</b></span>
          </div>`).join('') : `<div class="empty">${t('emptyCart')}<br><small>${t('addToCart')}</small></div>`;
        const tt = totals();
        totalsEl.innerHTML = `
          <div class="line"><span>${t('subtotal')}</span><span class="num">${money(tt.sub)}</span></div>
          ${tt.disc ? `<div class="line"><span>${t('discount')}</span><span class="num">${money(-tt.disc)}</span></div>` : ''}
          <div class="line"><span>${t('tax')} (${taxRate}%)</span><span class="num">${money(tt.tax)}</span></div>
          ${tt.ship ? `<div class="line"><span>${t('shipping')}</span><span class="num">${money(tt.ship)}</span></div>` : ''}
          <div class="line big"><span>${t('total')}</span><span class="num">${money(tt.total)} ${esc(cur())}</span></div>
          <div class="line"><span>${t('remaining')}</span><span class="num ${tt.remaining > 0 ? 'neg' : ''}">${money(tt.remaining)}</span></div>`;
        const recvEl = document.getElementById('posReceived');
        const chgEl = document.getElementById('posChange');
        if (recvEl && chgEl) {
          const recv = Number(recvEl.value) || 0;
          const chg = Math.round((recv - tt.total) * 100) / 100;
          chgEl.textContent = money(recvEl.value ? chg : 0);
          chgEl.className = recvEl.value && chg < 0 ? 'neg' : 'ok';
        }
        linesEl.querySelectorAll('[data-plus]').forEach((b) => { b.onclick = () => { cart[Number(b.getAttribute('data-plus'))].qty += 1; paint(); }; });
        linesEl.querySelectorAll('[data-minus]').forEach((b) => { b.onclick = () => { const i = Number(b.getAttribute('data-minus')); cart[i].qty -= 1; if (cart[i].qty <= 0) cart.splice(i, 1); paint(); }; });
        paintHeld();
      };
      const addProduct = (p) => {
        const found = cart.find((l) => l.product_id === p.id);
        if (found) found.qty += 1;
        else cart.push({ product_id: p.id, name: S.lang === 'en' && p.name_en ? p.name_en : p.name, price: Number(p.price), qty: 1 });
        paint();
      };
      grid.querySelectorAll('[data-add]').forEach((b) => {
        b.onclick = () => { const p = prods.products.find((x) => x.id === Number(b.getAttribute('data-add'))); if (p) addProduct(p); };
      });
      let smart = '';
      const applyFilter = () => {
        const q = (document.getElementById('posSearch').value || '').toLowerCase();
        grid.querySelectorAll('[data-add]').forEach((b) => {
          const p = prods.products.find((x) => x.id === Number(b.getAttribute('data-add')));
          const hay = ((p.name || '') + ' ' + (p.name_en || '') + ' ' + (p.sku || '') + ' ' + (p.barcode || '')).toLowerCase();
          let show = true;
          if (activeCat && b.getAttribute('data-cat') !== activeCat) show = false;
          if (smart === 'quick' && b.getAttribute('data-quick') !== '1') show = false;
          if (smart === 'best' && b.getAttribute('data-best') !== '1') show = false;
          if (q && !hay.includes(q)) show = false;
          b.hidden = !show;
        });
      };
      document.querySelectorAll('#posSmart .chip').forEach((c) => {
        c.onclick = () => {
          smart = c.getAttribute('data-smart');
          document.querySelectorAll('#posSmart .chip').forEach((x) => x.classList.toggle('active', x === c));
          activeCat = '';
          document.querySelectorAll('#posCats .chip').forEach((x) => x.classList.remove('active'));
          applyFilter();
        };
      });
      document.querySelectorAll('#posCats .chip').forEach((c) => {
        c.onclick = () => {
          activeCat = c.getAttribute('data-cat');
          document.querySelectorAll('#posCats .chip').forEach((x) => x.classList.toggle('active', x === c));
          if (activeCat) {
            smart = '';
            document.querySelectorAll('#posSmart .chip').forEach((x) => x.classList.remove('active'));
          }
          applyFilter();
        };
      });
      document.getElementById('posSearch').oninput = applyFilter;
      const bc = document.getElementById('posBarcode');
      bc.onkeydown = async (ev) => {
        if (ev.key !== 'Enter') return;
        const code = bc.value.trim(); if (!code) return;
        try { const out = await api('/api/products/barcode/' + encodeURIComponent(code)); addProduct(out.product); bc.value = ''; }
        catch (err) { toast('الصنف مش موجود', true); }
      };
      ['posDiscount', 'posShipping', 'payCash', 'payCard', 'payCredit', 'posReceived'].forEach((id) => { document.getElementById(id).oninput = paint; });
      const eqBtn = document.getElementById('eqBtn');
      if (eqBtn) eqBtn.onclick = () => {
        const tt = totals();
        const recvEl = document.getElementById('posReceived');
        const recv = Number(recvEl.value) || 0;
        const cashEl = document.getElementById('payCash');
        cashEl.value = String(Math.min(recv || tt.total, tt.total).toFixed(2));
        paint();
        const chg = Math.round((recv - tt.total) * 100) / 100;
        toast(chg < 0 ? 'المبلغ ناقص: ' + money(Math.abs(chg)) + ' ' + cur() : 'الباقي: ' + money(chg) + ' ' + cur());
      };

      const holdCart = () => {
        if (!cart.length) { toast(t('emptyCart'), true); return; }
        const arr = held();
        arr.push({ at: Date.now(), items: cart.slice(), customer: document.getElementById('posCustomer').value, discount: document.getElementById('posDiscount').value, shipping: document.getElementById('posShipping').value });
        setHeld(arr);
        cart.length = 0; paint(); toast(t('saved'));
      };
      document.getElementById('holdBtn').onclick = holdCart;
      document.getElementById('heldBtn').onclick = () => {
        const arr = held();
        openModal(`<h2>${t('heldCarts')}</h2>
          ${arr.length ? arr.map((h, i) => `<div class="row" style="border-bottom:1px solid var(--line);padding:8px 0">
            <span>${fmtDate(h.at)} · ${h.items.length} ${t('items')} · ${money(h.items.reduce((x, l) => x + l.price * l.qty, 0))}</span>
            <div class="spacer"></div>
            <button class="btn sm primary" data-resume="${i}">${t('resume')}</button>
            <button class="btn sm danger" data-drop="${i}"><i class="ti ti-trash"></i></button></div>`).join('') : `<div class="empty">لسه مفيش فواتير معلّقة</div>`}
          <div class="row end" style="margin-top:12px"><button class="btn ghost" id="cancelBtn">${t('close')}</button></div>`);
        document.getElementById('cancelBtn').onclick = closeModal;
        document.querySelectorAll('[data-resume]').forEach((b) => {
          b.onclick = () => {
            const arr2 = held(); const h = arr2[Number(b.getAttribute('data-resume'))]; if (!h) return;
            cart.length = 0; h.items.forEach((it) => cart.push(it));
            document.getElementById('posCustomer').value = h.customer || '';
            document.getElementById('posDiscount').value = h.discount || 0;
            document.getElementById('posShipping').value = h.shipping || 0;
            arr2.splice(Number(b.getAttribute('data-resume')), 1); setHeld(arr2);
            closeModal(); paint();
          };
        });
        document.querySelectorAll('[data-drop]').forEach((b) => {
          b.onclick = () => { const arr2 = held(); arr2.splice(Number(b.getAttribute('data-drop')), 1); setHeld(arr2); closeModal(); };
        });
      };
      document.getElementById('drawerExpense').onclick = () => {
        openModal(`<h2>مصروف من الدرج</h2>
          <form id="drForm">
            <div class="field"><label>${t('category')}</label><input name="category" placeholder="بقالة / مواصلات / صيانة" required></div>
            <div class="field"><label>${t('description')}</label><input name="description"></div>
            <div class="field"><label>${t('amount')}</label><input name="amount" type="number" min="0" step="0.01" required></div>
            <div class="field"><label>مرجع / مرفق</label><input name="ref" placeholder="رقم إيصال أو ملاحظة"></div>
            <div class="row end"><button type="button" class="btn ghost" id="cancelBtn">${t('cancel')}</button><button class="btn primary" type="submit">${t('save')}</button></div>
          </form>`);
        document.getElementById('cancelBtn').onclick = closeModal;
        document.getElementById('drForm').onsubmit = async (ev) => {
          ev.preventDefault();
          const fd = Object.fromEntries(new FormData(ev.target).entries());
          try {
            await api('/api/expenses', { method: 'POST', body: { category: fd.category, description: (fd.description || '') + (fd.ref ? ' — ' + fd.ref : ''), amount: fd.amount, method: 'cash' } });
            const c = await api('/api/reports/cash');
            document.getElementById('drawerNow').textContent = money(c.expectedDrawer);
            closeModal(); toast(t('saved'));
          } catch (err) { toast(errMsg(err), true); }
        };
      };
      const doSale = async (approval) => {
        const tt = totals();
        const recvNow = Number((document.getElementById('posReceived') || {}).value) || 0;
        if (recvNow > 0 && tt.cash === 0 && tt.card === 0 && tt.credit === 0) {
          tt.cash = Math.min(recvNow, tt.total);
          tt.paid = tt.cash;
          tt.remaining = Math.round((tt.total - tt.paid) * 100) / 100;
        }
        const payments = [
          { method: 'cash', amount: tt.cash },
          { method: 'card', amount: tt.card },
          { method: 'credit', amount: tt.credit }
        ].filter((p) => p.amount > 0);
        if (tt.remaining > 0.01) { toast('المبلغ المدفوع أقل من الإجمالي — سجّل الباقي آجل أو كامل', true); return; }
        const body = {
          items: cart.map((l) => ({ product_id: l.product_id, qty: l.qty, price: l.price })),
          discount: tt.disc, shipping: tt.ship,
          customer_id: document.getElementById('posCustomer').value || null,
          payments, paid: tt.cash + tt.card, tendered: recvNow,
          payment_method: payments.length ? payments[0].method : 'cash',
          note: approval ? 'موافقة: ' + approval : null
        };
        try {
          const out = await api('/api/sales', { method: 'POST', body });
          cart.length = 0;
          ['payCash', 'payCard', 'payCredit', 'posDiscount', 'posShipping'].forEach((id) => { document.getElementById(id).value = id === 'posDiscount' ? '0' : ''; });
          paint();
          const c = await api('/api/reports/cash');
          document.getElementById('drawerNow').textContent = money(c.expectedDrawer);
          showReceipt(out.sale, out.items);
        } catch (err) { toast(errMsg(err), true); }
      };
      const pay = () => {
        if (!cart.length) return toast(t('emptyCart'), true);
        const recvEl2 = document.getElementById('posReceived');
        const recvTyped = Number((recvEl2 || {}).value) || 0;
        const anySplit = ['payCash', 'payCard', 'payCredit'].some((id) => Number((document.getElementById(id) || {}).value) > 0);
        if (recvTyped > 0 && !anySplit) {
          const tt0 = totals();
          const cashBox = document.getElementById('payCash');
          if (cashBox) cashBox.value = String(Math.min(recvTyped, tt0.total));
          paint();
        }
        const tt = totals();
        if (tt.remaining > 0.01) {
          const box = document.getElementById('payCredit');
          box.value = (Number(box.value) || 0) + Math.round(tt.remaining * 100) / 100;
          paint();
          toast('تم تحويل الباقي آجل — اختار العميل');
          return;
        }
        if (tt.total >= threshold && S.user.role === 'cashier') {
          openModal(`<h2>موافقة مطلوبة</h2>
            <p class="muted">الفاتورة ${money(tt.total)} ${esc(cur())} أكبر من حد الموافقة (${money(threshold)}). محتاج موافقة مدير.</p>
            <form id="apprForm">
              <div class="field"><label>إيميل المدير</label><input name="email" type="email" required></div>
              <div class="field"><label>كلمة السر</label><input name="password" type="password" required></div>
              <div class="row end"><button type="button" class="btn ghost" id="cancelBtn">${t('cancel')}</button><button class="btn primary" type="submit">موافقة وإتمام</button></div>
            </form>`);
          document.getElementById('cancelBtn').onclick = closeModal;
          document.getElementById('apprForm').onsubmit = async (ev) => {
            ev.preventDefault();
            const fd = Object.fromEntries(new FormData(ev.target).entries());
            try { const r = await api('/api/auth/approve', { method: 'POST', body: fd }); closeModal(); doSale(r.by); }
            catch (err) { toast('موافقة غير صحيحة', true); }
          };
          return;
        }
        doSale(null);
      };
      document.getElementById('checkout').onclick = pay;
      document.addEventListener('keydown', (ev) => {
        if (ev.key === 'F2') { ev.preventDefault(); document.getElementById('posSearch').focus(); }
        if (ev.key === 'F3') { ev.preventDefault(); document.getElementById('posBarcode').focus(); }
        if (ev.key === 'F4') { ev.preventDefault(); document.getElementById('payCash').focus(); }
        if (ev.key === 'F8') { ev.preventDefault(); holdCart(); }
        if (ev.key === 'F9') { ev.preventDefault(); pay(); }
      });
      paint();
    };
    return { title: t('pos'), html, bind };
  }

  async function viewReturnsV5() {
    const [list, rets] = await Promise.all([api('/api/sales'), api('/api/returns')]);
    const voids = list.sales.filter((x) => x.status === 'void');
    const retRows = (rets.returns || []).map((r) => `<tr><td class="num">${esc(r.number)}</td>
      <td class="num">${esc(r.sale_number)}</td><td class="muted">${fmtDate(r.created_at)}</td>
      <td>${esc(r.customer_name || t('walkIn'))}</td><td class="num">${money(r.total)}</td>
      <td>${esc(r.reason || '')}</td><td><span class="tag">${esc(r.method === 'card' ? t('card') : t('cash'))}</span></td></tr>`).join('');
    const rows = voids.map((x) => `<tr><td class="num">${esc(x.number)}</td><td class="muted">${fmtDate(x.created_at)}</td>
      <td>${esc(x.customer_name || t('walkIn'))}</td><td class="num">${money(x.total)}</td>
      <td><span class="tag red">${t('void')}</span></td></tr>`).join('');
    const html = `
      <div class="card" style="margin-bottom:12px">
        <h3><i class="ti ti-arrow-back-up"></i>مرتجع / استرداد</h3>
        <p class="muted">ابحث برقم الإيصال (أو باركود الفاتورة) لاسترجاع العملية.</p>
        <div class="row" style="gap:8px">
          <div class="search"><i class="ti ti-search"></i><input id="rcSearch" placeholder="رقم الإيصال مثل INV-26-00037"></div>
          <button class="btn primary" id="rcFind">بحث</button>
        </div>
        <div id="rcResult" style="margin-top:12px"></div>
      </div>
      <div class="card"><h3><i class="ti ti-list"></i>المرتجعات المسجلة</h3>
        <div class="tbl-wrap"><table><thead><tr><th>${t('invoiceNo')}</th><th>${t('sales')}</th><th>${t('date')}</th><th>${t('customer')}</th><th>${t('total')}</th><th>${t('description')}</th><th>${t('payment')}</th></tr></thead>
        <tbody>${retRows || `<tr><td colspan="7" class="empty">مفيش مرتجعات في الفترة دي</td></tr>`}</tbody></table></div></div>
      <div class="card"><h3><i class="ti ti-ban"></i>${t('void')}</h3>
        <div class="tbl-wrap"><table><thead><tr><th>${t('invoiceNo')}</th><th>${t('date')}</th><th>${t('customer')}</th><th>${t('total')}</th><th>${t('statusCol')}</th></tr></thead>
        <tbody>${rows || `<tr><td colspan="5" class="empty">مفيش فواتير ملغية</td></tr>`}</tbody></table></div></div>`;
    const bind = () => {
      const run = async () => {
        const q = document.getElementById('rcSearch').value.trim();
        const box = document.getElementById('rcResult');
        if (!q) return;
        const found = list.sales.find((x) => x.number.toLowerCase() === q.toLowerCase()) || list.sales.find((x) => x.number.toLowerCase().includes(q.toLowerCase()));
        if (!found) { box.innerHTML = `<div class="empty">مفيش فاتورة بالرقم ده</div>`; return; }
        box.innerHTML = `<div class="row" style="gap:10px;border:1px solid var(--line);border-radius:12px;padding:12px">
          <div><b>${esc(found.number)}</b><div class="muted">${fmtDate(found.created_at)} · ${esc(found.customer_name || t('walkIn'))}</div></div>
          <div class="spacer"></div>
          <div class="num"><b>${money(found.total)}</b> ${esc(cur())}</div>
          ${found.status === 'void' ? `<span class="tag red">${t('void')}</span>` : `<button class="btn sm" id="partialBtn">مرتجع جزئي</button><button class="btn danger sm" id="refundBtn">استرداد كامل</button>`}
        </div>`;
        const pb = document.getElementById('partialBtn');
        if (pb) pb.onclick = async () => {
          try {
            const out = await api('/api/sales/' + found.id);
            showReturnForm(out.sale, out.items);
          } catch (err) { toast(errMsg(err), true); }
        };
        const rb = document.getElementById('refundBtn');
        if (rb) rb.onclick = async () => {
          if (!confirm('استرداد الفاتورة بالكامل؟')) return;
          try { await api('/api/sales/' + found.id + '/void', { method: 'POST' }); toast('تم الاسترداد'); render(); }
          catch (err) { toast(errMsg(err), true); }
        };
      };
      document.getElementById('rcFind').onclick = run;
      document.getElementById('rcSearch').onkeydown = (ev) => { if (ev.key === 'Enter') run(); };
    };
    return { title: t('returns'), html, bind };
  }


  /* ================= v6: suppliers with statement, expenses with approval ================= */

  async function viewSuppliersV6() {
    const list = await api('/api/suppliers');
    const rows = list.suppliers.map((x) => `<tr>
      <td class="num">${esc(x.code || '—')}</td>
      <td><strong>${esc(x.name)}</strong>${x.contact_name ? `<div class="muted">${esc(x.contact_name)}</div>` : ''}</td>
      <td>${esc(x.phone || '—')}</td>
      <td class="num">${x.payment_terms_days || 0} يوم</td>
      <td class="num">${money(x.credit_limit || 0)}</td>
      <td class="num">${money(x.purchases_total || 0)}</td>
      <td class="num"><span class="tag ${Number(x.balance) > 0 ? 'warn' : 'ok'}">${money(x.balance || 0)}</span></td>
      <td class="row end">
        <button class="btn sm ghost" data-stmt="${x.id}" title="كشف حساب"><i class="ti ti-file-invoice"></i></button>
        ${can('suppliers.write') ? `<button class="btn sm ghost" data-edit="${x.id}"><i class="ti ti-pencil"></i></button>` : ''}
        ${can('suppliers.write') ? `<button class="btn sm danger" data-del="${x.id}"><i class="ti ti-trash"></i></button>` : ''}
      </td></tr>`).join('');
    const html = `
      <div class="row"><div class="search"><i class="ti ti-search"></i><input id="sSearch" placeholder="${t('search')}"></div>
        ${can('suppliers.write') ? `<button class="btn primary" id="addS"><i class="ti ti-plus"></i>${t('add')}</button>` : ''}</div>
      <div class="card"><div class="tbl-wrap"><table>
        <thead><tr><th>الكود</th><th>${t('name')}</th><th>${t('phone')}</th><th>مدة السداد</th><th>حد الائتمان</th><th>إجمالي المشتريات</th><th>الرصيد</th><th></th></tr></thead>
        <tbody>${rows || `<tr><td colspan="8" class="empty">${t('noData')}</td></tr>`}</tbody></table></div></div>`;
    const form = (v) => `<h2>${v ? t('edit') : t('add')} · ${t('suppliers')}</h2>
      <form id="sForm" class="grid g2">
        <div class="field"><label>${t('name')}</label><input name="name" required value="${esc(v ? v.name : '')}"></div>
        <div class="field"><label>الكود</label><input name="code" value="${esc(v ? v.code || '' : '')}"></div>
        <div class="field"><label>مسؤول التواصل</label><input name="contact_name" value="${esc(v ? v.contact_name || '' : '')}"></div>
        <div class="field"><label>${t('phone')}</label><input name="phone" value="${esc(v ? v.phone || '' : '')}"></div>
        <div class="field"><label>${t('email')}</label><input name="email" value="${esc(v ? v.email || '' : '')}"></div>
        <div class="field"><label>${t('address')}</label><input name="address" value="${esc(v ? v.address || '' : '')}"></div>
        <div class="field"><label>مدة السداد (يوم)</label><input name="payment_terms_days" type="number" min="0" value="${esc(v ? v.payment_terms_days : 0)}"></div>
        <div class="field"><label>حد الائتمان</label><input name="credit_limit" type="number" step="0.01" min="0" value="${esc(v ? v.credit_limit : 0)}"></div>
        <div class="field"><label>رصيد افتتاحي</label><input name="opening_balance" type="number" step="0.01" value="${esc(v ? v.opening_balance : 0)}"></div>
        <div class="field"><label>${t('note')}</label><input name="notes" value="${esc(v ? v.notes || '' : '')}"></div>
        <div class="row end" style="grid-column:1/-1"><button type="button" class="btn ghost" id="cancelBtn">${t('cancel')}</button><button class="btn primary" type="submit">${t('save')}</button></div>
      </form>`;
    const bind = () => {
      const search = document.getElementById('sSearch');
      search.oninput = () => { const q = search.value.toLowerCase(); document.querySelectorAll('tbody tr').forEach((tr) => { tr.hidden = q && !tr.textContent.toLowerCase().includes(q); }); };
      const add = document.getElementById('addS');
      if (add) add.onclick = () => {
        openModal(form(null));
        document.getElementById('cancelBtn').onclick = closeModal;
        document.getElementById('sForm').onsubmit = async (ev) => {
          ev.preventDefault();
          try { await api('/api/suppliers', { method: 'POST', body: Object.fromEntries(new FormData(ev.target).entries()) }); closeModal(); toast(t('added')); render(); }
          catch (err) { toast(errMsg(err), true); }
        };
      };
      document.querySelectorAll('[data-edit]').forEach((b) => {
        b.onclick = () => {
          const v = list.suppliers.find((x) => x.id === Number(b.getAttribute('data-edit')));
          openModal(form(v));
          document.getElementById('cancelBtn').onclick = closeModal;
          document.getElementById('sForm').onsubmit = async (ev) => {
            ev.preventDefault();
            try { await api('/api/suppliers/' + v.id, { method: 'PUT', body: Object.fromEntries(new FormData(ev.target).entries()) }); closeModal(); toast(t('updated')); render(); }
            catch (err) { toast(errMsg(err), true); }
          };
        };
      });
      document.querySelectorAll('[data-del]').forEach((b) => {
        b.onclick = async () => {
          if (!confirm(t('confirmDelete'))) return;
          try { await api('/api/suppliers/' + b.getAttribute('data-del'), { method: 'DELETE' }); toast(t('deleted')); render(); }
          catch (err) { toast(errMsg(err), true); }
        };
      });
      document.querySelectorAll('[data-stmt]').forEach((b) => {
        b.onclick = async () => {
          try {
            const st = await api('/api/suppliers/' + b.getAttribute('data-stmt') + '/statement');
            openModal(`<h2>كشف حساب · ${esc(st.supplier.name)}</h2>
              <div class="row" style="gap:14px;margin-bottom:10px">
                <span class="tag">رصيد افتتاحي: ${money(st.totals.opening)}</span>
                <span class="tag">مشتريات: ${money(st.totals.purchases)}</span>
                <span class="tag">مدفوع: ${money(st.totals.paid)}</span>
                <span class="tag warn">الرصيد: ${money(st.totals.balance)}</span>
              </div>
              <div class="tbl-wrap"><table><thead><tr><th>#</th><th>${t('date')}</th><th>${t('total')}</th><th>${t('paid')}</th><th>مستحق</th><th>جاري</th></tr></thead>
              <tbody>${st.lines.map((l) => `<tr><td class="num">${esc(l.number)}</td><td class="muted">${fmtDate(l.created_at)}</td>
                <td class="num">${money(l.total)}</td><td class="num">${money(l.paid)}</td><td class="num">${money(l.due)}</td><td class="num">${money(l.running)}</td></tr>`).join('') || `<tr><td colspan="6" class="empty">مفيش مشتريات من المورد ده</td></tr>`}</tbody></table></div>
              <div class="row end" style="margin-top:12px"><button class="btn ghost" id="cancelBtn">${t('close')}</button></div>`);
            document.getElementById('cancelBtn').onclick = closeModal;
          } catch (err) { toast(errMsg(err), true); }
        };
      });
    };
    return { title: t('suppliers'), html, bind };
  }

  async function viewExpensesV6() {
    const [cash, exp, cats] = await Promise.all([api('/api/reports/cash'), api('/api/expenses'), api('/api/expense-categories')]);
    const rows = exp.expenses.map((x) => `<tr>
      <td class="muted">${esc(x.spent_on)}</td><td>${esc(x.category || '—')}</td>
      <td>${esc(x.description || '')}${x.reference ? `<div class="muted">مرجع: ${esc(x.reference)}</div>` : ''}</td>
      <td>${esc(x.account || '—')}</td>
      <td class="num">${money(x.amount)}</td>
      <td><span class="tag">${esc(x.method === 'card' ? t('card') : t('cash'))}</span></td>
      <td><span class="tag ${x.status === 'approved' ? 'ok' : 'warn'}">${x.status === 'approved' ? 'معتمد' : 'بانتظار اعتماد'}</span>${x.approver_name ? `<div class="muted">${esc(x.approver_name)}</div>` : ''}</td>
      <td class="row end">
        ${x.status !== 'approved' && can('settings.manage') ? `<button class="btn sm primary" data-approve="${x.id}">اعتماد</button>` : ''}
        <button class="btn sm danger" data-del="${x.id}"><i class="ti ti-trash"></i></button>
      </td></tr>`).join('');
    const html = `
      <div class="grid g4">
        ${statCard(t('cashIn') + ' (' + t('today') + ')', money(cash.cashIn), cur())}
        ${statCard(t('cardIn') + ' (' + t('today') + ')', money(cash.cardIn), cur())}
        ${statCard(t('cashOut') + ' (' + t('today') + ')', money(cash.cashOut), cur(), cash.cashOut ? 'warn' : '')}
        ${statCard(t('expectedDrawer'), money(cash.expectedDrawer), cur(), 'ok')}
      </div>
      <div class="row"><div class="spacer"></div><button class="btn primary" id="addExp"><i class="ti ti-plus"></i>${t('addExpense')}</button></div>
      <div class="card"><h3><i class="ti ti-cash-banknote"></i>${t('expenses')}</h3>
        <div class="tbl-wrap"><table><thead><tr><th>${t('date')}</th><th>${t('category')}</th><th>${t('description')}</th><th>الحساب</th><th>${t('amount')}</th><th>${t('payment')}</th><th>${t('statusCol')}</th><th></th></tr></thead>
        <tbody>${rows || `<tr><td colspan="8" class="empty">${t('noData')}</td></tr>`}</tbody></table></div></div>`;
    const bind = () => {
      document.getElementById('addExp').onclick = () => {
        const today = new Date().toISOString().slice(0, 10);
        openModal(`<h2>${t('addExpense')}</h2>
          <form id="expForm" class="grid g2">
            <div class="field"><label>${t('date')}</label><input name="spent_on" type="date" value="${today}"></div>
            <div class="field"><label>${t('category')}</label><input name="category" list="catList" required>
              <datalist id="catList">${cats.categories.map((c) => `<option value="${esc(c.name)}"></option>`).join('')}</datalist></div>
            <div class="field"><label>${t('description')}</label><input name="description"></div>
            <div class="field"><label>الحساب المقابل</label><input name="account" placeholder="مصروفات تشغيل / إيجار"></div>
            <div class="field"><label>${t('amount')}</label><input name="amount" type="number" min="0" step="0.01" required></div>
            <div class="field"><label>${t('payment')}</label><select name="method"><option value="cash">${t('cash')}</option><option value="card">${t('card')}</option></select></div>
            <div class="field"><label>مرجع</label><input name="reference"></div>
            <div class="field"><label>مرفق (لينك)</label><input name="attachment_url" placeholder="https://..."></div>
            <div class="row end" style="grid-column:1/-1"><button type="button" class="btn ghost" id="cancelBtn">${t('cancel')}</button><button class="btn primary" type="submit">${t('save')}</button></div>
          </form>`);
        document.getElementById('cancelBtn').onclick = closeModal;
        document.getElementById('expForm').onsubmit = async (ev) => {
          ev.preventDefault();
          try {
            const out = await api('/api/expenses', { method: 'POST', body: Object.fromEntries(new FormData(ev.target).entries()) });
            closeModal();
            toast(out.needsApproval ? 'اتسجل وبانتظار اعتماد المدير' : t('added'));
            render();
          } catch (err) { toast(errMsg(err), true); }
        };
      };
      document.querySelectorAll('[data-approve]').forEach((b) => {
        b.onclick = async () => {
          try { await api('/api/expenses/' + b.getAttribute('data-approve') + '/approve', { method: 'POST' }); toast('تم الاعتماد'); render(); }
          catch (err) { toast(errMsg(err), true); }
        };
      });
      document.querySelectorAll('[data-del]').forEach((b) => {
        b.onclick = async () => {
          if (!confirm(t('confirmDelete'))) return;
          try { await api('/api/expenses/' + b.getAttribute('data-del'), { method: 'DELETE' }); toast(t('deleted')); render(); }
          catch (err) { toast(errMsg(err), true); }
        };
      });
    };
    return { title: t('expenses'), html, bind };
  }

  /* ---------- router ---------- */

  /* ---------- accounting ---------- */
  const ACCT_LABEL = {
    ar: { asset: 'أصول', liability: 'التزامات', equity: 'حقوق ملكية', income: 'إيرادات', expense: 'مصروفات' },
    en: { asset: 'Assets', liability: 'Liabilities', equity: 'Equity', income: 'Income', expense: 'Expenses' }
  };
  const acctType = (k) => (ACCT_LABEL[state.lang] || ACCT_LABEL.ar)[k] || k;
  const acctName = (r) => (state.lang === 'en' && r.name_en ? r.name_en : r.name);
  const SRC_LABEL = {
    ar: { sale: 'بيع', purchase: 'شراء', expense: 'مصروف', manual: 'يدوي', sale_reverse: 'إلغاء فاتورة', expense_reverse: 'عكس مصروف' },
    en: { sale: 'Sale', purchase: 'Purchase', expense: 'Expense', manual: 'Manual', sale_reverse: 'Invoice void', expense_reverse: 'Expense reversal' }
  };
  const srcLabel = (k) => (SRC_LABEL[state.lang] || SRC_LABEL.ar)[k] || k || '—';

  let acctRange = { from: '', to: '' };
  async function viewAccounting() {
    const q = (from, to) => {
      const p = new URLSearchParams();
      if (from) p.set('from', from);
      if (to) p.set('to', to);
      return p.toString() ? '?' + p.toString() : '';
    };
    const load = async (from, to) => {
      const [tb, pnl, bs, coa, je] = await Promise.all([
        api('/api/accounting/trial-balance' + q(from, to)),
        api('/api/accounting/pnl' + q(from, to)),
        api('/api/accounting/balance-sheet' + (to ? '?as_of=' + to : '')),
        api('/api/accounting/accounts'),
        api('/api/accounting/journal' + (q(from, to) ? q(from, to) + '&limit=40' : '?limit=40'))
      ]);
      return { tb, pnl, bs, coa, je };
    };
    const d = await load(acctRange.from, acctRange.to);

    const tbRows = (d.tb.lines || []).map((r) => `<tr>
        <td><span class="muted">${esc(r.code)}</span> ${esc(acctName(r))}</td>
        <td class="num">${r.debit ? money(r.debit) : '—'}</td>
        <td class="num">${r.credit ? money(r.credit) : '—'}</td>
        <td class="num"><b>${money(r.balance)}</b></td></tr>`).join('');

    const pnlRow = (r) => `<tr><td><span class="muted">${esc(r.code)}</span> ${esc(acctName(r))}</td><td class="num">${money(r.amount)}</td></tr>`;

    const bsBlock = (title, rows, total) => `
      <table><thead><tr><th>${title}</th><th class="num">${cur()}</th></tr></thead><tbody>
        ${(rows || []).map((r) => `<tr><td><span class="muted">${esc(r.code)}</span> ${esc(acctName(r))}</td><td class="num">${money(r.amount)}</td></tr>`).join('') || `<tr><td colspan="2" class="empty">${t('noData')}</td></tr>`}
        <tr><td><b>${t('total')}</b></td><td class="num"><b>${money(total)}</b></td></tr>
      </tbody></table>`;

    const coaRows = (d.coa.accounts || []).map((a) => `<tr>
        <td><span class="muted">${esc(a.code)}</span></td>
        <td>${esc(state.lang === 'ar' ? a.name : (a.name_en || a.name))}</td>
        <td><span class="tag ${a.type === 'income' ? 'ok' : a.type === 'expense' ? 'orange' : ''}">${acctType(a.type)}</span></td>
        <td class="num">${money(a.debit)}</td><td class="num">${money(a.credit)}</td>
        <td class="num"><b>${money(a.balance)}</b></td></tr>`).join('');

    const jeCards = (d.je.entries || []).map((en) => `
      <div class="card" style="margin-bottom:10px">
        <div class="row" style="align-items:center;gap:8px">
          <b>${esc(en.number)}</b>
          <span class="tag">${srcLabel(en.source)}</span>
          ${en.ref ? `<span class="muted">${esc(en.ref)}</span>` : ''}
          <div class="spacer"></div>
          <span class="muted">${fmtDate(en.entry_date)}</span>
        </div>
        ${en.memo ? `<div class="muted" style="margin:4px 0 8px">${esc(en.memo)}</div>` : ''}
        <div class="tbl-wrap"><table>
          <thead><tr><th>${t('account')}</th><th class="num">${t('debit')}</th><th class="num">${t('credit')}</th></tr></thead>
          <tbody>${(en.lines || []).map((l) => `<tr>
            <td><span class="muted">${esc(l.code)}</span> ${esc(state.lang === 'en' && l.account_name_en ? l.account_name_en : l.account_name)}</td>
            <td class="num">${l.debit ? money(l.debit) : '—'}</td>
            <td class="num">${l.credit ? money(l.credit) : '—'}</td></tr>`).join('')}</tbody>
        </table></div>
      </div>`).join('');

    const html = `
      <div class="grid g4">
        ${statCard(t('revenue'), money(d.pnl.incomeTotal), cur())}
        ${statCard(t('cogs'), money(d.pnl.cogs), cur(), 'warn')}
        ${statCard(t('netProfit'), money(d.pnl.net), cur(), d.pnl.net >= 0 ? 'ok' : 'warn')}
        ${statCard(t('totalAssets'), money(d.bs.assetsTotal), cur())}
      </div>
      <div class="card">
        <div class="row" style="align-items:end;gap:8px;flex-wrap:wrap">
          <div class="field" style="margin:0"><label>${t('from')}</label><input type="date" id="acFrom" value="${acctRange.from || ''}"></div>
          <div class="field" style="margin:0"><label>${t('to')}</label><input type="date" id="acTo" value="${acctRange.to || ''}"></div>
          <button class="btn ghost sm" id="acApply">${t('apply')}</button>
          <div class="spacer"></div>
          <span class="tag ${d.tb.totals.balanced ? 'ok' : 'red'}">
            <i class="ti ti-${d.tb.totals.balanced ? 'circle-check' : 'alert-triangle'}"></i>
            ${d.tb.totals.balanced ? t('entryBalanced') : t('entryUnbalanced')}
          </span>
        </div>
      </div>
      <div class="tabs" id="acTabs">
        <button class="active" data-tab="tb">${t('trialBalance')}</button>
        <button data-tab="pnl">${t('incomeStatement')}</button>
        <button data-tab="bs">${t('balanceSheet')}</button>
        <button data-tab="coa">${t('chartOfAccounts')}</button>
        <button data-tab="je">${t('journal')}</button>
      </div>
      <div id="acBody">
        <div class="pane" data-pane="tb">
          <div class="card"><h3><i class="ti ti-scale"></i>${t('trialBalance')}</h3>
            <div class="tbl-wrap"><table>
              <thead><tr><th>${t('account')}</th><th class="num">${t('debit')}</th><th class="num">${t('credit')}</th><th class="num">${t('balance')}</th></tr></thead>
              <tbody>${tbRows || `<tr><td colspan="4" class="empty">${t('noData')}</td></tr>`}
                <tr><td><b>${t('total')}</b></td><td class="num"><b>${money(d.tb.totals.debit)}</b></td>
                <td class="num"><b>${money(d.tb.totals.credit)}</b></td><td></td></tr>
              </tbody></table></div>
          </div>
        </div>
        <div class="pane" data-pane="pnl" hidden>
          <div class="grid g2">
            <div class="card"><h3><i class="ti ti-trending-up"></i>${t('revenue')}</h3>
              <table><tbody>${d.pnl.income.map(pnlRow).join('') || `<tr><td class="empty">${t('noData')}</td></tr>`}
                <tr><td><b>${t('total')}</b></td><td class="num"><b>${money(d.pnl.incomeTotal)}</b></td></tr></tbody></table>
            </div>
            <div class="card"><h3><i class="ti ti-trending-down"></i>${t('expenses')}</h3>
              <table><tbody>${d.pnl.expense.map(pnlRow).join('') || `<tr><td class="empty">${t('noData')}</td></tr>`}
                <tr><td><b>${t('total')}</b></td><td class="num"><b>${money(d.pnl.expenseTotal)}</b></td></tr></tbody></table>
            </div>
          </div>
          <div class="card"><h3><i class="ti ti-report-analytics"></i>${t('incomeStatement')}</h3>
            <table><tbody>
              <tr><td>${t('revenue')}</td><td class="num">${money(d.pnl.incomeTotal)}</td></tr>
              <tr><td>${t('cogs')}</td><td class="num">${money(-d.pnl.cogs)}</td></tr>
              <tr><td><b>${t('grossProfit')}</b></td><td class="num"><b>${money(d.pnl.gross)}</b></td></tr>
              <tr><td>${t('expensesTotal')}</td><td class="num">${money(-(d.pnl.expenseTotal - d.pnl.cogs))}</td></tr>
              <tr><td><b>${t('netProfit')}</b></td><td class="num"><b>${money(d.pnl.net)}</b></td></tr>
              <tr><td>${t('margin')}</td><td class="num">${d.pnl.margin}%</td></tr>
            </tbody></table>
          </div>
        </div>
        <div class="pane" data-pane="bs" hidden>
          <div class="grid g2">
            <div class="card"><h3><i class="ti ti-building-bank"></i>${acctType('asset')}</h3>${bsBlock(acctType('asset'), d.bs.assets, d.bs.assetsTotal)}</div>
            <div class="card"><h3><i class="ti ti-receipt-2"></i>${acctType('liability')} + ${acctType('equity')}</h3>
              ${bsBlock(acctType('liability'), d.bs.liabilities, d.bs.liabilitiesTotal)}
              ${bsBlock(acctType('equity'), [...d.bs.equity, { code: '3999', name: t('retainedEarnings') + ' (' + t('netProfit') + ')', amount: d.bs.netProfit }], d.bs.equityTotal)}
            </div>
          </div>
          <div class="card"><div class="row"><span class="tag ${d.bs.balanced ? 'ok' : 'red'}">
            ${d.bs.balanced ? 'الميزانية متوازنة' : 'الميزانية غير متوازنة'}</span>
            <div class="spacer"></div>
            <span class="muted">${t('totalAssets')}: <b>${money(d.bs.assetsTotal)}</b> · ${acctType('liability')} + ${acctType('equity')}: <b>${money(d.bs.liabilitiesTotal + d.bs.equityTotal)}</b></span>
          </div></div>
        </div>
        <div class="pane" data-pane="coa" hidden>
          <div class="card"><h3><i class="ti ti-list-details"></i>${t('chartOfAccounts')}</h3>
            <div class="tbl-wrap"><table>
              <thead><tr><th>${t('code')}</th><th>${t('account')}</th><th>${t('type')}</th><th class="num">${t('debit')}</th><th class="num">${t('credit')}</th><th class="num">${t('balance')}</th></tr></thead>
              <tbody>${coaRows}</tbody></table></div>
          </div>
        </div>
        <div class="pane" data-pane="je" hidden>
          <div class="row" style="margin-bottom:10px"><h3 style="margin:0"><i class="ti ti-notebook"></i>${t('journal')}</h3>
            <div class="spacer"></div>
            ${can('settings.manage') ? `<button class="btn primary sm" id="acNewEntry"><i class="ti ti-plus"></i>${t('manualEntry')}</button>` : ''}</div>
          ${jeCards || `<div class="card"><div class="empty">${t('noData')}</div></div>`}
        </div>
      </div>`;

    return {
      title: t('accounting'),
      html,
      bind: () => {
        const tabs = document.getElementById('acTabs');
        const body = document.getElementById('acBody');
        if (tabs && body) {
          tabs.querySelectorAll('button').forEach((b) => {
            b.onclick = () => {
              tabs.querySelectorAll('button').forEach((x) => x.classList.remove('active'));
              b.classList.add('active');
              body.querySelectorAll('.pane').forEach((p) => { p.hidden = p.dataset.pane !== b.dataset.tab; });
            };
          });
        }
        const applyBtn = document.getElementById('acApply');
        if (applyBtn) {
          applyBtn.onclick = () => {
            acctRange = {
              from: (document.getElementById('acFrom') || {}).value || '',
              to: (document.getElementById('acTo') || {}).value || ''
            };
            render();
          };
        }
        const newBtn = document.getElementById('acNewEntry');
        if (newBtn) newBtn.onclick = () => openManualEntry(() => render());
      }
    };
  }
  function openManualEntry(after) {
    openModal(`<h2>${t('manualEntry')}</h2>
      <div class="field"><label>${t('date')}</label><input type="date" id="meDate" value="${new Date().toISOString().slice(0, 10)}"></div>
      <div class="field"><label>${t('description')}</label><input id="meMemo" placeholder="${t('description')}"></div>
      <div id="meLines"></div>
      <button class="btn ghost sm" id="meAdd"><i class="ti ti-plus"></i>${t('addItem')}</button>
      <div class="row" style="margin-top:14px"><div class="spacer"></div>
        <button class="btn ghost" data-close>${t('cancel')}</button>
        <button class="btn primary" id="meSave">${t('save')}</button></div>`);
    const wrap = document.getElementById('meLines');
    const addLine = () => {
      const div = document.createElement('div');
      div.className = 'row';
      div.style.cssText = 'gap:6px;margin-bottom:6px';
      div.innerHTML = `<input class="ac-code" placeholder="${t('code')}" style="width:80px">
        <input class="ac-dr" type="number" step="0.01" placeholder="${t('debit')}" style="width:100px">
        <input class="ac-cr" type="number" step="0.01" placeholder="${t('credit')}" style="width:100px">`;
      wrap.appendChild(div);
    };
    addLine(); addLine();
    document.getElementById('meAdd').onclick = addLine;
    document.getElementById('meSave').onclick = async () => {
      const lines = Array.from(wrap.children).map((row) => ({
        code: row.querySelector('.ac-code').value.trim(),
        debit: Number(row.querySelector('.ac-dr').value || 0),
        credit: Number(row.querySelector('.ac-cr').value || 0)
      })).filter((l) => l.code && (l.debit || l.credit));
      try {
        await api('/api/accounting/journal', { method: 'POST', body: {
          entry_date: document.getElementById('meDate').value,
          memo: document.getElementById('meMemo').value,
          lines
        } });
        closeModal();
        if (after) after();
      } catch (err) { alert(err.code === 'unbalanced_entry' ? 'القيد غير متوازن — المدين لازم يساوي الدائن' : errMsg(err)); }
    };
  }


  /* ---------- tax reports ---------- */
  let taxRange = { from: '', to: '' };
  async function viewTax() {
    const p = new URLSearchParams();
    if (taxRange.from) p.set('from', taxRange.from);
    if (taxRange.to) p.set('to', taxRange.to);
    const d = await api('/api/reports/vat' + (p.toString() ? '?' + p.toString() : ''));
    const monthRow = (m) => `<tr>
        <td>${esc(m.month)}</td>
        <td class="num">${money(m.net_sales)}</td>
        <td class="num">${money(m.output_tax)}</td>
        <td class="num">${money(m.input_tax)}</td>
        <td class="num"><b>${money(m.due)}</b></td></tr>`;
    const docRow = (r) => `<tr>
        <td><strong>${esc(r.ref)}</strong><div class="muted" style="font-size:11px">${esc(r.party || '—')}</div></td>
        <td class="muted">${fmtDate(r.doc_date)}</td>
        <td class="num">${money(r.net)}</td>
        <td class="num">${money(r.tax)}</td></tr>`;
    const html = `
      <div class="grid g4">
        ${statCard(t('taxableSales'), money(d.salesNet), cur())}
        ${statCard(t('outputVat'), money(d.outputTax), cur(), 'warn')}
        ${statCard(t('inputVat'), money(d.inputTax), cur(), 'ok')}
        ${statCard(t('vatDue'), money(d.due), cur(), d.due > 0 ? 'warn' : 'ok')}
      </div>
      <div class="card">
        <div class="row" style="align-items:end;gap:8px;flex-wrap:wrap">
          <div class="field" style="margin:0"><label>${t('from')}</label><input type="date" id="txFrom" value="${taxRange.from || ''}"></div>
          <div class="field" style="margin:0"><label>${t('to')}</label><input type="date" id="txTo" value="${taxRange.to || ''}"></div>
          <button class="btn ghost sm" id="txApply">${t('apply')}</button>
          <div class="spacer"></div>
          <span class="muted" style="font-size:12px">${t('vatNote')}</span>
        </div>
      </div>
      <div class="card"><h3><i class="ti ti-calendar-stats"></i>${t('vatDue')} — ${t('month')}</h3>
        <div class="tbl-wrap"><table>
          <thead><tr><th>${t('month')}</th><th class="num">${t('taxableSales')}</th><th class="num">${t('outputVat')}</th><th class="num">${t('inputVat')}</th><th class="num">${t('vatDue')}</th></tr></thead>
          <tbody>${(d.monthly || []).map(monthRow).join('') || `<tr><td colspan="5" class="empty">${t('noData')}</td></tr>`}</tbody>
        </table></div>
      </div>
      <div class="grid g2">
        <div class="card"><h3><i class="ti ti-receipt"></i>${t('sales')} (${d.salesCount})</h3>
          <div class="tbl-wrap"><table>
            <thead><tr><th>${t('invoiceNo')}</th><th>${t('date')}</th><th class="num">${t('subtotal')}</th><th class="num">${t('tax')}</th></tr></thead>
            <tbody>${(d.sales || []).map(docRow).join('') || `<tr><td colspan="4" class="empty">${t('noData')}</td></tr>`}</tbody>
          </table></div>
        </div>
        <div class="card"><h3><i class="ti ti-truck-delivery"></i>${t('purchases')} (${d.purchasesCount})</h3>
          <div class="tbl-wrap"><table>
            <thead><tr><th>${t('invoiceNo')}</th><th>${t('date')}</th><th class="num">${t('subtotal')}</th><th class="num">${t('tax')}</th></tr></thead>
            <tbody>${(d.purchases || []).map(docRow).join('') || `<tr><td colspan="4" class="empty">${t('noData')}</td></tr>`}</tbody>
          </table></div>
        </div>
      </div>`;
    return {
      title: t('taxReports'),
      html,
      bind: () => {
        const b = document.getElementById('txApply');
        if (b) b.onclick = () => {
          taxRange = {
            from: (document.getElementById('txFrom') || {}).value || '',
            to: (document.getElementById('txTo') || {}).value || ''
          };
          render();
        };
      }
    };
  }


  /* ---------- payroll ---------- */
  let payrollPeriod = new Date().toISOString().slice(0, 7);
  async function viewPayroll() {
    const d = await api('/api/payroll?period=' + encodeURIComponent(payrollPeriod));
    const editable = !d.run || d.run.status === 'draft';
    const statusTag = (st) => `<span class="tag ${st === 'paid' ? 'ok' : st === 'approved' ? 'orange' : ''}">${t(st === 'paid' ? 'paid' : st === 'approved' ? 'approved' : 'draft')}</span>`;
    const rows = (d.lines || []).map((l) => `<tr data-emp="${l.employee_id}">
        <td><strong>${esc(l.name)}</strong><div class="muted" style="font-size:11px">${esc(l.position || '—')}</div></td>
        <td class="num">${money(l.base)}</td>
        <td class="num">${money(l.commission)}</td>
        <td class="num">${editable ? `<input type="number" step="0.01" class="pl-bonus" value="${l.bonus || 0}" style="width:88px;text-align:center">` : money(l.bonus)}</td>
        <td class="num">${editable ? `<input type="number" step="0.01" class="pl-ded" value="${l.deduction || 0}" style="width:88px;text-align:center">` : money(l.deduction)}
          ${l.absence_days ? `<div class="muted" style="font-size:10.5px">${t('absenceDays')}: ${l.absence_days}/${l.workdays}</div>` : ''}</td>
        <td class="num"><b class="pl-net">${money(l.net)}</b></td></tr>`).join('');
    const totalNet = (d.lines || []).reduce((x, l) => x + Number(l.net || 0), 0);
    const history = (d.runs || []).map((r) => `<tr>
        <td>${esc(r.period)}</td><td>${statusTag(r.status)}</td>
        <td class="num">${r.lines_count}</td><td class="num">${money(r.total)}</td>
        <td class="num">${r.approved_at ? fmtDate(r.approved_at) : '—'}</td></tr>`).join('');
    const html = `
      <div class="grid g4">
        ${statCard(t('periodLabel'), d.period, '')}
        ${statCard(t('netPay'), money(d.run ? d.run.total : totalNet), cur())}
        ${statCard(t('commission'), money((d.lines || []).reduce((x, l) => x + Number(l.commission || 0), 0)), cur())}
        ${statCard(t('status'), d.run ? (d.run.status === 'paid' ? t('paidRun') : d.run.status === 'approved' ? t('approved') : t('draft')) : t('draft'), '')}
      </div>
      <div class="card">
        <div class="row" style="align-items:end;gap:8px;flex-wrap:wrap">
          <div class="field" style="margin:0"><label>${t('periodLabel')}</label><input type="month" id="plPeriod" value="${d.period}"></div>
          <button class="btn ghost sm" id="plLoad">${t('apply')}</button>
          <div class="spacer"></div>
          ${editable ? `<button class="btn primary sm" id="plGen"><i class="ti ti-calculator"></i>${t('generate')}</button>` : ''}
          ${d.run && d.run.status === 'draft' ? `<button class="btn primary sm" id="plApprove"><i class="ti ti-check"></i>${t('approvePayroll')}</button>` : ''}
          ${d.run && d.run.status === 'approved' ? `<button class="btn primary sm" id="plPay"><i class="ti ti-cash"></i>${t('payPayroll')}</button>` : ''}
          ${d.run ? `<a class="btn ghost sm" href="/api/payroll/${d.run.id}/export" download><i class="ti ti-download"></i>${t('export')}</a>` : ''}
        </div>
        <div class="muted" style="font-size:12px;margin-top:6px">${t('payrollNote')}</div>
      </div>
      <div class="card"><h3><i class="ti ti-users"></i>${t('payroll')} — ${esc(d.period)}</h3>
        <div class="tbl-wrap"><table id="plTable">
          <thead><tr><th>${t('name')}</th><th class="num">${t('base')}</th><th class="num">${t('commission')}</th><th class="num">${t('bonus')}</th><th class="num">${t('deduction')}</th><th class="num">${t('netPay')}</th></tr></thead>
          <tbody>${rows || `<tr><td colspan="6" class="empty">${t('noData')}</td></tr>`}</tbody>
        </table></div>
      </div>
      <div class="card"><h3><i class="ti ti-history"></i>${t('payroll')}</h3>
        <div class="tbl-wrap"><table>
          <thead><tr><th>${t('periodLabel')}</th><th>${t('status')}</th><th class="num">${t('hr')}</th><th class="num">${t('total')}</th><th>${t('approved')}</th></tr></thead>
          <tbody>${history || `<tr><td colspan="5" class="empty">${t('noData')}</td></tr>`}</tbody>
        </table></div>
      </div>`;
    return {
      title: t('payroll'),
      html,
      bind: () => {
        const p = document.getElementById('plPeriod');
        if (p) p.onchange = () => { payrollPeriod = p.value || payrollPeriod; render(); };
        const load = document.getElementById('plLoad');
        if (load) load.onclick = () => { payrollPeriod = (document.getElementById('plPeriod') || {}).value || payrollPeriod; render(); };
        const table = document.getElementById('plTable');
        if (table) {
          const recalc = () => {
            table.querySelectorAll('tbody tr[data-emp]').forEach((tr) => {
              const base = Number((d.lines.find((l) => String(l.employee_id) === tr.dataset.emp) || {}).base || 0);
              const comm = Number((d.lines.find((l) => String(l.employee_id) === tr.dataset.emp) || {}).commission || 0);
              const bonus = Number((tr.querySelector('.pl-bonus') || {}).value || 0);
              const ded = Number((tr.querySelector('.pl-ded') || {}).value || 0);
              const net = tr.querySelector('.pl-net');
              if (net) net.textContent = money(base + comm + bonus - ded);
            });
          };
          table.querySelectorAll('.pl-bonus, .pl-ded').forEach((i) => { i.oninput = recalc; });
        }
        const gen = document.getElementById('plGen');
        if (gen) gen.onclick = async () => {
          const lines = Array.from(document.querySelectorAll('#plTable tbody tr[data-emp]')).map((tr) => ({
            employee_id: Number(tr.dataset.emp),
            bonus: Number((tr.querySelector('.pl-bonus') || {}).value || 0),
            deduction: Number((tr.querySelector('.pl-ded') || {}).value || 0)
          }));
          gen.disabled = true;
          try {
            await api('/api/payroll/generate', { method: 'POST', body: { period: d.period, lines } });
            render();
          } catch (err) { alert(errMsg(err)); gen.disabled = false; }
        };
        const app = document.getElementById('plApprove');
        if (app) app.onclick = async () => {
          app.disabled = true;
          try { await api('/api/payroll/' + d.run.id + '/approve', { method: 'POST', body: {} }); render(); }
          catch (err) { alert(errMsg(err)); app.disabled = false; }
        };
        const pay = document.getElementById('plPay');
        if (pay) pay.onclick = async () => {
          pay.disabled = true;
          try { await api('/api/payroll/' + d.run.id + '/pay', { method: 'POST', body: {} }); render(); }
          catch (err) { alert(errMsg(err)); pay.disabled = false; }
        };
      }
    };
  }


  /* ---------- store orders ---------- */
  let orderFilter = '';
  async function viewOrders() {
    const d = await api('/api/orders' + (orderFilter ? '?status=' + orderFilter : ''));
    const label = (st) => t(st === 'new' ? 'orderNew' : st === 'preparing' ? 'orderPreparing' : st === 'delivered' ? 'orderDelivered' : 'orderCancelled');
    const tagCls = (st) => st === 'delivered' ? 'ok' : st === 'cancelled' ? 'red' : st === 'preparing' ? 'orange' : '';
    const nextOf = (st) => (st === 'new' ? 'preparing' : st === 'preparing' ? 'delivered' : null);
    const rows = (d.orders || []).map((o) => `<tr>
        <td><strong class="ordno">${esc(o.number)}</strong><div class="muted" style="font-size:11px">${fmtDate(o.created_at)}</div></td>
        <td>${esc(o.customer_name || '—')}<div class="muted" style="font-size:11px">${esc(o.customer_phone || '')}</div></td>
        <td class="muted" style="font-size:12px">${esc((o.customer_address || '—').slice(0, 60))}</td>
        <td class="num">${o.items_count}</td>
        <td class="num">${money(o.total)}</td>
        <td><span class="tag ${tagCls(o.fulfillment)}">${label(o.fulfillment || 'new')}</span></td>
        <td class="num">${nextOf(o.fulfillment) ? `<button class="btn sm primary" data-next="${o.id}" data-to="${nextOf(o.fulfillment)}">${label(nextOf(o.fulfillment))}</button>` : ''}
          ${o.fulfillment !== 'cancelled' && o.fulfillment !== 'delivered' ? `<button class="btn sm ghost" data-next="${o.id}" data-to="cancelled"><i class="ti ti-x"></i></button>` : ''}</td>
      </tr>`).join('');
    const chips = [['', t('all')], ['new', t('orderNew')], ['preparing', t('orderPreparing')], ['delivered', t('orderDelivered')], ['cancelled', t('orderCancelled')]];
    const html = `
      <div class="grid g4">
        ${statCard(t('orderNew'), d.counts.new || 0, '')}
        ${statCard(t('orderPreparing'), d.counts.preparing || 0, '')}
        ${statCard(t('orderDelivered'), d.counts.delivered || 0, '', 'ok')}
        ${statCard(t('orderCancelled'), d.counts.cancelled || 0, '', 'warn')}
      </div>
      <div class="tabs" id="orTabs">${chips.map(([v, l]) => `<button data-st="${v}" class="${orderFilter === v ? 'active' : ''}">${l}</button>`).join('')}</div>
      <div class="card"><div class="tbl-wrap"><table>
        <thead><tr><th>${t('invoiceNo')}</th><th>${t('customer')}</th><th>${t('address')}</th><th class="num">${t('items')}</th><th class="num">${t('total')}</th><th>${t('status')}</th><th></th></tr></thead>
        <tbody>${rows || `<tr><td colspan="7" class="empty">${t('noData')}</td></tr>`}</tbody>
      </table></div></div>`;
    return {
      title: t('storeOrders'),
      html,
      bind: () => {
        document.querySelectorAll('#orTabs button').forEach((b) => {
          b.onclick = () => { orderFilter = b.dataset.st; render(); };
        });
        document.querySelectorAll('[data-next]').forEach((b) => {
          b.onclick = async () => {
            b.disabled = true;
            try {
              await api('/api/orders/' + b.dataset.next + '/status', { method: 'POST', body: { fulfillment: b.dataset.to } });
              render();
            } catch (err) { alert(errMsg(err)); b.disabled = false; }
          };
        });
      }
    };
  }


  /* ---------- receivables ---------- */
  async function viewReceivables() {
    const [d, p] = await Promise.all([api('/api/receivables'), api('/api/receivables/payments')]);
    const rows = (d.customers || []).map((c) => `<tr>
        <td><strong>${esc(c.name)}</strong><div class="muted" style="font-size:11px">${esc(c.phone || '')}</div></td>
        <td class="num">${c.invoices}</td>
        <td class="num">${money(c.paid_total)}</td>
        <td class="num"><b>${money(c.balance)}</b></td>
        <td class="muted">${c.last_payment ? fmtDate(c.last_payment) : '—'}</td>
        <td class="num"><button class="btn sm primary" data-pay="${c.id}" data-name="${esc(c.name)}" data-bal="${c.balance}">${t('collect')}</button></td>
      </tr>`).join('');
    const payRows = (p.payments || []).map((x) => `<tr>
        <td>${esc(x.customer_name || '—')}</td>
        <td class="num">${money(x.amount)}</td>
        <td><span class="tag">${x.method === 'card' ? t('card') : t('cash')}</span></td>
        <td class="muted">${fmtDate(x.created_at)}</td>
        <td class="muted">${esc(x.user_name || '—')}</td>
      </tr>`).join('');
    const html = `
      <div class="grid g3">
        ${statCard(t('outstanding'), money(d.totals.due), cur(), 'warn')}
        ${statCard(t('customers'), d.totals.customers, '')}
        ${statCard(t('collected'), money(d.totals.paid), cur(), 'ok')}
      </div>
      <div class="card"><h3><i class="ti ti-wallet"></i>${t('receivables')}</h3>
        <div class="tbl-wrap"><table>
          <thead><tr><th>${t('customer')}</th><th class="num">${t('invoicesCount')}</th><th class="num">${t('collected')}</th><th class="num">${t('balance')}</th><th>${t('lastPayment')}</th><th></th></tr></thead>
          <tbody>${rows || `<tr><td colspan="6" class="empty">${t('noData')}</td></tr>`}</tbody>
        </table></div>
      </div>
      <div class="card"><h3><i class="ti ti-history"></i>${t('paymentsHistory')}</h3>
        <div class="tbl-wrap"><table>
          <thead><tr><th>${t('customer')}</th><th class="num">${t('amount')}</th><th>${t('payment')}</th><th>${t('date')}</th><th>${t('users')}</th></tr></thead>
          <tbody>${payRows || `<tr><td colspan="5" class="empty">${t('noData')}</td></tr>`}</tbody>
        </table></div>
      </div>`;
    return {
      title: t('receivables'),
      html,
      bind: () => {
        document.querySelectorAll('[data-pay]').forEach((b) => {
          b.onclick = () => {
            const bal = Number(b.dataset.bal || 0);
            openModal(`<h2>${t('collect')} — ${b.dataset.name}</h2>
              <div class="field"><label>${t('amount')}</label><input id="rcAmount" type="number" step="0.01" value="${bal}"></div>
              <div class="field"><label>${t('payment')}</label><select id="rcMethod"><option value="cash">${t('cash')}</option><option value="card">${t('card')}</option></select></div>
              <div class="field"><label>${t('note')}</label><input id="rcNote"></div>
              <div class="row" style="margin-top:12px"><div class="spacer"></div>
                <button class="btn ghost" data-close>${t('cancel')}</button>
                <button class="btn primary" id="rcSave">${t('save')}</button></div>`);
            document.getElementById('rcSave').onclick = async () => {
              const amount = Number(document.getElementById('rcAmount').value || 0);
              if (amount > bal + 0.004) { alert(t('amountExceeds')); return; }
              try {
                await api('/api/receivables/' + b.dataset.pay + '/pay', { method: 'POST', body: {
                  amount, method: document.getElementById('rcMethod').value, note: document.getElementById('rcNote').value
                } });
                closeModal();
                render();
              } catch (err) { alert(errMsg(err)); }
            };
          };
        });
      }
    };
  }


  /* ---------- profit reports ---------- */
  let profitRange = { from: '', to: '' };
  async function viewProfit() {
    const p = new URLSearchParams();
    if (profitRange.from) p.set('from', profitRange.from);
    if (profitRange.to) p.set('to', profitRange.to);
    const d = await api('/api/reports/profit' + (p.toString() ? '?' + p.toString() : ''));
    const itemRows = (d.byProduct || []).map((r) => `<tr>
        <td>${esc(r.name)}</td>
        <td class="num">${Number(r.qty).toLocaleString('en-US', { maximumFractionDigits: 2 })}</td>
        <td class="num">${money(r.revenue)}</td>
        <td class="num">${money(r.cost)}</td>
        <td class="num"><b>${money(r.profit)}</b></td>
        <td class="num">${r.revenue ? Math.round((r.profit / r.revenue) * 100) : 0}%</td></tr>`).join('');
    const branchRows = (d.byBranch || []).map((b) => `<tr>
        <td><strong>${esc(b.name)}</strong><div class="muted" style="font-size:11px">${b.invoices} ${t('invoice')}</div></td>
        <td class="num">${money(b.revenue)}</td>
        <td class="num">${money(b.cogs)}</td>
        <td class="num">${money(b.gross)}</td>
        <td class="num">${money(b.expenses)}</td>
        <td class="num"><b>${money(b.net)}</b></td></tr>`).join('');
    const html = `
      <div class="grid g4">
        ${statCard(t('revenue'), money(d.totals.revenue), cur())}
        ${statCard(t('grossProfit'), money(d.totals.gross), cur(), 'ok')}
        ${statCard(t('expensesTotal'), money(d.totals.expenses), cur(), 'warn')}
        ${statCard(t('netProfit'), money(d.totals.net), cur(), d.totals.net >= 0 ? 'ok' : 'warn')}
      </div>
      <div class="card"><div class="row" style="align-items:end;gap:8px;flex-wrap:wrap">
        <div class="field" style="margin:0"><label>${t('from')}</label><input type="date" id="pfFrom" value="${profitRange.from || ''}"></div>
        <div class="field" style="margin:0"><label>${t('to')}</label><input type="date" id="pfTo" value="${profitRange.to || ''}"></div>
        <button class="btn ghost sm" id="pfApply">${t('apply')}</button>
      </div></div>
      <div class="card"><h3><i class="ti ti-building-store"></i>${t('profitByBranch')}</h3>
        <div class="tbl-wrap"><table>
          <thead><tr><th>${t('branch')}</th><th class="num">${t('revenue')}</th><th class="num">${t('cogs')}</th><th class="num">${t('grossProfit')}</th><th class="num">${t('expensesTotal')}</th><th class="num">${t('netProfit')}</th></tr></thead>
          <tbody>${branchRows || `<tr><td colspan="6" class="empty">${t('noData')}</td></tr>`}</tbody>
        </table></div>
      </div>
      <div class="card"><h3><i class="ti ti-package"></i>${t('profitByItem')}</h3>
        <div class="tbl-wrap"><table>
          <thead><tr><th>${t('name')}</th><th class="num">${t('qty')}</th><th class="num">${t('total')}</th><th class="num">${t('cost')}</th><th class="num">${t('grossProfit')}</th><th class="num">${t('margin')}</th></tr></thead>
          <tbody>${itemRows || `<tr><td colspan="6" class="empty">${t('noData')}</td></tr>`}</tbody>
        </table></div>
      </div>`;
    return {
      title: t('profitReports'),
      html,
      bind: () => {
        const b = document.getElementById('pfApply');
        if (b) b.onclick = () => {
          profitRange = {
            from: (document.getElementById('pfFrom') || {}).value || '',
            to: (document.getElementById('pfTo') || {}).value || ''
          };
          render();
        };
      }
    };
  }


  /* ---------- supplier payments ---------- */
  async function viewPayables() {
    const [d, p] = await Promise.all([api('/api/payables'), api('/api/payables/payments')]);
    const rows = (d.suppliers || []).map((s2) => `<tr>
        <td><strong>${esc(s2.name)}</strong><div class="muted" style="font-size:11px">${esc(s2.phone || '')}</div></td>
        <td class="num">${s2.orders}</td>
        <td class="num">${money(s2.paid_total)}</td>
        <td class="num"><b>${money(s2.due)}</b></td>
        <td class="muted">${s2.last_payment ? fmtDate(s2.last_payment) : '—'}</td>
        <td class="num">${s2.due > 0.004 ? `<button class="btn sm primary" data-pay="${s2.id}" data-name="${esc(s2.name)}" data-due="${s2.due}">${t('paySupplier')}</button>` : ''}</td>
      </tr>`).join('');
    const payRows = (p.payments || []).map((x) => `<tr>
        <td>${esc(x.supplier_name || '—')}</td>
        <td class="num">${money(x.amount)}</td>
        <td><span class="tag">${x.method === 'card' ? t('card') : t('cash')}</span></td>
        <td class="muted">${fmtDate(x.created_at)}</td>
        <td class="muted">${esc(x.user_name || '—')}</td>
      </tr>`).join('');
    const html = `
      <div class="grid g3">
        ${statCard(t('supplierDue'), money(d.totals.due), cur(), 'warn')}
        ${statCard(t('suppliers'), d.totals.suppliers, '')}
        ${statCard(t('paid'), money(d.totals.paid), cur(), 'ok')}
      </div>
      <div class="card"><h3><i class="ti ti-building-store"></i>${t('supplierPayments')}</h3>
        <div class="tbl-wrap"><table>
          <thead><tr><th>${t('supplier')}</th><th class="num">${t('purchases')}</th><th class="num">${t('paid')}</th><th class="num">${t('remaining')}</th><th>${t('lastPayment')}</th><th></th></tr></thead>
          <tbody>${rows || `<tr><td colspan="6" class="empty">${t('noData')}</td></tr>`}</tbody>
        </table></div>
      </div>
      <div class="card"><h3><i class="ti ti-history"></i>${t('paymentsHistory')}</h3>
        <div class="tbl-wrap"><table>
          <thead><tr><th>${t('supplier')}</th><th class="num">${t('amount')}</th><th>${t('payment')}</th><th>${t('date')}</th><th>${t('users')}</th></tr></thead>
          <tbody>${payRows || `<tr><td colspan="5" class="empty">${t('noData')}</td></tr>`}</tbody>
        </table></div>
      </div>`;
    return {
      title: t('supplierPayments'),
      html,
      bind: () => {
        document.querySelectorAll('[data-pay]').forEach((b) => {
          b.onclick = () => {
            const due = Number(b.dataset.due || 0);
            openModal(`<h2>${t('paySupplier')} — ${b.dataset.name}</h2>
              <div class="field"><label>${t('amount')}</label><input id="spAmount" type="number" step="0.01" value="${due}"></div>
              <div class="field"><label>${t('payment')}</label><select id="spMethod"><option value="cash">${t('cash')}</option><option value="card">${t('card')}</option></select></div>
              <div class="field"><label>${t('note')}</label><input id="spNote"></div>
              <div class="row" style="margin-top:12px"><div class="spacer"></div>
                <button class="btn ghost" data-close>${t('cancel')}</button>
                <button class="btn primary" id="spSave">${t('save')}</button></div>`);
            document.getElementById('spSave').onclick = async () => {
              const amount = Number(document.getElementById('spAmount').value || 0);
              if (amount > due + 0.004) { alert(t('amountExceeds')); return; }
              try {
                await api('/api/payables/' + b.dataset.pay + '/pay', { method: 'POST', body: {
                  amount, method: document.getElementById('spMethod').value, note: document.getElementById('spNote').value
                } });
                closeModal();
                render();
              } catch (err) { alert(errMsg(err)); }
            };
          };
        });
      }
    };
  }


  /* ---------- aging ---------- */
  async function viewAging() {
    const d = await api('/api/reports/aging');
    const head = `<tr><th>${t('name')}</th><th class="num">${t('b30')}</th><th class="num">${t('b60')}</th><th class="num">${t('b90')}</th><th class="num">${t('b90p')}</th><th class="num">${t('total')}</th></tr>`;
    const row = (r) => `<tr>
        <td><strong>${esc(r.name)}</strong>${r.phone ? `<div class="muted" style="font-size:11px">${esc(r.phone)}</div>` : ''}</td>
        <td class="num">${r.b30 ? money(r.b30) : '—'}</td>
        <td class="num">${r.b60 ? money(r.b60) : '—'}</td>
        <td class="num">${r.b90 ? money(r.b90) : '—'}</td>
        <td class="num">${r.b90p ? money(r.b90p) : '—'}</td>
        <td class="num"><b>${money(r.total)}</b></td></tr>`;
    const totalRow = (x) => `<tr><td><b>${t('total')}</b></td><td class="num"><b>${money(x.b30)}</b></td><td class="num"><b>${money(x.b60)}</b></td><td class="num"><b>${money(x.b90)}</b></td><td class="num"><b>${money(x.b90p)}</b></td><td class="num"><b>${money(x.total)}</b></td></tr>`;
    const html = `
      <div class="grid g4">
        ${statCard(t('b30'), money(d.customerTotals.b30), cur())}
        ${statCard(t('b60'), money(d.customerTotals.b60), cur(), 'warn')}
        ${statCard(t('b90'), money(d.customerTotals.b90), cur(), 'warn')}
        ${statCard(t('b90p'), money(d.customerTotals.b90p), cur(), 'warn')}
      </div>
      <div class="card"><h3><i class="ti ti-users"></i>${t('receivables')}</h3>
        <div class="tbl-wrap"><table><thead>${head}</thead>
          <tbody>${(d.customers || []).map(row).join('') || `<tr><td colspan="6" class="empty">${t('noData')}</td></tr>`}${totalRow(d.customerTotals)}</tbody>
        </table></div>
      </div>
      <div class="card"><h3><i class="ti ti-building-store"></i>${t('supplierDue')}</h3>
        <div class="tbl-wrap"><table><thead>${head}</thead>
          <tbody>${(d.suppliers || []).map(row).join('') || `<tr><td colspan="6" class="empty">${t('noData')}</td></tr>`}${totalRow(d.supplierTotals)}</tbody>
        </table></div>
        <div class="muted" style="font-size:12px;margin-top:8px">${t('agingNote')}</div>
      </div>`;
    return { title: t('aging'), html };
  }


  /* ---------- cash & bank movement ---------- */
  let cashRange = { from: '', to: '' };
  async function viewCashflow() {
    const p = new URLSearchParams();
    if (cashRange.from) p.set('from', cashRange.from);
    if (cashRange.to) p.set('to', cashRange.to);
    const d = await api('/api/reports/cashflow' + (p.toString() ? '?' + p.toString() : ''));
    const rows = (d.lines || []).map((l) => `<tr>
        <td class="muted">${fmtDay(l.entry_date)}</td>
        <td>${esc(l.memo || l.number)}<div class="muted" style="font-size:11px">${esc(l.account_name)} · ${esc(l.ref || '')}</div></td>
        <td class="num">${l.debit ? money(l.debit) : '—'}</td>
        <td class="num">${l.credit ? money(l.credit) : '—'}</td>
        <td class="num"><b>${money(l.balance)}</b></td></tr>`).join('');
    const html = `
      <div class="grid g4">
        ${statCard(t('openingBalance'), money(d.opening), cur())}
        ${statCard(t('inflow'), money(d.inflow), cur(), 'ok')}
        ${statCard(t('outflow'), money(d.outflow), cur(), 'warn')}
        ${statCard(t('closingBalance'), money(d.closing), cur())}
      </div>
      <div class="card"><div class="row" style="align-items:end;gap:8px;flex-wrap:wrap">
        <div class="field" style="margin:0"><label>${t('from')}</label><input type="date" id="cfFrom" value="${cashRange.from || ''}"></div>
        <div class="field" style="margin:0"><label>${t('to')}</label><input type="date" id="cfTo" value="${cashRange.to || ''}"></div>
        <button class="btn ghost sm" id="cfApply">${t('apply')}</button>
      </div></div>
      <div class="card"><h3><i class="ti ti-cash-banknote"></i>${t('cashflow')}</h3>
        <div class="tbl-wrap"><table>
          <thead><tr><th>${t('date')}</th><th>${t('description')}</th><th class="num">${t('inflow')}</th><th class="num">${t('outflow')}</th><th class="num">${t('balance')}</th></tr></thead>
          <tbody>${rows || `<tr><td colspan="5" class="empty">${t('noData')}</td></tr>`}</tbody>
        </table></div>
      </div>`;
    return {
      title: t('cashflow'),
      html,
      bind: () => {
        const b = document.getElementById('cfApply');
        if (b) b.onclick = () => {
          cashRange = {
            from: (document.getElementById('cfFrom') || {}).value || '',
            to: (document.getElementById('cfTo') || {}).value || ''
          };
          render();
        };
      }
    };
  }

  /* ---------- attendance ---------- */
  let attMonth = new Date().toISOString().slice(0, 7);
  async function viewAttendance() {
    const d = await api('/api/attendance?month=' + encodeURIComponent(attMonth));
    const timeOf = (v) => (v ? new Date(v).toLocaleTimeString(state.lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-US', { hour: 'numeric', minute: '2-digit', hour12: true }) : '—');
    const todayRows = (d.today || []).map((x) => `<tr>
        <td><strong>${esc(x.name)}</strong></td>
        <td class="muted">${x.check_in ? timeOf(x.check_in) : '—'}</td>
        <td class="muted">${x.check_out ? timeOf(x.check_out) : '—'}</td>
        <td class="num">${!x.check_in ? `<button class="btn sm primary" data-in="${x.employee_id}">${t('checkIn')}</button>`
          : (!x.check_out ? `<button class="btn sm ghost" data-out="${x.employee_id}">${t('checkOut')}</button>` : `<span class="tag ok">${t('completed')}</span>`)}</td>
      </tr>`).join('');
    const sumRows = (d.summary || []).map((s2) => `<tr>
        <td><strong>${esc(s2.name)}</strong><div class="muted" style="font-size:11px">${esc(s2.position || '')}</div></td>
        <td class="num">${s2.days}</td>
        <td class="num">${Number(s2.hours).toLocaleString('en-US', { maximumFractionDigits: 1 })}</td>
        <td class="num">${s2.late_days ? `<span class="tag orange">${s2.late_days}</span>` : '0'}</td>
      </tr>`).join('');
    const rows = (d.rows || []).map((r) => `<tr>
        <td class="muted">${fmtDay(r.work_date)}</td>
        <td>${esc(r.name)}</td>
        <td class="muted">${timeOf(r.check_in)}</td>
        <td class="muted">${timeOf(r.check_out)}</td>
        <td class="num">${r.hours ? Number(r.hours).toLocaleString('en-US', { maximumFractionDigits: 1 }) : '—'}</td>
        <td>${r.note ? `<span class="tag orange">${esc(r.note)}</span>` : ''}</td>
      </tr>`).join('');
    const html = `
      <div class="grid g4">
        ${statCard(t('employees'), (d.summary || []).length, '')}
        ${statCard(t('days'), (d.rows || []).length, '')}
        ${statCard(t('hours'), Number((d.summary || []).reduce((x, r) => x + Number(r.hours || 0), 0)).toLocaleString('en-US', { maximumFractionDigits: 1 }), '')}
        ${statCard(t('lateDays'), (d.summary || []).reduce((x, r) => x + Number(r.late_days || 0), 0), '', 'warn')}
      </div>
      <div class="card"><div class="row" style="align-items:end;gap:8px;flex-wrap:wrap">
        <div class="field" style="margin:0"><label>${t('periodLabel')}</label><input type="month" id="attMonth" value="${d.month}"></div>
        <div class="spacer"></div>
        <a class="btn ghost sm" href="/api/attendance/export?month=${d.month}" download><i class="ti ti-download"></i>${t('export')}</a>
      </div></div>
      <div class="card"><h3><i class="ti ti-clock-hour-4"></i>${t('todayStatus')}</h3>
        <div class="tbl-wrap"><table>
          <thead><tr><th>${t('name')}</th><th>${t('checkIn')}</th><th>${t('checkOut')}</th><th></th></tr></thead>
          <tbody>${todayRows || `<tr><td colspan="4" class="empty">${t('noData')}</td></tr>`}</tbody>
        </table></div>
      </div>
      <div class="card"><h3><i class="ti ti-calendar-stats"></i>${t('attendance')} — ${esc(d.month)}</h3>
        <div class="tbl-wrap"><table>
          <thead><tr><th>${t('name')}</th><th class="num">${t('days')}</th><th class="num">${t('hours')}</th><th class="num">${t('lateDays')}</th></tr></thead>
          <tbody>${sumRows || `<tr><td colspan="4" class="empty">${t('noData')}</td></tr>`}</tbody>
        </table></div>
      </div>
      <div class="card"><h3><i class="ti ti-list-details"></i>${t('date')}</h3>
        <div class="tbl-wrap"><table>
          <thead><tr><th>${t('date')}</th><th>${t('name')}</th><th>${t('checkIn')}</th><th>${t('checkOut')}</th><th class="num">${t('hours')}</th><th>${t('note')}</th></tr></thead>
          <tbody>${rows || `<tr><td colspan="6" class="empty">${t('noData')}</td></tr>`}</tbody>
        </table></div>
      </div>`;
    return {
      title: t('attendance'),
      html,
      bind: () => {
        const m = document.getElementById('attMonth');
        if (m) m.onchange = () => { attMonth = m.value || attMonth; render(); };
        document.querySelectorAll('[data-in]').forEach((b) => {
          b.onclick = async () => {
            b.disabled = true;
            try { await api('/api/attendance/check-in', { method: 'POST', body: { employee_id: Number(b.dataset.in) } }); render(); }
            catch (err) { alert(errMsg(err)); b.disabled = false; }
          };
        });
        document.querySelectorAll('[data-out]').forEach((b) => {
          b.onclick = async () => {
            b.disabled = true;
            try { await api('/api/attendance/check-out', { method: 'POST', body: { employee_id: Number(b.dataset.out) } }); render(); }
            catch (err) { alert(errMsg(err)); b.disabled = false; }
          };
        });
      }
    };
  }

  const ROUTES = [
    { path: '/app', key: 'dashboard', cap: 'reports.read', fn: viewDashboard },
    { path: '/app/pos', key: 'pos', cap: 'pos.use', fn: viewPOSV5 },
    { path: '/app/shifts', key: 'shifts', cap: 'pos.use', fn: viewShiftsV3 },
    { path: '/app/returns', key: 'returns', cap: 'sales.read', fn: viewReturnsV5 },
    { path: '/app/import', key: 'import', cap: 'products.write', fn: viewImportV3 },
    { path: '/app/hr', key: 'hr', cap: 'users.manage', fn: viewHR },
    { path: '/app/payroll', key: 'payroll', cap: 'users.manage', fn: viewPayroll },
    { path: '/app/attendance', key: 'attendance', cap: 'users.manage', fn: viewAttendance },
    { path: '/app/approvals', key: 'approvals', cap: 'reports.read', fn: viewApprovals },
    { path: '/app/sales', key: 'sales', cap: 'sales.read', fn: viewSales },
    { path: '/app/orders', key: 'storeOrders', cap: 'sales.read', fn: viewOrders },
    { path: '/app/products', key: 'products', cap: 'products.read', fn: viewProductsV3 },
    { path: '/app/inventory', key: 'inventory', cap: 'inventory.read', fn: viewInventory },
    { path: '/app/purchases', key: 'purchases', cap: 'purchases.read', fn: viewPurchasesV3 },
    { path: '/app/branches', key: 'branches', cap: 'inventory.read', fn: viewBranches },
    { path: '/app/expenses', key: 'expenses', cap: 'reports.read', fn: viewExpensesV6 },
    { path: '/app/financials', key: 'financials', cap: 'reports.read', fn: viewFinancials },
    { path: '/app/profit', key: 'profitReports', cap: 'reports.read', fn: viewProfit },
    { path: '/app/aging', key: 'aging', cap: 'reports.read', fn: viewAging },
    { path: '/app/cashflow', key: 'cashflow', cap: 'reports.read', fn: viewCashflow },
    { path: '/app/accounting', key: 'accounting', cap: 'accounting.read', fn: viewAccounting },
    { path: '/app/tax', key: 'tax', cap: 'reports.read', fn: viewTax },
    { path: '/app/customers', key: 'customers', cap: 'customers.read', fn: viewCustomersV3 },
    { path: '/app/receivables', key: 'receivables', cap: 'customers.read', fn: viewReceivables },
    { path: '/app/suppliers', key: 'suppliers', cap: 'suppliers.read', fn: viewSuppliersV6 },
    { path: '/app/payables', key: 'supplierPayments', cap: 'suppliers.read', fn: viewPayables },
    { path: '/app/reports', key: 'reports', cap: 'reports.read', fn: viewReports },
    { path: '/app/users', key: 'users', cap: 'users.manage', fn: viewUsers },
    { path: '/app/settings', key: 'settings', cap: 'settings.manage', fn: viewSettings }
  ];

  function skeleton() {
    return `<div class="sk-grid">
      ${Array.from({ length: 4 }).map(() => '<div class="sk-card"></div>').join('')}
    </div>
    <div class="sk-block"></div>
    <div class="sk-block" style="height:220px"></div>`;
  }

  let renderSeq = 0;
  function wireMobile() {
    document.querySelectorAll('table').forEach((tb) => {
      const heads = Array.from(tb.querySelectorAll('thead th')).map((th) => th.innerText.trim());
      if (!heads.length) return;
      tb.querySelectorAll('tbody tr').forEach((tr) => {
        Array.from(tr.children).forEach((td, i) => { if (heads[i] && !td.dataset.label) td.dataset.label = heads[i]; });
      });
    });
    const bar = document.getElementById('cartBar');
    const cart = document.querySelector('.cartv2');
    if (bar && cart) {
      bar.onclick = () => cart.classList.toggle('open');
      const totalsEl = document.getElementById('posTotals');
      const out = document.getElementById('cartTotalBar');
      const sync = () => {
        if (!totalsEl || !out) return;
        const big = totalsEl.querySelector('.big');
        const m = big ? String(big.innerText).match(/[\d,]+\.\d{2}/) : null;
        out.textContent = m ? m[0] : '';
        const n = document.getElementById('cartCountBar');
        if (n) {
          const units = Array.from(document.querySelectorAll('#cartLines .cart-line .qty b')).reduce((a, el) => a + (Number(el.textContent) || 0), 0);
          n.textContent = String(units);
        }
      };
      if (totalsEl) new MutationObserver(sync).observe(totalsEl, { childList: true, subtree: true, characterData: true });
      sync();
    }
  }

  async function render() {
    if (!S.user) { renderLogin(); return; }
    applyTheme();
    const seq = ++renderSeq;
    const path = (location.pathname.replace(/\/+$/, '') || '/app');
    const route = ROUTES.find((r) => r.path === path) || ROUTES[0];
    if (!can(route.cap)) {
      appEl.innerHTML = shell(route.key, t(route.key), `<div class="card"><div class="empty">${t('noPermission')}</div></div>`);
      bindShell();
      return;
    }
    appEl.innerHTML = shell(route.key, t(route.key), skeleton());
    bindShell();
    try {
      const view = await route.fn();
      if (seq !== renderSeq) return;
      appEl.innerHTML = shell(route.key, view.title, view.html);
      bindShell();
      wireMobile();
      if (view.bind) view.bind();
    } catch (err) {
      if (seq !== renderSeq) return;
      if (err && err.message === 'unauthorized') return;
      const timedOut = err && (err.name === 'AbortError' || err.message === 'The user aborted a request.');
      appEl.innerHTML = shell(route.key, t(route.key), `<div class="card"><div class="empty">
        <div>${esc(timedOut ? 'الاتصال بطيء — حاول تاني' : errMsg(err))}</div>
        <button class="btn primary sm" id="retryBtn" style="margin-top:10px">${t('apply')}</button></div></div>`);
      bindShell();
      const rb = document.getElementById('retryBtn');
      if (rb) rb.onclick = () => render();
    }
  }

  async function boot() {
    applyTheme();
    prefetch('/api/reports/overview?days=30');
    try {
      const cfg = await api('/api/public/config');
      S.cfg = cfg;
      S.user = cfg.user;
    } catch (err) {
      S.user = null;
    }
    bootEl.hidden = true;
    appEl.hidden = false;
    if (!S.user) renderLogin();
    else render();
  }

  boot();
})();
