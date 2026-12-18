import { HASH_MAP_EN_TO_ID, HASH_MAP_ID_TO_EN } from "@/config/navigation";

export function initNavbar() {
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

export function initLangToggle() {
  const toggleLink = document.getElementById("lang-toggle");
  if (!(toggleLink instanceof HTMLAnchorElement)) return;

  const currentLang = document.documentElement.lang || "id";
  const isEn = currentLang === "en";

  try {
    localStorage.setItem("lang", currentLang);
  } catch {
    // ignore
  }

  toggleLink.addEventListener("click", (event) => {
    try {
      localStorage.setItem("lang", isEn ? "id" : "en");
    } catch {
      // ignore
    }

    const hash = window.location.hash;
    if (!hash) return;

    const mappedHash = isEn
      ? HASH_MAP_EN_TO_ID[hash] || hash
      : HASH_MAP_ID_TO_EN[hash] || hash;

    event.preventDefault();
    const targetUrl = new URL(toggleLink.href, window.location.origin);
    targetUrl.hash = mappedHash;
    window.location.href = targetUrl.toString();
  });
}
