const INTRO_MS = 1500;
const EXIT_MS = 480;
const INTRO_MARKUP = `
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

function finishIntro(el) {
  el.classList.add("is-out");
  document.body.classList.remove("intro-loading");

  const removeEl = () => {
    el.remove();
  };

  el.addEventListener("transitionend", removeEl, { once: true });
  window.setTimeout(removeEl, EXIT_MS + 80);
}

/**
 * Homepage splash: full progress bar (~1.5s) + logo pulse, then fade out.
 * Non-blocking for the rest of the app.
 */
export function initIntroSplash() {
  let el = document.getElementById("site-intro");
  if (!el) {
    el = document.createElement("div");
    el.id = "site-intro";
    el.className = "site-intro";
    el.setAttribute("role", "presentation");
    el.setAttribute("aria-hidden", "false");
    el.innerHTML = INTRO_MARKUP;
    document.body.prepend(el);
  }

  document.body.classList.add("intro-loading");

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fill = el.querySelector("[data-intro-fill]");
  const startTime = performance.now();
  let done = false;

  const onBarDone = () => {
    if (done) return;
    done = true;
    const elapsed = performance.now() - startTime;
    const wait = Math.max(0, INTRO_MS - elapsed);
    window.setTimeout(() => finishIntro(el), wait);
  };

  if (!reduceMotion && fill) {
    fill.addEventListener("animationend", onBarDone, { once: true });
    window.setTimeout(onBarDone, INTRO_MS + 200);
  } else {
    window.setTimeout(onBarDone, INTRO_MS);
  }
}
