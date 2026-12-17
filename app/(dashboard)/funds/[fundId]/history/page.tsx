import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowDownLeft, ArrowLeft, ArrowUpRight, History } from "lucide-react";
import { requireUser } from "@/lib/auth";
import { formatMinorMoney } from "@/lib/utils";
import { familyFundMovement } from "@/features/accounts/family-fund-history";
import { TransactionCreatedTime } from "@/components/transaction-created-time";

export const dynamic = "force-dynamic";
export const metadata = { title: "Lịch sử nạp/rút quỹ" };
const PAGE_SIZE = 30;

export default async function FamilyFundHistoryPage({ params, searchParams }: {
  params: Promise<{ fundId: string }>;
  searchParams: Promise<{ page?: string }>;
}) {
  const { fundId } = await params;
  const query = await searchParams;
  if (!/^[a-f\d]{8}-[a-f\d]{4}-[a-f\d]{4}-[a-f\d]{4}-[a-f\d]{12}$/i.test(fundId)) notFound();
  const requestedPage = Number(query.page ?? "1");
  const page = Number.isSafeInteger(requestedPage) && requestedPage > 0 && requestedPage <= Math.floor(Number.MAX_SAFE_INTEGER / PAGE_SIZE) ? requestedPage : 1;
  const offset = (page - 1) * PAGE_SIZE;
  const { supabase, userId } = await requireUser();
  const fundResult = await supabase.from("accounts").select("id,name,current_balance_minor,opening_balance_minor,is_archived,currency_code")
    .eq("user_id", userId).eq("account_type", "family_savings").eq("id", fundId).maybeSingle();
  if (fundResult.error) return <div className="fin-page-shell mx-auto max-w-3xl p-4"><Link href="/funds" className="fin-secondary-btn">Về Quỹ gia đình</Link><p role="alert" className="mt-4 text-sm text-rose-500">Không thể tải thông tin quỹ. Vui lòng thử lại.</p></div>;
  if (!fundResult.data) notFound();
  const fund = fundResult.data;
  // The inner alias filters parent transactions by this fund; the unfiltered
  // second embedding retains both ledger legs, including the counterparty.
  const [history, accounts] = await Promise.all([
    supabase.from("transactions")
      .select("id,transaction_date,created_at,notes,fund_entry:transaction_entries!inner(account_id,entry_role),transaction_entries(account_id,entry_role,amount_minor,currency_code)")
      .eq("user_id", userId).eq("transaction_type", "transfer").eq("transaction_purpose", "transfer")
      .eq("fund_entry.account_id", fundId).in("fund_entry.entry_role", ["transfer_in", "transfer_out"])
      .order("transaction_date", { ascending: false }).order("created_at", { ascending: false }).order("id", { ascending: false })
      .range(offset, offset + PAGE_SIZE),
    supabase.from("accounts").select("id,name").eq("user_id", userId)
  ]);
  const accountNames = new Map((accounts.data ?? []).map(account => [account.id, account.name]));
  const rows = history.data ?? [];
  const path = `/funds/${fundId}/history`;
  return <div className="fin-page-shell mx-auto max-w-3xl min-w-0 px-3 py-5 sm:px-5 lg:py-8">
    <header className="mb-4 flex items-center gap-3">
      <Link href="/funds" aria-label="Về Quỹ gia đình" className="grid size-11 shrink-0 place-items-center rounded-xl border border-[var(--border)]"><ArrowLeft className="size-5"/></Link>
      <div className="min-w-0"><p className="text-xs font-bold text-[var(--primary)]">{fund.name}</p><h1 className="mt-1 text-xl font-black sm:text-2xl">Lịch sử nạp/rút quỹ</h1></div>
    </header>
    <section className="mb-4 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-4">
      <p className="text-xs text-[var(--muted-foreground)]">Số dư quỹ hiện tại {fund.is_archived ? "· Đã lưu trữ" : ""}</p>
      <p className="mt-1 break-words text-2xl font-black tabular-nums">{formatMinorMoney(fund.current_balance_minor, fund.currency_code, 0)}</p>
      {fund.opening_balance_minor > 0 && <p className="mt-2 text-xs text-[var(--muted-foreground)]">Số dư đầu kỳ: {formatMinorMoney(fund.opening_balance_minor, fund.currency_code, 0)} (không phải giao dịch nạp)</p>}
    </section>
    <section className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-4">
      <h2 className="flex items-center gap-2 text-sm font-black"><History className="size-4 text-[var(--primary)]"/> Giao dịch quỹ</h2>
      <p className="mt-1 text-xs text-[var(--muted-foreground)]">Sắp xếp theo ngày giao dịch mới nhất. Góc dưới bên phải là thời điểm tạo (giờ Việt Nam).</p>
      {history.error || accounts.error ? <p role="alert" className="mt-4 text-sm text-rose-500">Không thể tải lịch sử quỹ. Vui lòng thử lại.</p> : <>
        {rows.length === 0 && <p className="py-6 text-center text-sm text-[var(--muted-foreground)]">{page === 1 ? "Chưa có giao dịch nạp/rút quỹ." : "Không có giao dịch ở trang này."}</p>}
        <div className="mt-3 divide-y divide-[var(--border)]">
          {rows.slice(0, PAGE_SIZE).map(tx => {
            const movement = familyFundMovement(tx.transaction_entries ?? [], fundId);
            if (!movement) return <div key={tx.id} className="py-3"><p className="text-xs text-amber-500">Giao dịch cần đối soát dữ liệu chuyển khoản.</p><TransactionCreatedTime value={tx.created_at}/></div>;
            const deposit = movement.direction === "deposit";
            const color = deposit ? "text-emerald-500" : "text-rose-500";
            return <article key={tx.id} className="py-3">
              <div className="flex items-start gap-3">
                <div className={`grid size-10 shrink-0 place-items-center rounded-xl bg-[var(--muted)] ${color}`}>{deposit ? <ArrowDownLeft className="size-5"/> : <ArrowUpRight className="size-5"/>}</div>
                <div className="min-w-0 flex-1"><h3 className="text-sm font-bold">{deposit ? "Nạp quỹ" : "Rút quỹ"}</h3><p className="mt-0.5 break-words text-xs text-[var(--muted-foreground)]">{deposit ? "Từ" : "Về"} {accountNames.get(movement.counterpartyId) ?? "Tài khoản"}</p><p className="mt-0.5 text-xs text-[var(--muted-foreground)]">Ngày giao dịch: {tx.transaction_date.split("-").reverse().join("/")}</p></div>
                <p className={`shrink-0 whitespace-nowrap text-right text-xs font-black tabular-nums sm:text-sm ${color}`}>{deposit ? "+" : "−"}{formatMinorMoney(movement.amountMinor, movement.currencyCode, 0)}</p>
              </div>
              {tx.notes && <p className="mt-1 break-words pl-[52px] text-xs text-[var(--muted-foreground)]">{tx.notes}</p>}
              <TransactionCreatedTime value={tx.created_at}/>
            </article>;
          })}
        </div>
        {(page > 1 || rows.length > PAGE_SIZE) && <nav aria-label="Phân trang lịch sử quỹ" className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3">
          {page > 1 ? <Link href={`${path}?page=${page - 1}`} className="fin-secondary-btn text-xs">Trang trước</Link> : <span/>}
          <span className="text-xs text-[var(--muted-foreground)]">Trang {page}</span>
          {rows.length > PAGE_SIZE ? <Link href={`${path}?page=${page + 1}`} className="fin-secondary-btn text-xs">Trang sau</Link> : <span/>}
        </nav>}
      </>}
    </section>
  </div>;
}
