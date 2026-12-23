"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { useSearchParams } from "next/navigation";

export function ReportLedgerMode({ active }: { active: "detail" | "monthly" }) {
  const search = useSearchParams();
  const href = (mode: string) => {
    const query = new URLSearchParams(search.toString());
    query.set("view", mode);
    return `/reports/statements?${query}`;
  };
  return <nav aria-label="Chế độ sổ báo cáo" className="grid grid-cols-2 gap-1 rounded-xl border border-[var(--border)] bg-[var(--card)] p-1">
    {([ ["detail", "Chi tiết giao dịch"], ["monthly", "Thu – chi theo tháng"] ] as const).map(([mode, label]) => <Link key={mode} href={href(mode)} prefetch={false} aria-current={active === mode ? "page" : undefined} className={cn("flex min-h-11 items-center justify-center rounded-lg px-2 text-center text-xs font-bold sm:text-sm", active === mode ? "bg-[var(--muted)] text-[var(--foreground)] shadow-sm" : "text-[var(--muted-foreground)]")}>{label}</Link>)}
  </nav>;
}
