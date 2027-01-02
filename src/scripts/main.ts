import { initAnalytics } from "./analytics";
import { initExperienceDurations } from "./experience-duration";
import { initModals } from "./modal-gallery";
import { initLangToggle, initNavbar } from "./navbar";
import { initProfileTabs } from "./profile-tabs";
import { initProjectsFilter } from "./projects-filter";
import {
  initExpandableLists,
  initScrollEffects,
  initScrollReveal,
} from "./scroll-effects";
import { initTheme } from "./theme";

function start() {
  initTheme();
  initAnalytics();
  initNavbar();
  initExperienceDurations();
  initProjectsFilter();
  initProfileTabs();
  initScrollReveal();
  initExpandableLists();
  initScrollEffects();
  initLangToggle();
  initModals();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", start, { once: true });
} else {
  start();
}
