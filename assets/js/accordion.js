/**
 * Design process: desktop accordion + mobile select sync + auto-rotate.
 */

export function initProcessSection(section) {
  if (!section) return () => {};

  const items = [...section.querySelectorAll(".process-accordion__item")];
  const triggers = [...section.querySelectorAll(".process-accordion__trigger")];
  const visual = section.querySelector(".process-visual img");
  const select = section.querySelector(".process-select");
  const customSelect = section.querySelector("[data-process-select-custom]");
  const customTrigger = customSelect?.querySelector(".process-select-custom__trigger");
  const customValue = customSelect?.querySelector(".process-select-custom__value");
  const customMenu = customSelect?.querySelector(".process-select-custom__menu");
  const mobileText = section.querySelector(".process-mobile-text");

  let active = 0;
  let rotateTimer;

  const images = items.map((item) => item.getAttribute("data-image") || "");

  const closeCustomMenu = () => {
    if (!customSelect || !customTrigger) return;
    customSelect.classList.remove("is-open");
    customTrigger.setAttribute("aria-expanded", "false");
  };

  const openCustomMenu = () => {
    if (!customSelect || !customTrigger) return;
    customSelect.classList.add("is-open");
    customTrigger.setAttribute("aria-expanded", "true");
  };

  const setActive = (i) => {
    active = i;
    items.forEach((item, idx) => {
      item.classList.toggle("is-active", idx === i);
    });
    if (visual && images[i]) {
      visual.src = images[i];
      visual.alt = triggers[i]?.textContent?.trim() || "";
    }
    if (select) select.value = String(i);
    if (customValue) {
      customValue.textContent = select?.options[i]?.textContent?.trim() || triggers[i]?.textContent?.trim() || "";
    }
    if (customMenu) {
      customMenu.querySelectorAll("[data-value]").forEach((item) => {
        item.classList.toggle("is-active", Number(item.getAttribute("data-value")) === i);
      });
    }
    if (mobileText) {
      const p = items[i]?.querySelector(".process-accordion__panel p");
      if (p) mobileText.textContent = p.textContent.trim();
    }
    triggers.forEach((tr, ti) => tr.setAttribute("aria-selected", String(ti === i)));
  };

  triggers.forEach((btn, i) => {
    btn.addEventListener("click", () => {
      setActive(i);
      armRotate();
    });
  });

  setActive(0);

  if (select && customMenu) {
    customMenu.innerHTML = "";
    [...select.options].forEach((option) => {
      const li = document.createElement("li");
      li.className = "process-select-custom__option";
      li.setAttribute("role", "option");
      li.setAttribute("data-value", option.value);
      li.textContent = option.textContent || "";
      li.addEventListener("click", () => {
        setActive(Number(option.value));
        closeCustomMenu();
        armRotate();
      });
      customMenu.appendChild(li);
    });
  }

  customTrigger?.addEventListener("click", () => {
    if (customSelect?.classList.contains("is-open")) {
      closeCustomMenu();
    } else {
      openCustomMenu();
    }
  });

  document.addEventListener("click", (event) => {
    if (!customSelect) return;
    if (!customSelect.contains(event.target)) {
      closeCustomMenu();
    }
  });

  select?.addEventListener("change", () => {
    setActive(Number(select.value));
    closeCustomMenu();
    armRotate();
  });

  const armRotate = () => {
    clearInterval(rotateTimer);
    rotateTimer = setInterval(() => {
      setActive((active + 1) % items.length);
    }, 6500);
  };

  armRotate();

  return () => clearInterval(rotateTimer);
}
