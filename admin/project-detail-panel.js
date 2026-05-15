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
  "explore",
];

const SECTION_LABELS = {
  hero: "Hero",
  overview: "Overview",
  problem: "Problem",
  research: "Research",
  sitemap: "Site Map",
  userflow: "User Flow",
  wireframes: "Wireframes",
  uidesign: "UI Design",
  designsystem: "Design System",
  explore: "Explore / Live",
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

function worksRows(items) {
  return (items || []).map(
    (w, i) => `
    <fieldset class="detail-sub" data-work-i="${i}">
      <legend>Điểm mạnh ${i + 1}</legend>
      <label>Tiêu đề <input data-work-field="title" value="${esc(w.title)}" /></label>
      <label>Nội dung <textarea data-work-field="body" rows="2">${esc(w.body)}</textarea></label>
      <label>Ghi chú <input data-work-field="note" value="${esc(w.note)}" /></label>
    </fieldset>`
  );
}

export function renderDetailForm(detail) {
  const d = detail;
  const vis = d.sectionVisibility || {};
  const sectionToggles = SECTION_KEYS.map(
    (k) =>
      `<label class="field-check detail-vis"><input type="checkbox" data-vis="${k}" ${vis[k] !== false ? "checked" : ""} /> Hiện: ${SECTION_LABELS[k]}</label>`
  ).join("");

  return `
    <div class="detail-form" id="detail-form-root">
      <p class="detail-form__hint">Bố cục giống Connector Tag. Bỏ tick section để ẩn trên trang chi tiết. Ảnh xếp chồng theo thứ tự thêm.</p>
      <div class="detail-vis-grid">${sectionToggles}</div>

      <details class="detail-block" open>
        <summary>${SECTION_LABELS.hero}</summary>
        <label>URL Explore <input data-path="hero.exploreUrl" value="${esc(d.hero?.exploreUrl)}" /></label>
        ${imageListHtml("hero.coverImages", d.hero?.coverImages)}
      </details>

      <details class="detail-block" open>
        <summary>${SECTION_LABELS.overview}</summary>
        <label>Đoạn 1 <textarea data-path="overview.paragraphs.0" rows="2">${esc(d.overview?.paragraphs?.[0])}</textarea></label>
        <label>Đoạn 2 <textarea data-path="overview.paragraphs.1" rows="2">${esc(d.overview?.paragraphs?.[1])}</textarea></label>
        <label>Platform <input data-path="overview.platform" value="${esc(d.overview?.platform)}" /></label>
        <label>Industry <input data-path="overview.industry" value="${esc(d.overview?.industry)}" /></label>
        <label>Team <input data-path="overview.team" value="${esc(d.overview?.team)}" /></label>
        <label class="field-row">Logo <input data-path="overview.logoImage" value="${esc(d.overview?.logoImage)}" /><button type="button" class="btn btn--ghost btn-path-upload" data-path="overview.logoImage">Upload</button></label>
        <label>Role <input data-path="overview.role" value="${esc(d.overview?.role)}" /></label>
        <label>Checklist (mỗi dòng) <textarea data-path="overview.checklist" rows="4">${lines(d.overview?.checklist)}</textarea></label>
        <label>Users (mỗi dòng) <textarea data-path="overview.users" rows="3">${lines(d.overview?.users)}</textarea></label>
        <label>Why <textarea data-path="overview.why" rows="2">${esc(d.overview?.why)}</textarea></label>
        <label>HMW <input data-path="overview.hmw" value="${esc(d.overview?.hmw)}" /></label>
      </details>

      <details class="detail-block">
        <summary>${SECTION_LABELS.problem}</summary>
        <label>Intro <textarea data-path="problem.intro" rows="2">${esc(d.problem?.intro)}</textarea></label>
        <div class="detail-pains">${painRows(d.problem?.pains)}</div>
        <label>Goals intro <textarea data-path="problem.goalsIntro" rows="2">${esc(d.problem?.goalsIntro)}</textarea></label>
        <label>Business goals <textarea data-path="problem.bizGoals" rows="3">${lines(d.problem?.bizGoals)}</textarea></label>
        <label>Project goals <textarea data-path="problem.projGoals" rows="3">${lines(d.problem?.projGoals)}</textarea></label>
        <label>User goals <textarea data-path="problem.userGoals" rows="3">${lines(d.problem?.userGoals)}</textarea></label>
      </details>

      <details class="detail-block">
        <summary>${SECTION_LABELS.research}</summary>
        <label>Feature intro <textarea data-path="research.featureIntro" rows="2">${esc(d.research?.featureIntro)}</textarea></label>
        ${imageListHtml("research.featureImages", d.research?.featureImages)}
        <div class="detail-works">${worksRows(d.research?.worksWell)}</div>
        <label>Functional needs <textarea data-path="research.functionalNeeds" rows="2">${esc(d.research?.functionalNeeds)}</textarea></label>
        <label>Pain items <textarea data-path="research.painItems" rows="3">${lines(d.research?.painItems)}</textarea></label>
        <label>Gain items <textarea data-path="research.gainItems" rows="3">${lines(d.research?.gainItems)}</textarea></label>
        <label>Emotional needs <textarea data-path="research.emotionalNeeds" rows="2">${esc(d.research?.emotionalNeeds)}</textarea></label>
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
        <p class="detail-form__hint">Ảnh chính (xếp dọc):</p>
        ${imageListHtml("uidesign.images", d.uidesign?.images)}
        <p class="detail-form__hint">Lưới 2 cột (tùy chọn):</p>
        ${imageListHtml("uidesign.gridImages", d.uidesign?.gridImages)}
      </details>

      <details class="detail-block">
        <summary>${SECTION_LABELS.designsystem}</summary>
        <label>Intro <textarea data-path="designsystem.intro" rows="2">${esc(d.designsystem?.intro)}</textarea></label>
        ${imageListHtml("designsystem.images", d.designsystem?.images)}
      </details>

      <details class="detail-block">
        <summary>${SECTION_LABELS.explore}</summary>
        <label>Tiêu đề section <input data-path="explore.title" value="${esc(d.explore?.title)}" /></label>
        <label>Text CTA <textarea data-path="explore.text" rows="2">${esc(d.explore?.text)}</textarea></label>
        <label>URL Explore <input data-path="explore.exploreUrl" value="${esc(d.explore?.exploreUrl)}" /></label>
        ${imageListHtml("explore.images", d.explore?.images)}
      </details>

      <details class="detail-block">
        <summary>Next project</summary>
        <label>Slug <input data-path="next.slug" value="${esc(d.next?.slug)}" placeholder="slug-kế-tiếp" /></label>
        <label>Tiêu đề <input data-path="next.title" value="${esc(d.next?.title)}" /></label>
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

export function collectDetailForm(container, baseDetail) {
  const detail = JSON.parse(JSON.stringify(baseDetail));
  detail.sectionVisibility = detail.sectionVisibility || {};
  container.querySelectorAll("[data-vis]").forEach((el) => {
    detail.sectionVisibility[el.dataset.vis] = el.checked;
  });

  container.querySelectorAll("[data-path]").forEach((el) => {
    const path = el.dataset.path;
    if (!path) return;
    let val = el.value;
    if (
      path.endsWith("checklist") ||
      path.endsWith("users") ||
      path.endsWith("bizGoals") ||
      path.endsWith("projGoals") ||
      path.endsWith("userGoals") ||
      path.endsWith("painItems") ||
      path.endsWith("gainItems")
    ) {
      val = parseLines(val);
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

  container.querySelectorAll("[data-work-i]").forEach((fs) => {
    const i = Number(fs.dataset.workI);
    if (!detail.research.worksWell[i]) detail.research.worksWell[i] = {};
    detail.research.worksWell[i].title = fs.querySelector('[data-work-field="title"]')?.value || "";
    detail.research.worksWell[i].body = fs.querySelector('[data-work-field="body"]')?.value || "";
    detail.research.worksWell[i].note = fs.querySelector('[data-work-field="note"]')?.value || "";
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
  return detail;
}

export function bindDetailForm(container, { onUpload }) {
  container.addEventListener("click", (e) => {
    const uploadBtn = e.target.closest(".btn-detail-upload, .btn-path-upload");
    if (uploadBtn && onUpload) {
      e.preventDefault();
      if (uploadBtn.classList.contains("btn-path-upload")) {
        const path = uploadBtn.dataset.path;
        onUpload(container.querySelector(`[data-path="${path}"]`));
        return;
      }
      const row = uploadBtn.closest(".detail-img-row");
      onUpload(row?.querySelector('[data-field="src"]'));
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
      return;
    }

    const rmBtn = e.target.closest(".btn-img-remove");
    if (rmBtn) {
      e.preventDefault();
      rmBtn.closest(".detail-img-row")?.remove();
    }
  });
}
