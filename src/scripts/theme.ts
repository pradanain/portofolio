const STORAGE_KEY = "theme";

function getStoredTheme(): "light" | "dark" | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored === "light" || stored === "dark" ? stored : null;
  } catch {
    return null;
  }
}

function applyTheme(theme: "light" | "dark", persist = true) {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.setAttribute("data-theme", theme);

  if (!persist) return;
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // ignore storage errors
  }
}

function syncThemeToggleLabels() {
  const dark = document.documentElement.classList.contains("dark");
  const isEn = document.documentElement.lang === "en";
  const label = dark
    ? isEn
      ? "Switch to light theme"
      : "Ganti ke tema terang"
    : isEn
      ? "Switch to dark theme"
      : "Ganti ke tema gelap";

  document.querySelectorAll<HTMLButtonElement>("[data-theme-toggle]").forEach((button) => {
    button.setAttribute("aria-label", label);
  });
}

export function initTheme() {
  syncThemeToggleLabels();

  document.addEventListener("click", (event) => {
    const button =
      event.target instanceof Element ? event.target.closest("[data-theme-toggle]") : null;
    if (!(button instanceof HTMLButtonElement)) return;

    const nextTheme = document.documentElement.classList.contains("dark") ? "light" : "dark";
    applyTheme(nextTheme, true);
    syncThemeToggleLabels();
  });

  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
  mediaQuery.addEventListener?.("change", (event) => {
    if (getStoredTheme()) return;
    applyTheme(event.matches ? "dark" : "light", false);
    syncThemeToggleLabels();
  });
}
