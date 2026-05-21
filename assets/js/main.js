import { loadIncludes } from "./components.js";
import { initIntroSplash } from "./intro.js";
import { loadCms, cmsToProjectLists } from "./cms-client.js";
import { applyHomeContent } from "./home-content.js";
import { initHeaderScroll, initReveal, initCounters, initBackToTop } from "./animations.js";
import { initSlider } from "./slider.js";
import { initProcessSection } from "./accordion.js";
import { initContactForm } from "./form.js";
import { initOverlayScrollbar } from "./overlay-scrollbar.js";
import { initImageProtect } from "./image-protect.js";
import { initImageLightbox } from "./image-lightbox.js";
import { observeLazyCardBackgrounds } from "./lazy-media.js";

const arrowIcon = `<svg class="btn__icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M11.7145 4.33553C11.4957 4.1207 11.1989 4 10.8895 4C10.5801 4 10.2834 4.1207 10.0646 4.33553C9.84578 4.55037 9.72286 4.84176 9.72286 5.14558C9.72286 5.44941 9.84578 5.7408 10.0646 5.95564L14.1834 10L10.065 14.0439C9.84621 14.2588 9.72286 14.5506 9.72286 14.8544C9.72286 15.1582 9.84578 15.4496 10.0646 15.6645C10.2834 15.8793 10.5801 16 10.8895 16C11.1989 16 11.4957 15.8793 11.7145 15.6645L16.6582 10.8101C17.1138 10.3627 17.1138 9.63733 16.6582 9.18995L11.7145 4.33553Z" fill="currentColor"/><path d="M4.16667 11.1456H15.8333C16.4777 11.1456 17 10.6327 17 10.0001C17 9.36737 16.4777 8.85447 15.8333 8.85447H4.16667C3.52233 8.85447 3 9.36737 3 10.0001C3 10.6327 3.52233 11.1456 4.16667 11.1456Z" fill="currentColor"/></svg>`;

function buildCard(project, variant) {
  const tags = (project.tags || []).map((t) => `<span class="project-card__tag">${t}</span>`).join("");
  const showMeta = variant !== "graphic";
  const tall = project.cardType === "tall" ? " project-card--tall" : "";
  const ctaLabel = project.ctaLabel || "View Case Study";
  const external = String(project.href || "").startsWith("http");
  const openInNewTab = external || variant === "ui" || variant === "graphic";
  const newTabAttr = openInNewTab ? ' data-open-new-tab="true"' : "";
  const cardClick = openInNewTab ? ' onclick="return window.portfolioNavigateProject(event)"' : "";
  return `
<a class="project-card project-card--${variant}${tall}" href="${project.href}"${newTabAttr}${cardClick} data-project-card>
  <div class="project-card__bg" data-bg="${project.image}"></div>
  <div class="project-card__overlay" aria-hidden="true"></div>
  <div class="project-card__content">
    <div>
      <h3 class="project-card__title">${project.title}</h3>
      ${showMeta ? `<div class="project-card__tags">${tags}</div>` : ""}
      ${showMeta ? `<p class="project-card__desc">${project.description || ""}</p>` : ""}
    </div>
    <span class="btn btn--sm btn--outline project-card__btn" aria-hidden="true">
      <span>${ctaLabel}</span>
      <span class="btn__icon-wrap">${arrowIcon}</span>
    </span>
  </div>
</a>`;
}

function appendProjectGroups(grid, visibleProjects, variant) {
  const wideProjects = visibleProjects.slice(0, 2).map((project) => ({
    ...project,
    cardType: "wide",
  }));
  const tallProjects = visibleProjects.slice(2).map((project) => ({
    ...project,
    cardType: "tall",
  }));

  if (wideProjects.length) {
    const wideGroup = document.createElement("div");
    wideGroup.className = "projects-section__group projects-section__group--wide";
    wideProjects.forEach((project) => {
      wideGroup.insertAdjacentHTML("beforeend", buildCard(project, variant));
    });
    grid.appendChild(wideGroup);
  }

  if (tallProjects.length) {
    const tallGroup = document.createElement("div");
    tallGroup.className = "projects-section__group projects-section__group--tall";
    tallProjects.forEach((project) => {
      tallGroup.insertAdjacentHTML("beforeend", buildCard(project, variant));
    });
    grid.appendChild(tallGroup);
  }
}

function appendTallOnlyGroup(grid, visibleProjects, variant) {
  if (!visibleProjects.length) return;

  const tallGroup = document.createElement("div");
  tallGroup.className = "projects-section__group projects-section__group--tall";
  visibleProjects.forEach((project) => {
    tallGroup.insertAdjacentHTML(
      "beforeend",
      buildCard({ ...project, cardType: "tall" }, variant),
    );
  });
  grid.appendChild(tallGroup);
}

function animateNewProjectCards(grid, startIndex) {
  const cards = grid.querySelectorAll("[data-project-card]");
  cards.forEach((card, index) => {
    if (index < startIndex) return;
    card.classList.add("project-card--load-reveal");
    card.style.setProperty("--load-reveal-order", String(index - startIndex));
    card.addEventListener(
      "animationend",
      () => {
        card.classList.remove("project-card--load-reveal");
        card.style.removeProperty("--load-reveal-order");
      },
      { once: true },
    );
  });
}

function renderProjectSection(sectionId, projects, variant) {
  const root = document.getElementById(sectionId);
  if (!root) return;

  const grid = root.querySelector("[data-project-grid]");
  const countEl = root.querySelector("[data-project-count]");
  const moreBtn = root.querySelector("[data-load-more]");
  if (!grid || !countEl || !moreBtn) return;

  const isTallOnlySection = variant === "graphic" || variant === "fe";
  const initial = isTallOnlySection ? 6 : 5;
  const step = 6;
  const total = projects.length;

  const render = (visible, animateFromIndex = 0) => {
    grid.innerHTML = "";
    const visibleProjects = projects.slice(0, visible);
    if (isTallOnlySection) {
      appendTallOnlyGroup(grid, visibleProjects, variant);
    } else {
      appendProjectGroups(grid, visibleProjects, variant);
    }
    animateNewProjectCards(grid, animateFromIndex);
    observeLazyCardBackgrounds(grid);

    const vis = Math.min(visible, total);
    countEl.textContent = `${String(vis).padStart(2, "0")} / ${String(total).padStart(2, "0")} Projects`;
    moreBtn.hidden = vis >= total;
  };

  let visible = Math.min(initial, total);
  render(visible);

  moreBtn.addEventListener("click", () => {
    const previousVisible = visible;
    visible = Math.min(total, visible + step);
    render(visible, previousVisible);
  });
}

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
    a.addEventListener("click", () => {
      closeMenu();
    });
  });
}

function initNavActiveState() {
  const navLinks = Array.from(document.querySelectorAll('.nav-menu__link[href^="#"]'));
  if (!navLinks.length) return;

  const sectionLinks = navLinks
    .map((link) => {
      const href = link.getAttribute("href");
      if (!href || href === "#") return null;
      const section = document.querySelector(href);
      if (!section) return null;
      return { link, section };
    })
    .filter(Boolean);

  if (!sectionLinks.length) return;

  const setActiveLink = (activeLink) => {
    navLinks.forEach((link) => {
      const isActive = link === activeLink;
      link.classList.toggle("is-active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  const getActiveByScroll = () => {
    const headerOffset = 180;
    const marker = window.scrollY + headerOffset;
    let current = sectionLinks[0];

    for (const item of sectionLinks) {
      if (item.section.offsetTop <= marker) {
        current = item;
      } else {
        break;
      }
    }

    return current.link;
  };

  let ticking = false;
  const updateFromScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      setActiveLink(getActiveByScroll());
      ticking = false;
    });
  };

  setActiveLink(getActiveByScroll());
  window.addEventListener("scroll", updateFromScroll, { passive: true });
  window.addEventListener("resize", updateFromScroll);

  navLinks.forEach((link) => {
    link.addEventListener("click", () => setActiveLink(link));
  });
}

async function boot() {
  if (window.__portfolioHomeBooted) return;
  window.__portfolioHomeBooted = true;

  initIntroSplash();
  initOverlayScrollbar();
  initImageProtect();
  await loadIncludes(document);

  const cms = await loadCms();
  if (cms.home) applyHomeContent(cms.home);
  const lists = cmsToProjectLists(cms);

  initHeaderScroll(document.querySelector(".site-header"));
  initReveal();
  initCounters();
  initBackToTop(document.querySelector(".back-to-top"));
  initNavActiveState();

  renderProjectSection("projects-ui", lists.uiUx, "ui");
  renderProjectSection("projects-graphic", lists.graphic, "graphic");
  renderProjectSection("projects-fe", lists.frontend, "fe");

  initSlider(document.querySelector(".design-slider"));
  initProcessSection(document.querySelector(".design-process"));
  initContactForm(document.getElementById("contact-form"));
  initImageLightbox(["#how-design img", ".design-slider__slide img", "#products img"]);

  await initMobileNav();

  document.querySelectorAll('.nav-menu a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      if (!id || id === "#") return;
      const t = document.querySelector(id);
      if (t) {
        e.preventDefault();
        t.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
}

boot();
