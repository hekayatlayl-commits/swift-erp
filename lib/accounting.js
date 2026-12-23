/* Double-entry accounting: chart of accounts, journal entries, reports.
   Pure SQL helpers that take a pg client so they can run inside the caller's transaction. */

const round2 = (n) => Math.round((Number(n) + Number.EPSILON) * 100) / 100;
const num = (v, d = 0) => {
  const n = parseFloat(v);
  return Number.isFinite(n) ? n : d;
};

const CHART = [
  ['1100', 'النقدية بالخزينة', 'Cash on hand', 'asset', true],
  ['1110', 'النقدية بالبنك', 'Cash at bank', 'asset', true],
  ['1200', 'العملاء (مدينون)', 'Accounts receivable', 'asset', false],
  ['1300', 'المخزون', 'Inventory', 'asset', false],
  ['1400', 'ضريبة القيمة المضافة - مشتريات', 'Input VAT', 'asset', false],
  ['2100', 'الموردون (دائنون)', 'Accounts payable', 'liability', false],
  ['2200', 'ضريبة القيمة المضافة المستحقة', 'VAT payable', 'liability', false],
  ['2300', 'رواتب مستحقة', 'Accrued salaries', 'liability', false],
  ['3100', 'رأس المال', 'Capital', 'equity', false],
  ['3200', 'الأرباح المحتجزة', 'Retained earnings', 'equity', false],
  ['4100', 'إيرادات المبيعات', 'Sales revenue', 'income', false],
  ['4200', 'إيرادات الشحن والخدمات', 'Shipping & other income', 'income', false],
  ['5100', 'تكلفة المبيعات', 'Cost of goods sold', 'expense', false],
  ['5200', 'مصروفات عمومية', 'General expenses', 'expense', false],
  ['5300', 'رواتب وأجور', 'Salaries', 'expense', false],
  ['5400', 'إيجار', 'Rent', 'expense', false],
  ['5500', 'مرافق (كهرباء ومياه)', 'Utilities', 'expense', false],
  ['5600', 'تسويق وإعلان', 'Marketing', 'expense', false],
  ['5700', 'عمولات', 'Commissions', 'expense', false],
  ['5800', 'مصروفات أخرى', 'Other expenses', 'expense', false]
];

// free-text expense categories map onto a chart account
const EXPENSE_MAP = [
  [/راتب|أجر|اجر|salar|wage/i, '5300'],
  [/إيجار|ايجار|rent/i, '5400'],
  [/كهرب|مياه|غاز|مرافق|utilit/i, '5500'],
  [/تسويق|إعلان|اعلان|market|ads?/i, '5600'],
  [/عمول|commission/i, '5700'],
  [/شحن|نقل|توصيل|shipping|freight/i, '5200'],
  [/صيان|إصلاح|اصلاح|repair|maint/i, '5200']
];

async function ensureChart(client) {
  const { rows } = await client.query('SELECT count(*)::int AS c FROM accounts');
  if (!rows[0].c) {
    for (const [code, name, name_en, type, is_cash] of CHART) {
      await client.query(
        'INSERT INTO accounts (code, name, name_en, type, is_cash) VALUES ($1,$2,$3,$4,$5) ON CONFLICT (code) DO NOTHING',
        [code, name, name_en, type, is_cash]
      );
    }
  }
  // the VAT payable line is pointless without a rate, but keep it so reports stay stable
}

async function accountIdByCode(client, code) {
  const { rows } = await client.query('SELECT id FROM accounts WHERE code = $1', [code]);
  if (!rows[0]) throw new Error('account_missing:' + code);
  return rows[0].id;
}

async function nextEntryNumber(client) {
  const seq = await client.query(`SELECT nextval('je_no_seq') AS n`);
  const year = new Date().getFullYear().toString().slice(2);
  return `JV-${year}-${String(seq.rows[0].n).padStart(5, '0')}`;
}

/* lines: [{ code | account_id, debit, credit, memo }] — must balance. */
async function postJournal(client, { date, memo, source, ref, branchId, userId, lines }) {
  const clean = [];
  for (const l of lines) {
    const debit = round2(num(l.debit));
    const credit = round2(num(l.credit));
    if (!debit && !credit) continue;
    const accountId = l.account_id ? num(l.account_id) : await accountIdByCode(client, l.code);
    clean.push({ account_id: accountId, debit, credit, memo: l.memo || null });
  }
  if (!clean.length) return null;
  const dr = round2(clean.reduce((s, l) => s + l.debit, 0));
  const cr = round2(clean.reduce((s, l) => s + l.credit, 0));
  if (Math.abs(dr - cr) > 0.005) throw new Error(`unbalanced_entry:${dr}:${cr}`);
  const number = await nextEntryNumber(client);
  const entry = await client.query(
    `INSERT INTO journal_entries (number, entry_date, memo, source, ref, branch_id, user_id)
     VALUES ($1, coalesce($2::date, current_date), $3, $4, $5, $6, $7) RETURNING *`,
    [number, date || null, memo || null, source || 'manual', ref || null, branchId || null, userId || null]
  );
  for (const l of clean) {
    await client.query(
      'INSERT INTO journal_lines (entry_id, account_id, debit, credit, memo) VALUES ($1,$2,$3,$4,$5)',
      [entry.rows[0].id, l.account_id, l.debit, l.credit, l.memo]
    );
  }
  return entry.rows[0];
}

async function hasEntry(client, source, ref) {
  const { rows } = await client.query('SELECT id FROM journal_entries WHERE source = $1 AND ref = $2 LIMIT 1', [source, ref]);
  return rows[0] ? rows[0].id : null;
}

/* mirror an existing entry (used for voids and reversals) */
async function reverseEntry(client, { source, ref, memo, userId }) {
  const entryId = await hasEntry(client, source, ref);
  if (!entryId) return null;
  const { rows } = await client.query('SELECT * FROM journal_lines WHERE entry_id = $1', [entryId]);
  const { rows: head } = await client.query('SELECT * FROM journal_entries WHERE id = $1', [entryId]);
  return postJournal(client, {
    date: new Date(),
    memo: memo || 'قيد عكسي',
    source: source + '_reverse',
    ref,
    branchId: head[0] ? head[0].branch_id : null,
    userId: userId || null,
    lines: rows.map((l) => ({ account_id: l.account_id, debit: l.credit, credit: l.debit, memo: l.memo }))
  });
}

function expenseCodeFor(category) {
  const text = String(category || '');
  for (const [re, code] of EXPENSE_MAP) if (re.test(text)) return code;
  return '5200';
}

function saleLines(sale, cogs) {
  const cash = round2(num(sale.paid));
  const credit = round2(Math.max(0, num(sale.total) - num(sale.paid)));
  const netRevenue = round2(num(sale.subtotal) - num(sale.discount));
  const card = sale.payment_method === 'card' ? cash : 0;
  const cashPart = sale.payment_method === 'card' ? 0 : round2(cash - card);
  return [
    { code: '1100', debit: cashPart },
    { code: '1110', debit: card },
    { code: '1200', debit: credit },
    { code: '4100', credit: netRevenue },
    { code: '2200', credit: round2(num(sale.tax)) },
    { code: '4200', credit: round2(num(sale.shipping)) },
    { code: '5100', debit: round2(num(cogs)) },
    { code: '1300', credit: round2(num(cogs)) }
  ];
}

function purchaseLines(purchase) {
  const paid = round2(num(purchase.paid));
  const due = round2(num(purchase.total) - paid);
  return [
    { code: '1300', debit: round2(num(purchase.subtotal)) },
    { code: '1400', debit: round2(num(purchase.tax)) },
    { code: '1100', credit: paid },
    { code: '2100', credit: due }
  ];
}

function expenseLines(expense) {
  const code = expenseCodeFor(expense.category);
  const creditCode = expense.method === 'card' ? '1110' : '1100';
  return [
    { code, debit: round2(num(expense.amount)), memo: expense.description || expense.category },
    { code: creditCode, credit: round2(num(expense.amount)) }
  ];
}

/* Fill the ledger from business documents that predate accounting (demo seed, imports). */
async function backfill(client, opts) {
  await ensureChart(client);
  const withOpening = !!(opts && opts.opening);
  const opening = await client.query(`SELECT id FROM journal_entries WHERE source = 'opening' LIMIT 1`);
  if (withOpening && !opening.rows[0]) {
    const first = await client.query('SELECT min(created_at) AS d FROM sales');
    const startDate = (first.rows[0] && first.rows[0].d) || new Date();
    await postJournal(client, {
      date: startDate, memo: 'رصيد افتتاحي — رأس المال', source: 'opening', ref: 'OPENING',
      lines: [
        { code: '1100', debit: 110000, memo: 'نقدية افتتاحية' },
        { code: '1110', debit: 60000, memo: 'رصيد البنك الافتتاحي' },
        { code: '3100', credit: 170000, memo: 'رأس المال' }
      ]
    });
  }
  const { rows: sales } = await client.query(
    `SELECT s.*, coalesce((SELECT sum(si.cost * si.qty) FROM sale_items si WHERE si.sale_id = s.id), 0)::float8 AS cogs
     FROM sales s
     WHERE s.status = 'completed' AND NOT EXISTS (SELECT 1 FROM journal_entries e WHERE e.source = 'sale' AND e.ref = s.number)
     ORDER BY s.id`
  );
  for (const s of sales) {
    await postJournal(client, {
      date: s.created_at, memo: `فاتورة بيع ${s.number}`, source: 'sale', ref: s.number,
      branchId: s.branch_id, userId: s.user_id, lines: saleLines(s, s.cogs)
    });
  }
  const { rows: purchases } = await client.query(
    `SELECT p.* FROM purchases p
     WHERE p.status = 'received' AND NOT EXISTS (SELECT 1 FROM journal_entries e WHERE e.source = 'purchase' AND e.ref = p.number)
     ORDER BY p.id`
  );
  for (const p of purchases) {
    await postJournal(client, {
      date: p.received_at || p.created_at, memo: `أمر شراء ${p.number}`, source: 'purchase', ref: p.number,
      branchId: p.branch_id, userId: p.user_id, lines: purchaseLines(p)
    });
  }
  const { rows: expenses } = await client.query(
    `SELECT e.* FROM expenses e
     WHERE e.status = 'approved' AND NOT EXISTS (
       SELECT 1 FROM journal_entries je WHERE je.source = 'expense' AND je.ref = e.id::text)
     ORDER BY e.id`
  );
  for (const ex of expenses) {
    await postJournal(client, {
      date: ex.spent_on, memo: `مصروف ${ex.category}: ${ex.description || ''}`.trim(), source: 'expense', ref: String(ex.id),
      branchId: ex.branch_id, userId: ex.user_id, lines: expenseLines(ex)
    });
  }
  const { rows: runs } = await client.query(
    `SELECT r.* FROM payroll_runs r
     WHERE r.status IN ('approved', 'paid')
       AND NOT EXISTS (SELECT 1 FROM journal_entries je WHERE je.source = 'payroll' AND je.ref = r.period)
     ORDER BY r.id`
  );
  for (const run of runs) {
    await postJournal(client, {
      date: `${run.period}-28`, memo: `مسير رواتب ${run.period}`, source: 'payroll', ref: run.period,
      lines: [
        { code: '5300', debit: num(run.total), memo: 'رواتب وأجور' },
        { code: '2300', credit: num(run.total), memo: 'رواتب مستحقة' }
      ]
    });
  }
  const { rows: paidRuns } = await client.query(
    `SELECT r.* FROM payroll_runs r
     WHERE r.status = 'paid'
       AND NOT EXISTS (SELECT 1 FROM journal_entries je WHERE je.source = 'payroll_payment' AND je.ref = r.period)
     ORDER BY r.id`
  );
  for (const run of paidRuns) {
    await postJournal(client, {
      date: run.paid_at || `${run.period}-28`, memo: `صرف رواتب ${run.period}`, source: 'payroll_payment', ref: run.period,
      lines: [
        { code: '2300', debit: num(run.total), memo: 'رواتب مستحقة' },
        { code: '1110', credit: num(run.total), memo: 'تحويل بنكي' }
      ]
    });
  }
  const { rows: collections } = await client.query(
    `SELECT p.* FROM customer_payments p
     WHERE NOT EXISTS (SELECT 1 FROM journal_entries je WHERE je.source = 'collection' AND je.ref = p.id::text)
     ORDER BY p.id`
  );
  for (const pay of collections) {
    await postJournal(client, {
      date: pay.created_at, memo: 'تحصيل من عميل', source: 'collection', ref: String(pay.id),
      userId: pay.user_id,
      lines: [
        { code: pay.method === 'card' ? '1110' : '1100', debit: num(pay.amount), memo: 'تحصيل' },
        { code: '1200', credit: num(pay.amount) }
      ]
    });
  }
  const { rows: supplierPays } = await client.query(
    `SELECT sp.* FROM supplier_payments sp
     WHERE NOT EXISTS (SELECT 1 FROM journal_entries je WHERE je.source = 'supplier_payment' AND je.ref = sp.id::text)
     ORDER BY sp.id`
  );
  for (const pay of supplierPays) {
    await postJournal(client, {
      date: pay.created_at, memo: 'سداد لمورد', source: 'supplier_payment', ref: String(pay.id),
      userId: pay.user_id,
      lines: [
        { code: '2100', debit: num(pay.amount) },
        { code: pay.method === 'card' ? '1110' : '1100', credit: num(pay.amount), memo: 'سداد مورد' }
      ]
    });
  }
  return { sales: sales.length, purchases: purchases.length, expenses: expenses.length, payroll: runs.length, collections: collections.length, supplierPayments: supplierPays.length };
}

async function rebuild(client, opts) {
  await client.query('DELETE FROM journal_lines');
  await client.query('DELETE FROM journal_entries');
  await client.query(`ALTER SEQUENCE IF EXISTS je_no_seq RESTART WITH 1`);
  return backfill(client, { opening: !!(opts && opts.opening) });
}

module.exports = {
  rebuild,
  CHART, ensureChart, postJournal, reverseEntry, backfill,
  saleLines, purchaseLines, expenseLines, expenseCodeFor, hasEntry, round2
};
