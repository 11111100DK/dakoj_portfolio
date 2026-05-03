/**
 * Contact validation + Google Form POST.
 *
 * Replace GOOGLE_FORM_ACTION and entry IDs with your live form:
 * 1. Create a Google Form → Send → link icon → shorten URL
 * 2. Inspect form HTML or use pre-filled link to discover entry.XXXXX keys
 */

const GOOGLE_FORM_ACTION =
  "https://docs.google.com/forms/d/e/1FAIpQLSf_REPLACE_WITH_YOUR_FORM_ID/formResponse";

const ENTRY = {
  name: "entry.0000000",
  phone: "entry.0000001",
  email: "entry.0000002",
  message: "entry.0000003",
};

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

export function initContactForm(form) {
  if (!form) return;

  const name = form.querySelector("#contact-name");
  const phone = form.querySelector("#contact-phone");
  const email = form.querySelector("#contact-email");
  const message = form.querySelector("#contact-message");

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
      msg:
        "Email address is invalid. Example: yourname@gmail.com",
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

  // Validate on blur for immediate, detailed feedback
  fields.forEach((field) => {
    if (!field.el) return;
    field.el.addEventListener("blur", () => runFieldValidation(field));
    field.el.addEventListener("input", () => {
      if (field.err?.textContent) runFieldValidation(field);
    });
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    let ok = true;
    fields.forEach((field) => {
      const pass = runFieldValidation(field);
      if (!pass) ok = false;
    });

    if (!ok) {
      showToast("Please fix the highlighted fields.", "error");
      return;
    }

    if (GOOGLE_FORM_ACTION.includes("REPLACE")) {
      showToast("Form endpoint not configured — demo success.", "success");
      form.reset();
      return;
    }

    const body = new URLSearchParams();
    body.append(ENTRY.name, name.value.trim());
    body.append(ENTRY.phone, phone.value.trim());
    body.append(ENTRY.email, email.value.trim());
    body.append(ENTRY.message, message.value.trim());

    try {
      await fetch(GOOGLE_FORM_ACTION, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
      showToast("Thanks — your message is on its way.", "success");
      form.reset();
    } catch {
      showToast("Something went wrong. Try again or email directly.", "error");
    }
  });
}
