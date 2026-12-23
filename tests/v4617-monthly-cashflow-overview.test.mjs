import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const ts = require("typescript");
const read = name => readFileSync(join(import.meta.dirname,"..",name),"utf8");
function load(name, imports = {}) {
  const js = ts.transpileModule(read(name), { compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022} }).outputText;
  const mod = {exports:{}};
  new Function("module","exports","require",js)(mod,mod.exports,id => { if (!(id in imports)) throw new Error(id); return imports[id]; });
  return mod.exports;
}
const { buildMonthlyOverview, validOverviewMonth, overviewPage } = load("features/reports/monthly-overview.ts", {"@/features/transactions/financial-flow":load("features/transactions/financial-flow.ts")});
const tx = (id,date,type,amount,purpose="standard",currency="VND",created_at="2026-01-01T00:00:00Z") => ({id,transaction_date:date,transaction_type:type,transaction_purpose:purpose,created_at,entries:[{entry_role:type,currency_code:currency,amount_minor:amount}]});
test("12 month rows and annual totals reconcile, including zero and negative net months",()=>{
 const rows=[tx("a","2026-01-01","income",1000),tx("b","2026-01-31","expense",-200),tx("c","2026-12-31","expense",-500),tx("d","2025-12-31","income",9000),tx("e","2027-01-01","income",9000)];
 const result=buildMonthlyOverview(rows,2026,"VND",1);
 assert.equal(result.months.length,12);assert.equal(result.months[0].key,"2026-01");assert.equal(result.months[11].key,"2026-12");
 assert.deepEqual(result.total,{income:1000,expense:700,count:3,net:300});assert.equal(result.months[11].net,-500);assert.equal(result.months[1].income,0);assert.equal(result.months[1].count,0);
 assert.deepEqual(result.details.map(d=>d.transaction.id),["b","a"]);
 assert.equal(result.months.reduce((sum,r)=>sum+r.net,0),result.total.net);
});
test("standard interest counts; internal transfer, family fund, principal and FX do not",()=>{
 const rows=[tx("interest","2026-02-28","income",100),tx("fx","2026-02-28","income",900,"standard","USD"),tx("fund","2026-02-28","transfer",900,"transfer"),tx("debt","2026-02-28","income",900,"personal_debt"),tx("opening","2026-02-28","income",900,"deposit_funding"),tx("loan","2026-02-28","expense",900,"loan_payment"),tx("invalid","2026-02-28","expense",NaN)];
 const result=buildMonthlyOverview(rows,2026,"VND",2);
 assert.deepEqual(result.total,{income:100,expense:0,count:1,net:100});assert.deepEqual(result.details.map(d=>d.transaction.id),["interest"]);
});
test("empty years, leap day, timestamp order, invalid month/page and pagination",()=>{
 assert.equal(buildMonthlyOverview([],2026,"VND",1).months.every(m=>m.net===0),true);
 const rows=[tx("a","2024-02-29","income",20,"standard","VND","2024-03-01T00:00:00Z"),tx("b","2024-02-29","expense",-10,"standard","VND","2024-03-02T00:00:00Z")];
 assert.deepEqual(buildMonthlyOverview(rows,2024,"VND",2).details.map(r=>r.transaction.id),["b","a"]);
 assert.equal(validOverviewMonth("13",3),3);assert.equal(validOverviewMonth("12",3),12);assert.deepEqual(overviewPage("99",61,30),{page:3,pages:3,offset:60});assert.deepEqual(overviewPage("bad",0,30),{page:1,pages:1,offset:0});
});
test("authenticated complete-year ledger and read-only navigation, details, release metadata",()=>{
 const page=read("features/reports/monthly-cashflow-page.tsx");
 assert.match(page,/await requireUser\(\)/);assert.match(page,/loadLedger\(supabase, userId, \{ fromDate: bounds.from, toDate: bounds.to, fetchAll: true \}\)/);assert.match(page,/if \(error\) throw error/);assert.match(page,/details\.slice\(offset, offset \+ PAGE_SIZE\)/);assert.match(page,/<TransactionCreatedTime value=\{tx.created_at\}/);assert.doesNotMatch(page,/\.insert\(|\.update\(|\.delete\(/);
 assert.doesNotMatch(read("components/report-navigation.tsx"),/href: "\/reports\/monthly"/);assert.match(read("components/navigation-memory.tsx"),/"view", "year", "month", "page"/);
 assert.equal(JSON.parse(read("package.json")).version,"4.6.20");assert.match(read("lib/app-version.ts"),/Unified Report Ledger|Interaction Feedback & Responsive UX/);
});
