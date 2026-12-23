import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {join} from 'node:path';
const read = p => readFileSync(p,'utf8');
test('all literal ReportNavigation active values belong to ReportSection',()=>{
 const allowed = new Set([...read('components/report-navigation.tsx').match(/export type ReportSection = ([^;]+);/)[1].matchAll(/"([^"]+)"/g)].map(m=>m[1]));
 function walk(dir){for(const e of readdirSync(dir,{withFileTypes:true})){const p=join(dir,e.name);if(e.isDirectory())walk(p);else if(p.endsWith('.tsx'))for(const m of read(p).matchAll(/<ReportNavigation\s+active="([^"]+)"/g))assert.ok(allowed.has(m[1]),`${p}: ${m[1]}`);}}
 for(const dir of ['app','features','components'])walk(dir);
 assert.match(read('app/(dashboard)/reports/monthly/error.tsx'),/active="statements"/);
});
