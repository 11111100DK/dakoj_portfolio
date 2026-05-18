/**
 * Google Apps Script — Contact form relay (portfolio → Google Form Responses)
 *
 * SETUP:
 * 1. https://script.google.com → New project
 * 2. Paste this entire file → Save
 * 3. Deploy → New deployment → Type: Web app
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 4. Copy Web app URL (ends with /exec)
 * 5. Paste into assets/js/form.js → GOOGLE_SCRIPT_URL
 *
 * Optional: set SPREADSHEET_ID to also log rows (create a Sheet, copy ID from URL).
 */

var FORM_ID = "1FAIpQLScWbO6DYPrHuSH-RK-ILx9KF8fZjhsriE6XhIxhmaa-0x55Cw";
var ENTRY = {
  name: "entry.426633371",
  phone: "entry.358146300",
  email: "entry.672948851",
  message: "entry.299149997",
};

/** Leave empty to skip Sheet backup. Example: "1abc...xyz" from Sheet URL */
var SPREADSHEET_ID = "";

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function doGet() {
  return jsonResponse({ ok: true, service: "contact-relay" });
}

function parseBody_(e) {
  if (e.parameter && (e.parameter.name || e.parameter.email)) {
    return {
      name: e.parameter.name,
      phone: e.parameter.phone,
      email: e.parameter.email,
      message: e.parameter.message,
    };
  }
  var raw = e.postData && e.postData.contents ? e.postData.contents : "{}";
  try {
    return JSON.parse(raw);
  } catch (err) {
    return {};
  }
}

function fetchFbzx_() {
  var html = UrlFetchApp.fetch(
    "https://docs.google.com/forms/d/e/" + FORM_ID + "/viewform",
    { muteHttpExceptions: true }
  ).getContentText();
  var m = html.match(/name="fbzx" value="([^"]+)"/);
  return m ? m[1] : "";
}

function appendToSheet_(data) {
  if (!SPREADSHEET_ID) return;
  var sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheets()[0];
  sheet.appendRow([
    new Date(),
    data.name || "",
    data.phone || "",
    data.email || "",
    data.message || "",
  ]);
}

function submitToGoogleForm_(data) {
  var fbzx = fetchFbzx_();
  var payload = {
    "entry.426633371": String(data.name || "").trim(),
    "entry.358146300": String(data.phone || "").trim(),
    "entry.672948851": String(data.email || "").trim(),
    "entry.299149997": String(data.message || "").trim(),
    fvv: "1",
    draft: "0",
    pageHistory: "0",
  };
  if (fbzx) payload.fbzx = fbzx;

  var res = UrlFetchApp.fetch(
    "https://docs.google.com/forms/d/e/" + FORM_ID + "/formResponse",
    {
      method: "post",
      payload: payload,
      muteHttpExceptions: true,
      followRedirects: false,
    }
  );

  var code = res.getResponseCode();
  return code === 200 || code === 302;
}

function doPost(e) {
  try {
    var data = parseBody_(e);

    if (!data.name || !data.phone || !data.email || !data.message) {
      return jsonResponse({ ok: false, error: "Missing required fields" });
    }

    appendToSheet_(data);
    var sent = submitToGoogleForm_(data);

    return jsonResponse({ ok: sent });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  }
}
