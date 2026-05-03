/**
 * Scroll-driven header visibility + reveal on viewport + stat counters.
 */

let lastY = 0;
let ticking = false;

export function initHeaderScroll(header) {
  if (!header) return;

  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      const delta = y - lastY;
      if (y < 80) {
        header.classList.remove("is-hidden");
      } else if (delta > 4) {
        header.classList.add("is-hidden");
      } else if (delta < -4) {
        header.classList.remove("is-hidden");
      }
      lastY = y;
      ticking = false;
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
}

export function initReveal() {
  const els = document.querySelectorAll("[data-reveal], [data-reveal-stagger]");
  if (!els.length) return;

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("is-visible");
        }
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
  );

  els.forEach((el) => io.observe(el));
}

function easeOutExpo(x) {
  return x === 1 ? 1 : 1 - Math.pow(2, -10 * x);
}

export function animateCount(el, target, duration = 1400) {
  const start = performance.now();
  const from = 0;

  const step = (now) => {
    const t = Math.min(1, (now - start) / duration);
    const val = Math.round(from + (target - from) * easeOutExpo(t));
    el.textContent = val.toLocaleString();
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

export function initCounters() {
  document.querySelectorAll("[data-counter]").forEach((el) => {
    const target = parseInt(el.getAttribute("data-counter"), 10);
    if (Number.isNaN(target)) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            animateCount(el, target);
            io.disconnect();
          }
        });
      },
      { threshold: 0.4 }
    );
    io.observe(el);
  });
}

export function initBackToTop(btn) {
  if (!btn) return;
  const toggle = () => {
    if (window.scrollY > 480) btn.classList.add("is-visible");
    else btn.classList.remove("is-visible");
  };
  window.addEventListener("scroll", toggle, { passive: true });
  toggle();
  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
