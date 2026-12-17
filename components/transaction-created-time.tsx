import { formatTransactionCreatedAt } from "@/lib/transaction-time";

export function TransactionCreatedTime({ value }: { value: string | null | undefined }) {
  const text = formatTransactionCreatedAt(value);
  return <div className="mt-1.5 text-right text-[10px] leading-4 text-[var(--muted-foreground)] tabular-nums" title="Thời điểm tạo giao dịch (giờ Việt Nam)">
    {text && value ? <time dateTime={value} aria-label={`Tạo lúc ${text}`}>{text}</time> : <span>Chưa có thời điểm tạo</span>}
  </div>;
}
