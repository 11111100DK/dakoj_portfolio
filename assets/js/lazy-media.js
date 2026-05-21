/**
 * Defer off-screen media until near viewport (project cards, sliders).
 */

let cardObserver;

function getCardObserver() {
  if (cardObserver) return cardObserver;
  cardObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const bg = entry.target;
        const url = bg.dataset.bg;
        if (!url || bg.dataset.bgLoaded) return;
        bg.style.backgroundImage = `url('${url}')`;
        bg.dataset.bgLoaded = "1";
        cardObserver.unobserve(bg);
      });
    },
    { rootMargin: "160px 0px", threshold: 0.01 },
  );
  return cardObserver;
}

export function observeLazyCardBackgrounds(root = document) {
  const obs = getCardObserver();
  root.querySelectorAll(".project-card__bg[data-bg]:not([data-bg-loaded])").forEach((bg) => {
    obs.observe(bg);
  });
}
