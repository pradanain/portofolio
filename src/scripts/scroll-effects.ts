export function initScrollReveal() {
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

export function initExpandableLists() {
  const buttons = document.querySelectorAll<HTMLButtonElement>("[data-expand-button]");
  const isEn = document.documentElement.lang === "en";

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
            span.dataset.originalText || (isEn ? "Show all" : "Lihat selengkapnya");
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
        if (span) {
          span.textContent = span.dataset.expandedText || (isEn ? "Show less" : "Sembunyikan");
        }
      }
    });
  });
}

export function initScrollEffects() {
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

export function initCardSpotlight() {
  if (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !window.matchMedia("(hover: hover)").matches
  ) {
    return;
  }

  document.addEventListener(
    "pointermove",
    (event) => {
      if (event.target instanceof Element && event.target.closest("dialog")) {
        return;
      }

      const card =
        event.target instanceof Element
          ? event.target.closest<HTMLElement>(".interactive-card")
          : null;
      if (!card) return;

      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${event.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${event.clientY - rect.top}px`);
    },
    { passive: true }
  );
}
