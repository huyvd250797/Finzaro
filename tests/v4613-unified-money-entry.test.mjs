import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { createRequire } from "node:module";
import { join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const read = (name) => readFileSync(join(root, name), "utf8");
const sheet = read("components/portfolio-asset-sheet.tsx");
const dashboard = read("components/portfolio-dashboard.tsx");
const calculator = read("components/money-calculator-input.tsx");
const actions = read("features/portfolio/actions.ts");

test("V4.6.14 adopts Finzaro's native calculator for all six remaining portfolio money fields", () => {
  const source = `${sheet}\n${dashboard}`;
  for (const field of ["asset-buy", "asset-fee", "asset-manual", "portfolio-price", "portfolio-fee", "fin-usdt"]) {
    assert.match(source, new RegExp(`<MoneyCalculatorInput id="${field}"`), `${field} must be a calculator`);
    assert.doesNotMatch(source, new RegExp(`<input id="${field}"`), `${field} must not be a plain textbox`);
  }
  assert.match(sheet, /onValueChange=\{setBuyInput\}/);
  assert.match(sheet, /onValueChange=\{setFeeInput\}/);
  assert.match(sheet, /const buyPreview = parseDecimal\(buyInput,8\)/);
  assert.match(sheet, /const feePreview = parseDecimal\(feeInput,8\)/);
  assert.match(sheet, /const initialMoney/);
  assert.match(sheet, /allowEmpty placeholder="Để trống nếu chưa có"/);
  assert.match(sheet, /placeholder=\{currentKind==="crypto"\?"120":"21150"\}/);
  assert.match(dashboard, /placeholder="26000"/);
  assert.match(dashboard, /decimalDigits=\{4\} currencyCode="₫" submissionFormat="vnd"/);
  assert.match(sheet, /decimalDigits=\{8\} currencyCode=\{currentKind==="crypto"\?"USDT":"₫"\}/);
  assert.match(dashboard, /name="quantity" inputMode="decimal"/); // quantity is NOT money
});

test("V4.6.14 converts VND canonical decimals to comma form ONLY for the submitted value", () => {
  assert.match(calculator, /submissionFormat\?: "canonical" \| "vnd"/);
  assert.match(calculator, /submissionFormat === "vnd" \? currentValue\.replace\("\.", ","\) : currentValue/);
  assert.match(calculator, /value=\{submittedValue\}/);
  assert.match(calculator, /onValueChange\?\.\(normalized\)/);
  assert.match(calculator, /groupedWhole = whole\.replace/);
  const ts = createRequire(import.meta.url)("typescript");
  const core = read("features/portfolio/core.ts");
  const js = ts.transpileModule(core, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
  const mod = { exports: {} };
  new Function("module", "exports", js)(mod, mod.exports);
  const { parseVndAmount, parseDecimal } = mod.exports;
  for (const [canonical, expected] of [
    ["21150", 21150], ["1250000", 1250000], ["1.250", 1.25], ["1250.000", 1250], ["0.00000001", 0.00000001], ["0", 0]
  ]) {
    const transmitted = canonical.replace(".", ",");
    assert.equal(parseVndAmount(transmitted, 8), expected, `canonical ${canonical} => ${transmitted}`);
  }
  assert.equal(parseVndAmount("1.250", 8), 1250, "legacy grouped parser remains intact");
  assert.equal(parseDecimal("0.00000001", 8), 0.00000001, "crypto remains canonical");
  assert.match(actions, /number\(form,"buy_price",8,false,kind!=="crypto"\)/);
  assert.match(actions, /number\(form,"fee",8,true,kind!=="crypto"\)/);
});

test("V4.6.14 does not require any additional migration or change the 9-module scope", () => {
  assert.equal(JSON.parse(read("package.json")).version, "4.6.14");
  assert.match(read("lib/app-version.ts"), /APP_RELEASE_NAME = "Recent & Frequent Transaction Quick Picks"/);
  assert.match(read("README.md"), /Current release: Finzaro V4\.6\.14/);
  assert.match(read("CHANGELOG.md"), /^## V4\.6\.14/);
  assert.match(read("DEPLOY_V4.6.13.md"), /no new Supabase migration/i);
  assert.equal(readdirSync(join(root, "supabase/migrations")).filter(x=>x.endsWith(".sql")).length, 38);
  assert.equal(readdirSync(join(root, "app/(dashboard)"), { withFileTypes: true }).filter(x=>x.isDirectory()).length, 9);
});
