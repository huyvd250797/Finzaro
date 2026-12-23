import Link from "next/link";
import { ArrowDownLeft, ArrowUpRight, ChevronLeft, ChevronRight, CircleDollarSign, TrendingDown, TrendingUp } from "lucide-react";
import { ReportLedgerMode } from "@/components/report-ledger-mode";
import { ReportNavigation } from "@/components/report-navigation";
import { FinanceMetricCard } from "@/components/finance-metric-card";
import { TransactionCreatedTime } from "@/components/transaction-created-time";
import { currentYearMonth, validYear, yearBounds } from "@/features/reports/experience";
import { buildMonthlyOverview, overviewPage, validOverviewMonth } from "@/features/reports/monthly-overview";
import { currencyDigits, loadLedger, transactionEntry } from "@/features/transactions/data";
import { requireUser } from "@/lib/auth";
import { cn, formatMinorMoney } from "@/lib/utils";

const PAGE_SIZE = 30;
const one = (value: string | string[] | undefined) => Array.isArray(value) ? value[0] : value;
const buttonClass = "fin-secondary-btn inline-flex min-h-11 items-center justify-center gap-1 rounded-xl border border-[var(--border)] px-3 text-sm font-semibold";

export async function MonthlyCashflowPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  const { supabase, userId } = await requireUser();
  const { data: preference, error } = await supabase.from("user_preferences").select("currency_code, timezone").eq("id", userId).maybeSingle();
  if (error) throw error;
  const currency = (preference?.currency_code ?? "VND").toUpperCase();
  const now = currentYearMonth(preference?.timezone ?? "Asia/Ho_Chi_Minh");
  const year = validYear(one(params.year), now.year);
  const month = validOverviewMonth(one(params.month), year === now.year ? now.month : 1);
  const bounds = yearBounds(year);
  // Strict ledger loader: complete owner-scoped range or an error, never fake zero totals.
  const ledger = await loadLedger(supabase, userId, { fromDate: bounds.from, toDate: bounds.to, fetchAll: true });
  const digits = currencyDigits(ledger.currencies, currency);
  const { months, total, details } = buildMonthlyOverview(ledger.transactions, year, currency, month);
  const selected = months[month - 1];
  const { page, pages, offset } = overviewPage(one(params.page), details.length, PAGE_SIZE);
  const money = (amount: number) => formatMinorMoney(amount, currency, digits);
  const href = (y: number, m: number, p = 1) => `/reports/statements?view=monthly&year=${y}&month=${m}${p > 1 ? `&page=${p}` : ""}`;
  const netColor = (net: number) => net > 0 ? "text-[var(--fin-report-income)]" : net < 0 ? "text-[var(--fin-report-expense)]" : "text-[var(--foreground)]";
  return <div className="fin-page-shell mx-auto max-w-[1180px] px-3 py-4 sm:px-4 md:px-6 lg:px-8 lg:py-7">
    <header className="fin-report-header"><p className="fin-section-eyebrow">FINZARO / MONTHLY CASHFLOW</p><h1 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">Báo cáo tài chính</h1></header>
    <div className="mt-3"><ReportNavigation active="statements"/></div>
    <div className="mt-3"><ReportLedgerMode active="monthly"/></div>
    <section className="mt-4 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-3 sm:p-5" aria-labelledby="monthly-heading">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div><h2 id="monthly-heading" className="text-lg font-extrabold">Thu – chi theo tháng</h2><p className="mt-1 text-xs text-[var(--muted-foreground)]">12 tháng · {currency} · {total.count.toLocaleString("vi-VN")} giao dịch</p></div>
        <form action="/reports/statements" method="get" className="flex max-w-full flex-wrap items-center gap-2">
          <input type="hidden" name="view" value="monthly"/><input type="hidden" name="month" value={month}/>
          {year > 2000 && <Link href={href(year - 1, month)} prefetch={false} className={buttonClass} aria-label="Năm trước"><ChevronLeft className="size-4"/></Link>}
          <label htmlFor="monthly-year" className="sr-only">Chọn năm</label>
          <select key={year} id="monthly-year" name="year" defaultValue={year} className="min-h-11 rounded-xl border border-[var(--border)] bg-[var(--card)] px-2 text-sm font-bold text-[var(--foreground)]">
            {Array.from({ length: 201 }, (_, i) => 2200 - i).map(y => <option key={y} value={y}>{y}</option>)}
          </select>
          <button className={buttonClass} type="submit">Xem</button>
          {year < 2200 && <Link href={href(year + 1, month)} prefetch={false} className={buttonClass} aria-label="Năm sau"><ChevronRight className="size-4"/></Link>}
        </form>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">
        <FinanceMetricCard label="Tổng thu cả năm" value={money(total.income)} icon={TrendingUp} tone="income"/>
        <FinanceMetricCard label="Tổng chi cả năm" value={money(total.expense)} icon={TrendingDown} tone="expense"/>
        <FinanceMetricCard label="Dòng tiền ròng cả năm" value={money(total.net)} icon={CircleDollarSign} tone="net" className="col-span-2 sm:col-span-1"/>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-[var(--muted-foreground)]">Dòng tiền ròng = Thu − Chi. Chỉ tính thu/chi thông thường, kể cả lãi vay thực trả hoặc nhận đã ghi nhận; không tính chuyển tiền nội bộ, nạp/rút quỹ, số dư đầu kỳ và gốc công nợ. Không quy đổi ngoại tệ.</p>
    </section>
    <section className="mt-4 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)]" aria-label="Tổng hợp 12 tháng">
      <div className="hidden grid-cols-[1fr_1fr_1fr_1fr] gap-3 border-b border-[var(--border)] bg-[var(--muted)] px-4 py-3 text-xs font-bold text-[var(--muted-foreground)] sm:grid"><span>Tháng</span><span className="text-right">Thu nhập</span><span className="text-right">Chi tiêu</span><span className="text-right">Dòng tiền ròng</span></div>
      {months.map(row => <Link key={row.key} href={`${href(year, row.month)}#monthly-detail`} prefetch={false} aria-current={row.month === month ? "true" : undefined} className={cn("grid grid-cols-2 items-center gap-x-3 gap-y-2 border-b border-[var(--border)] px-3 py-3 text-sm last:border-b-0 hover:bg-[var(--muted)] focus-visible:outline-2 focus-visible:outline-[var(--primary)] sm:grid-cols-[1fr_1fr_1fr_1fr] sm:px-4", row.month === month && "bg-[var(--fin-accent-wash)]") }>
        <span className="col-span-2 flex items-center gap-2 font-bold sm:col-span-1"><span>Tháng {String(row.month).padStart(2,"0")}</span><span className="text-[10px] font-normal text-[var(--muted-foreground)]">{row.count} GD</span><ChevronRight className="ml-auto size-4 text-[var(--muted-foreground)] sm:ml-0"/></span>
        <span className="min-w-0 sm:text-right"><span className="block text-[10px] text-[var(--muted-foreground)] sm:hidden">Thu nhập</span><span className="break-words font-semibold tabular-nums text-[var(--fin-report-income)]">{money(row.income)}</span></span>
        <span className="min-w-0 text-right"><span className="block text-[10px] text-[var(--muted-foreground)] sm:hidden">Chi tiêu</span><span className="break-words font-semibold tabular-nums text-[var(--fin-report-expense)]">{money(row.expense)}</span></span>
        <span className="col-span-2 flex min-w-0 items-center justify-between gap-2 border-t border-[var(--border)] pt-2 sm:col-span-1 sm:block sm:border-0 sm:pt-0 sm:text-right"><span className="text-[10px] text-[var(--muted-foreground)] sm:hidden">Dòng tiền ròng</span><span className={cn("break-words text-right font-bold tabular-nums", netColor(row.net))}>{money(row.net)}</span></span>
      </Link>)}
    </section>
    <section id="monthly-detail" className="mt-4 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-3 sm:p-5" aria-labelledby="monthly-detail-heading">
      <div className="flex flex-wrap items-center justify-between gap-2"><h2 id="monthly-detail-heading" className="text-lg font-extrabold">Giao dịch tháng {month}/{year}</h2><span className="text-xs text-[var(--muted-foreground)]">{selected.count} giao dịch</span></div>
      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs font-semibold"><span className="text-[var(--fin-report-income)]">Thu: {money(selected.income)}</span><span className="text-[var(--fin-report-expense)]">Chi: {money(selected.expense)}</span><span className={netColor(selected.net)}>Ròng: {money(selected.net)}</span></div>
      {details.length === 0 ? <p className="mt-4 rounded-xl bg-[var(--muted)] p-4 text-sm text-[var(--muted-foreground)]">Không có giao dịch thu/chi phù hợp trong tháng này.</p> : <div className="mt-3 divide-y divide-[var(--border)]">
        {details.slice(offset, offset + PAGE_SIZE).map(({ transaction: tx, type, amount }) => {
          const income = type === "income";
          const Icon = income ? ArrowDownLeft : ArrowUpRight;
          return <article key={tx.id} className="py-3"><div className="flex items-start gap-2"><span className={cn("grid size-8 shrink-0 place-items-center rounded-xl bg-[var(--muted)]", income ? "text-[var(--fin-report-income)]" : "text-[var(--fin-report-expense)]")}><Icon className="size-4"/></span><div className="min-w-0 flex-1"><p className="break-words text-sm font-bold">{tx.title}</p><p className="mt-1 break-words text-xs text-[var(--muted-foreground)]">{tx.transaction_date.split("-").reverse().join("/")} · {tx.category?.name ?? tx.category_label ?? "Chưa phân loại"} · {transactionEntry(tx, type)?.account?.name ?? "Tài khoản"}</p>{tx.notes && <p className="mt-1 break-words text-xs text-[var(--muted-foreground)]">{tx.notes}</p>}</div><span className={cn("max-w-[44%] shrink-0 break-words text-right text-sm font-bold tabular-nums", income ? "text-[var(--fin-report-income)]" : "text-[var(--fin-report-expense)]")}>{income ? "+" : "−"}{money(amount)}</span></div><TransactionCreatedTime value={tx.created_at}/></article>;
        })}
      </div>}
      {pages > 1 && <nav aria-label="Phân trang giao dịch" className="mt-3 flex flex-wrap items-center justify-between gap-2"><div>{page > 1 && <Link href={`${href(year,month,page-1)}#monthly-detail`} prefetch={false} className={buttonClass}><ChevronLeft className="size-4"/> Trước</Link>}</div><span className="text-xs text-[var(--muted-foreground)]">Trang {page}/{pages}</span><div>{page < pages && <Link href={`${href(year,month,page+1)}#monthly-detail`} prefetch={false} className={buttonClass}>Sau <ChevronRight className="size-4"/></Link>}</div></nav>}
    </section>
  </div>;
}
