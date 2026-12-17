import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { createRequire } from "node:module";
const read = name => readFileSync(join(import.meta.dirname, "..", name), "utf8");
const require = createRequire(import.meta.url);
let ts;
try { ts = require("typescript"); } catch { ts = require("/opt/nvm/versions/node/v22.16.0/lib/node_modules/typescript"); }
function load(name) {
  const compiled = ts.transpileModule(read(name), { fileName:name, compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
  const module = { exports: {} };
  new Function("module", "exports", compiled)(module, module.exports);
  return module.exports;
}
const { formatTransactionCreatedAt } = load("lib/transaction-time.ts");
const { familyFundMovement } = load("features/accounts/family-fund-history.ts");
const entry = (account_id, entry_role, amount_minor) => ({account_id, entry_role, amount_minor, currency_code: "VND"});

test("creation timestamps use Vietnam time, including midnight and date rollover", () => {
  assert.equal(formatTransactionCreatedAt("2026-11-20T07:00:00Z"), "20/11/2026 - 14:00");
  assert.equal(formatTransactionCreatedAt("2026-12-31T17:00:00Z"), "01/01/2027 - 00:00");
  assert.equal(formatTransactionCreatedAt("2026-11-20T14:00:59+07:00"), "20/11/2026 - 14:00");
  assert.equal(formatTransactionCreatedAt(null), null);
  assert.equal(formatTransactionCreatedAt("invalid"), null);
});
test("fund history derives deposits and withdrawals from both actual ledger legs", () => {
  const deposit = [entry("bank", "transfer_out", -500000), entry("fund", "transfer_in", 500000)];
  const withdrawal = [entry("fund", "transfer_out", -100000), entry("wallet", "transfer_in", 100000)];
  assert.deepEqual(familyFundMovement(deposit, "fund"), { direction:"deposit", amountMinor:500000, currencyCode:"VND", counterpartyId:"bank" });
  assert.deepEqual(familyFundMovement(withdrawal, "fund"), { direction:"withdraw", amountMinor:100000, currencyCode:"VND", counterpartyId:"wallet" });
  assert.equal(familyFundMovement(deposit, "otherFund"), null);
  assert.equal(familyFundMovement([deposit[0]], "fund"), null);
  assert.equal(familyFundMovement([entry("fund", "income", 500000)], "fund"), null);
  assert.equal(familyFundMovement([entry("fund", "transfer_out", -500000), entry("fund", "transfer_in", 500000)], "fund"), null);
});
test("fund history uses owner-scoped ledger query with both legs and server pagination, never fabricates opening transfers", () => {
  const page = read("app/(dashboard)/funds/[fundId]/history/page.tsx");
  assert.match(page, /await requireUser\(\)/);
  assert.match(page, /\.eq\("user_id", userId\)\.eq\("account_type", "family_savings"\)\.eq\("id", fundId\)/);
  assert.match(page, /if \(!fundResult\.data\) notFound\(\)/);
  assert.match(page, /fund_entry:transaction_entries!inner\(account_id,entry_role\),transaction_entries\(account_id,entry_role,amount_minor,currency_code\)/);
  assert.match(page, /\.eq\("user_id", userId\)\.eq\("transaction_type", "transfer"\)\.eq\("transaction_purpose", "transfer"\)/);
  assert.match(page, /\.eq\("fund_entry.account_id", fundId\)/);
  assert.match(page, /\.range\(offset, offset \+ PAGE_SIZE\)/);
  assert.match(page, /rows\.slice\(0, PAGE_SIZE\)/);
  assert.match(page, /rows\.length > PAGE_SIZE/);
  assert.match(page, /không phải giao dịch nạp/);
  assert.doesNotMatch(page, /\.rpc\(|\.insert\(|\.update\(|\.delete\(/);
  assert.match(read("components/family-savings-panel.tsx"), /href=\{`\/funds\/\$\{account.id\}\/history`\}/);
});
test("all shared transaction rows, fund history and debt events show creation time without changing transaction date", () => {
  const row = read("components/transaction-swipe-row.tsx");
  assert.match(row, /<TransactionCreatedTime value=\{tx.created_at\}\/>/);
  assert.match(row, /data-fin-masked=\{moneyHidden/);
  assert.match(row, /data-fin-copy-date=\{tx.transaction_date\}/);
  assert.match(read("components/transaction-created-time.tsx"), /text-right text-\[10px\]/);
  assert.match(read("components/personal-debt-panel.tsx"), /<TransactionCreatedTime value=\{e.created_at\}\/>/);
  assert.match(read("app/(dashboard)/funds/[fundId]/history/page.tsx"), /<TransactionCreatedTime value=\{tx.created_at\}\/>/);
});

test("calendar and portfolio history use the recorded creation timestamp, not trade date", () => {
  assert.match(read("app/(dashboard)/portfolio/page.tsx"), /traded_at,created_at,position_id/);
  assert.match(read("components/portfolio-dashboard.tsx"), /<TransactionCreatedTime value=\{t.created_at\}\/>/);
  assert.equal((read("app/(dashboard)/reports/calendar/page.tsx").match(/createdAt: transaction.created_at/g) ?? []).length, 3);
  assert.match(read("components/report-calendar-interactive.tsx"), /<TransactionCreatedTime value=\{transaction.createdAt\}\/>/);
});
