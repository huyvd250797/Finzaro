# Finzaro V4.6.14 — Recent & Frequent Transaction Quick Picks

## Scope
- Independent horizontal rails on the quick transaction form: up to **3 most-used patterns** (repeated at least twice) and **10 recent unique entries** per transaction type (expense, income, transfer).
- Most-used patterns are counted by type, title, category and source/destination account, irrespective of paid amount. The latest real transaction supplies the prefill amount.
- Hide duplicates across the two rails. A recent row remains available even when no frequent pattern exists.
- Quick creation uses at most the latest 160 ledger transactions to produce suggestions, without unbounded scans or database migrations.
- Existing selection fills account, title, category, amount and notes, and never saves automatically.

## Deploy
1. Push the ZIP to the V4.6.13 repository with Zipverra. Do not enable delete-extra for a clean repo.
2. Redeploy on Vercel and run the existing strict `npm run check` quality gate.
3. On iPhone, open Quick Add for expense, income, and transfer; scroll each rail and verify one tap prefills without submitting.
4. No Supabase migration for V4.6.14.
