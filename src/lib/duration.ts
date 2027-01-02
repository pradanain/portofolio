import type { Lang } from "@/types/portfolio";

function parseYearMonth(value: string): { year: number; month: number } | null {
  const match = /^(\d{4})-(\d{2})$/.exec(value.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  if (month < 1 || month > 12) return null;
  return { year, month };
}

export function formatDuration(
  startDate: string,
  endDate: string | undefined,
  lang: Lang,
  now: Date = new Date()
): string {
  const start = parseYearMonth(startDate);
  if (!start) return "";

  const end = endDate
    ? parseYearMonth(endDate)
    : { year: now.getFullYear(), month: now.getMonth() + 1 };
  if (!end) return "";

  let totalMonths = (end.year - start.year) * 12 + (end.month - start.month);
  if (endDate) {
    totalMonths += 1;
  }
  if (totalMonths < 0) totalMonths = 0;

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  if (lang === "id") {
    const parts: string[] = [];
    if (years > 0) parts.push(`${years} tahun`);
    if (months > 0) parts.push(`${months} bulan`);
    return parts.length > 0 ? parts.join(" ") : "< 1 bulan";
  }

  const parts: string[] = [];
  if (years > 0) parts.push(`${years} ${years === 1 ? "yr" : "yrs"}`);
  if (months > 0) parts.push(`${months} ${months === 1 ? "mo" : "mos"}`);
  return parts.length > 0 ? parts.join(" ") : "< 1 mo";
}
