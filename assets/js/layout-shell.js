import { loadIncludes } from "./components.js";
import { initHeaderScroll, initBackToTop } from "./animations.js";
import { initIntroSplash } from "./intro.js";
import { initOverlayScrollbar } from "./overlay-scrollbar.js";
import { initImageProtect } from "./image-protect.js";
import { initImageLightbox } from "./image-lightbox.js";

async function initMobileNav() {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  const drawer = document.querySelector(".mobile-drawer");
  if (!toggle || !drawer) return;

  const panel = drawer.querySelector(".mobile-drawer__panel");
  const closeBtn = drawer.querySelector("[data-mobile-drawer-close]");

  const closeMenu = () => {
    toggle.setAttribute("aria-expanded", "false");
    drawer.classList.remove("is-open");
    header?.classList.remove("is-menu-open");
    document.body.style.overflow = "";
  };

  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    if (open) {
      closeMenu();
      return;
    }
    toggle.setAttribute("aria-expanded", "true");
    drawer.classList.add("is-open");
    header?.classList.add("is-menu-open");
    header?.classList.remove("is-hidden");
    document.body.style.overflow = "hidden";
  });

  drawer.addEventListener("click", (e) => {
    if (e.target === drawer) {
      closeMenu();
    }
  });

  closeBtn?.addEventListener("click", closeMenu);

  panel?.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", closeMenu);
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
