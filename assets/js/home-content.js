/**
 * Apply data/cms.json home section to index.html DOM.
 */
export function applyHomeContent(home) {
  if (!home) return;

  const setHtml = (sel, html) => {
    const el = document.querySelector(sel);
    if (el && html != null) el.innerHTML = html;
  };
  const setText = (sel, text) => {
    const el = document.querySelector(sel);
    if (el && text != null) el.textContent = text;
  };

  if (home.hero) {
    const h = home.hero;
    const lines = document.querySelectorAll(".hero-stats__intro-title-line");
    if (lines[0] && h.introLine1Html != null) lines[0].innerHTML = h.introLine1Html;
    else if (lines[0] && h.introLine1) lines[0].textContent = h.introLine1;
    if (lines[1] && h.introLine2Html != null) lines[1].innerHTML = h.introLine2Html;
    else if (lines[1] && h.introLine2) lines[1].textContent = h.introLine2;
    setText(".hero-stats__intro-lead", h.introLead);
    const portrait = document.querySelector(".hero-stats__portrait img");
    if (portrait) {
      if (h.portrait) portrait.src = h.portrait;
      if (h.portraitAlt) portrait.alt = h.portraitAlt;
    }
    const ctas = document.querySelectorAll(".hero-stats__intro-actions a");
    if (h.ctaPrimary && ctas[0]) {
      ctas[0].href = h.ctaPrimary.href || "#projects-ui";
      const label = ctas[0].querySelector("span");
      if (label) label.textContent = h.ctaPrimary.label || "View My Project";
    }
    if (h.ctaSecondary && ctas[1]) {
      ctas[1].href = h.ctaSecondary.href || "#how-design";
      const label = ctas[1].querySelector("span");
      if (label) label.textContent = h.ctaSecondary.label || "View My Work";
    }
  }

  if (home.stats?.length) {
    const statEls = [
      document.querySelector(".hero-stats__card"),
      document.querySelector(".hero-stats__mini-stat"),
    ];
    home.stats.forEach((stat, i) => {
      const card = statEls[i];
      if (!card) return;
      const suf = stat.suffix ?? "";
      const numEl = card.querySelector(".hero-stats__stat-num");
      if (numEl) numEl.innerHTML = `<span data-counter="${stat.value ?? 0}">0</span>${suf}`;
      if (stat.labelHtml) {
        const label = card.querySelector(".hero-stats__stat-label");
        if (label) label.innerHTML = stat.labelHtml;
      }
    });
  }

  if (home.social?.length) {
    const links = document.querySelectorAll(".hero-stats__connect-social a");
    home.social.forEach((s, i) => {
      const a = links[i];
      if (!a) return;
      if (s.href) a.href = s.href;
      if (s.label) a.setAttribute("aria-label", s.label);
      if (s.href?.startsWith("http")) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      } else {
        a.removeAttribute("target");
        a.removeAttribute("rel");
      }
    });
  }

  if (home.connect) {
    const heads = document.querySelectorAll(".hero-stats__connect-headline");
    if (heads[0] && home.connect.headline1) heads[0].textContent = home.connect.headline1;
    if (heads[1] && home.connect.headline2) heads[1].textContent = home.connect.headline2;
  }

  if (home.bio) {
    const bioSpans = document.querySelectorAll(".hero-stats__bio-title span");
    if (bioSpans[0]) bioSpans[0].textContent = home.bio.titleLine1 || "";
    if (bioSpans[1]) bioSpans[1].textContent = home.bio.titleLine2 || "";
    setText(".hero-stats__bio-text", home.bio.text);
    const chips = document.querySelector(".hero-stats__bio-meta");
    if (chips && home.bio.chips) {
      chips.innerHTML = home.bio.chips
        .map((c) => `<span class="hero-stats__bio-chip">${c}</span>`)
        .join("");
    }
  }

  if (home.skills?.length) {
    const tags = document.querySelector(".hero-stats__skills-tags");
    if (tags) {
      tags.innerHTML = home.skills
        .map(
          (s, i) =>
            `<span class="hero-stats__skill-pill ${i === 0 ? "hero-stats__skill-pill--fill" : "hero-stats__skill-pill--outline"}">${s}</span>`,
        )
        .join("");
    }
  }

  if (home.education?.length) {
    const grid = document.querySelector(".hero-stats__edu-grid");
    if (grid) {
      grid.innerHTML = home.education
        .map(
          (e) => `
        <div class="hero-stats__edu-block">
          <span class="hero-stats__edu-badge">${e.badge || ""}</span>
          <p class="hero-stats__edu-school">${e.school || ""}</p>
          <p class="hero-stats__edu-sub">${e.sub || ""}</p>
          <p class="hero-stats__edu-dates">${e.dates || ""}</p>
        </div>`,
        )
        .join("");
    }
  }

  if (home.experiences?.length) {
    const list = document.querySelector(".hero-stats__exp-card-list");
    if (list) {
      list.innerHTML = home.experiences
        .map(
          (e) => `
        <div class="hero-stats__exp-item">
          <div>
            <p class="hero-stats__exp-item-role">${e.role || ""}</p>
            ${e.org ? `<p class="hero-stats__exp-item-org">${e.org}</p>` : ""}
            <p class="hero-stats__exp-item-dates">${e.dates || ""}</p>
            <p class="hero-stats__exp-item-body">${e.body || ""}</p>
          </div>
        </div>`,
        )
        .join("");
    }
  }

  if (home.quote) {
    const q = document.querySelector(".hero-stats__quote");
    if (q) q.textContent = `\u201C${home.quote}\u201D`;
  }

  const sections = home.projectSections || {};
  if (sections.ui) {
    setHtml("#projects-ui .section-title", sections.ui.titleHtml);
    setText("#projects-ui .section-lead", sections.ui.lead);
  }
  if (sections.graphic) {
    setHtml("#projects-graphic .section-title", sections.graphic.titleHtml);
    setText("#projects-graphic .section-lead", sections.graphic.lead);
    if (sections.graphic.bg) {
      document.getElementById("projects-graphic")?.style.setProperty("background", sections.graphic.bg);
    }
  }
  if (sections.fe) {
    setHtml("#projects-fe .section-title", sections.fe.titleHtml);
    setText("#projects-fe .section-lead", sections.fe.lead);
  }

  if (home.process) {
    setHtml("#how-design .section-title", home.process.titleHtml);
    setText("#how-design .section-lead", home.process.lead);
    const items = document.querySelectorAll(".process-accordion__item");
    (home.process.steps || []).forEach((step, i) => {
      const item = items[i];
      if (!item) return;
      if (step.image) item.setAttribute("data-image", step.image);
      const trigger = item.querySelector(".process-accordion__trigger");
      const body = item.querySelector(".process-accordion__panel p");
      if (trigger) {
        const icon = trigger.querySelector(".process-accordion__icon");
        trigger.textContent = "";
        trigger.append(document.createTextNode(step.title || ""));
        if (icon) trigger.append(icon);
        else {
          const span = document.createElement("span");
          span.className = "process-accordion__icon";
          span.setAttribute("aria-hidden", "true");
          span.textContent = "⌄";
          trigger.append(span);
        }
      }
      if (body) body.textContent = step.body || "";
    });
    const select = document.querySelector(".process-select");
    if (select) {
      select.innerHTML = (home.process.steps || [])
        .map((s, i) => `<option value="${i}">${s.title || ""}</option>`)
        .join("");
    }
    const menu = document.querySelector(".process-select-custom__menu");
    if (menu) {
      menu.innerHTML = (home.process.steps || [])
        .map(
          (s, i) =>
            `<button type="button" class="process-select-custom__option" role="option" data-value="${i}">${s.title || ""}</button>`,
        )
        .join("");
    }
    const mobileText = document.querySelector(".process-mobile-text");
    const firstStep = home.process.steps?.[0];
    if (mobileText && firstStep) mobileText.textContent = firstStep.body || "";
    const visual = document.querySelector(".process-visual img");
    if (visual && firstStep?.image) visual.src = firstStep.image;
  }

  if (home.designSystem) {
    setHtml("#design-system .section-title", home.designSystem.titleHtml);
    setText("#design-system .section-lead", home.designSystem.lead);
    const slides = document.querySelectorAll(".design-slider__slide img");
    (home.designSystem.slides || []).forEach((s, i) => {
      const img = slides[i];
      if (!img) return;
      if (s.src) img.src = s.src;
      if (s.alt != null) img.alt = s.alt;
    });
  }

  if (home.productShowcase) {
    setHtml("#products .section-title", home.productShowcase.titleHtml);
    setText("#products .section-lead", home.productShowcase.lead);
    const imgs = document.querySelectorAll("#products .product-showcase__cell img");
    (home.productShowcase.images || []).forEach((s, i) => {
      const img = imgs[i];
      if (!img) return;
      if (s.src) img.src = s.src;
      if (s.alt != null) img.alt = s.alt;
    });
  }

  if (home.contact) {
    const c = home.contact;
    setHtml("#contact .section-title", c.titleHtml);
    setText("#contact .section-lead", c.lead);
    const contactItems = document.querySelectorAll(".contact-section__item");
    if (contactItems[0] && c.location) {
      const val = contactItems[0].querySelector(".contact-section__value");
      if (val) val.textContent = c.location;
    }
    if (contactItems[1] && c.phone) {
      const val = contactItems[1].querySelector(".contact-section__value");
      if (val) {
        val.innerHTML = `<a href="${c.phoneHref || `tel:${c.phone}`}">${c.phone}</a>`;
      }
    }
    if (contactItems[2] && c.email) {
      const val = contactItems[2].querySelector(".contact-section__value");
      if (val) {
        val.innerHTML = `<a href="${c.emailHref || `mailto:${c.email}`}">${c.email}</a>`;
      }
    }
    if (c.socialTitle) {
      const st = document.querySelector(".contact-section__social-title");
      if (st) st.textContent = c.socialTitle;
    }
    const contactSocialLinks = document.querySelectorAll(".contact-section__social a");
    const socialItems = c.social?.length ? c.social : (home.social || []).filter((s) =>
      ["linkedin", "zalo", "facebook", "instagram"].includes(String(s?.icon || "").toLowerCase())
    );
    socialItems.slice(0, contactSocialLinks.length).forEach((s, i) => {
      const a = contactSocialLinks[i];
      if (!a || !s?.href) return;
      a.href = s.href;
      if (s.label) a.setAttribute("aria-label", s.label);
      if (s.href.startsWith("http")) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      } else {
        a.removeAttribute("target");
        a.removeAttribute("rel");
      }
    });

    const formCfg = c.form;
    if (formCfg) {
      setText(".contact-form__title", formCfg.title);
      const form = document.getElementById("contact-form");
      const applyField = (id, field) => {
        if (!field) return;
        const input = document.getElementById(id);
        if (!input) return;
        const label = form?.querySelector(`label[for="${id}"]`);
        if (field.label && label) label.textContent = field.label;
        if (field.placeholder) input.placeholder = field.placeholder;
      };
      applyField("contact-name", formCfg.name);
      applyField("contact-phone", formCfg.phone);
      applyField("contact-email", formCfg.email);
      applyField("contact-message", formCfg.message);
      const submitLabel = form?.querySelector('button[type="submit"] span');
      if (submitLabel && formCfg.submitLabel) submitLabel.textContent = formCfg.submitLabel;
    }
  }
}
