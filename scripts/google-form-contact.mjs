/**
 * Google Form contact relay — fetch fbzx + POST with correct headers.
 */

export const GOOGLE_FORM_ID = "1FAIpQLScWbO6DYPrHuSH-RK-ILx9KF8fZjhsriE6XhIxhmaa-0x55Cw";

export const GOOGLE_FORM_VIEW_URL = `https://docs.google.com/forms/d/e/${GOOGLE_FORM_ID}/viewform`;
export const GOOGLE_FORM_POST_URL = `https://docs.google.com/forms/d/e/${GOOGLE_FORM_ID}/formResponse`;

export const GOOGLE_FORM_ENTRY = {
  name: "entry.426633371",
  phone: "entry.358146300",
  email: "entry.672948851",
  message: "entry.299149997",
};

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";

let metaCache = null;
let metaCacheAt = 0;
const META_TTL_MS = 5 * 60 * 1000;

export async function fetchGoogleFormMeta() {
  if (metaCache && Date.now() - metaCacheAt < META_TTL_MS) return metaCache;

  const html = await fetch(GOOGLE_FORM_VIEW_URL, {
    headers: { "User-Agent": UA },
  }).then((r) => r.text());

  const fbzx = html.match(/name="fbzx" value="([^"]+)"/)?.[1] || "";
  metaCache = { fbzx };
  metaCacheAt = Date.now();
  return metaCache;
}

export async function submitGoogleFormResponse({ name, phone, email, message }) {
  const meta = await fetchGoogleFormMeta();
  const body = new URLSearchParams({
    [GOOGLE_FORM_ENTRY.name]: String(name || "").trim(),
    [GOOGLE_FORM_ENTRY.phone]: String(phone || "").trim(),
    [GOOGLE_FORM_ENTRY.email]: String(email || "").trim(),
    [GOOGLE_FORM_ENTRY.message]: String(message || "").trim(),
    fvv: "1",
    draft: "0",
    pageHistory: "0",
  });
  if (meta.fbzx) body.set("fbzx", meta.fbzx);

  const res = await fetch(GOOGLE_FORM_POST_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
      Referer: GOOGLE_FORM_VIEW_URL,
      Origin: "https://docs.google.com",
      "User-Agent": UA,
    },
    body: body.toString(),
    redirect: "manual",
  });

  // Google returns 200 or 302 on success
  const ok = res.status === 200 || res.status === 302;
  return { ok, status: res.status };
}
