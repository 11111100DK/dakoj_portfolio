import { loadIncludes } from "./components.js";
import { initHeaderScroll, initBackToTop } from "./animations.js";
import { initIntroSplash } from "./intro.js";
import { initOverlayScrollbar } from "./overlay-scrollbar.js";
import { initImageProtect } from "./image-protect.js";
import { initImageLightbox } from "./image-lightbox.js";

async function initMobileNav() {
  const toggle = document.querySelector(".nav-toggle");
  const drawer = document.querySelector(".mobile-drawer");
  if (!toggle || !drawer) return;

  const panel = drawer.querySelector(".mobile-drawer__panel");

  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    drawer.classList.toggle("is-open", !open);
    document.body.style.overflow = !open ? "hidden" : "";
  });

  drawer.addEventListener("click", (e) => {
    if (e.target === drawer) {
      toggle.setAttribute("aria-expanded", "false");
      drawer.classList.remove("is-open");
      document.body.style.overflow = "";
    }
  });

  panel?.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      drawer.classList.remove("is-open");
      document.body.style.overflow = "";
    });
  });
}

initIntroSplash();
initOverlayScrollbar();
initImageProtect();
await loadIncludes(document);
initHeaderScroll(document.querySelector(".site-header"));
initBackToTop(document.querySelector(".back-to-top"));
initImageLightbox([".pd-page img"]);
await initMobileNav();
