export function initProfileTabs() {
  const tablist = document.getElementById("profile-tablist");
  if (!tablist || tablist.dataset.bound === "true") return;
  tablist.dataset.bound = "true";

  const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-profile-tab]"));
  const panels = Array.from(document.querySelectorAll<HTMLElement>("[data-profile-panel]"));

  function activateTab(target: string, focusButton = false) {
    buttons.forEach((b) => {
      const isActive = b.dataset.profileTab === target;
      b.setAttribute("aria-selected", isActive ? "true" : "false");
      b.tabIndex = isActive ? 0 : -1;
      b.classList.toggle("bg-primary", isActive);
      b.classList.toggle("text-primary-foreground", isActive);
      b.classList.toggle("shadow-sm", isActive);
      b.classList.toggle("text-muted-foreground", !isActive);
      b.classList.toggle("hover:bg-slate-200/80", !isActive);
      b.classList.toggle("dark:hover:bg-secondary/70", !isActive);
      b.classList.toggle("hover:text-foreground", !isActive);

      const countBadge = b.querySelector<HTMLElement>("[data-tab-count]");
      if (countBadge) {
        countBadge.classList.toggle("bg-primary-foreground/20", isActive);
        countBadge.classList.toggle("text-primary-foreground", isActive);
        countBadge.classList.toggle("bg-secondary", !isActive);
        countBadge.classList.toggle("text-muted-foreground", !isActive);
      }

      if (isActive && focusButton) {
        b.focus();
      }
    });

    panels.forEach((panel) => {
      if (panel.dataset.profilePanel === target) {
        panel.classList.remove("hidden");
        panel.style.opacity = "0";
        requestAnimationFrame(() => {
          panel.style.transition = "opacity 220ms ease";
          panel.style.opacity = "1";
        });
      } else {
        panel.classList.add("hidden");
        panel.style.opacity = "";
        panel.style.transition = "";
      }
    });
  }

  buttons.forEach((btn, idx) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.profileTab) activateTab(btn.dataset.profileTab);
    });

    btn.addEventListener("keydown", (event) => {
      let nextIdx: number | null = null;
      if (event.key === "ArrowRight") nextIdx = (idx + 1) % buttons.length;
      else if (event.key === "ArrowLeft") nextIdx = (idx - 1 + buttons.length) % buttons.length;
      else if (event.key === "Home") nextIdx = 0;
      else if (event.key === "End") nextIdx = buttons.length - 1;

      if (nextIdx !== null) {
        event.preventDefault();
        const nextTab = buttons[nextIdx]?.dataset.profileTab;
        if (nextTab) activateTab(nextTab, true);
      }
    });
  });
}
