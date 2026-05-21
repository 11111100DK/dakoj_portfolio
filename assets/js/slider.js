/**
 * Infinite design-system slider with autoplay.
 */

export function initSlider(root) {
  if (!root) return () => {};
  const track = root.querySelector(".design-slider__track");
  const slides = [...root.querySelectorAll(".design-slider__slide")];
  const dots = [...root.querySelectorAll(".design-slider__dot")];
  const prev = root.querySelector('[data-slider="prev"]');
  const next = root.querySelector('[data-slider="next"]');

  if (!track || slides.length === 0) return () => {};

  let index = 0;
  let autoplay = true;
  let timer;

  const len = slides.length;

  const loadSlideImage = (i) => {
    const img = slides[i]?.querySelector("img");
    if (!img) return;
    const src = img.dataset.src;
    if (!src || img.src) return;
    img.src = src;
    img.removeAttribute("data-src");
  };

  slides.forEach((slide, i) => {
    const img = slide.querySelector("img");
    if (!img) return;
    const src = img.getAttribute("src");
    if (!src) return;
    if (i === 0) {
      img.loading = "eager";
      if ("fetchPriority" in img) img.fetchPriority = "high";
      return;
    }
    img.dataset.src = src;
    img.removeAttribute("src");
    img.loading = "lazy";
  });

  const go = (i) => {
    index = ((i % len) + len) % len;
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach((d, di) => d.classList.toggle("is-active", di === index));
    loadSlideImage(index);
    loadSlideImage((index + 1) % len);
  };

  const nextSlide = () => go(index + 1);
  const prevSlide = () => go(index - 1);

  const armTimer = () => {
    clearInterval(timer);
    if (!autoplay) return;
    timer = setInterval(nextSlide, 5000);
  };

  next?.addEventListener("click", () => {
    nextSlide();
    armTimer();
  });
  prev?.addEventListener("click", () => {
    prevSlide();
    armTimer();
  });

  dots.forEach((d, i) => {
    d.addEventListener("click", () => {
      go(i);
      armTimer();
    });
  });

  root.addEventListener("mouseenter", () => {
    autoplay = false;
    clearInterval(timer);
  });
  root.addEventListener("mouseleave", () => {
    autoplay = true;
    armTimer();
  });

  armTimer();
  go(0);
  loadSlideImage(1);

  return () => clearInterval(timer);
}
