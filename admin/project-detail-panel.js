const SECTION_KEYS = [
  "hero",
  "overview",
  "problem",
  "research",
  "sitemap",
  "userflow",
  "wireframes",
  "uidesign",
  "designsystem",
  "impact",
  "explore",
];

const SECTION_LABELS = {
  hero: "Hero",
  overview: "Overview",
  problem: "Problem & Goals",
  research: "Research",
  sitemap: "Information Architecture",
  userflow: "User Flow",
  wireframes: "Wireframes",
  uidesign: "UI Design",
  designsystem: "Design System",
  impact: "Impact",
  explore: "Explore Product",
};

function esc(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function lines(arr) {
  return (arr || []).join("\n");
}

function parseLines(text) {
  return String(text || "")
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
}

function fieldUploadRow(label, path, value = "") {
  return `<div class="field-row field-row--upload">
    <label>${label}<input data-path="${path}" value="${esc(value)}" /></label>
    <button type="button" class="btn btn--ghost btn-upload btn-path-upload" data-upload-for="${path}">Upload</button>
  </div>`;
}

function imageListHtml(key, images) {
  const rows = (images || []).map(
    (img, i) => `
    <div class="detail-img-row" data-img-key="${key}" data-img-i="${i}">
      <label>Ảnh ${i + 1} <input type="text" data-field="src" value="${esc(img.src)}" /></label>
      <label>Alt <input type="text" data-field="alt" value="${esc(img.alt)}" /></label>
      <button type="button" class="btn btn--ghost btn-detail-upload" data-upload-key="${key}" data-upload-i="${i}">Upload</button>
      <button type="button" class="btn btn--danger btn-img-remove">Xóa</button>
    </div>`
  );
  return `<div class="detail-images" data-images-key="${key}">${rows.join("")}
    <button type="button" class="btn btn--ghost btn-img-add" data-img-key="${key}">+ Thêm ảnh</button></div>`;
}

function painRows(pains) {
  return (pains || []).map(
    (p, i) => `
    <fieldset class="detail-sub" data-pain-i="${i}">
      <legend>Pain #${p.n ?? i + 1}</legend>
      <label>Tiêu đề <input data-pain-field="title" value="${esc(p.title)}" /></label>
      <label>Mô tả <textarea data-pain-field="desc" rows="2">${esc(p.desc)}</textarea></label>
      <label>Triệu chứng (mỗi dòng) <textarea data-pain-field="symptoms" rows="2">${lines(p.symptoms)}</textarea></label>
    </fieldset>`
  );
}

function insightRows(items) {
  return (items || []).map(
    (x, i) => `
    <fieldset class="detail-sub" data-insight-i="${i}">
      <legend>${esc(x.label || `Insight ${i + 1}`)}</legend>
      <label>Nhãn <input data-insight-field="label" value="${esc(x.label)}" /></label>
      <label>Nội dung <textarea data-insight-field="body" rows="2">${esc(x.body)}</textarea></label>
    </fieldset>`
  );
}

export function renderDetailForm(detail, card = {}) {
  const d = detail;
  const vis = d.sectionVisibility || {};
  const sectionToggles = SECTION_KEYS.map(
    (k) =>
      `<label class="field-check detail-vis"><input type="checkbox" data-vis="${k}" ${vis[k] !== false ? "checked" : ""} /> Hiện: ${SECTION_LABELS[k]}</label>`
  ).join("");

  return `
    <div class="detail-form" id="detail-form-root">
      <p class="detail-form__hint">Bố cục case study mẫu (sample project). Bỏ tick section để ẩn trên trang chi tiết.</p>
      <div class="detail-vis-grid">${sectionToggles}</div>

      <details class="detail-block" open>
        <summary>${SECTION_LABELS.hero}</summary>
        <p class="detail-form__hint">Tiêu đề, tags và eyebrow đồng bộ với form &quot;Sửa project&quot; và thẻ trên trang home.</p>
        <label>Tiêu đề <input data-card-field="title" value="${esc(card.title)}" /></label>
        <label>Tags (phẩy) <input data-card-field="tags" value="${esc((card.tags || []).join(", "))}" /></label>
        <label>Eyebrow (dòng phụ dưới tiêu đề / mô tả thẻ project) <textarea data-path="hero.eyebrow" rows="2">${esc(d.hero?.eyebrow || card.description)}</textarea></label>
        <label>URL Explore <input data-path="hero.exploreUrl" value="${esc(d.hero?.exploreUrl)}" /></label>
        <label>Nút hero <input data-path="hero.exploreCta" value="${esc(d.hero?.exploreCta || "Explore Project")}" /></label>
        ${imageListHtml("hero.coverImages", d.hero?.coverImages)}
      </details>

      <details class="detail-block" open>
        <summary>${SECTION_LABELS.overview}</summary>
        <label>Đoạn 1 <textarea data-path="overview.paragraphs.0" rows="2">${esc(d.overview?.paragraphs?.[0])}</textarea></label>
        <label>Đoạn 2 <textarea data-path="overview.paragraphs.1" rows="2">${esc(d.overview?.paragraphs?.[1])}</textarea></label>
        <label>Platform <input data-path="overview.platform" value="${esc(d.overview?.platform)}" /></label>
        <label>Industry <input data-path="overview.industry" value="${esc(d.overview?.industry)}" /></label>
        <label>Team Size <input data-path="overview.team" value="${esc(d.overview?.team)}" /></label>
        <label>Timeline <input data-path="overview.timeline" value="${esc(d.overview?.timeline)}" /></label>
        <label>Team Structure (mỗi dòng) <textarea data-path="overview.teamStructure" rows="4">${lines(d.overview?.teamStructure)}</textarea></label>
        ${fieldUploadRow("Logo", "overview.logoImage", d.overview?.logoImage)}
        <label>Role <input data-path="overview.role" value="${esc(d.overview?.role)}" /></label>
        <label>Checklist (mỗi dòng) <textarea data-path="overview.checklist" rows="4">${lines(d.overview?.checklist)}</textarea></label>
        <label>Users (mỗi dòng) <textarea data-path="overview.users" rows="3">${lines(d.overview?.users)}</textarea></label>
        <label>Why <textarea data-path="overview.why" rows="2">${esc(d.overview?.why)}</textarea></label>
        <label>HMW <input data-path="overview.hmw" value="${esc(d.overview?.hmw)}" /></label>
      </details>

      <details class="detail-block">
        <summary>${SECTION_LABELS.problem}</summary>
        <div class="detail-pains">${painRows(d.problem?.pains)}</div>
        <label>Business goals <textarea data-path="problem.bizGoals" rows="3">${lines(d.problem?.bizGoals)}</textarea></label>
        <label>User goals <textarea data-path="problem.userGoals" rows="3">${lines(d.problem?.userGoals)}</textarea></label>
      </details>

      <details class="detail-block">
        <summary>${SECTION_LABELS.research}</summary>
        <label>Research summary <textarea data-path="research.summaryIntro" rows="2">${esc(d.research?.summaryIntro || d.research?.featureIntro)}</textarea></label>
        ${imageListHtml("research.featureImages", d.research?.featureImages)}
        <p class="detail-form__hint">Key Insights</p>
        <div class="detail-insights">${insightRows(d.research?.keyInsights)}</div>
        <label>User quotes (mỗi dòng, có thể có dấu ngoặc) <textarea data-path="research.userQuotes" rows="4">${lines(d.research?.userQuotes)}</textarea></label>
        <label>Functional needs (mỗi dòng) <textarea data-path="research.functionalNeedsList" rows="4">${lines(d.research?.functionalNeedsList)}</textarea></label>
        <label>Emotional needs (mỗi dòng) <textarea data-path="research.emotionalNeedsList" rows="3">${lines(d.research?.emotionalNeedsList)}</textarea></label>
      </details>

      <details class="detail-block">
        <summary>${SECTION_LABELS.sitemap}</summary>
        <label>Intro <textarea data-path="sitemap.intro" rows="2">${esc(d.sitemap?.intro)}</textarea></label>
        ${imageListHtml("sitemap.images", d.sitemap?.images)}
      </details>

      <details class="detail-block">
        <summary>${SECTION_LABELS.userflow}</summary>
        <label>Intro <textarea data-path="userflow.intro" rows="2">${esc(d.userflow?.intro)}</textarea></label>
        ${imageListHtml("userflow.images", d.userflow?.images)}
      </details>

      <details class="detail-block">
        <summary>${SECTION_LABELS.wireframes}</summary>
        <label>Intro <textarea data-path="wireframes.intro" rows="2">${esc(d.wireframes?.intro)}</textarea></label>
        ${imageListHtml("wireframes.images", d.wireframes?.images)}
      </details>

      <details class="detail-block">
        <summary>${SECTION_LABELS.uidesign}</summary>
        <label>Intro <textarea data-path="uidesign.intro" rows="2">${esc(d.uidesign?.intro)}</textarea></label>
        <p class="detail-form__hint">Ảnh chính + ảnh phụ (xếp dọc trên trang):</p>
        ${imageListHtml("uidesign.images", d.uidesign?.images)}
        <p class="detail-form__hint">Ảnh bổ sung (thêm sau ảnh chính):</p>
        ${imageListHtml("uidesign.gridImages", d.uidesign?.gridImages)}
      </details>

      <details class="detail-block">
        <summary>${SECTION_LABELS.designsystem}</summary>
        <label>Intro <textarea data-path="designsystem.intro" rows="2">${esc(d.designsystem?.intro)}</textarea></label>
        ${imageListHtml("designsystem.images", d.designsystem?.images)}
      </details>

      <details class="detail-block">
        <summary>${SECTION_LABELS.impact}</summary>
        <label>Outcomes (mỗi dòng) <textarea data-path="impact.outcomes" rows="4">${lines(d.impact?.outcomes)}</textarea></label>
        <label>Product improvements <textarea data-path="impact.improvements" rows="3">${lines(d.impact?.improvements)}</textarea></label>
        <label>Future expansion <textarea data-path="impact.future" rows="3">${lines(d.impact?.future)}</textarea></label>
      </details>

      <details class="detail-block">
        <summary>${SECTION_LABELS.explore}</summary>
        <label>Tiêu đề section <input data-path="explore.title" value="${esc(d.explore?.title)}" /></label>
        <label>Text CTA <textarea data-path="explore.text" rows="2">${esc(d.explore?.text)}</textarea></label>
        <label>URL Explore <input data-path="explore.exploreUrl" value="${esc(d.explore?.exploreUrl)}" /></label>
        <label>Nút CTA <input data-path="explore.ctaLabel" value="${esc(d.explore?.ctaLabel || "Visit Website")}" /></label>
        ${imageListHtml("explore.images", d.explore?.images)}
      </details>

      <details class="detail-block">
        <summary>Next project</summary>
        <p class="detail-hint">Tự động theo thứ tự hiển thị trên trang chủ (project cuối quay về đầu). Đổi thứ tự trong danh sách project để cập nhật.</p>
        ${
          d.next?.slug
            ? `<p class="detail-readonly"><strong>Tiếp theo:</strong> ${esc(d.next.title)} (${esc(d.next.slug)})</p>`
            : `<p class="detail-readonly">Không có project tiếp theo (cần ≥2 project đang hiển thị).</p>`
        }
      </details>
    </div>`;
}

function setNested(obj, path, value) {
  const keys = path.split(".");
  let cur = obj;
  for (let i = 0; i < keys.length - 1; i++) {
    const k = keys[i];
    if (cur[k] == null) cur[k] = /^\d+$/.test(keys[i + 1]) ? [] : {};
    cur = cur[k];
  }
  cur[keys[keys.length - 1]] = value;
}

function collectImages(container, key, detail) {
  const wrap = container.querySelector(`[data-images-key="${key}"]`);
  if (!wrap) return;
  const rows = [...wrap.querySelectorAll(".detail-img-row")];
  const images = rows
    .map((row) => ({
      src: row.querySelector('[data-field="src"]')?.value?.trim() || "",
      alt: row.querySelector('[data-field="alt"]')?.value?.trim() || "",
    }))
    .filter((img) => img.src);
  setNested(detail, key, images);
}

const LINE_ARRAY_PATHS = new Set([
  "overview.checklist",
  "overview.users",
  "overview.teamStructure",
  "problem.bizGoals",
  "problem.userGoals",
  "research.userQuotes",
  "research.functionalNeedsList",
  "research.emotionalNeedsList",
  "impact.outcomes",
  "impact.improvements",
  "impact.future",
]);

export function collectCardMetaFromDetailForm(container, card) {
  if (!card || typeof card !== "object") return card;
  const title = container.querySelector('[data-card-field="title"]')?.value.trim();
  const tagsRaw = container.querySelector('[data-card-field="tags"]')?.value;
  const eyebrow = container.querySelector('[data-path="hero.eyebrow"]')?.value.trim();
  if (title) card.title = title;
  if (tagsRaw != null) {
    card.tags = String(tagsRaw)
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);
  }
  if (eyebrow) card.description = eyebrow;
  return card;
}

export function collectDetailForm(container, baseDetail) {
  const detail = JSON.parse(JSON.stringify(baseDetail));
  detail.sectionVisibility = detail.sectionVisibility || {};
  container.querySelectorAll("[data-vis]").forEach((el) => {
    detail.sectionVisibility[el.dataset.vis] = el.checked;
  });

  container.querySelectorAll("input[data-path], textarea[data-path]").forEach((el) => {
    const path = el.dataset.path;
    if (!path) return;
    let val = el.value;
    if (LINE_ARRAY_PATHS.has(path)) val = parseLines(val);
    if (typeof val === "string" && path.toLowerCase().includes("image")) {
      val = val.trim().replace(/\\/g, "/");
    }
    setNested(detail, path, val);
  });

  container.querySelectorAll("[data-pain-i]").forEach((fs) => {
    const i = Number(fs.dataset.painI);
    if (!detail.problem.pains[i]) detail.problem.pains[i] = { n: i + 1 };
    detail.problem.pains[i].title = fs.querySelector('[data-pain-field="title"]')?.value || "";
    detail.problem.pains[i].desc = fs.querySelector('[data-pain-field="desc"]')?.value || "";
    detail.problem.pains[i].symptoms = parseLines(
      fs.querySelector('[data-pain-field="symptoms"]')?.value
    );
    detail.problem.pains[i].n = i + 1;
  });

  container.querySelectorAll("[data-insight-i]").forEach((fs) => {
    const i = Number(fs.dataset.insightI);
    if (!detail.research.keyInsights) detail.research.keyInsights = [];
    if (!detail.research.keyInsights[i]) detail.research.keyInsights[i] = {};
    detail.research.keyInsights[i].label = fs.querySelector('[data-insight-field="label"]')?.value || "";
    detail.research.keyInsights[i].body = fs.querySelector('[data-insight-field="body"]')?.value || "";
  });

  for (const key of [
    "hero.coverImages",
    "research.featureImages",
    "sitemap.images",
    "userflow.images",
    "wireframes.images",
    "uidesign.images",
    "uidesign.gridImages",
    "designsystem.images",
    "explore.images",
  ]) {
    collectImages(container, key, detail);
  }

  if (!detail.overview.paragraphs) detail.overview.paragraphs = ["", ""];
  if (!detail.research.summaryIntro && detail.research.featureIntro) {
    detail.research.summaryIntro = detail.research.featureIntro;
  }
  return detail;
}

export function bindDetailForm(container, { onUpload, onUploadError }) {
  // Prevent multiple listeners when user opens/closes the same detail dialog.
  // Without this guard, a single click can trigger `openUpload()` multiple times.
  container.__detailUploadHandlers = { onUpload, onUploadError };
  if (container.dataset.detailUploadBound === "1") return;
  container.dataset.detailUploadBound = "1";

  container.addEventListener("click", (e) => {
    const handlers = container.__detailUploadHandlers || {};
    const currentOnUpload = handlers.onUpload;
    const currentOnUploadError = handlers.onUploadError;

    const uploadBtn = e.target.closest(".btn-detail-upload, .btn-path-upload, .btn-upload[data-upload-for]");
    if (uploadBtn && currentOnUpload) {
      e.preventDefault();
      e.stopPropagation();
      if (uploadBtn.dataset.uploadFor) {
        const path = uploadBtn.dataset.uploadFor;
        const input = container.querySelector(`input[data-path="${CSS.escape(path)}"]`);
        if (!input) {
          currentOnUploadError?.(`Không tìm thấy ô ảnh: ${path}`);
          return;
        }
        currentOnUpload(input);
        return;
      }
      const row = uploadBtn.closest(".detail-img-row");
      currentOnUpload(row?.querySelector('[data-field="src"]'));
      return;
    }

    const addBtn = e.target.closest(".btn-img-add");
    if (addBtn) {
      e.preventDefault();
      const key = addBtn.dataset.imgKey;
      const wrap = container.querySelector(`[data-images-key="${key}"]`);
      const i = wrap.querySelectorAll(".detail-img-row").length;
      const el = document.createElement("div");
      el.className = "detail-img-row";
      el.dataset.imgKey = key;
      el.dataset.imgI = String(i);
      el.innerHTML = `
        <label>Ảnh ${i + 1} <input type="text" data-field="src" value="" /></label>
        <label>Alt <input type="text" data-field="alt" value="" /></label>
        <button type="button" class="btn btn--ghost btn-detail-upload" data-upload-key="${key}" data-upload-i="${i}">Upload</button>
        <button type="button" class="btn btn--danger btn-img-remove">Xóa</button>`;
      addBtn.before(el);
      if (el.tagName === "MOTION") {
        const div = document.createElement("div");
        div.className = el.className;
        div.dataset.imgKey = el.dataset.imgKey;
        div.dataset.imgI = el.dataset.imgI;
        div.innerHTML = el.innerHTML;
        el.replaceWith(div);
      }
      return;
    }

    const rmBtn = e.target.closest(".btn-img-remove");
    if (rmBtn) {
      e.preventDefault();
      rmBtn.closest(".detail-img-row")?.remove();
    }
  });
}
