/**
 * Classic (non-module) script — loads once per full page load.
 * Avoids stacked document listeners when main.js is re-evaluated in Cursor preview.
 */
(function () {
  if (window.__portfolioCardNavScriptLoaded) return;
  window.__portfolioCardNavScriptLoaded = true;

  window.portfolioNavigateProject = function portfolioNavigateProject(e) {
    const a = e.currentTarget;
    if (!(a instanceof HTMLAnchorElement)) return true;
    if (a.dataset.openNewTab !== "true") return true;
    if (e.button !== 0) return true;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return true;

    e.preventDefault();

    if (window.__portfolioCardOpening) return false;
    window.__portfolioCardOpening = true;

    const url = new URL(a.href, window.location.href).href;
    window.open(url, "_blank", "noopener,noreferrer");

    window.setTimeout(() => {
      window.__portfolioCardOpening = false;
    }, 1000);

    return false;
  };
})();
