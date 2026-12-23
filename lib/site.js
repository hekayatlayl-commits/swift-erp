const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const C = {
  ar: {
    dir: 'rtl',
    langLabel: 'English',
    otherLang: 'en',
    nav: {
      modules: 'الوحدات والخصائص',
      why: 'ليه إحنا',
      pricing: 'الأسعار',
      support: 'الدعم',
      contact: 'تواصل معنا',
      login: 'تسجيل الدخول',
      trial: 'اطلب عرضًا تجريبيًا',
      openApp: 'افتح التطبيق',
      store: 'المتجر'
    },
    hero: {
      kicker: 'نظام ERP سحابي بالعربي',
      title: 'بيعة واحدة، وكل الحسابات اتسجّلت',
      sub: 'نظام واحد لإدارة نشاطك: كاشير ومخزون وحسابات ومتجر أونلاين ومرتبات، بالعربي والإنجليزي.',
      primary: 'اطلب عرضًا تجريبيًا',
      secondary: 'شوف الأسعار',
      note: 'تجربة ١٤ يومًا، بدون بطاقة بنكية.',
      receipt: {
        title: 'إيصال بيع',
        branch: 'كاشير الفرع الرئيسي',
        items: [['دفتر سلك A4', '2 × 45.00', '90.00'], ['قلم جاف أزرق', '5 × 8.00', '40.00']],
        subtotal: 'الإجمالي قبل الضريبة',
        subtotalVal: '130.00',
        tax: 'ضريبة 14%',
        taxVal: '18.20',
        total: 'المطلوب',
        totalVal: '148.20 ج.م',
        paid: 'مدفوع نقدًا',
        sync: 'وفي نفس اللحظة',
        syncItems: [
          ['المخزون', 'دفتر −2، قلم −5'],
          ['القيد المحاسبي', 'متوازن ومرحّل'],
          ['الوردية', 'المتوقع في الدرج زاد 148.20'],
          ['الفاتورة الإلكترونية', 'إيصال بكود QR'],
          ['نقاط العميل', 'أُضيفت إلى رصيده']
        ]
      }
    },
    modules: {
      title: 'كل ما يحتاجه نشاطك، في مكان واحد',
      sub: 'ابدأ بما تحتاجه الآن، وافتح الباقي عندما يكبر الشغل. كل الوحدات تعمل على نفس البيانات.',
      groups: [
        { icon: 'ti-shopping-cart', title: 'البيع', sub: 'في الفرع، وأونلاين، وعلى الطاولة.', items: ['نقطة البيع', 'المبيعات والفواتير', 'قوائم الأسعار', 'نقاط المكافآت', 'المتجر الإلكتروني', 'إدارة العملاء', 'المطاعم والكافيهات', 'المواعيد والحجوزات'] },
        { icon: 'ti-box', title: 'التشغيل', sub: 'البضاعة من المورد إلى العميل.', items: ['المنتجات', 'المخزون', 'المشتريات', 'الموردون', 'التحويل بين الفروع', 'الجرد'] },
        { icon: 'ti-calculator', title: 'المال', sub: 'قيود وضرائب وتحصيل.', items: ['المحاسبة العامة', 'قائمة الدخل', 'الضرائب', 'المصروفات', 'التحصيل والمديونيات'] },
        { icon: 'ti-users', title: 'الفريق', sub: 'الحضور والمرتبات والتواصل.', items: ['المستخدمون والصلاحيات', 'الحضور والانصراف', 'المرتبات', 'الرسائل الداخلية'] },
        { icon: 'ti-chart-line', title: 'الإدارة والتحكم', sub: 'من يفعل ماذا، ومتى تتدخل.', items: ['التقارير', 'الموافقات', 'التنبيهات', 'الشركات والفروع', 'نقل البيانات'] }
      ]
    },
    spotlight: {
      title: 'شوفه على شغلك أنت',
      cards: [
        { icon: 'ti-device-desktop', title: 'كاشير يعرف حسابه آخر اليوم', text: 'بيع باللمس وبالباركود، وورديات، ودرج لا يُقفل إلا بتفسير لأي فرق.', items: ['بيع باللمس والباركود', 'منتجات سريعة لكل كاشير', 'الدفع المقسّم', 'البيع الآجل بحد ائتمان'] },
        { icon: 'ti-report-money', title: 'التقارير تُكتب وحدها', text: 'وراء كل بيع قيد متوازن، وترى ربحك ومركزك المالي اليوم وليس آخر الشهر.', items: ['أرباح يومية', 'أفضل الأصناف', 'أداء الكاشيرين', 'قيمة المخزون'] },
        { icon: 'ti-world', title: 'متجرك من نفس المخزون', text: 'لا قائمة منتجات ثانية ولا كميات تُحدَّث باليد. الطلب يخصم من نفس المخزون.', items: ['كتالوج من نفس المنتجات', 'أسعار منفصلة للمتجر', 'حجز الكمية عند الطلب', 'تسليم أو استلام'] }
      ]
    },
    industries: {
      title: 'مضبوط على نوع نشاطك',
      sub: 'اختر نوع النشاط فتعمل الوحدات المناسبة له من أول يوم.',
      items: [
        ['المحلات والتجزئة', 'ملابس وأدوات مكتبية وسوبرماركت وإلكترونيات.'],
        ['المطاعم والكافيهات', 'صالة وتيك أواي وتوصيل ومطبخ مركزي.'],
        ['الصيدليات', 'تشغيلات وصلاحية ووحدات متعددة.'],
        ['مراكز الخدمة والصالونات', 'مواعيد وموظفون وعمولات.'],
        ['الجملة والتوزيع', 'مخازن ومندوبون وبيع آجل.'],
        ['المصانع والورش', 'مواد خام ومنتجات تامة وتكلفة إنتاج.']
      ]
    },
    why: {
      title: 'ليه تختارنا',
      items: ['سهل في الاستخدام', 'صلاحيات دقيقة', 'بيانات لحظية', 'يعمل من أي مكان', 'عربي وإنجليزي', 'تحديثات تلقائية', 'نسخ احتياطي', 'موبايل بدون تنزيل', 'قابل للتخصيص']
    },
    support: {
      title: 'الدعم والخدمات',
      sub: 'من أول سؤال لحد التشغيل الكامل، نمشي معاك خطوة بخطوة.',
      cards: [
        { icon: 'ti-headset', title: 'فريق مخصص', text: 'مهندسون ومسؤولو حسابات معاك في أي طلب.', items: ['تركيب وإعداد', 'تدريب لكل مستخدم', 'متابعة بعد التشغيل'] },
        { icon: 'ti-phone', title: 'دعم تليفوني', text: 'مكالمة واحدة تفصل معاك المشكلة.', items: ['خبراء على كل المستويات', 'استجابة سريعة', 'متابعة حتى الحل'] },
        { icon: 'ti-message-2', title: 'دعم أونلاين', text: 'تذاكر مفتوحة لأي اقتراح أو تعديل.', items: ['من داخل النظام', 'متاح طول اليوم', 'سجل كامل للتذاكر'] }
      ]
    },
    pricing: {
      title: 'الباقات',
      sub: 'شهري أو سنوي — نفس المميزات، والسعر السنوي أوفر.',
      monthly: 'شهري',
      annual: 'سنوي',
      perMonth: 'في الشهر',
      perYear: 'في السنة',
      trial: 'تجربة ١٤ يومًا',
      cta: 'ابدأ الآن',
      popular: 'الأكثر اختيارًا',
      plans: [
        { name: 'بي منيو', monthly: 500, annual: 4000, features: ['المستخدمون: 2', 'الفروع: 1', 'المخازن: 1', 'كل الوحدات الأساسية', 'المتجر الإلكتروني'] },
        { name: 'الأساسية', monthly: 800, annual: 7500, features: ['المستخدمون: 3', 'الفروع: 1', 'المخازن: 2', 'كل الوحدات الأساسية', 'تقارير متقدمة'] },
        { name: 'الأعمال', monthly: 2000, annual: 20000, popular: true, features: ['المستخدمون: 15', 'الفروع: 10', 'المخازن: 20', 'إدارة العملاء', 'المتجر الإلكتروني', 'الموارد البشرية', 'تعدد العملات'] },
        { name: 'المؤسسات', monthly: 5000, annual: 50000, features: ['مستخدمون بلا حد', 'فروع بلا حد', 'مخازن بلا حد', 'كل الوحدات', 'نطاق مخصص', 'قاعدة بيانات مستقلة'] }
      ],
      note: 'الأسعار بالجنيه المصري. التجربة مجانية بالكامل.'
    },
    faq: {
      title: 'أسئلة متكررة',
      items: [
        ['كيف أبدأ؟', 'اطلب عرضًا تجريبيًا من صفحة التواصل، ونجهّز لك حسابًا باسم نشاطك وتبدأ التجربة.'],
        ['هل أستطيع نقل بياناتي؟', 'نعم، المنتجات والعملاء والموردون من ملفات Excel أو CSV مع مراجعة قبل الحفظ.'],
        ['هل يجب أن أستخدم كل الوحدات؟', 'لا، تفتح ما تحتاجه فقط وتقفل الباقي.'],
        ['هل يعمل على الموبايل؟', 'نعم، من المتصفح بدون تنزيل، وشاشة الكاشير مصممة للموبايل.'],
        ['هل الدعم بالعربي؟', 'نعم، الدعم والنظام بالعربي والإنجليزي.']
      ]
    },
    contact: {
      title: 'شوفه على شغلك أنت',
      sub: 'اكتب لنا نوع نشاطك ورقمك، ونتواصل معاك.',
      name: 'الاسم',
      phone: 'الموبايل',
      business: 'نوع النشاط',
      message: 'ملاحظات',
      send: 'اطلب عرضًا',
      sent: 'وصلنا طلبك، هنتواصل معاك.',
      error: 'اكتب الاسم والموبايل.'
    },
    footer: {
      made: 'صُنع بـ ❤️ بواسطة',
      rights: 'كل الحقوق محفوظة.',
      links: 'روابط سريعة'
    },
    app: { cta: 'جرّب النظام الآن', title: 'التطبيق' }
  },
  en: {
    dir: 'ltr',
    langLabel: 'العربية',
    otherLang: 'ar',
    nav: {
      modules: 'Modules',
      why: 'Why us',
      pricing: 'Pricing',
      support: 'Support',
      contact: 'Contact',
      login: 'Sign in',
      trial: 'Request a demo',
      openApp: 'Open app',
      store: 'Store'
    },
    hero: {
      kicker: 'Cloud ERP built for MENA',
      title: 'One sale, and every account is posted',
      sub: 'One system for your business: POS, inventory, accounting, online store and payroll, in Arabic and English.',
      primary: 'Request a demo',
      secondary: 'See pricing',
      note: '14-day trial, no credit card.',
      receipt: {
        title: 'Sales receipt',
        branch: 'Main branch cashier',
        items: [['A4 spiral notebook', '2 × 45.00', '90.00'], ['Blue ballpoint pen', '5 × 8.00', '40.00']],
        subtotal: 'Subtotal',
        subtotalVal: '130.00',
        tax: 'VAT 14%',
        taxVal: '18.20',
        total: 'Total',
        totalVal: 'EGP 148.20',
        paid: 'Paid in cash',
        sync: 'In the same instant',
        syncItems: [
          ['Inventory', 'Notebook −2, pen −5'],
          ['Journal entry', 'Balanced and posted'],
          ['Shift drawer', 'Expected cash +148.20'],
          ['e-Invoice', 'Receipt with QR code'],
          ['Loyalty points', 'Added to the customer']
        ]
      }
    },
    modules: {
      title: 'Everything your business needs, in one place',
      sub: 'Start with what you need today and switch the rest on as you grow. Every module runs on the same data.',
      groups: [
        { icon: 'ti-shopping-cart', title: 'Sell', sub: 'In store, online, and at the table.', items: ['Point of sale', 'Sales & invoices', 'Price lists', 'Loyalty points', 'Online store', 'CRM', 'Restaurants & cafes', 'Appointments'] },
        { icon: 'ti-box', title: 'Operate', sub: 'Goods from supplier to customer.', items: ['Products', 'Inventory', 'Purchases', 'Suppliers', 'Branch transfers', 'Stock counts'] },
        { icon: 'ti-calculator', title: 'Money', sub: 'Entries, taxes and collection.', items: ['General ledger', 'Income statement', 'Taxes', 'Expenses', 'Receivables'] },
        { icon: 'ti-users', title: 'Team', sub: 'Attendance, payroll and comms.', items: ['Users & permissions', 'Attendance', 'Payroll', 'Internal messages'] },
        { icon: 'ti-chart-line', title: 'Control', sub: 'Who does what, and when you step in.', items: ['Reports', 'Approvals', 'Alerts', 'Companies & branches', 'Data import'] }
      ]
    },
    spotlight: {
      title: 'See it on your own business',
      cards: [
        { icon: 'ti-device-desktop', title: 'A cashier who knows the drawer', text: 'Touch and barcode selling, shifts, and a drawer that closes only with an explanation.', items: ['Touch & barcode sales', 'Quick products per cashier', 'Split payments', 'Credit sales with limits'] },
        { icon: 'ti-report-money', title: 'Reports that write themselves', text: 'Every sale leaves a balanced entry, so you see profit today, not at month end.', items: ['Daily profit', 'Top products', 'Cashier performance', 'Stock value'] },
        { icon: 'ti-world', title: 'Your store from the same stock', text: 'No second catalogue, no manual quantities. An order reserves stock instantly.', items: ['Catalogue from your products', 'Separate store prices', 'Stock reserved on order', 'Delivery or pickup'] }
      ]
    },
    industries: {
      title: 'Tuned to your business type',
      sub: 'Pick your type and the right modules work from day one.',
      items: [
        ['Retail shops', 'Clothing, stationery, supermarkets, electronics.'],
        ['Restaurants & cafes', 'Dine-in, takeaway, delivery, central kitchen.'],
        ['Pharmacies', 'Batches, expiry and multiple units.'],
        ['Salons & service centres', 'Appointments, staff and commissions.'],
        ['Wholesale & distribution', 'Warehouses, sales reps, credit sales.'],
        ['Factories & workshops', 'Raw materials, finished goods, production cost.']
      ]
    },
    why: {
      title: 'Why us',
      items: ['Easy to use', 'Fine-grained permissions', 'Real-time data', 'Works from anywhere', 'Arabic and English', 'Automatic updates', 'Backups included', 'Mobile with no install', 'Configurable']
    },
    support: {
      title: 'Support & services',
      sub: 'From the first question to full rollout, we walk with you.',
      cards: [
        { icon: 'ti-headset', title: 'Dedicated team', text: 'Engineers and account managers on every request.', items: ['Setup & implementation', 'Training for every user', 'Follow-up after go-live'] },
        { icon: 'ti-phone', title: 'Phone support', text: 'One call away when a ticket is too slow.', items: ['Experts at every level', 'Fast response', 'Follow-up to resolution'] },
        { icon: 'ti-message-2', title: 'Online support', text: 'Open tickets for any issue or idea.', items: ['From inside the system', 'Available all day', 'Full ticket history'] }
      ]
    },
    pricing: {
      title: 'Plans',
      sub: 'Monthly or annual — same features, annual saves more.',
      monthly: 'Monthly',
      annual: 'Annual',
      perMonth: 'per month',
      perYear: 'per year',
      trial: '14-day trial',
      cta: 'Get started',
      popular: 'Most popular',
      plans: [
        { name: 'Be Menu', monthly: 500, annual: 4000, features: ['2 users', '1 branch', '1 warehouse', 'All core modules', 'Online store'] },
        { name: 'Essential', monthly: 800, annual: 7500, features: ['3 users', '1 branch', '2 warehouses', 'All core modules', 'Advanced reports'] },
        { name: 'Business', monthly: 2000, annual: 20000, popular: true, features: ['15 users', '10 branches', '20 warehouses', 'CRM', 'Online store', 'HR & payroll', 'Multi-currency'] },
        { name: 'Enterprise', monthly: 5000, annual: 50000, features: ['Unlimited users', 'Unlimited branches', 'Unlimited warehouses', 'All modules', 'Custom domain', 'Dedicated database'] }
      ],
      note: 'Prices in Egyptian pounds. The trial is completely free.'
    },
    faq: {
      title: 'FAQ',
      items: [
        ['How do I start?', 'Request a demo from the contact form and we set up an account in your business name.'],
        ['Can I import my data?', 'Yes. Products, customers and suppliers from Excel or CSV with a review before saving.'],
        ['Do I need every module?', 'No. Switch on what you need and keep the rest off.'],
        ['Does it work on mobile?', 'Yes, in the browser with no install. The POS screen is built for phones.'],
        ['Is support in Arabic?', 'Yes, both the system and support work in Arabic and English.']
      ]
    },
    contact: {
      title: 'See it on your own business',
      sub: 'Tell us your business type and number, and we will reach out.',
      name: 'Name',
      phone: 'Mobile',
      business: 'Business type',
      message: 'Notes',
      send: 'Request a demo',
      sent: 'We got your request, we will be in touch.',
      error: 'Please add your name and mobile.'
    },
    footer: { made: 'Made with ❤️ by', rights: 'All rights reserved.', links: 'Quick links' },
    app: { cta: 'Try the system now', title: 'App' }
  }
};


function money(n, lang) {
  return new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en-US', { maximumFractionDigits: 0 }).format(n);
}

function header(t, s, lang) {
  const brand = lang === 'ar' ? (s.brand_name_ar || s.brand_name) : s.brand_name;
  const initial = esc(brand.slice(0, 1).toUpperCase());
  return `
  <header class="hdr" id="top">
    <div class="wrap hdr-in">
      <a class="brand" href="/${lang}">
        <span class="brand-mark">${initial}</span>
        <span class="brand-name">${esc(brand)}</span>
      </a>
      <nav class="nav" id="nav">
        <a href="#modules">${esc(t.nav.modules)}</a>
        <a href="#why">${esc(t.nav.why)}</a>
        <a href="/pricing">${esc(t.nav.pricing)}</a>
        <a href="#support">${esc(t.nav.support)}</a>
        <a href="#contact">${esc(t.nav.contact)}</a>
        <a href="/store">${esc(t.nav.store || 'المتجر')}</a>
      </nav>
      <div class="hdr-actions">
        <a class="lang" href="/${t.otherLang}">${esc(t.langLabel)}</a>
        <button class="icon-btn" id="themeBtn" type="button" aria-label="theme"><i class="ti ti-moon"></i></button>
        <a class="btn ghost sm" href="/app">${esc(t.nav.login)}</a>
        <a class="btn solid sm" href="/signup">${esc(t.nav.trial)}</a>
        <button class="icon-btn menu-btn" id="menuBtn" type="button" aria-label="menu"><i class="ti ti-menu-2"></i></button>
      </div>
    </div>
  </header>`;
}

function hero(t, s, lang) {
  const r = t.hero.receipt;
  const items = r.items.map(([n, q, v]) => `<div class="rc-row"><span class="rc-n">${esc(n)}</span><span class="rc-q">${esc(q)}</span><span class="rc-v">${esc(v)}</span></div>`).join('');
  const sync = r.syncItems.map(([k, v]) => `<li><i class="ti ti-circle-check"></i><span><b>${esc(k)}</b><em>${esc(v)}</em></span></li>`).join('');
  return `
  <section class="hero">
    <div class="wrap hero-in">
      <div class="hero-copy">
        <span class="kicker">${esc(t.hero.kicker)}</span>
        <h1>${esc(t.hero.title)}</h1>
        <p>${esc(t.hero.sub)}</p>
        <div class="hero-cta">
          <a class="btn solid" href="#contact">${esc(t.hero.primary)}</a>
          <a class="btn outline" href="#pricing">${esc(t.hero.secondary)}</a>
        </div>
        <small class="hero-note">${esc(t.hero.note)}</small>
      </div>
      <div class="hero-card">
        <div class="receipt">
          <div class="rc-head">
            <strong>${esc(r.title)}</strong>
            <span>${esc(r.branch)}</span>
          </div>
          ${items}
          <div class="rc-row rc-sub"><span class="rc-n">${esc(r.subtotal)}</span><span class="rc-v">${esc(r.subtotalVal)}</span></div>
          <div class="rc-row"><span class="rc-n">${esc(r.tax)}</span><span class="rc-v">${esc(r.taxVal)}</span></div>
          <div class="rc-row rc-total"><span class="rc-n">${esc(r.total)}</span><span class="rc-v">${esc(r.totalVal)}</span></div>
          <div class="rc-paid">${esc(r.paid)}</div>
        </div>
        <div class="sync">
          <span class="sync-title">${esc(r.sync)}</span>
          <ul>${sync}</ul>
        </div>
      </div>
    </div>
  </section>`;
}

function modules(t) {
  const cards = t.modules.groups.map((g) => `
      <article class="mod-card">
        <div class="mod-head"><i class="ti ${g.icon}"></i><h3>${esc(g.title)}</h3></div>
        <p>${esc(g.sub)}</p>
        <ul>${g.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
      </article>`).join('');
  return `
  <section class="sec" id="modules">
    <div class="wrap">
      <h2>${esc(t.modules.title)}</h2>
      <p class="lede">${esc(t.modules.sub)}</p>
      <div class="mods">${cards}</div>
    </div>
  </section>`;
}

function spotlight(t) {
  const cards = t.spotlight.cards.map((c) => `
      <article class="spot">
        <div class="spot-ico"><i class="ti ${c.icon}"></i></div>
        <h3>${esc(c.title)}</h3>
        <p>${esc(c.text)}</p>
        <ul>${c.items.map((i) => `<li><i class="ti ti-check"></i>${esc(i)}</li>`).join('')}</ul>
      </article>`).join('');
  return `
  <section class="sec alt">
    <div class="wrap">
      <h2>${esc(t.spotlight.title)}</h2>
      <div class="spots">${cards}</div>
    </div>
  </section>`;
}

function industries(t) {
  const items = t.industries.items.map(([name, text]) => `<div class="ind"><strong>${esc(name)}</strong><span>${esc(text)}</span></div>`).join('');
  return `
  <section class="sec" id="industries">
    <div class="wrap">
      <h2>${esc(t.industries.title)}</h2>
      <p class="lede">${esc(t.industries.sub)}</p>
      <div class="inds">${items}</div>
    </div>
  </section>`;
}

function why(t) {
  const items = t.why.items.map((i) => `<li><i class="ti ti-check"></i>${esc(i)}</li>`).join('');
  return `
  <section class="sec why" id="why">
    <div class="wrap why-in">
      <div><h2>${esc(t.why.title)}</h2></div>
      <ul class="why-list">${items}</ul>
    </div>
  </section>`;
}

function support(t) {
  const cards = t.support.cards.map((c) => `
      <article class="sup">
        <i class="ti ${c.icon}"></i>
        <h3>${esc(c.title)}</h3>
        <p>${esc(c.text)}</p>
        <ul>${c.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
      </article>`).join('');
  return `
  <section class="sec alt" id="support">
    <div class="wrap">
      <h2>${esc(t.support.title)}</h2>
      <p class="lede">${esc(t.support.sub)}</p>
      <div class="sups">${cards}</div>
    </div>
  </section>`;
}

function pricing(t, s, lang) {
  const cur = lang === 'ar' ? 'ج.م' : 'EGP';
  const cards = t.pricing.plans.map((p) => `
      <article class="plan${p.popular ? ' popular' : ''}">
        ${p.popular ? `<span class="badge">${esc(t.pricing.popular)}</span>` : ''}
        <h3>${esc(p.name)}</h3>
        <div class="price">
          <span class="amount" data-m="${money(p.monthly, lang)}" data-a="${money(p.annual, lang)}">${money(p.monthly, lang)}</span>
          <span class="cur">${cur}</span>
          <span class="per" data-m="${esc(t.pricing.perMonth)}" data-a="${esc(t.pricing.perYear)}">${esc(t.pricing.perMonth)}</span>
        </div>
        <ul>${p.features.map((f) => `<li><i class="ti ti-check"></i>${esc(f)}</li>`).join('')}</ul>
        <a class="btn ${p.popular ? 'solid' : 'outline'} full" href="/signup">${esc(t.pricing.cta)}</a>
        <small>${esc(t.pricing.trial)}</small>
      </article>`).join('');
  return `
  <section class="sec" id="pricing">
    <div class="wrap">
      <h2>${esc(t.pricing.title)}</h2>
      <p class="lede">${esc(t.pricing.sub)}</p>
      <div class="toggle" id="priceToggle">
        <button class="active" data-mode="m" type="button">${esc(t.pricing.monthly)}</button>
        <button data-mode="a" type="button">${esc(t.pricing.annual)}</button>
      </div>
      <div class="plans" id="plans" data-mode="m">${cards}</div>
      <p class="note">${esc(t.pricing.note)}</p>
    </div>
  </section>`;
}

function faq(t) {
  const items = t.faq.items.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('');
  return `
  <section class="sec alt">
    <div class="wrap narrow">
      <h2>${esc(t.faq.title)}</h2>
      <div class="faq">${items}</div>
    </div>
  </section>`;
}

function contact(t, s, lang) {
  return `
  <section class="sec contact" id="contact">
    <div class="wrap contact-in">
      <div>
        <h2>${esc(t.contact.title)}</h2>
        <p class="lede">${esc(t.contact.sub)}</p>
        <ul class="contact-info">
          <li><i class="ti ti-phone"></i>${esc(s.support_phone)}</li>
          <li><i class="ti ti-mail"></i>${esc(s.support_email)}</li>
          <li><i class="ti ti-map-pin"></i>${esc(lang === 'ar' ? s.address_ar : s.address_en)}</li>
        </ul>
      </div>
      <form class="cform" id="leadForm">
        <label>${esc(t.contact.name)}<input name="name" required maxlength="120"></label>
        <label>${esc(t.contact.phone)}<input name="phone" required maxlength="40" inputmode="tel"></label>
        <label>${esc(t.contact.business)}<input name="business" maxlength="120"></label>
        <label>${esc(t.contact.message)}<textarea name="message" rows="3" maxlength="2000"></textarea></label>
        <button class="btn solid full" type="submit">${esc(t.contact.send)}</button>
        <p class="form-msg" id="formMsg"></p>
      </form>
    </div>
  </section>`;
}

function footer(t, s, lang) {
  const brand = lang === 'ar' ? (s.brand_name_ar || s.brand_name) : s.brand_name;
  return `
  <footer class="ftr">
    <div class="wrap ftr-in">
      <div class="ftr-brand"><span class="brand-mark">${esc(brand.slice(0, 1).toUpperCase())}</span><strong>${esc(brand)}</strong></div>
      <nav>
        <a href="#modules">${esc(t.nav.modules)}</a>
        <a href="#pricing">${esc(t.nav.pricing)}</a>
        <a href="#contact">${esc(t.nav.contact)}</a>
        <a href="/app">${esc(t.nav.openApp)}</a>
      </nav>
      <p>© ${new Date().getFullYear()} ${esc(brand)}. ${esc(t.footer.rights)}</p>
    </div>
  </footer>`;
}

const SCRIPT = `
<script>
(function(){
  var root = document.documentElement;
  var saved = localStorage.getItem('sw_theme');
  if (saved) root.setAttribute('data-theme', saved);
  var tb = document.getElementById('themeBtn');
  if (tb) tb.addEventListener('click', function(){
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('sw_theme', next);
    tb.innerHTML = next === 'dark' ? '<i class="ti ti-sun"></i>' : '<i class="ti ti-moon"></i>';
  });
  if (root.getAttribute('data-theme') === 'dark' && tb) tb.innerHTML = '<i class="ti ti-sun"></i>';
  var mb = document.getElementById('menuBtn'), nav = document.getElementById('nav');
  if (mb) mb.addEventListener('click', function(){ nav.classList.toggle('open'); });
  var tog = document.getElementById('priceToggle'), plans = document.getElementById('plans');
  if (tog && plans) {
    tog.addEventListener('click', function(e){
      var b = e.target.closest('button'); if (!b) return;
      var mode = b.getAttribute('data-mode');
      plans.setAttribute('data-mode', mode);
      [].forEach.call(tog.querySelectorAll('button'), function(x){ x.classList.toggle('active', x === b); });
      [].forEach.call(plans.querySelectorAll('.amount'), function(el){ el.textContent = mode === 'a' ? el.getAttribute('data-a') : el.getAttribute('data-m'); });
      [].forEach.call(plans.querySelectorAll('.per'), function(el){ el.textContent = mode === 'a' ? el.getAttribute('data-a') : el.getAttribute('data-m'); });
    });
  }
  var f = document.getElementById('leadForm'), msg = document.getElementById('formMsg');
  if (f) f.addEventListener('submit', async function(e){
    e.preventDefault();
    var data = Object.fromEntries(new FormData(f).entries());
    msg.textContent = '...';
    try {
      var r = await fetch('/api/leads', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(data)});
      if (!r.ok) throw new Error('bad');
      msg.textContent = ${JSON.stringify(C.ar.contact.sent)};
      msg.className = 'form-msg ok';
      f.reset();
    } catch (err) {
      msg.textContent = ${JSON.stringify(C.ar.contact.error)};
      msg.className = 'form-msg err';
    }
  });
})();
</script>`;

function page(lang, s) {
  const t = C[lang] || C.ar;
  const brand = lang === 'ar' ? (s.brand_name_ar || s.brand_name) : s.brand_name;
  const title = lang === 'ar'
    ? `${brand} ERP | نظام إدارة الأعمال بالعربي`
    : `${brand} ERP | Cloud business management`;
  const desc = t.hero.sub;
  return `<!doctype html>
<html lang="${lang}" dir="${t.dir}" data-brand="${esc(s.brand_name)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#f0512a">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Changa:wght@500;600;700;800&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@3.19.0/dist/tabler-icons.min.css">
<link rel="stylesheet" href="/css/site.css?v=20261225a">
</head>
<body>
${header(t, s, lang)}
${hero(t, s, lang)}
${modules(t)}
${spotlight(t)}
${industries(t)}
${why(t)}
${support(t)}
${pricing(t, s, lang)}
${faq(t)}
${contact(t, s, lang)}
${footer(t, s, lang)}
${SCRIPT}
</body>
</html>`;
}

/* ---------------- self-serve signup + pricing pages ---------------- */

const PAGE_SCRIPT = `
<script>
(function(){
  const msg = (el, text, ok) => { if (!el) return; el.textContent = text; el.className = 'form-msg ' + (ok ? 'ok' : 'err'); };
  const sf = document.getElementById('signupForm');
  if (sf) sf.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const btn = sf.querySelector('button[type=submit]');
    const out = document.getElementById('signupMsg');
    btn.disabled = true;
    try {
      const fd = Object.fromEntries(new FormData(sf).entries());
      const res = await fetch('/api/signup', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(fd) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const map = { email_taken: 'الإيميل ده متسجل قبل كده', invalid_email: 'الإيميل مش صح', weak_password: 'الباسورد لازم ٨ حروف على الأقل', missing_fields: 'كمّل الحقول المطلوبة' };
        msg(out, map[data.error] || 'حصلت مشكلة، جرّب تاني', false);
        btn.disabled = false;
        return;
      }
      msg(out, 'تم إنشاء الحساب — بندخّلك على النظام...', true);
      window.location.href = '/app';
    } catch (err) {
      msg(out, 'حصلت مشكلة في الاتصال، جرّب تاني', false);
      btn.disabled = false;
    }
  });
  const pf = document.getElementById('planForm');
  if (pf) pf.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const out = document.getElementById('planMsg');
    try {
      const fd = Object.fromEntries(new FormData(pf).entries());
      const res = await fetch('/api/plan-request', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(fd) });
      if (!res.ok) throw new Error('bad');
      msg(out, 'وصلنا طلبك وهنكلمك في أقرب وقت.', true);
      pf.reset();
    } catch (err) { msg(out, 'حصلت مشكلة، جرّب تاني', false); }
  });
  document.querySelectorAll('[data-plan-pick]').forEach((b) => {
    b.addEventListener('click', () => {
      const pick = document.getElementById('planPick');
      if (pick) pick.value = b.getAttribute('data-plan-pick');
      document.getElementById('planForm').scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  });
})();
</script>`;

function shell(lang, s, t, body) {
  const brand = lang === 'ar' ? (s.brand_name_ar || s.brand_name) : s.brand_name;
  return `<!doctype html>
<html lang="${lang}" dir="${t.dir}" data-brand="${esc(s.brand_name)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(brand)} — ${esc(t.nav.trial)}</title>
<meta name="theme-color" content="#f0512a">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link href="https://fonts.googleapis.com/css2?family=Changa:wght@500;600;700;800&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@3.19.0/dist/tabler-icons.min.css">
<link rel="stylesheet" href="/css/site.css?v=20261225a">
</head>
<body>
${header(t, s, lang)}
${body}
${footer(t, s, lang)}
${PAGE_SCRIPT}
</body>
</html>`;
}

function signupPage(lang, s) {
  const t = C[lang] || C.ar;
  const ar = lang === 'ar';
  const body = `
  <section class="sec">
    <div class="wrap" style="max-width:640px">
      <h2>${ar ? 'ابدأ التجربة المجانية — ١٤ يوم' : 'Start your free trial — 14 days'}</h2>
      <p class="lede">${ar ? 'من غير بطاقة، ومن غير أي إعداد. الحساب بيبدأ فاضي وجاهز على شغلك.' : 'No card, no setup. Your account starts empty and ready for your own data.'}</p>
      <form class="cform" id="signupForm" style="max-width:none">
        <label>${ar ? 'اسم الشركة' : 'Company name'}<input name="company" required maxlength="120" autocomplete="organization"></label>
        <label>${ar ? 'اسمك' : 'Your name'}<input name="owner_name" required maxlength="120" autocomplete="name"></label>
        <label>${ar ? 'الإيميل' : 'Email'}<input name="email" type="email" required maxlength="160" autocomplete="email" inputmode="email"></label>
        <label>${ar ? 'رقم الموبايل' : 'Mobile number'}<input name="phone" required maxlength="40" autocomplete="tel" inputmode="tel"></label>
        <label>${ar ? 'الباسورد (٨ حروف على الأقل)' : 'Password (8+ characters)'}<input name="password" type="password" required minlength="8" maxlength="120" autocomplete="new-password"></label>
        <button class="btn solid full" type="submit">${ar ? 'إنشاء الحساب وابدأ' : 'Create account and start'}</button>
        <p class="form-msg" id="signupMsg"></p>
        <p class="note">${ar ? 'بالتسجيل انت موافق على استخدام النظام في التجربة المجانية لمدة ١٤ يوم.' : 'By signing up you start a 14-day free trial.'}</p>
      </form>
    </div>
  </section>`;
  return shell(lang, s, t, body);
}

const PLANS = [
  { key: 'basic', ar: 'أساسي', en: 'Basic', price: 299, arFeat: ['فرع واحد', '٣ مستخدمين', 'كاشير + مخزون + فواتير', 'تقارير أساسية + محاسبة'], enFeat: ['One branch', '3 users', 'POS, inventory, invoices', 'Core reports + accounting'] },
  { key: 'pro', ar: 'متقدم', en: 'Pro', price: 599, popular: true, arFeat: ['فرعين', '١٠ مستخدمين', 'متجر إلكتروني + ولاء', 'رواتب وحضور + ضرائب', 'تقارير متقدمة'], enFeat: ['Two branches', '10 users', 'Storefront + loyalty', 'Payroll, attendance, tax', 'Advanced reports'] },
  { key: 'multi', ar: 'متعدد الفروع', en: 'Multi-branch', price: 999, arFeat: ['فروع غير محدودة', 'مستخدمين غير محدودين', 'صلاحيات متقدمة', 'دعم أولوية', 'تدريب أونلاين'], enFeat: ['Unlimited branches', 'Unlimited users', 'Advanced roles', 'Priority support', 'Online training'] }
];

function pricingPage(lang, s) {
  const t = C[lang] || C.ar;
  const ar = lang === 'ar';
  const cards = PLANS.map((p) => `
    <article class="plan${p.popular ? ' popular' : ''}">
      ${p.popular ? `<span class="badge">${ar ? 'الأكثر اختيارًا' : 'Most popular'}</span>` : ''}
      <h3>${esc(ar ? p.ar : p.en)}</h3>
      <div class="price"><span class="amount">${money(p.price, lang)}</span><span class="cur">${ar ? 'ج.م' : 'EGP'}</span><span class="per">${ar ? '/شهر' : '/month'}</span></div>
      <ul>${(ar ? p.arFeat : p.enFeat).map((f) => `<li><i class="ti ti-check"></i>${esc(f)}</li>`).join('')}</ul>
      <button class="btn ${p.popular ? 'solid' : 'outline'} full" type="button" data-plan-pick="${p.key}">${ar ? 'اطلب عرض' : 'Request a quote'}</button>
      <small>${ar ? '١٤ يوم تجربة مجانية' : '14-day free trial'}</small>
    </article>`).join('');
  const body = `
  <section class="sec">
    <div class="wrap">
      <h2>${ar ? 'باقات واضحة، من غير مفاجآت' : 'Clear plans, no surprises'}</h2>
      <p class="lede">${ar ? 'كل الباقات فيها الكاشير والمخزون والفواتير والمحاسبة. الفرق في عدد الفروع والمستخدمين والوحدات المتقدمة.' : 'Every plan includes POS, inventory, invoicing and accounting. Plans differ in branches, users and advanced modules.'}</p>
      <div class="plans">${cards}</div>
      <p class="note">${ar ? 'الأسعار شهرية بالجنيه المصري، وتُدفع سنويًا بخصم شهرين.' : 'Prices are monthly in EGP; annual billing gets two months free.'}</p>
    </div>
  </section>
  <section class="sec contact">
    <div class="wrap" style="max-width:640px">
      <h2>${ar ? 'اطلب عرض سعر' : 'Request a quote'}</h2>
      <p class="lede">${ar ? 'سيب بياناتك وهنكلمك ونظبط الباقة المناسبة لحجم شغلك.' : 'Leave your details and we will call you back with the right plan.'}</p>
      <form class="cform" id="planForm" style="max-width:none">
        <label>${ar ? 'الشركة' : 'Company'}<input name="company" required maxlength="120"></label>
        <label>${ar ? 'الاسم' : 'Name'}<input name="name" required maxlength="120"></label>
        <label>${ar ? 'الموبايل' : 'Mobile'}<input name="phone" required maxlength="40" inputmode="tel"></label>
        <label>${ar ? 'الإيميل' : 'Email'}<input name="email" type="email" maxlength="160"></label>
        <label>${ar ? 'الباقة' : 'Plan'}<select name="plan" id="planPick"><option value="basic">${ar ? 'أساسي' : 'Basic'}</option><option value="pro" selected>${ar ? 'متقدم' : 'Pro'}</option><option value="multi">${ar ? 'متعدد الفروع' : 'Multi-branch'}</option></select></label>
        <label>${ar ? 'ملاحظات' : 'Notes'}<textarea name="message" rows="3" maxlength="1000"></textarea></label>
        <button class="btn solid full" type="submit">${ar ? 'ابعت الطلب' : 'Send request'}</button>
        <p class="form-msg" id="planMsg"></p>
      </form>
    </div>
  </section>`;
  return shell(lang, s, t, body);
}

module.exports = { C, page, esc, signupPage, pricingPage };
