let hideTimer = null;

export function initOverlayScrollbar() {
  if (window.matchMedia("(hover: none), (pointer: coarse)").matches) return;
  if (document.querySelector(".overlay-scrollbar")) return;

  const bar = document.createElement("div");
  bar.className = "overlay-scrollbar";
  bar.setAttribute("aria-hidden", "true");

  const thumb = document.createElement("div");
  thumb.className = "overlay-scrollbar__thumb";
  bar.appendChild(thumb);
  document.body.appendChild(bar);
  bar.style.display = "none";

  const EDGE_TRIGGER_PX = 22;
  let dragging = false;
  let dragOffset = 0;
  let dragTrackTop = 0;
  let lastThumbHeight = 42;
  let lastTrackHeight = 0;
  let lastMaxScroll = 1;
  let dragClientY = 0;
  let dragRaf = 0;
  let pointerId = null;
  const scroller = document.scrollingElement || document.documentElement;
  let prevScrollBehavior = "";

  const show = () => {
    bar.classList.add("is-visible");
    if (dragging) return;
    if (hideTimer) clearTimeout(hideTimer);
    hideTimer = window.setTimeout(() => {
      bar.classList.remove("is-visible");
    }, 850);
  };

  const hideSoon = () => {
    if (dragging) return;
    if (hideTimer) clearTimeout(hideTimer);
    hideTimer = window.setTimeout(() => {
      bar.classList.remove("is-visible");
    }, 260);
  };

  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

  const update = () => {
    const doc = document.documentElement;
    const scrollTop = window.scrollY || doc.scrollTop || 0;
    const viewport = window.innerHeight;
    const total = doc.scrollHeight;
    const maxScroll = Math.max(1, total - viewport);
    const trackHeight = Math.max(0, window.innerHeight - 24);
    lastTrackHeight = trackHeight;
    lastMaxScroll = maxScroll;

    if (total <= viewport + 1) {
      bar.style.display = "none";
      bar.classList.remove("is-visible");
      return;
    }
    bar.style.display = "block";

    const thumbHeight = Math.max(42, (viewport / total) * trackHeight);
    lastThumbHeight = thumbHeight;
    const maxTop = Math.max(0, trackHeight - thumbHeight);
    const top = (scrollTop / maxScroll) * maxTop;

    thumb.style.height = `${thumbHeight}px`;
    thumb.style.transform = `translateY(${top}px)`;
  };

  const moveByClientY = (clientY) => {
    const maxTop = Math.max(0, lastTrackHeight - lastThumbHeight);
    const yInTrack = clientY - dragTrackTop - dragOffset;
    const nextTop = clamp(yInTrack, 0, maxTop);
    const scroll = (nextTop / (maxTop || 1)) * lastMaxScroll;
    thumb.style.transform = `translateY(${nextTop}px)`;
    scroller.scrollTop = scroll;
  };

  const flushDrag = () => {
    moveByClientY(dragClientY);
    dragRaf = 0;
  };

  const scheduleDrag = () => {
    if (!dragRaf) dragRaf = requestAnimationFrame(flushDrag);
  };

  let ticking = false;
  const onScroll = () => {
    if (dragging) return;
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      update();
      show();
      ticking = false;
    });
  };

  const onEdgeHoverMove = (event) => {
    if (window.innerWidth - event.clientX <= EDGE_TRIGGER_PX) {
      show();
    }
  };

  const onDragMove = (event) => {
    if (!dragging) return;
    dragClientY = event.clientY;
    scheduleDrag();
  };

  thumb.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;
    event.preventDefault();
    dragging = true;
    pointerId = event.pointerId;
    thumb.setPointerCapture(pointerId);
    bar.classList.add("is-visible", "is-dragging");
    const thumbRect = thumb.getBoundingClientRect();
    const barRect = bar.getBoundingClientRect();
    dragOffset = event.clientY - thumbRect.top;
    dragTrackTop = barRect.top;
    dragClientY = event.clientY;
    prevScrollBehavior = scroller.style.scrollBehavior;
    scroller.style.scrollBehavior = "auto";
    scheduleDrag();
    document.body.style.userSelect = "none";
    document.documentElement.style.userSelect = "none";
    document.addEventListener("pointermove", onDragMove, { passive: true });
  });

  const stopDragging = () => {
    if (!dragging) return;
    dragging = false;
    if (pointerId !== null) {
      try {
        thumb.releasePointerCapture(pointerId);
      } catch (_) {}
      pointerId = null;
    }
    if (dragRaf) {
      cancelAnimationFrame(dragRaf);
      dragRaf = 0;
    }
    bar.classList.remove("is-dragging");
    scroller.style.scrollBehavior = prevScrollBehavior;
    document.body.style.userSelect = "";
    document.documentElement.style.userSelect = "";
    document.removeEventListener("pointermove", onDragMove);
    hideSoon();
  };

  bar.addEventListener("mouseenter", show);
  bar.addEventListener("mouseleave", hideSoon);

  update();
  document.addEventListener("pointermove", onEdgeHoverMove, { passive: true });
  document.addEventListener("pointerup", stopDragging, { passive: true });
  document.addEventListener("pointercancel", stopDragging, { passive: true });
  window.addEventListener("resize", update);
  window.addEventListener("scroll", onScroll, { passive: true });
}
