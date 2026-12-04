const STORAGE_KEY = "theme";

const FILTER_BUTTON_BASE =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 ring-offset-background h-9 px-3.5";
const FILTER_BUTTON_ACTIVE = "bg-primary text-primary-foreground hover:bg-primary/90";
const FILTER_BUTTON_IDLE = "bg-secondary text-secondary-foreground hover:bg-secondary/80";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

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

function initTheme() {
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

function initAnalytics() {
  const gaId = document.documentElement.dataset.gaId;
  if (!gaId) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag =
    window.gtag ||
    function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };

  window.gtag("js", new Date());
  window.gtag("config", gaId);

  document.addEventListener("click", (event) => {
    const target =
      event.target instanceof Element ? event.target.closest("[data-ga-event]") : null;
    if (!target) return;

    const eventName = target.getAttribute("data-ga-event");
    if (!eventName || typeof window.gtag !== "function") return;

    const params: Record<string, string> = {};
    const channel = target.getAttribute("data-ga-channel");
    const location = target.getAttribute("data-ga-location");
    const projectName = target.getAttribute("data-ga-project");
    const type = target.getAttribute("data-ga-type");
    const fileName = target.getAttribute("data-ga-file");

    if (channel) params.channel = channel;
    if (location) params.location = location;
    if (projectName) params.project_name = projectName;
    if (type) params.type = type;
    if (fileName) params.file_name = fileName;

    if (target instanceof HTMLAnchorElement && target.href) {
      params.link_url = target.href;
    }

    window.gtag("event", eventName, params);
  });
}

function initNavbar() {
  const navbar = document.querySelector<HTMLElement>("[data-navbar]");
  if (!navbar || navbar.dataset.bound === "true") return;
  navbar.dataset.bound = "true";

  let sectionIds: string[] = [];
  try {
    sectionIds = JSON.parse(navbar.dataset.sectionIds || "[]");
  } catch {
    sectionIds = [];
  }

  const offset = Number(navbar.dataset.scrollOffset || "88");
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>("a[data-nav-link]"));

  function setActive(id: string) {
    links.forEach((link) => {
      const active = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("is-active", active);
      if (active) {
        link.setAttribute("aria-current", "page");
        link.setAttribute("data-active", "true");
      } else {
        link.removeAttribute("aria-current");
        link.removeAttribute("data-active");
      }
    });
  }

  const sections = sectionIds
    .map((id) => document.getElementById(id))
    .filter((section): section is HTMLElement => section instanceof HTMLElement);

  if (sections.length > 0) {
    setActive(sections[0].id);

    if ("IntersectionObserver" in window) {
      const visible = new Map<string, number>();
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              visible.set(entry.target.id, entry.boundingClientRect.top);
            } else {
              visible.delete(entry.target.id);
            }
          });

          if (!visible.size) return;
          const next = Array.from(visible.entries()).sort((a, b) => a[1] - b[1])[0];
          if (next) setActive(next[0]);
        },
        {
          rootMargin: `-${offset}px 0px -55% 0px`,
          threshold: [0, 0.2, 0.5, 1],
        }
      );

      sections.forEach((section) => observer.observe(section));
    }
  }

  const dialog = navbar.querySelector<HTMLDialogElement>("[data-mobile-nav]");
  const openButton = navbar.querySelector<HTMLButtonElement>("[data-mobile-nav-open]");

  if (!dialog || !openButton) return;

  openButton.addEventListener("click", () => {
    if (!dialog.open) dialog.showModal();
  });

  navbar.addEventListener("click", (event) => {
    const button =
      event.target instanceof Element
        ? event.target.closest("[data-mobile-nav-close], [data-mobile-nav-link]")
        : null;
    if (button && dialog.open) {
      dialog.close();
    }
  });

  dialog.addEventListener("click", (event) => {
    const panel = dialog.querySelector<HTMLElement>(".mobile-nav-panel");
    if (panel && event.target instanceof Node && !panel.contains(event.target)) {
      dialog.close();
    }
  });
}

function initServicesFilter() {
  const root = document.querySelector<HTMLElement>("[data-services-filter]");
  if (!root || root.dataset.bound === "true") return;
  root.dataset.bound = "true";

  const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-filter-button]"));
  const cards = Array.from(root.querySelectorAll<HTMLElement>("[data-service-card]"));
  const count = root.querySelector<HTMLElement>("[data-filter-count]");
  const countLabel = root.dataset.countLabel || (document.documentElement.lang === "en" ? "services" : "layanan");

  function applyFilter(value: string) {
    let visible = 0;

    cards.forEach((card) => {
      const match = value === "All" || card.dataset.category === value;
      card.hidden = !match;
      if (match) visible += 1;
    });

    buttons.forEach((button) => {
      const active = button.dataset.filterValue === value;
      button.setAttribute("aria-pressed", active ? "true" : "false");
      button.className = `${FILTER_BUTTON_BASE} ${active ? FILTER_BUTTON_ACTIVE : FILTER_BUTTON_IDLE}`;
    });

    if (count) {
      count.textContent = `${visible} ${countLabel}`;
    }
  }

  applyFilter(root.dataset.initialFilter || "All");

  root.addEventListener("click", (event) => {
    const button =
      event.target instanceof Element ? event.target.closest("[data-filter-button]") : null;
    if (!(button instanceof HTMLButtonElement)) return;
    applyFilter(button.dataset.filterValue || "All");
  });
}

function initProjectsFilter() {
  const root = document.querySelector<HTMLElement>("[data-projects-filter]");
  if (!root || root.dataset.bound === "true") return;
  root.dataset.bound = "true";

  const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-project-filter-btn]"));
  const items = Array.from(root.querySelectorAll<HTMLElement>("[data-project-item]"));
  const expandWrapper = root.querySelector<HTMLElement>("[data-projects-expand-wrapper]");
  const expandBtn = root.querySelector<HTMLButtonElement>('[data-expand-button="projects"]');

  function applyFilter(value: string) {
    const isAll = value === "All";
    const isExpanded = expandBtn?.dataset.expanded === "true";

    items.forEach((item) => {
      const category = item.dataset.projectCategory || "";
      const isExpandable = item.dataset.expandableItem === "true";

      if (isAll) {
        item.classList.toggle("hidden", isExpandable && !isExpanded);
      } else {
        item.classList.toggle("hidden", category !== value);
      }
    });

    if (expandWrapper) {
      expandWrapper.classList.toggle("hidden", !isAll);
    }

    buttons.forEach((button) => {
      const active = button.dataset.projectFilterBtn === value;
      button.setAttribute("aria-pressed", active ? "true" : "false");
      button.className = `${FILTER_BUTTON_BASE} ${active ? FILTER_BUTTON_ACTIVE : FILTER_BUTTON_IDLE}`;
    });
  }

  root.addEventListener("click", (event) => {
    const button =
      event.target instanceof Element ? event.target.closest("[data-project-filter-btn]") : null;
    if (!(button instanceof HTMLButtonElement)) return;
    applyFilter(button.dataset.projectFilterBtn || "All");
  });
}

function initRoleRotators() {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const rotators = document.querySelectorAll<HTMLElement>("[data-role-rotator]");

  rotators.forEach((rotator) => {
    if (rotator.dataset.bound === "true") return;
    const value = rotator.querySelector<HTMLElement>("[data-role-rotator-value]");
    if (!value) return;

    let roles: string[] = [];
    try {
      roles = JSON.parse(rotator.dataset.roles || "[]");
    } catch {
      roles = [];
    }

    if (!Array.isArray(roles) || roles.length <= 1) return;

    if (prefersReducedMotion) {
      value.textContent = roles.join(" · ");
      rotator.dataset.bound = "true";
      return;
    }

    let index = 0;
    let charIndex = roles[0].length;
    let isDeleting = true;
    let currentText = roles[0];

    value.style.borderRight = "2px solid currentColor";
    value.style.paddingRight = "4px";

    window.setInterval(() => {
      value.style.borderColor =
        value.style.borderColor === "transparent" ? "currentColor" : "transparent";
    }, 500);

    function typeWriter() {
      const fullText = roles[index];

      if (isDeleting) {
        currentText = fullText.substring(0, charIndex - 1);
        charIndex -= 1;
      } else {
        currentText = fullText.substring(0, charIndex + 1);
        charIndex += 1;
      }

      value!.textContent = currentText;

      let typeSpeed = isDeleting ? 40 : 80;

      if (!isDeleting && currentText === fullText) {
        typeSpeed = 2000;
        isDeleting = true;
      } else if (isDeleting && currentText === "") {
        isDeleting = false;
        index = (index + 1) % roles.length;
        typeSpeed = 300;
      }

      window.setTimeout(typeWriter, typeSpeed);
    }

    value.classList.remove("role-swap");
    window.setTimeout(typeWriter, 1800);
    rotator.dataset.bound = "true";
  });
}

function initScrollReveal() {
  const reveals = document.querySelectorAll<HTMLElement>(".reveal-on-scroll");
  if (!reveals.length || !("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("is-revealed"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      let delay = 0;
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          window.setTimeout(() => {
            entry.target.classList.add("is-revealed");
          }, delay);
          delay += 80;
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
  );

  reveals.forEach((el) => observer.observe(el));
}

function initExpandableLists() {
  const buttons = document.querySelectorAll<HTMLButtonElement>("[data-expand-button]");
  buttons.forEach((button) => {
    if (button.dataset.bound === "true") return;
    button.dataset.bound = "true";

    button.addEventListener("click", () => {
      const listId = button.dataset.expandButton;
      const list = document.querySelector<HTMLElement>(`[data-expandable-list="${listId}"]`);
      if (!list) return;

      const isExpanded = button.dataset.expanded === "true";
      const items = list.querySelectorAll<HTMLElement>('[data-expandable-item="true"]');
      const svg = button.querySelector("svg");
      const span = button.querySelector("span");

      if (isExpanded) {
        items.forEach((item) => item.classList.add("hidden"));
        button.dataset.expanded = "false";
        if (svg) svg.style.transform = "rotate(0deg)";
        if (span) {
          span.textContent =
            span.dataset.originalText ||
            (listId === "projects" ? "Lihat Semua Proyek" : "Lihat Selengkapnya");
        }

        const section = list.closest("section");
        if (section) {
          const offset = Number(
            document.querySelector<HTMLElement>("[data-navbar]")?.dataset.scrollOffset || "88"
          );
          window.scrollTo({ top: section.offsetTop - offset, behavior: "smooth" });
        }
      } else {
        items.forEach((item) => item.classList.remove("hidden"));
        button.dataset.expanded = "true";
        if (svg) svg.style.transform = "rotate(180deg)";
        if (span) span.textContent = span.dataset.expandedText || "Sembunyikan";
      }
    });
  });
}

function initScrollEffects() {
  const progressBar = document.getElementById("scroll-progress");
  const backToTop = document.getElementById("back-to-top");
  if (!progressBar && !backToTop) return;

  let ticking = false;

  function updateScroll() {
    if (progressBar) {
      const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const ratio = height > 0 ? Math.min(1, Math.max(0, winScroll / height)) : 0;
      progressBar.style.transform = `scaleX(${ratio})`;
    }

    if (backToTop) {
      const show = window.scrollY > 300;
      backToTop.classList.toggle("opacity-0", !show);
      backToTop.classList.toggle("translate-y-4", !show);
      backToTop.classList.toggle("pointer-events-none", !show);
      backToTop.classList.toggle("opacity-100", show);
      backToTop.classList.toggle("translate-y-0", show);
    }

    ticking = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScroll);
        ticking = true;
      }
    },
    { passive: true }
  );

  updateScroll();

  backToTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function initLangToggle() {
  const toggleBtn = document.getElementById("lang-toggle");
  const toggleText = document.getElementById("lang-text");
  if (!toggleBtn || !toggleText) return;

  const currentLang = document.documentElement.lang || "id";
  const isEn = currentLang === "en";

  toggleText.textContent = isEn ? "EN" : "ID";
  try {
    localStorage.setItem("lang", currentLang);
  } catch {
    // ignore
  }

  toggleBtn.addEventListener("click", () => {
    const currentPath = window.location.pathname;
    const hash = window.location.hash || "";
    let newPath: string;

    if (isEn) {
      newPath = currentPath.replace(/\/en(\/|$)/, "/");
      if (newPath === "") newPath = "/";
    } else {
      newPath = currentPath.endsWith("/") ? `${currentPath}en/` : `${currentPath}/en/`;
    }

    try {
      localStorage.setItem("lang", isEn ? "id" : "en");
    } catch {
      // ignore
    }
    window.location.href = `${newPath}${hash}`;
  });
}

function initCopyEmail() {
  const buttons = document.querySelectorAll<HTMLButtonElement>("[data-copy-email]");
  buttons.forEach((button) => {
    if (button.dataset.bound === "true") return;
    button.dataset.bound = "true";

    button.addEventListener("click", async () => {
      const email = button.dataset.copyEmail;
      if (!email) return;

      const labelEl = button.querySelector<HTMLElement>("[data-copy-label]");
      const originalText = labelEl?.dataset.originalText || labelEl?.textContent || "";
      const copiedText = labelEl?.dataset.copiedText || "Copied!";

      try {
        await navigator.clipboard.writeText(email);
        if (labelEl) labelEl.textContent = copiedText;
        button.setAttribute("data-copied", "true");
        window.setTimeout(() => {
          if (labelEl) labelEl.textContent = originalText;
          button.removeAttribute("data-copied");
        }, 2000);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  });
}

function start() {
  initTheme();
  initAnalytics();
  initNavbar();
  initServicesFilter();
  initProjectsFilter();
  initRoleRotators();
  initScrollReveal();
  initExpandableLists();
  initScrollEffects();
  initLangToggle();
  initCopyEmail();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", start, { once: true });
} else {
  start();
}
