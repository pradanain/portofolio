declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function initAnalytics() {
  const gaId = document.documentElement.dataset.gaId;
  if (!gaId) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag =
    window.gtag ||
    function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer?.push(arguments);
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
