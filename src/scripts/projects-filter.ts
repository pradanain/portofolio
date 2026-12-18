export function initProjectsFilter() {
  const root = document.querySelector<HTMLElement>("[data-projects-filter]");
  if (!root || root.dataset.bound === "true") return;
  root.dataset.bound = "true";

  const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-project-filter-btn]"));
  const list = root.querySelector<HTMLElement>('[data-expandable-list="projects"]');
  const items = Array.from(root.querySelectorAll<HTMLElement>("[data-project-item]"));
  const expandWrapper = root.querySelector<HTMLElement>("[data-projects-expand-wrapper]");
  const expandBtn = root.querySelector<HTMLButtonElement>('[data-expand-button="projects"]');

  let currentCategory = "All";

  function applyVisibility() {
    const isAll = currentCategory === "All";
    const isExpanded = expandBtn?.dataset.expanded === "true";

    const currentItems = list
      ? Array.from(list.querySelectorAll<HTMLElement>("[data-project-item]"))
      : items;

    currentItems.forEach((item, idx) => {
      const category = item.dataset.projectCategory || "";
      const isExpandable = idx >= 4;
      item.dataset.expandableItem = isExpandable ? "true" : "false";

      if (isAll) {
        item.classList.toggle("hidden", isExpandable && !isExpanded);
      } else {
        item.classList.toggle("hidden", category !== currentCategory);
      }
    });

    if (expandWrapper) {
      expandWrapper.classList.toggle("hidden", !isAll);
    }
  }

  function applyFilter(value: string) {
    currentCategory = value;
    applyVisibility();

    buttons.forEach((button) => {
      const active = button.dataset.projectFilterBtn === value;
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  root.addEventListener("click", (event) => {
    const filterBtn =
      event.target instanceof Element ? event.target.closest("[data-project-filter-btn]") : null;
    if (filterBtn instanceof HTMLButtonElement) {
      applyFilter(filterBtn.dataset.projectFilterBtn || "All");
    }
  });
}
