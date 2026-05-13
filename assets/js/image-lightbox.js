let isBound = false;

/** Handled elsewhere: project-detail masonry/pd-image, or card-showcase flip modal */
function isProjectDetailLightboxImage(img) {
  return !!img?.closest?.(
    ".pd-image[data-lightbox], .illustration-masonry__item[data-lightbox], [data-card-tile]"
  );
}

function createLightbox() {
  const existing = document.querySelector(".image-lightbox");
  if (existing) return existing;

  const lightbox = document.createElement("div");
  lightbox.className = "image-lightbox";
  lightbox.setAttribute("role", "dialog");
  lightbox.setAttribute("aria-modal", "true");
  lightbox.setAttribute("aria-label", "Image preview");
  lightbox.innerHTML = `
    <button class="image-lightbox__close" type="button" aria-label="Close image preview">
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
        <path d="M1 1l16 16M17 1L1 17" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      </svg>
    </button>
    <img class="image-lightbox__img" src="" alt="" />
  `;
  document.body.appendChild(lightbox);
  return lightbox;
}

export function initImageLightbox(targetSelectors = []) {
  if (isBound) return;
  const selectors = targetSelectors.filter(Boolean);
  if (!selectors.length) return;
  const selector = selectors.join(", ");

  const lightbox = createLightbox();
  const imgEl = lightbox.querySelector(".image-lightbox__img");
  const closeBtn = lightbox.querySelector(".image-lightbox__close");

  const open = (src, alt) => {
    if (!src) return;
    imgEl.src = src;
    imgEl.alt = alt || "";
    lightbox.classList.add("is-open");
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => lightbox.classList.add("is-active"));
  };

  const close = () => {
    lightbox.classList.remove("is-active");
    document.body.style.overflow = "";
    window.setTimeout(() => {
      lightbox.classList.remove("is-open");
      imgEl.src = "";
    }, 220);
  };

  document.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target.closest(selector) : null;
    if (!(target instanceof HTMLImageElement)) return;
    if (isProjectDetailLightboxImage(target)) return;
    open(target.currentSrc || target.src, target.alt);
  });

  document.addEventListener("keydown", (event) => {
    const target = event.target instanceof Element ? event.target.closest(selector) : null;
    if (!(target instanceof HTMLImageElement)) return;
    if (isProjectDetailLightboxImage(target)) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      open(target.currentSrc || target.src, target.alt);
    }
  });

  closeBtn.addEventListener("click", close);
  lightbox.addEventListener("click", (event) => {
    if (!lightbox.classList.contains("is-open")) return;
    const t = event.target;
    if (!(t instanceof Element)) return;
    if (t.closest("button, .image-lightbox__img")) return;
    close();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && lightbox.classList.contains("is-open")) close();
  });

  document.querySelectorAll(selector).forEach((img) => {
    if (!(img instanceof HTMLImageElement)) return;
    if (isProjectDetailLightboxImage(img)) return;
    img.setAttribute("tabindex", "0");
    img.setAttribute("role", "button");
    img.classList.add("image-lightbox-target");
  });

  isBound = true;
}
