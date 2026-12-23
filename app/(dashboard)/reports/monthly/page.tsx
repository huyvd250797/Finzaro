import { redirect } from "next/navigation";

export default async function LegacyMonthlyPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const raw = await searchParams;
  const query = new URLSearchParams({ view: "monthly" });
  for (const key of ["year", "month", "page"]) {
    const value = raw[key];
    if (typeof value === "string") query.set(key, value);
  }
  redirect(`/reports/statements?${query}`);
}
