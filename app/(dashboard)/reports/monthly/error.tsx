"use client";
import { ReportNavigation } from "@/components/report-navigation";
export default function MonthlyError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <div className="fin-page-shell mx-auto max-w-[1180px] px-3 py-4 sm:px-4 md:px-6 lg:px-8"><h1 className="mb-3 text-2xl font-extrabold">Báo cáo tài chính</h1><ReportNavigation active="statements"/><div role="alert" className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--card)] p-4"><p className="text-sm font-semibold">Không tải được dữ liệu thu – chi chính xác. Vui lòng thử lại.</p><button type="button" onClick={reset} className="fin-secondary-btn mt-3 min-h-11 rounded-xl border border-[var(--border)] px-4 text-sm font-bold">Thử lại</button></div></div>;
}
