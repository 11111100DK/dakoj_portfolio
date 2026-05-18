/**
 * Contact form → Google Form (POST trực tiếp, no-cors)
 */

const GOOGLE_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLScWbO6DYPrHuSH-RK-ILx9KF8fZjhsriE6XhIxhmaa-0x55Cw/formResponse";

const ENTRY = {
  name: "entry.426633371",
  phone: "entry.358146300",
  email: "entry.672948851",
  message: "entry.299149997",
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

  const nameInput = form.querySelector("#contact-name");
  const phoneInput = form.querySelector("#contact-phone");
  const emailInput = form.querySelector("#contact-email");
  const messageInput = form.querySelector("#contact-message");
  const submitBtn = form.querySelector('button[type="submit"]');

  const fields = [
    {
      el: nameInput,
      err: form.querySelector('[data-error-for="name"]'),
      test: (v) => v.trim().length > 0,
      msg: "Please enter your name.",
    },
    {
      el: phoneInput,
      err: form.querySelector('[data-error-for="phone"]'),
      test: validatePhone,
      msg:
        "Phone number is invalid. Use 9-15 digits, optional + at start. Example: +84 775 120 913 or 0775 120 913.",
    },
    {
      el: emailInput,
      err: form.querySelector('[data-error-for="email"]'),
      test: validateEmail,
      msg: "Email address is invalid. Example: yourname@gmail.com",
    },
    {
      el: messageInput,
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

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    let valid = true;
    fields.forEach((field) => {
      if (!runFieldValidation(field)) valid = false;
    });

    if (!valid) {
      showToast("Almost there — please fix the highlighted fields and try again.", "error");
      return;
    }

    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    const formData = new FormData();
    formData.append(ENTRY.name, name);
    formData.append(ENTRY.phone, phone);
    formData.append(ENTRY.email, email);
    formData.append(ENTRY.message, message);

    if (submitBtn) submitBtn.disabled = true;

    fetch(GOOGLE_FORM_URL, {
      method: "POST",
      body: formData,
      mode: "no-cors",
    })
      .then(() => {
        showToast("Thanks — your message is on its way. I'll be in touch soon.", "success");
        form.reset();
      })
      .catch(() => {
        showToast(
          "We couldn't send your message. Please try again or email me at lndangkhoi1008@gmail.com.",
          "error",
        );
      })
      .finally(() => {
        if (submitBtn) submitBtn.disabled = false;
      });
  });
}
