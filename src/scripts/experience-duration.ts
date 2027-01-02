import { formatDuration } from "@/lib/duration";
import type { Lang } from "@/types/portfolio";

export function initExperienceDurations() {
  const nodes = document.querySelectorAll<HTMLElement>("[data-duration-start]");
  if (!nodes.length) return;

  const lang: Lang = document.documentElement.lang === "en" ? "en" : "id";
  const now = new Date();

  nodes.forEach((node) => {
    const start = node.dataset.durationStart;
    if (!start) return;
    const end = node.dataset.durationEnd || undefined;
    const text = formatDuration(start, end, lang, now);
    if (text) node.textContent = text;
  });
}
