/**
 * Card showcase: modal zoom, prev/next gallery, flip control (grid hover flip is CSS).
 */
(function initCardShowcase() {
  const root = document.querySelector(".card-showcase");
  const lb = document.querySelector(".pd-lightbox--card");
  if (!root || !lb) return;

  const tiles = Array.from(root.querySelectorAll("[data-card-tile]"));
  const flipRoot = lb.querySelector(".pd-lightbox__cardflip");
  const imgFront = lb.querySelector(".pd-lightbox__face--front .pd-lightbox__img");
  const imgBack = lb.querySelector(".pd-lightbox__face--back .pd-lightbox__img");
  const flipBtn = lb.querySelector(".pd-lightbox__flip-btn");
  const closeBtn = lb.querySelector(".pd-lightbox__close");
  const prevBtn = lb.querySelector(".pd-lightbox__prev.pd-lightbox__cardnav");
  const nextBtn = lb.querySelector(".pd-lightbox__next.pd-lightbox__cardnav");

  if (!flipRoot || !imgFront || !imgBack || !flipBtn || !closeBtn) return;

  let modalFlipped = false;
  let galleryIndex = 0;

  function tileData(index) {
    const tile = tiles[index];
    if (!tile) return null;
    const frontImg = tile.querySelector(".card-tile__face--front img");
    const backImg = tile.querySelector(".card-tile__face--back img");
    const cap = tile.querySelector(".card-tile__caption");
    if (!frontImg || !backImg) return null;
    return {
      front: frontImg.currentSrc || frontImg.src || frontImg.dataset.src || "",
      back: backImg.currentSrc || backImg.src || backImg.dataset.src || "",
      caption: cap ? cap.textContent.trim() : "",
    };
  }

  function setFlipA11y() {
    flipBtn.setAttribute("aria-label", modalFlipped ? "Xem mặt trước" : "Xem mặt sau");
  }

  function setNavVisible(on) {
    const show = on && prevBtn && nextBtn;
    if (prevBtn) prevBtn.hidden = !show;
    if (nextBtn) nextBtn.hidden = !show;
  }

  function applySlide() {
    const d = tileData(galleryIndex);
    if (!d) return;
    imgFront.src = d.front;
    imgBack.src = d.back;
    imgFront.alt = d.caption;
    imgBack.alt = d.caption ? `${d.caption} (mặt sau)` : "";
    modalFlipped = false;
    flipRoot.classList.remove("is-flipped");
    setFlipA11y();
  }

  function openModalAt(index) {
    galleryIndex = Math.max(0, Math.min(index, tiles.length - 1));
    applySlide();
    setNavVisible(tiles.length > 1);
    lb.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    lb.classList.remove("is-open");
    document.body.style.overflow = "";
    modalFlipped = false;
    flipRoot.classList.remove("is-flipped");
    setNavVisible(false);
    window.setTimeout(() => {
      imgFront.src = "";
      imgBack.src = "";
      imgFront.alt = "";
      imgBack.alt = "";
    }, 320);
  }

  prevBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    if (tiles.length < 2) return;
    galleryIndex = (galleryIndex - 1 + tiles.length) % tiles.length;
    applySlide();
  });

  nextBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    if (tiles.length < 2) return;
    galleryIndex = (galleryIndex + 1) % tiles.length;
    applySlide();
  });

  flipBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    modalFlipped = !modalFlipped;
    flipRoot.classList.toggle("is-flipped", modalFlipped);
    setFlipA11y();
  });

  closeBtn.addEventListener("click", closeModal);
  lb.addEventListener("click", (e) => {
    if (!lb.classList.contains("is-open")) return;
    const t = e.target;
    if (!(t instanceof Element)) return;
    if (t.closest("button, .pd-lightbox__img, .pd-lightbox__cardflip")) return;
    closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("is-open")) return;
    if (e.key === "Escape") {
      closeModal();
      return;
    }
    if (tiles.length > 1) {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        galleryIndex = (galleryIndex - 1 + tiles.length) % tiles.length;
        applySlide();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        galleryIndex = (galleryIndex + 1) % tiles.length;
        applySlide();
      }
    }
  });

  tiles.forEach((tile, index) => {
    const frontImg = tile.querySelector(".card-tile__face--front img");
    const backImg = tile.querySelector(".card-tile__face--back img");
    if (!frontImg || !backImg) return;

    tile.addEventListener("click", (e) => {
      e.preventDefault();
      openModalAt(index);
    });
    tile.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModalAt(index);
      }
    });
  });
})();
