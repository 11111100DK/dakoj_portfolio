/**
 * Admin UI: full home page fields (hero → contact).
 */

function escapeHtml(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeAttr(s) {
  return escapeHtml(s).replace(/"/g, "&quot;");
}

function field(label, key, value = "", type = "text", rows, fieldName = "") {
  const df = fieldName ? ` data-field="${fieldName}"` : "";
  if (type === "textarea") {
    return `<label>${label}<textarea data-path="${key}"${df} rows="${rows || 3}">${escapeHtml(value)}</textarea></label>`;
  }
  return `<label>${label}<input data-path="${key}"${df} type="${type}" value="${escapeAttr(value)}" /></label>`;
}

function imageField(label, path, value = "") {
  return `<div class="field-row field-row--upload">
    <label>${label}<input data-path="${path}" value="${escapeAttr(value)}" /></label>
    <button type="button" class="btn btn--ghost btn-upload" data-upload-for="${path}">Upload</button>
  </div>`;
}

function getByPath(obj, path) {
  return path.split(".").reduce((o, k) => (o == null ? undefined : o[k]), obj);
}

function setByPath(obj, path, value) {
  const keys = path.split(".");
  let cur = obj;
  for (let i = 0; i < keys.length - 1; i++) {
    const k = keys[i];
    if (cur[k] == null || typeof cur[k] !== "object") cur[k] = Array.isArray(cur) && /^\d+$/.test(keys[i + 1]) ? [] : {};
    cur = cur[k];
  }
  cur[keys[keys.length - 1]] = value;
}

const SOCIAL_LABELS = ["Email", "LinkedIn", "Viber", "Zalo", "GitHub", "Facebook", "Instagram"];
const CONTACT_SOCIAL_LABELS = ["LinkedIn", "Zalo", "Facebook", "Instagram"];

function renderSocialRow(s, i) {
  return `<div class="admin-repeater__card" data-social-index="${i}">
    <strong>Mạng xã hội ${i + 1}</strong>
    ${field("Nhãn (aria-label)", `social.${i}.label`, s?.label || SOCIAL_LABELS[i] || "")}
    ${field("Link", `social.${i}.href`, s?.href || "")}
  </div>`;
}

function renderContactSocialRow(s, i) {
  return `<div class="admin-repeater__card" data-contact-social-index="${i}">
    <strong>${CONTACT_SOCIAL_LABELS[i] || `Social ${i + 1}`}</strong>
    ${field("Nhãn (aria-label)", `contact.social.${i}.label`, s?.label || CONTACT_SOCIAL_LABELS[i] || "")}
    ${field("Link", `contact.social.${i}.href`, s?.href || "")}
  </div>`;
}

function renderEduCard(e, i) {
  return `<div class="admin-repeater__card" data-edu-item data-index="${i}">
    <div class="admin-repeater__card-head">
      <strong>Học vấn #${i + 1}</strong>
      <button type="button" class="btn btn--danger btn--sm" data-remove-edu>Xóa</button>
    </div>
    ${field("Badge", `education.${i}.badge`, e?.badge || "", "text", 0, "badge")}
    ${field("Trường", `education.${i}.school`, e?.school || "", "text", 0, "school")}
    ${field("Ngành / khóa", `education.${i}.sub`, e?.sub || "", "text", 0, "sub")}
    ${field("Thời gian", `education.${i}.dates`, e?.dates || "", "text", 0, "dates")}
  </div>`;
}

function renderLanguageCard(lang, i) {
  return `<div class="admin-repeater__card" data-lang-item data-index="${i}">
    <div class="admin-repeater__card-head">
      <strong>Ngôn ngữ #${i + 1}</strong>
      <button type="button" class="btn btn--danger btn--sm" data-remove-lang>Xóa</button>
    </div>
    ${field("Ngôn ngữ", `languages.${i}.name`, lang?.name || "", "text", 0, "name")}
    ${field("Trình độ", `languages.${i}.level`, lang?.level || "", "text", 0, "level")}
    ${field("Badge (tuỳ chọn, vd. TOEIC 785)", `languages.${i}.badge`, lang?.badge || "", "text", 0, "badge")}
  </div>`;
}

function renderExpCard(e, i) {
  return `<div class="admin-repeater__card" data-exp-item data-index="${i}">
    <div class="admin-repeater__card-head">
      <strong>Kinh nghiệm #${i + 1}</strong>
      <button type="button" class="btn btn--danger btn--sm" data-remove-exp>Xóa</button>
    </div>
    ${field("Vai trò", `experiences.${i}.role`, e?.role || "", "text", 0, "role")}
    ${field("Công ty (tuỳ chọn)", `experiences.${i}.org`, e?.org || "", "text", 0, "org")}
    ${field("Thời gian", `experiences.${i}.dates`, e?.dates || "", "text", 0, "dates")}
    ${field("Mô tả", `experiences.${i}.body`, e?.body || "", "textarea", 4, "body")}
  </div>`;
}

function renderProcessStep(step, i) {
  const s = step || {};
  return `<div class="admin-repeater__card" data-process-step="${i}">
    <strong>Bước ${i + 1}</strong>
    ${field("Tiêu đề", `process.steps.${i}.title`, s.title || "")}
    ${field("Nội dung", `process.steps.${i}.body`, s.body || "", "textarea", 3)}
    ${imageField("Ảnh minh hoạ", `process.steps.${i}.image`, s.image || "")}
  </div>`;
}

function renderSlideCard(slide, i) {
  const s = slide || {};
  return `<div class="admin-repeater__card" data-slide-index="${i}">
    <strong>Slide ${i + 1}</strong>
    ${imageField("Ảnh", `designSystem.slides.${i}.src`, s.src || "")}
    ${field("Alt", `designSystem.slides.${i}.alt`, s.alt || "")}
  </div>`;
}

function renderProductImg(img, i, label) {
  const s = img || {};
  return `<div class="admin-repeater__card" data-product-img="${i}">
    <strong>${label}</strong>
    ${imageField("Ảnh", `productShowcase.images.${i}.src`, s.src || "")}
    ${field("Alt", `productShowcase.images.${i}.alt`, s.alt || "")}
  </div>`;
}

export function renderHomePanel(cms, panel) {
  const h = cms.home || {};
  const hero = h.hero || {};
  const bio = h.bio || {};
  const ps = h.projectSections || {};
  const proc = h.process || {};
  const ds = h.designSystem || {};
  const prod = h.productShowcase || {};
  const contact = h.contact || {};
  const contactSocial = contact.social || [];
  const contactForm = contact.form || {};
  const social = h.social || [];
  const education = h.education || [];
  const experiences = h.experiences || [];
  const languages = h.languages || [];
  const steps = proc.steps || [];
  const slides = ds.slides || [];
  const prodImgs = prod.images || [];

  while (social.length < 7) social.push({ label: SOCIAL_LABELS[social.length] || "", href: "#" });
  while (steps.length < 6) steps.push({ title: "", body: "", image: "assets/img/placeholders/process-1.svg" });
  while (slides.length < 5) slides.push({ src: "assets/img/placeholders/project.svg", alt: "" });
  while (prodImgs.length < 5) prodImgs.push({ src: "assets/img/placeholders/project.svg", alt: "" });
  while (contactSocial.length < 4) {
    contactSocial.push({ label: CONTACT_SOCIAL_LABELS[contactSocial.length] || "", href: "" });
  }

  panel.innerHTML = `
    <div class="admin-group">
      <h2>Hero — Giới thiệu</h2>
      ${field("Dòng 1 (HTML)", "hero.introLine1Html", hero.introLine1Html || hero.introLine1 || "")}
      ${field("Dòng 2 (HTML)", "hero.introLine2Html", hero.introLine2Html || hero.introLine2 || "")}
      ${field("Lead", "hero.introLead", hero.introLead || "", "textarea", 2)}
      ${imageField("Ảnh portrait", "hero.portrait", hero.portrait || "")}
      ${field("Alt portrait", "hero.portraitAlt", hero.portraitAlt || "")}
      ${field("CTA chính — chữ", "hero.ctaPrimary.label", hero.ctaPrimary?.label || "View My Project")}
      ${field("CTA chính — link", "hero.ctaPrimary.href", hero.ctaPrimary?.href || "#projects-ui")}
      ${field("CTA phụ — chữ", "hero.ctaSecondary.label", hero.ctaSecondary?.label || "View My Work")}
      ${field("CTA phụ — link", "hero.ctaSecondary.href", hero.ctaSecondary?.href || "#how-design")}
    </div>

    <div class="admin-group">
      <h2>Stats</h2>
      ${field("Stat trái — số", "stats.0.value", getByPath(h, "stats.0.value") ?? 2, "number")}
      ${field("Stat trái — suffix", "stats.0.suffix", getByPath(h, "stats.0.suffix") ?? "+")}
      ${field("Stat trái — nhãn HTML", "stats.0.labelHtml", getByPath(h, "stats.0.labelHtml") || "")}
      ${field("Stat phải — số", "stats.1.value", getByPath(h, "stats.1.value") ?? 12, "number")}
      ${field("Stat phải — suffix", "stats.1.suffix", getByPath(h, "stats.1.suffix") ?? "+")}
      ${field("Stat phải — nhãn HTML", "stats.1.labelHtml", getByPath(h, "stats.1.labelHtml") || "")}
    </div>

    <div class="admin-group">
      <h2>Connect — Mạng xã hội (hero)</h2>
      ${field("Headline 1", "connect.headline1", h.connect?.headline1 || "")}
      ${field("Headline 2", "connect.headline2", h.connect?.headline2 || "")}
      <div class="admin-repeater" data-repeater="social">
        ${social.slice(0, 7).map((s, i) => renderSocialRow(s, i)).join("")}
      </div>
    </div>

    <div class="admin-group">
      <h2>Bio</h2>
      ${field("Tiêu đề 1", "bio.titleLine1", bio.titleLine1 || "")}
      ${field("Tiêu đề 2", "bio.titleLine2", bio.titleLine2 || "")}
      ${field("Chips (phẩy)", "bio.chipsText", (bio.chips || []).join(", "))}
      ${field("Nội dung", "bio.text", bio.text || "", "textarea", 4)}
    </div>

    <div class="admin-group">
      <h2>Core Skills</h2>
      ${field("Mỗi dòng một skill", "skillsText", (h.skills || []).join("\n"), "textarea", 8)}
    </div>

    <div class="admin-group">
      <h2>Education</h2>
      <div data-edu-list>${education.map((e, i) => renderEduCard(e, i)).join("")}</div>
      <button type="button" class="btn btn--ghost" data-add-edu>+ Thêm học vấn</button>
    </div>

    <div class="admin-group">
      <h2>Experiences</h2>
      <div data-exp-list>${experiences.map((e, i) => renderExpCard(e, i)).join("")}</div>
      <button type="button" class="btn btn--ghost" data-add-exp>+ Thêm kinh nghiệm</button>
    </div>

    <div class="admin-group">
      <h2>Languages</h2>
      <div data-lang-list>${languages.map((lang, i) => renderLanguageCard(lang, i)).join("")}</div>
      <button type="button" class="btn btn--ghost" data-add-lang>+ Thêm ngôn ngữ</button>
      ${field("Quote", "quote", h.quote || "", "textarea", 2)}
    </div>

    <div class="admin-group">
      <h2>Tiêu đề sections — Projects</h2>
      ${field("UI/UX — title HTML", "projectSections.ui.titleHtml", ps.ui?.titleHtml || "", "textarea", 2)}
      ${field("UI/UX — lead", "projectSections.ui.lead", ps.ui?.lead || "")}
      ${field("Graphic — title HTML", "projectSections.graphic.titleHtml", ps.graphic?.titleHtml || "", "textarea", 2)}
      ${field("Graphic — lead", "projectSections.graphic.lead", ps.graphic?.lead || "")}
      ${field("Graphic — nền section", "projectSections.graphic.bg", ps.graphic?.bg || "#fafafa")}
      ${field("Frontend — title HTML", "projectSections.fe.titleHtml", ps.fe?.titleHtml || "", "textarea", 2)}
      ${field("Frontend — lead", "projectSections.fe.lead", ps.fe?.lead || "")}
    </div>

    <div class="admin-group">
      <h2>How I Design — Process</h2>
      ${field("Title HTML", "process.titleHtml", proc.titleHtml || "", "textarea", 2)}
      ${field("Lead", "process.lead", proc.lead || "", "textarea", 3)}
      <div class="admin-repeater">${steps.slice(0, 6).map((s, i) => renderProcessStep(s, i)).join("")}</div>
    </div>

    <div class="admin-group">
      <h2>Design System — Slider (5 ảnh)</h2>
      ${field("Title HTML", "designSystem.titleHtml", ds.titleHtml || "", "textarea", 2)}
      ${field("Lead", "designSystem.lead", ds.lead || "", "textarea", 3)}
      <div class="admin-repeater">${slides.slice(0, 5).map((s, i) => renderSlideCard(s, i)).join("")}</div>
    </div>

    <div class="admin-group">
      <h2>Products — Mosaic (5 ảnh)</h2>
      ${field("Title HTML", "productShowcase.titleHtml", prod.titleHtml || "", "textarea", 2)}
      ${field("Lead", "productShowcase.lead", prod.lead || "", "textarea", 2)}
      <div class="admin-repeater">
        ${renderProductImg(prodImgs[0], 0, "Ảnh lớn (trái)")}
        ${renderProductImg(prodImgs[1], 1, "Ảnh nhỏ 1")}
        ${renderProductImg(prodImgs[2], 2, "Ảnh nhỏ 2")}
        ${renderProductImg(prodImgs[3], 3, "Ảnh nhỏ 3")}
        ${renderProductImg(prodImgs[4], 4, "Ảnh nhỏ 4")}
      </div>
    </div>

    <div class="admin-group">
      <h2>Contact</h2>
      ${field("Title HTML", "contact.titleHtml", contact.titleHtml || "", "textarea", 2)}
      ${field("Lead", "contact.lead", contact.lead || "", "textarea", 3)}
      ${field("Địa điểm", "contact.location", contact.location || "Ho Chi Minh City, Vietnam")}
      ${field("Số điện thoại (hiển thị)", "contact.phone", contact.phone || "")}
      ${field("Link gọi (tel:…)", "contact.phoneHref", contact.phoneHref || "")}
      ${field("Email (hiển thị)", "contact.email", contact.email || "")}
      ${field("Link mail (mailto:…)", "contact.emailHref", contact.emailHref || "")}
      ${field("Tiêu đề social", "contact.socialTitle", contact.socialTitle || "Follow me on social")}
      <h3 class="admin-subhead">Social — Contact (4 icon)</h3>
      <div class="admin-repeater">
        ${contactSocial.slice(0, 4).map((s, i) => renderContactSocialRow(s, i)).join("")}
      </div>
      <h3 class="admin-subhead">Form — Get in touch</h3>
      ${field("Tiêu đề form", "contact.form.title", contactForm.title || "Get in touch")}
      ${field("Nút gửi", "contact.form.submitLabel", contactForm.submitLabel || "Start a Project")}
      ${field("Tên — nhãn", "contact.form.name.label", contactForm.name?.label || "Your Name")}
      ${field("Tên — placeholder", "contact.form.name.placeholder", contactForm.name?.placeholder || "Enter your full name")}
      ${field("SĐT — nhãn", "contact.form.phone.label", contactForm.phone?.label || "Your Number")}
      ${field("SĐT — placeholder", "contact.form.phone.placeholder", contactForm.phone?.placeholder || "Enter your phone number")}
      ${field("Email — nhãn", "contact.form.email.label", contactForm.email?.label || "Your Email")}
      ${field("Email — placeholder", "contact.form.email.placeholder", contactForm.email?.placeholder || "Enter your email address")}
      ${field("Tin nhắn — nhãn", "contact.form.message.label", contactForm.message?.label || "Your Message")}
      ${field("Tin nhắn — placeholder", "contact.form.message.placeholder", contactForm.message?.placeholder || "Tell me about your project, goals, or collaboration idea...")}
    </div>
  `;

  bindHomePanelEvents(panel, h);
}

function reindexCards(listEl, attr, renderFn, items) {
  listEl.innerHTML = items.map((item, i) => renderFn(item, i)).join("");
  bindRepeaterRemove(listEl, attr);
}

function bindRepeaterRemove(listEl, type) {
  const selector =
    type === "edu"
      ? "[data-remove-edu]"
      : type === "lang"
        ? "[data-remove-lang]"
        : "[data-remove-exp]";
  const itemSelector =
    type === "edu" ? "[data-edu-item]" : type === "lang" ? "[data-lang-item]" : "[data-exp-item]";
  listEl.querySelectorAll(selector).forEach((btn) => {
    btn.onclick = () => {
      btn.closest(itemSelector)?.remove();
    };
  });
}

function bindHomePanelEvents(panel, h) {
  panel.querySelectorAll(".btn-upload").forEach((btn) => {
    btn.addEventListener("click", () => {
      const path = btn.getAttribute("data-upload-for");
      const input = panel.querySelector(`input[data-path="${path}"]`);
      if (input) panel.dispatchEvent(new CustomEvent("home-upload", { detail: { input }, bubbles: true }));
    });
  });

  const eduList = panel.querySelector("[data-edu-list]");
  panel.querySelector("[data-add-edu]")?.addEventListener("click", () => {
    const items = collectEducationFromPanel(panel);
    items.push({ badge: "", school: "", sub: "", dates: "" });
    reindexCards(eduList, "edu", renderEduCard, items);
  });
  bindRepeaterRemove(eduList, "edu");

  const langList = panel.querySelector("[data-lang-list]");
  panel.querySelector("[data-add-lang]")?.addEventListener("click", () => {
    const items = collectLanguagesFromPanel(panel);
    items.push({ name: "", level: "", badge: "" });
    reindexCards(langList, "lang", renderLanguageCard, items);
  });
  bindRepeaterRemove(langList, "lang");

  const expList = panel.querySelector("[data-exp-list]");
  panel.querySelector("[data-add-exp]")?.addEventListener("click", () => {
    const items = collectExperiencesFromPanel(panel);
    items.push({ role: "", org: "", dates: "", body: "" });
    reindexCards(expList, "exp", renderExpCard, items);
  });
  bindRepeaterRemove(expList, "exp");
}

function collectEducationFromPanel(panel) {
  return [...panel.querySelectorAll("[data-edu-item]")].map((card) => ({
    badge: card.querySelector('[data-field="badge"]')?.value?.trim() || "",
    school: card.querySelector('[data-field="school"]')?.value?.trim() || "",
    sub: card.querySelector('[data-field="sub"]')?.value?.trim() || "",
    dates: card.querySelector('[data-field="dates"]')?.value?.trim() || "",
  }));
}

function collectExperiencesFromPanel(panel) {
  return [...panel.querySelectorAll("[data-exp-item]")].map((card) => ({
    role: card.querySelector('[data-field="role"]')?.value?.trim() || "",
    org: card.querySelector('[data-field="org"]')?.value?.trim() || "",
    dates: card.querySelector('[data-field="dates"]')?.value?.trim() || "",
    body: card.querySelector('[data-field="body"]')?.value?.trim() || "",
  }));
}

function collectLanguagesFromPanel(panel) {
  return [...panel.querySelectorAll("[data-lang-item]")].map((card) => ({
    name: card.querySelector('[data-field="name"]')?.value?.trim() || "",
    level: card.querySelector('[data-field="level"]')?.value?.trim() || "",
    badge: card.querySelector('[data-field="badge"]')?.value?.trim() || "",
  }));
}

export function collectHomePanel(cms, panel) {
  if (!cms.home) cms.home = {};

  panel.querySelectorAll("input[data-path], textarea[data-path]").forEach((el) => {
    const path = el.getAttribute("data-path");
    let val = el.value;
    if (el.type === "number") val = Number(val);
    if (typeof val === "string" && /\.(src|image|portrait)$/.test(path)) {
      val = val.trim().replace(/\\/g, "/");
    }
    setByPath(cms.home, path, val);
  });

  cms.home.education = collectEducationFromPanel(panel);
  cms.home.experiences = collectExperiencesFromPanel(panel);
  cms.home.languages = collectLanguagesFromPanel(panel).filter((l) => l.name || l.level);

  applyHomeExtras(cms);
}

export function applyHomeExtras(cms) {
  const h = cms.home;
  if (!h) return;

  const chipsText = getByPath(h, "bio.chipsText");
  if (typeof chipsText === "string") {
    h.bio = h.bio || {};
    h.bio.chips = chipsText.split(",").map((s) => s.trim()).filter(Boolean);
    delete h.bio.chipsText;
  }

  const skillsText = getByPath(h, "skillsText");
  if (typeof skillsText === "string") {
    h.skills = skillsText.split("\n").map((s) => s.trim()).filter(Boolean);
    delete h.skillsText;
  }

  if (!h.hero?.ctaPrimary?.label) {
    h.hero = h.hero || {};
    h.hero.ctaPrimary = h.hero.ctaPrimary || { label: "View My Project", href: "#projects-ui" };
  }

  if (h.process?.steps) {
    h.process.steps = h.process.steps.slice(0, 6);
  }
  if (h.designSystem?.slides) {
    h.designSystem.slides = h.designSystem.slides.slice(0, 5);
  }
  if (h.productShowcase?.images) {
    h.productShowcase.images = h.productShowcase.images.slice(0, 5);
  }
  if (h.contact?.social) {
    h.contact.social = h.contact.social.slice(0, 4);
  }
}
