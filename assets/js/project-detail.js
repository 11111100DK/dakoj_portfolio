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

function initReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
  );

  document.querySelectorAll("[data-reveal], [data-reveal-stagger]").forEach((el) => {
    observer.observe(el);
  });
}

// =============================================
// LIGHTBOX
// =============================================

function initLightbox() {
  const lightbox = document.querySelector(".pd-lightbox");
  if (!lightbox) return;

  const lightboxImg = lightbox.querySelector(".pd-lightbox__img");
  const closeBtn = lightbox.querySelector(".pd-lightbox__close");

  function open(src, alt) {
    lightboxImg.src = src;
    lightboxImg.alt = alt || "";
    lightbox.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function close() {
    lightbox.classList.remove("is-open");
    document.body.style.overflow = "";
    setTimeout(() => {
      lightboxImg.src = "";
    }, 350);
  }

  document.querySelectorAll(".pd-image[data-lightbox]").forEach((wrap) => {
    const img = wrap.querySelector("img");
    if (!img) return;

    wrap.addEventListener("click", () => {
      open(img.src, img.alt);
    });
    wrap.setAttribute("role", "button");
    wrap.setAttribute("tabindex", "0");
    wrap.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") open(img.src, img.alt);
    });
  });

  closeBtn?.addEventListener("click", close);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) close();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox.classList.contains("is-open")) close();
  });
}

// =============================================
// PROGRESS NAV (sticky dots)
// =============================================

function initProgressNav() {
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
// INIT
// =============================================

document.addEventListener("DOMContentLoaded", () => {
  initProjectIntroFallback();
  initReveal();
  initProgressNav();
  initNextProject();
  initCounters();
});
