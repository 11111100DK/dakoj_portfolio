function esc(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function renderGraphicDetailForm(detail, folders) {
  const d = detail || {};
  const layout = d.layout === "cards" ? "cards" : "gallery";
  const folder = d.imageFolder || "";
  const opts = (folders || [])
    .map(
      (f) =>
        `<option value="${esc(f)}"${f === folder ? " selected" : ""}>${esc(f)}</option>`
    )
    .join("");

  return `
    <div class="detail-form graphic-detail-form">
      <p class="detail-form__hint">
        Chọn kiểu grid và thư mục ảnh trong <code>assets/img/</code>.
        Gallery = masonry; Card = lật thẻ (file <code>name</code> + <code>names</code>).
        Sau khi Lưu, HTML detail sẽ được gen lại từ ảnh trong folder.
      </p>
      <label>Loại hiển thị
        <select data-g="layout">
          <option value="gallery"${layout === "gallery" ? " selected" : ""}>Gallery (masonry)</option>
          <option value="cards"${layout === "cards" ? " selected" : ""}>Card showcase</option>
        </select>
      </label>
      <label>Thư mục ảnh
        <select data-g="imageFolder">
          <option value="">— Chọn folder —</option>
          ${opts}
        </select>
      </label>
      <label>Hoặc nhập đường dẫn (vd. Graphic/My Project)
        <input data-g="imageFolderCustom" value="${esc(folder)}" placeholder="Graphic/Logo Design" />
      </label>
      <label>Nhãn gallery (aria-label)
        <input data-g="galleryLabel" value="${esc(d.galleryLabel || "")}" placeholder="Logo Design gallery" />
      </label>
    </div>`;
}

export function collectGraphicDetailForm(container, baseDetail) {
  const detail = { ...(baseDetail || {}) };
  const layout = container.querySelector('[data-g="layout"]')?.value || "gallery";
  const fromSelect = container.querySelector('[data-g="imageFolder"]')?.value?.trim() || "";
  const fromCustom = container.querySelector('[data-g="imageFolderCustom"]')?.value?.trim() || "";
  detail.layout = layout;
  detail.imageFolder = fromCustom || fromSelect || detail.imageFolder || "";
  detail.galleryLabel = container.querySelector('[data-g="galleryLabel"]')?.value?.trim() || "";
  return detail;
}
