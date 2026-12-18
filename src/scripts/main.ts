import { initAnalytics } from "./analytics";
import { initModals } from "./modal-gallery";
import { initLangToggle, initNavbar } from "./navbar";
import { initProfileTabs } from "./profile-tabs";
import { initProjectsFilter } from "./projects-filter";
import {
  initCardSpotlight,
  initExpandableLists,
  initScrollEffects,
  initScrollReveal,
} from "./scroll-effects";
import { initTheme } from "./theme";

function start() {
  initTheme();
  initAnalytics();
  initNavbar();
  initProjectsFilter();
  initProfileTabs();
  initScrollReveal();
  initExpandableLists();
  initScrollEffects();
  initLangToggle();
  initCardSpotlight();
  initModals();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", start, { once: true });
} else {
  start();
}
