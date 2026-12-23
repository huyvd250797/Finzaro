import type { TransactionView } from "@/features/transactions/data";
import { standardFlowValue } from "@/features/transactions/financial-flow";

export type MonthlyOverviewRow = { key: string; month: number; income: number; expense: number; net: number; count: number };
export type MonthlyDetailRow = { transaction: TransactionView; type: "income" | "expense"; amount: number };

/** One pass, using the same standard-flow definition as Dashboard and Reports.
 * Dates are ledger dates, not UTC creation timestamps. No implicit FX. */
export function buildMonthlyOverview(transactions: TransactionView[], year: number, currency: string, selectedMonth: number) {
  const months: MonthlyOverviewRow[] = Array.from({ length: 12 }, (_, index) => ({
    key: `${year}-${String(index + 1).padStart(2, "0")}`, month: index + 1, income: 0, expense: 0, net: 0, count: 0
  }));
  const byKey = new Map(months.map(row => [row.key, row]));
  const details: MonthlyDetailRow[] = [];
  for (const transaction of transactions) {
    const row = byKey.get(transaction.transaction_date.slice(0, 7));
    if (!row) continue;
    const income = standardFlowValue(transaction, currency, "income");
    const expense = standardFlowValue(transaction, currency, "expense");
    if (!income && !expense) continue;
    row.income += income;
    row.expense += expense;
    row.net = row.income - row.expense;
    row.count++;
    if (row.month === selectedMonth) details.push({ transaction, type: income ? "income" : "expense", amount: income || expense });
  }
  const total = months.reduce((sum, row) => ({ income: sum.income + row.income, expense: sum.expense + row.expense, count: sum.count + row.count }), { income: 0, expense: 0, count: 0 });
  details.sort((a, b) => b.transaction.transaction_date.localeCompare(a.transaction.transaction_date) || b.transaction.created_at.localeCompare(a.transaction.created_at) || b.transaction.id.localeCompare(a.transaction.id));
  return { months, total: { ...total, net: total.income - total.expense }, details };
}

export function validOverviewMonth(value: string | undefined, fallback: number) {
  const month = Number(value);
  return Number.isInteger(month) && month >= 1 && month <= 12 ? month : fallback;
}

export function overviewPage(value: string | undefined, count: number, pageSize: number) {
  const pages = Math.max(1, Math.ceil(count / pageSize));
  const requested = Number(value);
  const page = Number.isSafeInteger(requested) && requested >= 1 ? Math.min(requested, pages) : 1;
  return { page, pages, offset: (page - 1) * pageSize };
}
