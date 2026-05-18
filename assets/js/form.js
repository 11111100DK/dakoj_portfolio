/**
 * Contact form → Google Form
 * 1. Google Apps Script URL (GitHub Pages / production)
 * 2. /api/contact (npm run dev)
 * 3. Hidden iframe fallback
 */

/** Dán URL Web App sau khi deploy scripts/google-apps-script/ContactFormRelay.gs */
const GOOGLE_SCRIPT_URL = "";

const GOOGLE_FORM_ACTION =
  "https://docs.google.com/forms/d/e/1FAIpQLScWbO6DYPrHuSH-RK-ILx9KF8fZjhsriE6XhIxhmaa-0x55Cw/formResponse";

const ENTRY = {
  name: "entry.426633371",
  phone: "entry.358146300",
  email: "entry.672948851",
  message: "entry.299149997",
};

const IFRAME_NAME = "google-form-contact-response";
let cachedFbzx = "";

function showToast(message, type = "success") {
  let el = document.querySelector(".toast");
  if (!el) {
    el = document.createElement("div");
    el.className = "toast";
    document.body.appendChild(el);
  }
  el.textContent = message;
  el.className = `toast toast--${type}`;
  el.classList.add("is-visible");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove("is-visible"), 4200);
}

function validatePhone(v) {
  const normalized = v.trim().replace(/[\s().-]/g, "");
  return /^\+?\d{9,15}$/.test(normalized);
}

function validateEmail(v) {
  const email = v.trim();
  if (!/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(email)) return false;
  if (email.includes("..")) return false;
  const [local, domain] = email.split("@");
  if (!local || !domain) return false;
  if (local.startsWith(".") || local.endsWith(".")) return false;
  if (domain.startsWith(".") || domain.endsWith(".")) return false;
  return true;
}

async function loadGoogleFormMeta() {
  try {
    const res = await fetch("/api/google-form-meta");
    if (!res.ok) return;
    const data = await res.json();
    if (data?.fbzx) cachedFbzx = data.fbzx;
  } catch {
    /* static host */
  }
}

function ensureGoogleFormIframe() {
  let iframe = document.getElementById(IFRAME_NAME);
  if (iframe) return iframe;
  iframe = document.createElement("iframe");
  iframe.id = IFRAME_NAME;
  iframe.name = IFRAME_NAME;
  iframe.title = "Form submission";
  iframe.setAttribute("aria-hidden", "true");
  iframe.tabIndex = -1;
  iframe.style.cssText = "position:absolute;width:0;height:0;border:0;visibility:hidden";
  document.body.appendChild(iframe);
  return iframe;
}

function postToGoogleFormIframe(values, fbzx) {
  ensureGoogleFormIframe();

  const payload = {
    [ENTRY.name]: values.name,
    [ENTRY.phone]: values.phone,
    [ENTRY.email]: values.email,
    [ENTRY.message]: values.message,
    fvv: "1",
    draft: "0",
    pageHistory: "0",
  };
  if (fbzx) payload.fbzx = fbzx;

  const gForm = document.createElement("form");
  gForm.method = "POST";
  gForm.action = GOOGLE_FORM_ACTION;
  gForm.target = IFRAME_NAME;
  gForm.acceptCharset = "utf-8";
  gForm.style.display = "none";

  for (const [key, val] of Object.entries(payload)) {
    const input = document.createElement("input");
    input.type = "hidden";
    input.name = key;
    input.value = val;
    gForm.appendChild(input);
  }

  document.body.appendChild(gForm);
  gForm.submit();
  window.setTimeout(() => gForm.remove(), 2000);
}

/** Google Apps Script — works on GitHub Pages (text/plain avoids CORS preflight). */
async function submitViaAppsScript(values) {
  const url = GOOGLE_SCRIPT_URL.trim();
  if (!url) return null;

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(values),
  });

  const data = await res.json().catch(() => ({}));
  return { ok: !!data.ok, via: "apps-script" };
}

async function submitViaLocalApi(values) {
  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data.ok) return { ok: true, via: "local-api" };
  } catch {
    /* not on dev-server */
  }
  return null;
}

async function submitContact(values) {
  const gas = await submitViaAppsScript(values);
  if (gas) return gas;

  const local = await submitViaLocalApi(values);
  if (local) return local;

  if (!cachedFbzx) await loadGoogleFormMeta();
  postToGoogleFormIframe(values, cachedFbzx);
  return { ok: true, via: "iframe", fallback: true };
}

export function initContactForm(form) {
  if (!form) return;

  loadGoogleFormMeta();

  const name = form.querySelector("#contact-name");
  const phone = form.querySelector("#contact-phone");
  const email = form.querySelector("#contact-email");
  const message = form.querySelector("#contact-message");
  const submitBtn = form.querySelector('button[type="submit"]');

  const fields = [
    {
      el: name,
      err: form.querySelector('[data-error-for="name"]'),
      test: (v) => v.trim().length > 0,
      msg: "Please enter your name.",
    },
    {
      el: phone,
      err: form.querySelector('[data-error-for="phone"]'),
      test: validatePhone,
      msg:
        "Phone number is invalid. Use 9-15 digits, optional + at start. Example: +84 775 120 913 or 0775 120 913.",
    },
    {
      el: email,
      err: form.querySelector('[data-error-for="email"]'),
      test: validateEmail,
      msg: "Email address is invalid. Example: yourname@gmail.com",
    },
    {
      el: message,
      err: form.querySelector('[data-error-for="message"]'),
      test: (v) => v.trim().length > 0,
      msg: "Please enter a message.",
    },
  ];

  const runFieldValidation = ({ el: input, err, test, msg }) => {
    if (!input) return true;
    const pass = test(input.value);
    if (err) err.textContent = pass ? "" : msg;
    return pass;
  };

  fields.forEach((field) => {
    if (!field.el) return;
    field.el.addEventListener("blur", () => runFieldValidation(field));
    field.el.addEventListener("input", () => {
      if (field.err?.textContent) runFieldValidation(field);
    });
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    let valid = true;
    fields.forEach((field) => {
      if (!runFieldValidation(field)) valid = false;
    });

    if (!valid) {
      showToast("Please fix the highlighted fields.", "error");
      return;
    }

    const values = {
      name: name.value.trim(),
      phone: phone.value.trim(),
      email: email.value.trim(),
      message: message.value.trim(),
    };

    if (submitBtn) submitBtn.disabled = true;

    try {
      const result = await submitContact(values);
      if (result.ok) {
        showToast("Thanks — your message is on its way.", "success");
        form.reset();
      } else {
        showToast("Could not send. Please email lndangkhoi1008@gmail.com directly.", "error");
      }
    } catch {
      showToast("Something went wrong. Try again or email directly.", "error");
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
}
