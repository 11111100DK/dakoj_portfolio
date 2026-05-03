/**
 * Fetch HTML partials into [data-include] elements.
 * Requires a local server (e.g. Live Server) — file:// will block fetch.
 */

async function loadPartial(el) {
  const path = el.getAttribute("data-include");
  if (!path) return;
  try {
    const res = await fetch(path);
    if (!res.ok) throw new Error(res.statusText);
    el.innerHTML = await res.text();
    el.dispatchEvent(new CustomEvent("include:loaded", { bubbles: true }));
  } catch (e) {
    console.warn("[include]", path, e);
  }
}

export async function loadIncludes(root = document) {
  const nodes = root.querySelectorAll("[data-include]");
  await Promise.all([...nodes].map(loadPartial));
}
