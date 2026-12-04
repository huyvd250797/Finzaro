import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
const read = (name) => readFileSync(join(import.meta.dirname, "..", name), "utf8");
const form = read("components/transaction-entry-form.tsx");
const launcher = read("components/instant-transaction-launcher.tsx");
const saveEffect = form.slice(form.indexOf("    if (pending || handledResult.current === state)"), form.indexOf("  useEffect(() => {\n    if ((!state.error"));

test("V4.6.15 uses the same server-confirmed save path for all three modes without closing or navigating", () => {
  assert.match(form, /useActionState\(createTransactionStateAction/);
  assert.match(saveEffect, /if \(!state\.saved\)/);
  assert.match(saveEffect, /router\.refresh\(\)/);
  assert.doesNotMatch(saveEffect, /router\.(push|replace)\(|finzaro:transaction-saved/);
  assert.doesNotMatch(launcher, /finzaro:transaction-saved/);
  assert.match(launcher, /router\.replace\(returnTo \|\| "\/transactions"\)/);
  assert.match(read("features/transactions/actions.ts"), /await commitSimpleTransaction\(formData\)/);
});

test("V4.6.15 clears only the committed draft and retains account, category and date for the next transaction", () => {
  assert.match(saveEffect, /if \(!state\.saved\)[\s\S]*?return; \}/);
  assert.match(saveEffect, /if \(!submitted\) return;/);
  for (const setter of ["setFromAmount", "setToAmount", "setNotes", "setSelectedSuggestion", "setInvalidHint"]) assert.ok(saveEffect.includes(`${setter}("")`));
  assert.match(saveEffect, /setTitle\(isTransfer \? "Chuyển tiền" : categories\.find/);
  assert.doesNotMatch(saveEffect, /setFromAccountId\(|setToAccountId\(|setCategoryId\(/);
  assert.match(form, /<MobileDateInput name="transaction_date" defaultValue=\{today\}/);
});

test("V4.6.15 keeps portal save button busy and prevents repeated submission while pending", () => {
  assert.match(form, /const \[state, formAction, pending\] = useActionState/);
  assert.match(form, /if \(pending \|\| submittingRef\.current\) \{ event\.preventDefault\(\); return; \}/);
  assert.match(form, /submittingRef\.current = true/);
  assert.match(form, /<fieldset disabled=\{pending\}/);
  assert.match(form, /<PendingSubmitButton form=\{formId\} busy=\{pending\}/);
  assert.match(read("components/pending-submit-button.tsx"), /const pending = formPending \|\| busy/);
  assert.match(saveEffect, /handledResult\.current === state/);
});

test("V4.6.15 shows success inside the visible modal footer while errors preserve the draft", () => {
  assert.match(form, /state\.saved && !pending && !invalidHint/);
  assert.match(form, /role="status" aria-live="polite"/);
  assert.match(form, /Đã lưu giao dịch\. Có thể nhập tiếp\./);
  assert.match(form, /createPortal\(saveActions, footerSlot\.element\)/);
  assert.match(form, /\{invalidHint \|\| state\.error\}/);
  assert.match(saveEffect, /if \(!state\.saved\) \{ submittedDraft\.current = null; submittingRef\.current = false; return; \}/);
});

test("V4.6.15 acknowledges two consecutive successful submissions exactly once and does not erase a failed draft", () => {
  // Execute the real effect body with controlled browser/state collaborators.
  const body = saveEffect.slice(0, saveEffect.lastIndexOf("  }, [state,"))
    .replace("querySelector<HTMLElement>", "querySelector");
  const draftRef = { current: { category_id: "food", title: "Cà phê" } };
  const handledResult = { current: null };
  const submittingRef = { current: true };
  const values = { from: "39000", to: "", notes: "first", selected: "x", title: "Cà phê" };
  let refreshes = 0;
  let remembered = 0;
  const run = new Function("state", "pending", "handledResult", "submittedDraft", "submittingRef", "readQuickEntry", "writeQuickEntry", "rememberSavedChoice", "setQuickState", "setFromAmount", "setToAmount", "setNotes", "setSelectedSuggestion", "setInvalidHint", "setAutoTitle", "setTitle", "userId", "type", "isTransfer", "categories", "window", "CustomEvent", "router", "document", body);
  const invoke = (state, pending = false) => run(state, pending, handledResult, draftRef, submittingRef,
    () => ({}), () => { remembered++; }, (_stored, submitted) => submitted, () => {},
    (v) => { values.from = v; }, (v) => { values.to = v; }, (v) => { values.notes = v; }, (v) => { values.selected = v; }, () => {}, () => {}, (v) => { values.title = v; },
    "user", "expense", false, [{ id: "food", name: "Ăn uống" }], { localStorage: { setItem() {} }, dispatchEvent() {} }, class {}, { refresh() { refreshes++; } }, { querySelector() { return null; } });
  const first = { saved: true, error: "" };
  invoke(first);
  assert.deepEqual(values, { from: "", to: "", notes: "", selected: "", title: "Ăn uống" });
  assert.equal(submittingRef.current, false);
  values.from = "25000";
  draftRef.current = { category_id: "food", title: "Ăn sáng" };
  submittingRef.current = true;
  invoke(first, true);
  invoke(first);
  assert.equal(values.from, "25000");
  assert.equal(refreshes, 1);
  invoke({ saved: false, error: "RPC failed" });
  assert.equal(values.from, "25000");
  assert.equal(submittingRef.current, false);
  draftRef.current = { category_id: "food", title: "Ăn sáng" };
  submittingRef.current = true;
  invoke({ saved: true, error: "" });
  assert.equal(values.from, "");
  assert.equal(refreshes, 2);
  assert.equal(remembered, 2);
});
