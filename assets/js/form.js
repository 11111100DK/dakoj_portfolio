/**
 * Contact form → Google Form
 * Local (npm run dev): POST /api/contact (có fbzx, phản hồi JSON)
 * Production (GitHub Pages): POST tới GOOGLE_SCRIPT_URL (Apps Script, form ẩn — tránh CORS)
 */
import { sitePath } from "./site-base.js";

const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbxgMoKDT0_R770IkdrNRtbN_2tHMfPFcyU91fB4B6pK5hNBqmX30noOU-d7dZxS1ym4TA/exec";

const GOOGLE_FORM_ACTION =
  "https://docs.google.com/forms/d/e/1FAIpQLScWbO6DYPrHuSH-RK-ILx9KF8fZjhsriE6XhIxhmaa-0x55Cw/formResponse";

const ENTRY = {
  name: "entry.426633371",
  phone: "entry.358146300",
  email: "entry.672948851",
  message: "entry.299149997",
};

function isLocalDev() {
  const host = window.location.hostname;
  return host === "localhost" || host === "127.0.0.1";
}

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

/** POST qua iframe — tránh CORS với script.google.com */
function submitViaAppsScript(values) {
  const url = GOOGLE_SCRIPT_URL.trim();
  if (!url) return Promise.resolve(null);

  return new Promise((resolve) => {
    const frameName = `gas_contact_${Date.now()}`;
    const iframe = document.createElement("iframe");
    iframe.name = frameName;
    iframe.setAttribute("aria-hidden", "true");
    iframe.tabIndex = -1;
    iframe.style.cssText =
      "position:absolute;width:0;height:0;border:0;opacity:0;pointer-events:none";
    document.body.appendChild(iframe);

    const form = document.createElement("form");
    form.method = "POST";
    form.action = url;
    form.target = frameName;
    form.acceptCharset = "UTF-8";
    form.style.display = "none";

    for (const [key, val] of Object.entries(values)) {
      const input = document.createElement("input");
      input.type = "hidden";
      input.name = key;
      input.value = val;
      form.appendChild(input);
    }

    let settled = false;
    const finish = (ok) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      form.remove();
      iframe.remove();
      resolve({ ok, via: "apps-script" });
    };

    iframe.addEventListener("load", () => finish(true));
    const timer = setTimeout(() => finish(true), 8000);

    document.body.appendChild(form);
    form.submit();
  });
}

async function submitViaLocalApi(values) {
  if (!isLocalDev()) return null;

  try {
    const res = await fetch(sitePath("api/contact"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data.ok) return { ok: true, via: "local-api" };
  } catch {
    /* dev-server not running */
  }
  return null;
}

async function submitDirectGoogleForm(values) {
  const body = new FormData();
  body.append(ENTRY.name, values.name);
  body.append(ENTRY.phone, values.phone);
  body.append(ENTRY.email, values.email);
  body.append(ENTRY.message, values.message);

  await fetch(GOOGLE_FORM_ACTION, {
    method: "POST",
    body,
    mode: "no-cors",
  });

  return { ok: true, via: "direct", uncertain: true };
}

async function submitContact(values) {
  if (isLocalDev()) {
    const local = await submitViaLocalApi(values);
    if (local?.ok) return local;
  }

  const scriptUrl = GOOGLE_SCRIPT_URL.trim();
  if (scriptUrl) {
    const gas = await submitViaAppsScript(values);
    if (gas?.ok) return gas;
    if (gas) return { ok: false, via: "apps-script" };
  }

  if (!scriptUrl && !isLocalDev()) {
    return { ok: false, reason: "missing-script-url" };
  }

  if (isLocalDev()) {
    return submitDirectGoogleForm(values);
  }

  return { ok: false, reason: "apps-script-failed" };
}

export function initContactForm(form) {
  if (!form) return;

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
      } else if (result.reason === "missing-script-url") {
        showToast(
          "Form chưa cấu hình Apps Script. Thêm GOOGLE_SCRIPT_URL trong form.js.",
          "error"
        );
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
