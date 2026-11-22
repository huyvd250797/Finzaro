import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");

test("money calculator groups visible thousands with dots and keeps decimal input canonical", async () => {
  const source = await read("components/money-calculator-input.tsx");
  assert.match(source, /groupedWhole = whole\.replace\([^\n]+, "\."\)/);
  assert.match(source, /fraction !== undefined \? `,\$\{fraction\}`/);
  assert.match(source, /label: decimalDigits > 0 \? "\." : "00"/);
  assert.match(source, /value=\{submittedValue\}/);
  assert.match(source, /submissionFormat === "vnd" \? currentValue\.replace\("\.", ","\)/);
  assert.match(source, /displayValue \|\| displayPlaceholder/);
});

test("mobile taskbar reserves room for the plus button without paint clipping", async () => {
  const nav = await read("components/mobile-nav.tsx");
  const css = await read("app/globals.css");
  const layout = await read("app/(dashboard)/layout.tsx");
  const pwa = await read("components/pwa-register.tsx");
  assert.match(nav, /fin-mobile-taskbar[^\n]+overflow-visible[^\n]+pt-2/);
  assert.doesNotMatch(nav, /group -mt-7/);
  assert.match(nav, /grid size-10 place-items-center rounded-xl/);
  assert.doesNotMatch(nav, /absolute -top-6/);
  assert.doesNotMatch(css, /contain:\s*layout paint/);
  assert.match(css, /\.fin-mobile-taskbar[\s\S]*?overflow:\s*visible/);
  assert.match(css, /\.fin-mobile-taskbar[\s\S]*?bottom:\s*0\s*!important/);
  assert.match(layout, /pb-\[calc\(7rem\+env\(safe-area-inset-bottom\)\)\]/);
  assert.match(pwa, /bottom-\[calc\(6\.25rem\+env\(safe-area-inset-bottom\)\)\]/);
});
