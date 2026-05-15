/**
 * Merge missing home fields into existing data/cms.json (non-destructive).
 */
import { readCms, writeCms } from "./cms-lib.mjs";

const cms = readCms();
const h = cms.home || {};

h.hero = {
  ...h.hero,
  introLine1Html:
    h.hero?.introLine1Html ||
    "Xin chào, <em>I'm da'Koj</em>",
  introLine2Html:
    h.hero?.introLine2Html ||
    'Welcome to <span class="accent">My Portfolio!!!</span>',
  ctaPrimary: h.hero?.ctaPrimary || { label: "View My Project", href: "#projects-ui" },
  ctaSecondary: h.hero?.ctaSecondary || { label: "View My Work", href: "#how-design" },
};

h.contact = {
  ...h.contact,
  location: h.contact?.location || "Ho Chi Minh City, Vietnam",
  phone: h.contact?.phone || "+84 775 120 913",
  phoneHref: h.contact?.phoneHref || "tel:+84775120913",
  email: h.contact?.email || "lndangkhoi1008@gmail.com",
  emailHref: h.contact?.emailHref || "mailto:lndangkhoi1008@gmail.com",
  socialTitle: h.contact?.socialTitle || "Follow me on social",
};

if (h.stats?.[0] && h.stats[0].suffix == null) h.stats[0].suffix = "+";
if (h.stats?.[1] && h.stats[1].suffix == null) h.stats[1].suffix = "+";

cms.home = h;
writeCms(cms);
console.log("Merged home fields into data/cms.json");
