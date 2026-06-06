import { renderHomePanel as buildHomePanel, collectHomePanel } from "./home-panel.js";
import {
  renderDetailForm,
  collectDetailForm,
  collectCardMetaFromDetailForm,
  bindDetailForm,
} from "./project-detail-panel.js";
import { renderGraphicDetailForm, collectGraphicDetailForm } from "./graphic-detail-panel.js";
import {
  ensureDetailForCard,
  createDefaultDetail,
  syncUiUxCardFromDetail,
  syncAllUiUxCardsFromDetail,
  syncAllUiUxNextFromOrder,
} from "./detail-defaults.js";
import {
  ensureGraphicDetailForCard,
  createDefaultGraphicDetail,
  syncAllGraphicNextFromOrder,
} from "./graphic-detail-defaults.js";

const TOKEN_KEY = "adminCmsToken";
const LIST_KEYS = {
  "projects-ui": "uiUx",
  "projects-graphic": "graphic",
  "projects-fe": "frontend",
};

const PANEL_BY_LIST = { uiUx: "projects-ui", graphic: "projects-graphic", frontend: "projects-fe" };

let cms = null;
let uploadTargetInput = null;

const $ = (sel, root = document) => root.querySelector(sel);
const statusEl = $("#status");
const tokenEl = $("#token");
const dialog = $("#project-dialog");
const projectForm = $("#project-form");
const detailDialog = $("#detail-dialog");
const detailForm = $("#detail-form");
const detailFormBody = $("#detail-form-body");
const fileInput = $("#file-input");

let detailSlug = null;
let detailBase = null;
let detailListKey = null;
let graphicFolders = [];

tokenEl.value = sessionStorage.getItem(TOKEN_KEY) || "";

function setStatus(msg, type = "") {
  statusEl.textContent = msg;
  statusEl.className = `admin-status${type ? ` is-${type}` : ""}`;
}

function authHeaders() {
  const token = tokenEl.value.trim();
  sessionStorage.setItem(TOKEN_KEY, token);
  return {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };
}

async function apiGet(path) {
  const res = await fetch(path, { headers: authHeaders() });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || res.statusText);
  return data;
}

async function apiPut(path, body) {
  const res = await fetch(path, {
    method: "PUT",
    headers: authHeaders(),
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || res.statusText);
  return data;
}

async function apiPost(path, body) {
  const res = await fetch(path, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || res.statusText);
  return data;
}

async function generateGraphicHtml(card) {
  return apiPost("/api/admin/generate-graphic-page", { card });
}

function field(label, key, value = "", type = "text", rows) {
  if (type === "textarea") {
    return `<label>${label}<textarea data-path="${key}" rows="${rows || 3}">${escapeHtml(value)}</textarea></label>`;
  }
  return `<label>${label}<input data-path="${key}" type="${type}" value="${escapeAttr(value)}" /></label>`;
}

function escapeHtml(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeAttr(s) {
  return escapeHtml(s).replace(/"/g, "&quot;");
}

function getByPath(obj, path) {
  return path.split(".").reduce((o, k) => (o == null ? undefined : o[k]), obj);
}

function setByPath(obj, path, value) {
  const keys = path.split(".");
  let cur = obj;
  for (let i = 0; i < keys.length - 1; i++) {
    const k = keys[i];
    if (cur[k] == null || typeof cur[k] !== "object") cur[k] = {};
    cur = cur[k];
  }
  cur[keys[keys.length - 1]] = value;
}

function bindHomeUpload(panel) {
  if (panel.dataset.homeUploadBound === "1") return;
  panel.dataset.homeUploadBound = "1";
  panel.addEventListener("home-upload", (e) => {
    if (e.detail?.input) openUpload(e.detail.input);
  });
}

function showHomePanel() {
  const panel = $("#panel-home");
  buildHomePanel(cms, panel);
  bindHomeUpload(panel);
}


function renderProjectPanel(panelId) {
  const listKey = LIST_KEYS[panelId];
  const panel = $(`#panel-${panelId}`);
  const items = [...(cms.projects?.[listKey] || [])].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

  panel.innerHTML = `
    <div class="project-toolbar">
      <button type="button" class="btn btn--primary" data-add>+ Thêm project</button>
    </div>
    <ul class="project-list" data-list="${listKey}"></ul>
  `;

  const list = panel.querySelector(".project-list");
  items.forEach((p) => list.appendChild(projectRow(p, listKey)));

  panel.querySelector("[data-add]").addEventListener("click", () => openProjectDialog(listKey, null));
}

function findProjectIndex(listKey, slug) {
  return (cms.projects[listKey] || []).findIndex((p) => p.slug === slug);
}

function orderedUiUx() {
  return [...(cms.projects?.uiUx || [])].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

function projectRow(p, listKey) {
  const li = document.createElement("li");
  li.className = "project-row";
  const detailBtn =
    listKey === "uiUx" || listKey === "graphic"
      ? `<button type="button" class="btn btn--ghost" data-detail>Chi tiết</button>`
      : "";
  li.innerHTML = `
    <img class="project-row__thumb" src="/${p.image.replace(/^\//, "")}" alt="" loading="lazy" />
    <div class="project-row__meta">
      <strong>${escapeHtml(p.title)}</strong>
      <small>${escapeHtml(p.slug)} · ${p.visible === false ? "ẩn" : "hiện"}${p.detail ? " · có detail" : ""}</small>
    </div>
    <div class="project-row__actions">
      ${detailBtn}
      <button type="button" class="btn btn--ghost" data-edit>Sửa</button>
      <button type="button" class="btn btn--danger" data-del>Xóa</button>
    </div>
  `;
  li.querySelector("[data-edit]")?.addEventListener("click", () => openProjectDialog(listKey, p.slug));
  li.querySelector("[data-detail]")?.addEventListener("click", () => openDetailDialog(listKey, p.slug));
  li.querySelector("[data-del]")?.addEventListener("click", () => deleteProject(listKey, p.slug));
  return li;
}

async function loadGraphicFolders() {
  if (graphicFolders.length) return graphicFolders;
  try {
    const data = await apiGet("/api/admin/graphic-folders");
    graphicFolders = data.folders || [];
  } catch {
    graphicFolders = [];
  }
  return graphicFolders;
}

async function openDetailDialog(listKey, slug) {
  const index = findProjectIndex(listKey, slug);
  if (index < 0) return;
  const card = cms.projects[listKey][index];
  detailSlug = slug;
  detailListKey = listKey;
  detailForm.slug.value = slug;

  if (listKey === "graphic") {
    detailBase = ensureGraphicDetailForCard(card, cms.projects?.graphic || []);
    const folders = await loadGraphicFolders();
    detailFormBody.innerHTML = renderGraphicDetailForm(detailBase, folders);
    $("#detail-dialog-title").textContent = `Chi tiết Graphic: ${card.title}`;
  } else {
    syncUiUxCardFromDetail(card);
    const list = orderedUiUx();
    detailBase = ensureDetailForCard(card, list);
    detailFormBody.innerHTML = renderDetailForm(detailBase, card);
    bindDetailForm(detailFormBody, {
      onUpload: openUpload,
      onUploadError: (msg) => setStatus(msg, "err"),
    });
    $("#detail-dialog-title").textContent = `Chi tiết UI/UX: ${card.title}`;
  }
  detailDialog.showModal();
}

function openProjectDialog(listKey, slug) {
  const items = cms.projects[listKey] || [];
  const index = slug ? findProjectIndex(listKey, slug) : -1;
  if (listKey === "uiUx" && index >= 0) syncUiUxCardFromDetail(items[index]);
  const p =
    index >= 0
      ? items[index]
      : {
          id: `new-${Date.now()}`,
          slug: "",
          title: "",
          description: "",
          tags: [],
          image: "assets/img/placeholders/project.svg",
          href: "",
          ctaLabel: "View Case Study",
          visible: true,
          order: items.length,
        };

  projectForm.listKey.value = listKey;
  projectForm.index.value = index >= 0 ? String(index) : "";
  projectForm.dataset.editSlug = slug || "";
  projectForm.slug.value = p.slug || "";
  projectForm.title.value = p.title || "";
  projectForm.description.value = p.description || "";
  projectForm.tags.value = (p.tags || []).join(", ");
  projectForm.image.value = p.image || "";
  projectForm.href.value = p.href || "";
  projectForm.ctaLabel.value = p.ctaLabel || "";
  projectForm.visible.checked = p.visible !== false;
  projectForm.order.value = p.order ?? 0;
  $("#project-dialog-title").textContent = slug ? "Sửa project" : "Thêm project";
  dialog.showModal();
}

function deleteProject(listKey, slug) {
  if (!confirm("Xóa project này?")) return;
  const index = findProjectIndex(listKey, slug);
  if (index >= 0) cms.projects[listKey].splice(index, 1);
  renderProjectPanel(PANEL_BY_LIST[listKey]);
  setStatus("Đã xóa (chưa lưu server)", "");
}

function renderAll() {
  if (!cms) return;
  showHomePanel();
  renderProjectPanel("projects-ui");
  renderProjectPanel("projects-graphic");
  renderProjectPanel("projects-fe");
}

async function loadCms() {
  setStatus("Đang tải…");
  try {
    const res = await fetch("/api/admin/cms", { headers: authHeaders() });
    if (res.status === 404) {
      throw new Error(
        "API /api/admin/cms không tồn tại — hãy dừng server cũ và chạy lại: npm run dev (không dùng python dev-server.py)",
      );
    }
    const body = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(body.error || res.statusText);
    cms = body.data;
    if (!cms?.home) cms.home = {};
    if (!cms?.projects) cms.projects = { uiUx: [], graphic: [], frontend: [] };
    syncAllUiUxCardsFromDetail(cms);
    syncAllUiUxNextFromOrder(cms);
    syncAllGraphicNextFromOrder(cms);
    renderAll();
    setStatus(`Đã tải · ${cms.updatedAt || ""}`, "ok");
  } catch (e) {
    setStatus(e.message, "err");
  }
}

async function saveCms() {
  if (!cms) {
    setStatus("Chưa có dữ liệu — bấm Tải trước", "err");
    return;
  }
  if (!cms.home) cms.home = {};
  collectHomePanel(cms, $("#panel-home"));
  syncAllUiUxCardsFromDetail(cms);
  syncAllUiUxNextFromOrder(cms);
  syncAllGraphicNextFromOrder(cms);
  setStatus("Đang lưu…");
  try {
    const res = await fetch("/api/admin/cms", {
      method: "PUT",
      headers: authHeaders(),
      body: JSON.stringify({
        data: cms,
        syncProjects: true,
        regenerateUiUx: true,
        regenerateGraphic: true,
        regenerateIndex: true,
      }),
    });
    if (res.status === 404) {
      throw new Error("API không có — chạy lại npm run dev (node dev-server.mjs)");
    }
    const body = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(body.error || res.statusText);
    const nu = body.uiUxPagesWritten ?? 0;
    const ng = body.graphicPagesWritten ?? 0;
    const parts = ["Đã lưu cms.json + projects-data.js"];
    if (nu > 0) parts.push(`${nu} trang UI/UX`);
    if (ng > 0) parts.push(`${ng} trang Graphic`);
    if (body.indexHtmlWritten) parts.push("index.html");
    setStatus(parts.join(" + "), "ok");
  } catch (e) {
    setStatus(e.message, "err");
  }
}

function openUpload(input) {
  uploadTargetInput = input;
  fileInput.value = "";
  fileInput.click();
}

async function uploadFile(file) {
  const token = tokenEl.value.trim();
  const fd = new FormData();
  fd.append("file", file);
  const res = await fetch("/api/admin/upload", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: fd,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || res.statusText);
  return data.path;
}

fileInput.addEventListener("change", async () => {
  const file = fileInput.files?.[0];
  if (!file || !uploadTargetInput) return;
  setStatus("Đang upload…");
  try {
    const path = await uploadFile(file);
    uploadTargetInput.value = path;
    setStatus(`Upload OK: ${path}`, "ok");
  } catch (e) {
    setStatus(e.message, "err");
  }
});

projectForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const listKey = projectForm.listKey.value;
  const editSlug = projectForm.dataset.editSlug || "";
  const index = editSlug ? findProjectIndex(listKey, editSlug) : -1;
  const slug = projectForm.slug.value.trim();
  const prev = index >= 0 ? cms.projects[listKey][index] : null;
  const item = {
    id: slug || `id-${Date.now()}`,
    slug,
    title: projectForm.title.value.trim(),
    description: projectForm.description.value.trim(),
    tags: projectForm.tags.value.split(",").map((t) => t.trim()).filter(Boolean),
    image: projectForm.image.value.trim(),
    href:
      projectForm.href.value.trim() ||
      (listKey === "uiUx" || listKey === "graphic" ? `projects/${slug}.html` : ""),
    ctaLabel: projectForm.ctaLabel.value.trim() || "View Case Study",
    visible: projectForm.visible.checked,
    order: Number(projectForm.order.value) || 0,
  };
  if (listKey === "uiUx") {
    item.detail = prev?.detail;
    if (!item.detail) {
      const list = orderedUiUx().filter((p) => p.slug !== slug);
      list.push(item);
      list.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
      item.detail = createDefaultDetail(item, list.find((p) => p.slug !== slug) || null);
    }
    if (item.detail?.hero) item.detail.hero.eyebrow = item.description;
  }
  if (listKey === "graphic") {
    item.detail = prev?.detail;
    if (!item.detail) item.detail = createDefaultGraphicDetail(item);
    if (!item.ctaLabel || item.ctaLabel === "View Case Study") item.ctaLabel = "View Project";
  }
  if (!cms.projects[listKey]) cms.projects[listKey] = [];
  if (index >= 0) cms.projects[listKey][index] = item;
  else cms.projects[listKey].push(item);

  dialog.close();
  renderProjectPanel(PANEL_BY_LIST[listKey]);

  if (listKey === "graphic" && item.slug) {
    setStatus("Đang tạo trang detail…");
    try {
      const gen = await generateGraphicHtml(item);
      setStatus(
        `Đã tạo ${gen.path || `projects/${item.slug}.html`} (${gen.layout || "gallery"}) — bấm Lưu để ghi cms.json`,
        "ok",
      );
    } catch (err) {
      if (err.message.includes("404")) {
        setStatus("Chưa có API gen — restart npm run dev", "err");
      } else {
        setStatus(`Đã thêm project nhưng gen HTML lỗi: ${err.message}`, "err");
      }
    }
  } else {
    setStatus("Đã cập nhật project (chưa lưu server)", "");
  }
});

$("#project-cancel").addEventListener("click", () => dialog.close());
$("#detail-cancel").addEventListener("click", () => detailDialog.close());

detailForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const slug = detailForm.slug.value;
  const listKey = detailListKey || "uiUx";
  const index = findProjectIndex(listKey, slug);
  if (index < 0) return;
  const card = cms.projects[listKey][index];
  if (listKey === "graphic") {
    card.detail = collectGraphicDetailForm(detailFormBody, detailBase);
  } else {
    card.detail = collectDetailForm(detailFormBody, detailBase);
    collectCardMetaFromDetailForm(detailFormBody, card);
    if (card.detail?.hero) {
      const eyebrow = String(card.description || card.detail.hero.eyebrow || "").trim();
      if (eyebrow) {
        card.detail.hero.eyebrow = eyebrow;
        card.description = eyebrow;
      }
    }
  }
  detailDialog.close();
  renderProjectPanel(PANEL_BY_LIST[listKey]);

  if (listKey === "graphic" && card.slug) {
    setStatus("Đang gen grid từ folder…");
    try {
      const gen = await generateGraphicHtml(card);
      setStatus(`Đã gen ${gen.path} (${gen.layout}) — bấm Lưu để ghi cms.json`, "ok");
    } catch (err) {
      setStatus(err.message, "err");
    }
  } else {
    setStatus("Đã cập nhật chi tiết (chưa lưu server — bấm Lưu để gen HTML)", "");
  }
});

document.querySelectorAll(".btn-upload").forEach((btn) => {
  btn.addEventListener("click", () => {
    const name = btn.getAttribute("data-target");
    if (name && projectForm[name]) openUpload(projectForm[name]);
  });
});

document.querySelectorAll(".admin-tabs__btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".admin-tabs__btn").forEach((b) => b.classList.remove("is-active"));
    document.querySelectorAll(".admin-panel").forEach((p) => p.classList.remove("is-active"));
    btn.classList.add("is-active");
    $(`.admin-panel[data-panel="${btn.dataset.tab}"]`)?.classList.add("is-active");
  });
});

$("#btn-load").addEventListener("click", loadCms);
$("#btn-save").addEventListener("click", saveCms);

if (sessionStorage.getItem(TOKEN_KEY)) loadCms();
