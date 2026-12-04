import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { createRequire } from "node:module";

const root = join(import.meta.dirname, "..");
const read = (name) => readFileSync(join(root, name), "utf8");
const require = createRequire(import.meta.url);
let ts;
try { ts = require("typescript"); }
catch { ts = require("/opt/nvm/versions/node/v22.16.0/lib/node_modules/typescript"); }
const compiled = ts.transpileModule(read("features/transactions/data.ts"), {
  fileName: "features/transactions/data.ts",
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 }
}).outputText;
const module = { exports: {} };
new Function("module", "exports", "require", compiled)(module, module.exports, (name) => {
  if (name === "@/features/accounts/money") return { minorToMajorInput: (n, digits) => String(n / 10 ** digits) };
  if (name === "@/lib/utils") return { formatMinorMoney: (n, currency, digits) => `${n / 10 ** digits} ${currency}` };
  if (name === "@/features/transactions/financial-flow") return { standardFlowValue: () => 0 };
  throw new Error("Unexpected runtime import: " + name);
});
const { quickTransactionSuggestions } = module.exports;
const currencies = [{ code: "VND", decimal_digits: 0, symbol: "₫" }];
const item = (id, name, amount, type = "expense", date = "2026-11-25") => ({
  id,
  transaction_type: type,
  transaction_purpose: type === "transfer" ? "transfer" : "standard",
  title: name,
  category_id: "food",
  category_label: "Ăn uống",
  category: { name: "Ăn uống", icon_name: "Utensils", icon_color: "#ff0000" },
  transaction_date: date,
  created_at: `2026-11-25T${String(Number(id.replace(/\D/g, "")) % 24).padStart(2, "0")}:00:00Z`,
  notes: "",
  entries: type === "income"
    ? [{ entry_role: "income", account_id: "bank", currency_code: "VND", amount_minor: amount }]
    : type === "transfer"
      ? [{ entry_role: "transfer_out", account_id: "bank", currency_code: "VND", amount_minor: -amount }, { entry_role: "transfer_in", account_id: "wallet", currency_code: "VND", amount_minor: amount }]
      : [{ entry_role: "expense", account_id: "bank", currency_code: "VND", amount_minor: -amount }]
});

test("V4.6.15 returns five recurring favorites and ten distinct recent choices", () => {
  const records = [
    ...Array.from({ length: 5 }, (_, i) => item(`a${i}`, "Xăng dầu", 30000 + i * 5000)),
    ...Array.from({ length: 4 }, (_, i) => item(`b${i}`, "Ăn sáng", 20000 + i * 5000)),
    ...Array.from({ length: 3 }, (_, i) => item(`c${i}`, "Cà phê", 35000 + i * 5000)),
    ...Array.from({ length: 2 }, (_, i) => item(`d${i}`, "Bạc xỉu", 15000 + i)),
    ...Array.from({ length: 2 }, (_, i) => item(`e${i}`, "Gửi xe", 10000 + i)),
    ...Array.from({ length: 15 }, (_, i) => item(`r${i}`, `Mục khác ${i}`, 50000 + i))
  ];
  const result = quickTransactionSuggestions(records, currencies, "expense");
  assert.equal(result.length, 15);
  assert.deepEqual(result.filter((s) => s.kind === "frequent").map((s) => [s.title, s.usage_count]),
    [["Xăng dầu", 5], ["Ăn sáng", 4], ["Cà phê", 3], ["Gửi xe", 2], ["Bạc xỉu", 2]]);
  assert.equal(result.filter((s) => s.kind === "recent").length, 10);
  assert.ok(result.every((s) => s.transaction_type === "expense"));
  assert.ok(result.filter((s) => s.kind === "recent").every((s) => !["Xăng dầu", "Ăn sáng", "Cà phê", "Bạc xỉu", "Gửi xe"].includes(s.title)));
  assert.ok(result.every((s) => s.amount_label.endsWith("VND")));
});

test("V4.6.15 preserves most recent real payment for frequent patterns with variable amounts", () => {
  const records = [item("id1", "Taxi", 70000, "expense", "2026-11-20"), item("id2", "Taxi", 85000, "expense", "2026-11-24")];
  const rows = quickTransactionSuggestions(records, currencies, "expense");
  assert.equal(rows.length, 1);
  assert.equal(rows[0].kind, "frequent");
  assert.equal(rows[0].from_amount, "85000");
  assert.equal(rows[0].usage_count, 2);
});

test("V4.6.15 keeps single-source duplication, filters income/transfer, and handles no frequent records", () => {
  const records = [item("e1", "Ăn sáng", 20000), item("i1", "Lương", 20000000, "income"), item("t1", "Chuyển", 500000, "transfer")];
  const expense = quickTransactionSuggestions(records, currencies, "expense", 1);
  assert.equal(expense.length, 1);
  assert.equal(expense[0].kind, "recent");
  assert.equal(quickTransactionSuggestions(records, currencies, "income")[0].title, "Lương");
  assert.equal(quickTransactionSuggestions(records, currencies, "transfer")[0].title, "Chuyển");
  assert.equal(quickTransactionSuggestions([], currencies, "expense").length, 0);
});

test("V4.6.15 renders two independently swipeable rails and fills data without saving", () => {
  const ui = read("components/transaction-entry-form.tsx");
  const page = read("app/(dashboard)/transactions/page.tsx");
  assert.match(ui, /slice\(0, 5\)/);
  assert.match(ui, /slice\(0, 10\)/);
  assert.match(ui, /Dùng nhiều nhất/);
  assert.match(ui, /Giao dịch gần đây/);
  assert.match(ui, /frequentSuggestions\.map\(suggestionChip\)/);
  assert.match(ui, /recentSuggestions\.map\(suggestionChip\)/);
  assert.match(ui, /function applySuggestion/);
  assert.match(page, /limit: 160/);
  assert.doesNotMatch(ui, /suggestions\.slice\(0, 5\)/);
});
