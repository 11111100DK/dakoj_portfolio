/**
 * Apply cms.home to a Document (browser or linkedom). Shared by home-content.js and index sync.
 */

const BADGE_TEACHER_ICON = `<svg class="hero-stats__badge-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
  <path opacity="0.4" d="M15.3167 10.7V14.8083C15.3167 15.8667 14.4917 17 13.5 17.3333L10.8417 18.2167C10.375 18.375 9.61667 18.375 9.15833 18.2167L6.5 17.3333C5.5 17 4.68333 15.8667 4.68333 14.8083L4.69167 10.7L8.375 13.1C9.275 13.6917 10.7583 13.6917 11.6583 13.1L15.3167 10.7Z" fill="#3723E8"/>
  <path d="M16.65 5.38336L11.6583 2.10836C10.7583 1.5167 9.275 1.5167 8.375 2.10836L3.35833 5.38336C1.75 6.42503 1.75 8.78336 3.35833 9.83336L4.69167 10.7L8.375 13.1C9.275 13.6917 10.7583 13.6917 11.6583 13.1L15.3167 10.7L16.4583 9.95003V12.5C16.4583 12.8417 16.7417 13.125 17.0833 13.125C17.425 13.125 17.7083 12.8417 17.7083 12.5V8.40003C18.0417 7.32503 17.7 6.07503 16.65 5.38336Z" fill="#3723E8"/>
</svg>`;

function renderBadge(label) {
  if (!label) return "";
  return `<span class="hero-stats__status-badge">${BADGE_TEACHER_ICON}${label}</span>`;
}

export function applyHomeContent(home, doc) {
  if (!home || !doc) return;

  const setHtml = (sel, html) => {
    const el = doc.querySelector(sel);
    if (el && html != null) el.innerHTML = html;
  };
  const setText = (sel, text) => {
    const el = doc.querySelector(sel);
    if (el && text != null) el.textContent = text;
  };

  if (home.hero) {
    const h = home.hero;
    const lines = doc.querySelectorAll(".hero-stats__intro-title-line");
    if (lines[0] && h.introLine1Html != null) lines[0].innerHTML = h.introLine1Html;
    else if (lines[0] && h.introLine1) lines[0].textContent = h.introLine1;
    if (lines[1] && h.introLine2Html != null) lines[1].innerHTML = h.introLine2Html;
    else if (lines[1] && h.introLine2) lines[1].textContent = h.introLine2;
    setText(".hero-stats__intro-lead", h.introLead);
    const portrait = doc.querySelector(".hero-stats__portrait img");
    if (portrait) {
      if (h.portrait) portrait.src = h.portrait;
      if (h.portraitAlt) portrait.alt = h.portraitAlt;
    }
    const ctas = doc.querySelectorAll(".hero-stats__intro-actions a");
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
      doc.querySelector(".hero-stats__card"),
      doc.querySelector(".hero-stats__mini-stat"),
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
    const links = doc.querySelectorAll(".hero-stats__connect-social a");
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
    const heads = doc.querySelectorAll(".hero-stats__connect-headline");
    if (heads[0] && home.connect.headline1) heads[0].textContent = home.connect.headline1;
    if (heads[1] && home.connect.headline2) heads[1].textContent = home.connect.headline2;
  }

  if (home.bio) {
    const bioSpans = doc.querySelectorAll(".hero-stats__bio-title span");
    if (bioSpans[0]) bioSpans[0].textContent = home.bio.titleLine1 || "";
    if (bioSpans[1]) bioSpans[1].textContent = home.bio.titleLine2 || "";
    setText(".hero-stats__bio-text", home.bio.text);
    const chips = doc.querySelector(".hero-stats__bio-meta");
    if (chips && home.bio.chips) {
      chips.innerHTML = home.bio.chips
        .map((c) => `<span class="hero-stats__bio-chip">${c}</span>`)
        .join("");
    }
  }

  if (home.skills?.length) {
    const tags = doc.querySelector(".hero-stats__skills-tags");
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
    const grid = doc.querySelector(".hero-stats__edu-grid");
    if (grid) {
      grid.innerHTML = home.education
        .map(
          (e) => `
        <div class="hero-stats__edu-block">
          ${renderBadge(e.badge)}
          <p class="hero-stats__edu-school">${e.school || ""}</p>
          <p class="hero-stats__edu-sub">${e.sub || ""}</p>
          <p class="hero-stats__edu-dates">${e.dates || ""}</p>
        </div>`,
        )
        .join("");
    }
  }

  if (home.experiences?.length) {
    const list = doc.querySelector(".hero-stats__exp-card-list");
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

  if (home.languages?.length) {
    const grid = doc.querySelector(".hero-stats__lang-grid");
    if (grid) {
      grid.innerHTML = home.languages
        .map((lang, i) => {
          const divider =
            i > 0
              ? `<div class="hero-stats__lang-divider" aria-hidden="true"></div>`
              : "";
          const badge = renderBadge(lang.badge);
          return `${divider}
        <div class="hero-stats__lang-item">
          <p class="hero-stats__lang-name">${lang.name || ""}</p>
          <p class="hero-stats__lang-level">${lang.level || ""}</p>
          ${badge}
        </div>`;
        })
        .join("");
    }
  }

  if (home.quote) {
    const q = doc.querySelector(".hero-stats__quote");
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
      doc.getElementById("projects-graphic")?.style.setProperty("background", sections.graphic.bg);
    }
  }
  if (sections.fe) {
    setHtml("#projects-fe .section-title", sections.fe.titleHtml);
    setText("#projects-fe .section-lead", sections.fe.lead);
  }

  if (home.process) {
    setHtml("#how-design .section-title", home.process.titleHtml);
    setText("#how-design .section-lead", home.process.lead);
    const items = doc.querySelectorAll(".process-accordion__item");
    (home.process.steps || []).forEach((step, i) => {
      const item = items[i];
      if (!item) return;
      if (step.image) item.setAttribute("data-image", step.image);
      const trigger = item.querySelector(".process-accordion__trigger");
      const body = item.querySelector(".process-accordion__panel p");
      if (trigger) {
        const icon = trigger.querySelector(".process-accordion__icon");
        trigger.textContent = "";
        trigger.append(doc.createTextNode(step.title || ""));
        if (icon) trigger.append(icon);
        else {
          const span = doc.createElement("span");
          span.className = "process-accordion__icon";
          span.setAttribute("aria-hidden", "true");
          span.textContent = "⌄";
          trigger.append(span);
        }
      }
      if (body) body.textContent = step.body || "";
    });
    const select = doc.querySelector(".process-select");
    if (select) {
      select.innerHTML = (home.process.steps || [])
        .map((s, i) => `<option value="${i}">${s.title || ""}</option>`)
        .join("");
    }
    const menu = doc.querySelector(".process-select-custom__menu");
    if (menu) {
      menu.innerHTML = (home.process.steps || [])
        .map(
          (s, i) =>
            `<button type="button" class="process-select-custom__option" role="option" data-value="${i}">${s.title || ""}</button>`,
        )
        .join("");
    }
    const mobileText = doc.querySelector(".process-mobile-text");
    const firstStep = home.process.steps?.[0];
    if (mobileText && firstStep) mobileText.textContent = firstStep.body || "";
    const visual = doc.querySelector(".process-visual img");
    if (visual && firstStep?.image) visual.src = firstStep.image;
  }

  if (home.designSystem) {
    setHtml("#design-system .section-title", home.designSystem.titleHtml);
    setText("#design-system .section-lead", home.designSystem.lead);
    const slides = doc.querySelectorAll(".design-slider__slide img");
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
    const imgs = doc.querySelectorAll("#products .product-showcase__cell img");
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
    const contactItems = doc.querySelectorAll(".contact-section__item");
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
      const st = doc.querySelector(".contact-section__social-title");
      if (st) st.textContent = c.socialTitle;
    }
    const contactSocialLinks = doc.querySelectorAll(".contact-section__social a");
    const socialItems = c.social?.length
      ? c.social
      : (home.social || []).filter((s) =>
          ["linkedin", "zalo", "facebook", "instagram"].includes(String(s?.icon || "").toLowerCase()),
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
      const form = doc.getElementById("contact-form");
      const applyField = (id, field) => {
        if (!field) return;
        const input = doc.getElementById(id);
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
