import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read = p => readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('three primary tabs and default detail mode',()=>{
 const nav=read('components/report-navigation.tsx');
 assert.match(nav,/grid-cols-3/); assert.doesNotMatch(nav,/href: "\/reports\/monthly"/);
 const page=read('app/(dashboard)/reports/statements/page.tsx');
 assert.match(page,/if \(params.view === "monthly"\) return <MonthlyCashflowPage/); assert.match(page,/<ReportLedgerMode active="detail"/);
});
test('monthly controls stay in ledger and legacy links redirect',()=>{
 const page=read('features/reports/monthly-cashflow-page.tsx');
 assert.match(page,/\/reports\/statements\?view=monthly&year=/); assert.match(page,/name="view" value="monthly"/); assert.match(page,/<ReportNavigation active="statements"/);
 assert.match(read('app/(dashboard)/reports/monthly/page.tsx'),/redirect\(`\/reports\/statements\?/);
 assert.match(read('components/navigation-memory.tsx'),/"view", "year", "month", "page"/);
});
