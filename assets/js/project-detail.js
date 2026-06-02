/**
 * project-detail.js
 * Handles scroll reveal, lightbox, progress nav, and section active tracking
 * for project detail pages — da'Koj Portfolio 2026
 */

function initProjectIntroFallback() {
  if (document.getElementById("site-intro")) return;

  const intro = document.createElement("div");
  intro.id = "site-intro";
  intro.className = "site-intro";
  intro.setAttribute("role", "presentation");
  intro.setAttribute("aria-hidden", "false");
  intro.innerHTML = `
    <div class="site-intro__inner">
      <div class="site-intro__logo">
        <svg xmlns="http://www.w3.org/2000/svg" width="75" height="36" viewBox="0 0 75 36" fill="none" aria-hidden="true">
          <path d="M38.7871 9C38.7871 4.02944 42.8165 0 47.7871 0C52.7577 0 56.7871 4.02944 56.7871 9V18H38.7871V9Z" fill="#3723E8"/>
          <path d="M56.7871 9C56.7871 4.02944 60.8165 0 65.7871 0C70.7577 0 74.7871 4.02944 74.7871 9C74.7871 13.9706 70.7577 18 65.7871 18H56.7871V9Z" fill="#3723E8"/>
          <path d="M56.7871 18H65.7871C70.7577 18 74.7871 22.0294 74.7871 27V36H65.7871C60.8165 36 56.7871 31.9706 56.7871 27V18Z" fill="#3723E8"/>
          <path d="M38.7871 18H56.7871V27C56.7871 31.9706 52.7577 36 47.7871 36C42.8165 36 38.7871 31.9706 38.7871 27V18Z" fill="#3723E8"/>
          <path d="M18 0C27.9411 0 36 8.05887 36 18C36 27.9411 27.9411 36 18 36H0V0H18ZM18 9C13.0294 9 9 13.0294 9 18C9 22.9706 13.0294 27 18 27H27V18C27 13.0294 22.9706 9 18 9Z" fill="#3723E8"/>
        </svg>
      </div>
      <div class="site-intro__track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" aria-label="Loading portfolio">
        <div class="site-intro__fill" data-intro-fill></div>
      </div>
    </div>
  `;

  document.body.classList.add("intro-loading");
  document.body.prepend(intro);

  window.setTimeout(() => {
    intro.classList.add("is-out");
    document.body.classList.remove("intro-loading");
    window.setTimeout(() => intro.remove(), 560);
  }, 1500);
}

// =============================================
// SCROLL REVEAL
// =============================================

function flushRevealInViewport() {
  const margin = 80;
  const vh = window.innerHeight;
  document.querySelectorAll("[data-reveal]:not(.is-visible), [data-reveal-stagger]:not(.is-visible)").forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.bottom <= margin || rect.top >= vh - margin) return;
    el.classList.add("is-visible");
  });
}

function usesLenientReveal(el) {
  return (
    el.id === "pd-gallery" ||
    el.classList.contains("pd-section") ||
    el.classList.contains("pd-hero") ||
    el.classList.contains("pd-next")
  );
}

function initReveal() {
  const rootMargin = "0px 0px -60px 0px";
  function makeRevealObserver(threshold) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold, rootMargin }
    );
    return observer;
  }

  // Tall sections (e.g. UI Design with many full-width images) rarely hit 12% intersection.
  const observerLenient = makeRevealObserver(0);
  const observerStandard = makeRevealObserver(0.12);

  document.querySelectorAll("[data-reveal], [data-reveal-stagger]").forEach((el) => {
    const obs = usesLenientReveal(el) ? observerLenient : observerStandard;
    obs.observe(el);
  });

  flushRevealInViewport();
  window.addEventListener("load", flushRevealInViewport, { once: true });
  window.addEventListener("resize", debounce(flushRevealInViewport, 150), { passive: true });

  document.querySelectorAll("main.pd-page img[loading='lazy']").forEach((img) => {
    if (img.complete) return;
    img.addEventListener("load", flushRevealInViewport, { once: true });
  });
}

// =============================================
// GRAPHIC GALLERY — progressive image load (first 12, then rest)
// =============================================

const GRAPHIC_PRIORITY_COUNT = 12;

function graphicImageSrc(img) {
  if (!img) return "";
  return img.currentSrc || img.src || img.dataset.src || "";
}

function waitGraphicImage(img, timeoutMs = 45000) {
  return new Promise((resolve) => {
    if (img.complete && img.naturalWidth > 0) {
      resolve();
      return;
    }
    const timer = window.setTimeout(resolve, timeoutMs);
    const done = () => {
      window.clearTimeout(timer);
      resolve();
    };
    img.addEventListener("load", done, { once: true });
    img.addEventListener("error", done, { once: true });
  });
}

function deferGraphicImage(img) {
  const src = img.getAttribute("src");
  if (!src || img.dataset.src) return;
  img.dataset.src = src;
  img.removeAttribute("src");
  img.loading = "lazy";
  img.classList.add("is-deferred");
}

function activateGraphicImage(img) {
  const src = img.dataset.src;
  if (!src) return Promise.resolve();
  img.src = src;
  img.removeAttribute("data-src");
  img.classList.remove("is-deferred");
  return waitGraphicImage(img);
}

function collectGraphicGalleryImages() {
  const main = document.querySelector("main.pd-page--graphic");
  if (!main) return [];
  return Array.from(main.querySelectorAll(".illustration-masonry img, .card-showcase img"));
}

function initGraphicProgressiveImageLoad() {
  const imgs = collectGraphicGalleryImages();
  if (!imgs.length) return;

  const priority = imgs.slice(0, GRAPHIC_PRIORITY_COUNT);
  const deferred = imgs.slice(GRAPHIC_PRIORITY_COUNT);

  deferred.forEach(deferGraphicImage);
  priority.forEach((img, i) => {
    img.loading = "eager";
    if (i < 4 && "fetchPriority" in img) img.fetchPriority = "high";
  });

  const DEFERRED_BATCH = 4;

  Promise.all(priority.map(waitGraphicImage)).then(async () => {
    for (let i = 0; i < deferred.length; i += DEFERRED_BATCH) {
      const batch = deferred.slice(i, i + DEFERRED_BATCH);
      await Promise.all(batch.map(activateGraphicImage));
    }
  });
}

// =============================================
// LIGHTBOX
// =============================================

function initLightbox() {
  const lightbox = document.querySelector(".pd-lightbox:not(.pd-lightbox--card)");
  if (!lightbox) return;

  const lightboxImg = lightbox.querySelector(".pd-lightbox__img");
  const closeBtn = lightbox.querySelector(".pd-lightbox__close");
  const isUiUxDetail = !!document.querySelector("main.pd-page:not(.pd-page--graphic)");
  const desktopZoomMq = window.matchMedia("(min-width: 768px)");

  function resetLightboxZoom() {
    lightbox.classList.remove("is-zoomed");
  }

  const masonryRoot = document.querySelector(".illustration-masonry");
  const galleryImgs = masonryRoot
    ? Array.from(masonryRoot.querySelectorAll(".illustration-masonry__item[data-lightbox] img")).filter(
        (el) => el instanceof HTMLImageElement
      )
    : [];

  let galleryMode = false;
  let galleryIndex = 0;

  const navSvgPrev = `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M15 18l-6-6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const navSvgNext = `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 18l6-6-6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  let prevBtn;
  let nextBtn;

  function setGalleryNavVisible(on) {
    if (!prevBtn || !nextBtn) return;
    prevBtn.hidden = !on;
    nextBtn.hidden = !on;
  }

  function applyGallerySlide() {
    const img = galleryImgs[galleryIndex];
    if (!img) return;
    resetLightboxZoom();
    lightboxImg.src = graphicImageSrc(img);
    lightboxImg.alt = img.alt || "";
  }

  function open(src, alt) {
    galleryMode = false;
    setGalleryNavVisible(false);
    resetLightboxZoom();
    lightboxImg.src = src;
    lightboxImg.alt = alt || "";
    lightbox.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function openGalleryAt(index) {
    galleryMode = true;
    galleryIndex = Math.max(0, Math.min(index, galleryImgs.length - 1));
    applyGallerySlide();
    setGalleryNavVisible(galleryImgs.length > 1);
    lightbox.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function close() {
    lightbox.classList.remove("is-open");
    resetLightboxZoom();
    document.body.style.overflow = "";
    galleryMode = false;
    setGalleryNavVisible(false);
    setTimeout(() => {
      lightboxImg.src = "";
    }, 350);
  }

  if (galleryImgs.length > 1) {
    prevBtn = document.createElement("button");
    prevBtn.type = "button";
    prevBtn.className = "pd-lightbox__nav pd-lightbox__prev";
    prevBtn.setAttribute("aria-label", "Previous image");
    prevBtn.innerHTML = navSvgPrev;

    nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = "pd-lightbox__nav pd-lightbox__next";
    nextBtn.setAttribute("aria-label", "Next image");
    nextBtn.innerHTML = navSvgNext;

    lightbox.appendChild(prevBtn);
    lightbox.appendChild(nextBtn);
    prevBtn.hidden = true;
    nextBtn.hidden = true;

    prevBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      galleryIndex = (galleryIndex - 1 + galleryImgs.length) % galleryImgs.length;
      applyGallerySlide();
    });
    nextBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      galleryIndex = (galleryIndex + 1) % galleryImgs.length;
      applyGallerySlide();
    });
  }

  document.querySelectorAll(".pd-image[data-lightbox]").forEach((wrap) => {
    const img = wrap.querySelector("img");
    if (!img) return;

    wrap.addEventListener("click", () => {
      open(graphicImageSrc(img), img.alt);
    });
    wrap.setAttribute("role", "button");
    wrap.setAttribute("tabindex", "0");
    wrap.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open(graphicImageSrc(img), img.alt);
      }
    });
  });

  galleryImgs.forEach((img, index) => {
    const wrap = img.closest(".illustration-masonry__item[data-lightbox]");
    if (!wrap) return;

    wrap.addEventListener("click", () => {
      openGalleryAt(index);
    });
    wrap.setAttribute("role", "button");
    wrap.setAttribute("tabindex", "0");
    wrap.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openGalleryAt(index);
      }
    });
  });

  if (isUiUxDetail && lightboxImg) {
    lightboxImg.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!lightbox.classList.contains("is-open") || !desktopZoomMq.matches) return;
      lightbox.classList.toggle("is-zoomed");
    });
  }

  closeBtn?.addEventListener("click", close);
  lightbox.addEventListener("click", (e) => {
    if (!lightbox.classList.contains("is-open")) return;
    const t = e.target;
    if (!(t instanceof Element)) return;
    // Clicks on full-width .pd-lightbox__cardflip-wrap (dark beside image) must close;
    // e.target === lightbox alone misses those. Keep modal open for img, nav, flip area.
    if (t.closest("button, .pd-lightbox__img, .pd-lightbox__cardflip")) return;
    close();
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("is-open")) return;
    if (e.key === "Escape") {
      if (lightbox.classList.contains("is-zoomed")) {
        resetLightboxZoom();
        return;
      }
      close();
      return;
    }
    if (galleryMode && galleryImgs.length > 1) {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        galleryIndex = (galleryIndex - 1 + galleryImgs.length) % galleryImgs.length;
        applyGallerySlide();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        galleryIndex = (galleryIndex + 1) % galleryImgs.length;
        applyGallerySlide();
      }
    }
  });
}

// =============================================
// PROGRESS NAV (sticky dots)
// =============================================

function initProgressNav() {
  if (document.querySelector("main.pd-page--graphic")) return;

  const nav = document.querySelector(".pd-progress");
  if (!nav) return;

  const sections = Array.from(document.querySelectorAll(".pd-section[id], .pd-hero[id]"));
  if (!sections.length) return;

  // Build dots
  nav.innerHTML = sections
    .map(
      (sec) =>
        `<button class="pd-progress__dot" data-target="${sec.id}" data-label="${sec.dataset.label || sec.id}" aria-label="Go to ${sec.dataset.label || sec.id}"></button>`
    )
    .join("");

  const dots = nav.querySelectorAll(".pd-progress__dot");

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const target = document.getElementById(dot.dataset.target);
      if (target) {
        target.classList.add("is-visible");
        target.querySelectorAll("[data-reveal], [data-reveal-stagger]").forEach((el) => {
          el.classList.add("is-visible");
        });
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  function updateActive() {
    const scrollY = window.scrollY + window.innerHeight * 0.35;
    let activeIndex = 0;

    sections.forEach((sec, i) => {
      if (sec.getBoundingClientRect().top + window.scrollY <= scrollY) {
        activeIndex = i;
      }
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle("is-active", i === activeIndex);
    });
  }

  let ticking = false;
  window.addEventListener("scroll", () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        updateActive();
        ticking = false;
      });
      ticking = true;
    }
  });

  updateActive();
}

// =============================================
// NEXT PROJECT BUTTON HOVER
// =============================================

function initNextProject() {
  const nextCard = document.querySelector(".pd-next");
  if (!nextCard) return;

  nextCard.addEventListener("mouseenter", () => {
    nextCard.style.setProperty("--glow", "1");
  });
  nextCard.addEventListener("mouseleave", () => {
    nextCard.style.setProperty("--glow", "0");
  });
}

// =============================================
// STAGGER REVEAL CHILDREN
// =============================================

function initStaggerReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll("[data-reveal-stagger]").forEach((el) => {
    observer.observe(el);
  });
}

// =============================================
// COUNTER ANIMATION
// =============================================

function initCounters() {
  const counters = document.querySelectorAll("[data-counter]");
  if (!counters.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseFloat(el.dataset.counter);
        const suffix = el.dataset.suffix || "";
        const prefix = el.dataset.prefix || "";
        const duration = 1400;
        const start = performance.now();

        function step(now) {
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const value = target * eased;
          el.textContent = prefix + (Number.isInteger(target) ? Math.round(value) : value.toFixed(1)) + suffix;
          if (progress < 1) requestAnimationFrame(step);
        }

        requestAnimationFrame(step);
        observer.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((el) => observer.observe(el));
}

// =============================================
// ILLUSTRATION MASONRY (shortest column — tight vertical packing)
// =============================================

function debounce(fn, ms) {
  let t;
  return (...args) => {
    window.clearTimeout(t);
    t = window.setTimeout(() => fn(...args), ms);
  };
}

function illustrationMasonryColumns() {
  const w = window.innerWidth;
  if (w <= 768) return 2;
  if (w <= 1100) return 3;
  return 4;
}

function illustrationMasonryGap() {
  const w = window.innerWidth;
  if (w <= 768) return 12;
  if (w <= 1100) return 14;
  return 16;
}

function layoutIllustrationMasonry() {
  const root = document.querySelector(".illustration-masonry");
  if (!root) return;

  const items = Array.from(root.querySelectorAll(".illustration-masonry__item"));
  if (!items.length) return;

  const n = illustrationMasonryColumns();
  const gap = illustrationMasonryGap();

  if (n === 1) {
    root.style.display = "flex";
    root.style.flexDirection = "column";
    root.style.gap = `${gap}px`;
    root.style.height = "";
    items.forEach((item) => {
      item.style.position = "relative";
      item.style.width = "100%";
      item.style.left = "";
      item.style.top = "";
    });
    return;
  }

  root.style.display = "block";
  root.style.flexDirection = "";
  root.style.gap = "";

  const width = root.clientWidth;
  const colW = (width - gap * (n - 1)) / n;
  const heights = new Array(n).fill(0);

  items.forEach((item) => {
    let minCol = 0;
    for (let c = 1; c < n; c += 1) {
      if (heights[c] < heights[minCol]) minCol = c;
    }
    const left = minCol * (colW + gap);
    const top = heights[minCol];
    item.style.position = "absolute";
    item.style.boxSizing = "border-box";
    item.style.width = `${colW}px`;
    item.style.left = `${left}px`;
    item.style.top = `${top}px`;
    heights[minCol] += item.offsetHeight + gap;
  });

  const totalH = Math.max(...heights, 0);
  root.style.height = `${Math.max(0, totalH - gap)}px`;
}

function initIllustrationMasonry() {
  const root = document.querySelector(".illustration-masonry");
  if (!root) return;

  const run = () => {
    layoutIllustrationMasonry();
  };
  const onImgChange = debounce(run, 80);

  Array.from(root.querySelectorAll("img")).forEach((img) => {
    img.addEventListener("load", onImgChange, { passive: true });
    img.addEventListener("error", onImgChange, { passive: true });
  });

  requestAnimationFrame(run);
  requestAnimationFrame(run);

  const onResize = debounce(run, 120);
  window.addEventListener("resize", onResize, { passive: true });
  if (typeof ResizeObserver !== "undefined") {
    const ro = new ResizeObserver(onResize);
    ro.observe(root);
  }
  if (document.fonts?.ready) {
    document.fonts.ready.then(() => requestAnimationFrame(run));
  }
}

// =============================================
// HERO CTA — hide when Live Product / Explore is off in CMS
// =============================================

function projectSlugFromPath() {
  const path = window.location.pathname.replace(/\/$/, "");
  const m = path.match(/\/projects\/([^/]+)$/);
  return m ? decodeURIComponent(m[1]) : null;
}

async function syncHeroExploreCta() {
  const hero = document.querySelector(".pd-hero");
  if (!hero) return;

  let hideCta = hero.hasAttribute("data-hide-explore-cta");
  const slug = projectSlugFromPath();

  if (!hideCta && slug) {
    try {
      const res = await fetch(new URL("../data/cms.json", window.location.href).href, { cache: "no-store" });
      if (res.ok) {
        const cms = await res.json();
        const card = (cms.projects?.uiUx || []).find((p) => p.slug === slug);
        if (card?.detail?.sectionVisibility?.explore === false) hideCta = true;
      }
    } catch {
      /* static host without cms.json */
    }
  }

  if (!hideCta) return;
  hero.setAttribute("data-hide-explore-cta", "");
  hero.querySelector(".pd-hero__cta")?.remove();
}

// =============================================
// INIT
// =============================================

document.addEventListener("DOMContentLoaded", () => {
  initGraphicProgressiveImageLoad();
  initProjectIntroFallback();
  void syncHeroExploreCta();
  initReveal();
  initProgressNav();
  initNextProject();
  initCounters();
  initLightbox();
  initIllustrationMasonry();
});
