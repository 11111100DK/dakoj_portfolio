/**
 * Apply Weddi case study content → cms.json + regenerate weddi.html
 *   node scripts/patch-weddi-content.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { regenerateUiUxFromCms } from "./ui-ux-case-study-lib.mjs";
import { syncProjectsDataFile, syncUiUxCardFromDetail } from "./cms-lib.mjs";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const cmsPath = path.join(root, "data", "cms.json");
const cms = JSON.parse(fs.readFileSync(cmsPath, "utf8"));

const idx = cms.projects.uiUx.findIndex((p) => p.slug === "weddi");
if (idx < 0) {
  console.error("weddi not found in cms.json");
  process.exit(1);
}

const card = cms.projects.uiUx[idx];
const prev = card.detail || {};

card.title = "Weddi";
card.tags = [
  "Product Design",
  "UX Research",
  "Wedding Tech",
  "Dashboard Design",
  "Design System",
];
card.image = card.image || "assets/img/Project/Weddi.png";

card.detail = {
  sectionVisibility: prev.sectionVisibility || {
    hero: true,
    overview: true,
    problem: true,
    research: true,
    sitemap: true,
    userflow: true,
    wireframes: true,
    uidesign: true,
    designsystem: true,
    impact: true,
    explore: true,
  },
  hero: {
    eyebrow: "Helping couples plan weddings with less stress — and more meaning.",
    exploreUrl: prev.hero?.exploreUrl || "#",
    exploreCta: "View Product Experience",
    coverImages: prev.hero?.coverImages?.length
      ? prev.hero.coverImages
      : [{ src: "assets/img/Project/Weddi.png", alt: "Weddi — Hero cover" }],
  },
  overview: {
    paragraphs: [
      "Weddi is a digital wedding platform designed for couples and wedding planners to simplify the entire wedding journey — from planning logistics to creating a personalized wedding website.",
      "The product combines emotional storytelling with practical planning tools, allowing users to manage guests, budgets, timelines, RSVP, seating plans, and wedding memories through a single ecosystem.",
      "A wedding planning platform that combines personalized wedding websites with practical planning tools, helping couples manage guests, budgets, timelines, and memories in one place.",
    ],
    platform: "Responsive Website + Mobile Experience",
    industry: "Wedding Technology",
    team: "Small Product Team",
    timeline: "4 Months",
    teamStructure: ["Product Owner", "UX/UI Designer", "Developers"],
    logoImage: prev.overview?.logoImage || "assets/img/placeholders/logo-client.svg",
    role: "Product Designer / UX Researcher",
    checklist: [
      "UX Research",
      "Product Strategy",
      "Information Architecture",
      "User Flow",
      "Wireframing",
      "UI Design",
      "Design System",
    ],
    users: ["Couples planning weddings", "Wedding Planners"],
    why: "Wedding planning is fragmented, stressful, and often spread across disconnected tools.",
    hmw: "How might we help couples organize weddings efficiently while making the experience feel personal and memorable?",
  },
  problem: {
    intro: "",
    pains: [
      {
        n: 1,
        title: "Fragmented Wedding Planning",
        desc: "Planning tools are often spread across multiple platforms, making organization difficult.",
        symptoms: [
          "Budget tracking feels disconnected",
          "Guest management is manual",
          "Timeline planning becomes overwhelming",
        ],
      },
      {
        n: 2,
        title: "Lack of Personalization",
        desc: "Most wedding websites feel generic and difficult to customize.",
        symptoms: [
          "Limited design flexibility",
          "No emotional storytelling",
          "Poor personalization options",
        ],
      },
      {
        n: 3,
        title: "Poor Planning Experience",
        desc: "Existing platforms often prioritize aesthetics over functionality.",
        symptoms: [
          "Difficult mobile experience",
          "Slow performance",
          "Complicated setup process",
        ],
      },
    ],
    bizGoals: [
      "Create an all-in-one wedding planning platform",
      "Increase user retention through personalized experiences",
      "Support both couples and wedding planners",
      "Build a scalable wedding website ecosystem",
    ],
    userGoals: [
      "Plan weddings without unnecessary stress",
      "Manage guests and budgets easily",
      "Create personalized wedding websites",
      "Preserve wedding memories digitally",
    ],
  },
  research: {
    summaryIntro:
      "To better understand wedding planning behaviors, I conducted user interviews with couples, frequent wedding platform users, and wedding planners — focusing on planning frustrations, emotional expectations, and feature priorities (4 engaged couples, 3 active platform users, 3 professional wedding planners).",
    featureImages: prev.research?.featureImages?.length
      ? prev.research.featureImages
      : [
          {
            src: "assets/img/placeholders/research-feature-analysis.svg",
            alt: "Weddi research summary",
          },
        ],
    keyInsights: [
      {
        label: "Insight 01",
        body: "Planning needs structure — users wanted a centralized platform to manage budgets, timelines, and guests without switching between tools.",
      },
      {
        label: "Insight 02",
        body: "Weddings are emotional products — couples valued personalization and storytelling as much as functionality.",
      },
      {
        label: "Insight 03",
        body: "Mobile experience matters — many users planned weddings on mobile and became frustrated with slow, complex interfaces.",
      },
    ],
    userQuotes: [
      "\"I want one place to manage guests and budgets without spreadsheets.\"",
      "\"Our wedding website should feel personal, not like a template.\"",
      "\"Planning becomes stressful when everything lives in different apps.\"",
    ],
    functionalNeedsList: [
      "Guest list management",
      "Budget tracking",
      "Wedding timeline planning",
      "RSVP collection",
      "Seating management",
      "Website customization",
    ],
    emotionalNeedsList: [
      "Feel in control during planning",
      "Create meaningful memories",
      "Express personal style",
      "Reduce planning anxiety",
    ],
    worksWell: [
      {
        title: "1. Personalized Wedding Website",
        body: "Customizable wedding pages tailored to each couple.",
        note: "→ Makes the wedding feel unique and memorable.",
      },
      {
        title: "2. Guest Management",
        body: "Manage invitations, RSVP status, groups, and attendance.",
        note: "→ Reduces manual coordination effort.",
      },
      {
        title: "3. Wedding Timeline Planner",
        body: "Track tasks and milestones before the wedding day.",
        note: "→ Keeps planning organized and stress-free.",
      },
      {
        title: "4. Budget Tracking",
        body: "Monitor estimated and actual wedding expenses.",
        note: "→ Helps couples stay financially organized.",
      },
      {
        title: "5. Seating Plan Management",
        body: "Assign guests to tables with visual organization tools.",
        note: "→ Simplifies event logistics.",
      },
      {
        title: "6. Wedding Memory Hub",
        body: "Store photos, wishes, and meaningful moments.",
        note: "→ Extends the wedding experience beyond the event.",
      },
    ],
  },
  sitemap: {
    intro:
      "The information architecture was designed around two primary experiences: planning operations and wedding storytelling — reducing complexity while making guest management, budgets, timelines, seating, RSVP, and website customization easy to discover across landing, authentication, dashboard, and profile areas.",
    images: prev.sitemap?.images?.length
      ? prev.sitemap.images
      : [{ src: "assets/img/placeholders/sitemap.svg", alt: "Weddi site map" }],
  },
  userflow: {
    intro:
      "Critical journeys include account onboarding (sign up → wedding profile → template → dashboard), wedding website creation and publish, guest management with RSVP tracking, guest-facing RSVP on the live site, and budget tracking — each designed for clear success states and minimal friction.",
    images: prev.userflow?.images?.length
      ? prev.userflow.images
      : [{ src: "assets/img/placeholders/user-flow.svg", alt: "Weddi user flow" }],
  },
  wireframes: {
    intro:
      "Wireframes validated information hierarchy and planning complexity — exploring dashboard organization, guest management workflows, wedding website editing, RSVP interactions, budget tracking visibility, and mobile responsiveness with clarity over visual styling.",
    images: prev.wireframes?.images?.length
      ? prev.wireframes.images
      : [{ src: "assets/img/placeholders/wireframes.svg", alt: "Weddi wireframes" }],
  },
  uidesign: {
    intro:
      "The interface balances romantic aesthetics with functional clarity — elegant, lightweight, and emotionally warm through clear hierarchy, inline editing, simple dashboard navigation, guided onboarding, and mobile-first responsiveness.",
    images: prev.uidesign?.images?.length
      ? prev.uidesign.images
      : [{ src: "assets/img/placeholders/ui-screens.svg", alt: "Weddi UI design" }],
    gridImages: prev.uidesign?.gridImages || [
      { src: "assets/img/placeholders/ui-detail-1.svg", alt: "Weddi UI detail" },
      { src: "assets/img/placeholders/ui-detail-2.svg", alt: "Weddi UI detail 2" },
    ],
  },
  designsystem: {
    intro:
      "The design system created a scalable product language with typography scale, spacing system, color hierarchy, responsive grid, and reusable components — navigation, cards, forms, filters, tables, modals, status indicators, and dashboard widgets.",
    images: prev.designsystem?.images?.length
      ? prev.designsystem.images
      : [
          {
            src: "assets/img/placeholders/design-system.svg",
            alt: "Weddi design system",
          },
        ],
  },
  impact: {
    outcomes: [
      "Simplified wedding planning workflow",
      "Reduced friction across guest management",
      "Improved personalization experience",
      "Better mobile usability",
    ],
    improvements: [
      "Centralized wedding planning",
      "Faster website creation flow",
      "More structured guest tracking",
      "Easier budget visibility",
    ],
    future: [
      "Vendor marketplace integration",
      "Multi-language support",
      "AI wedding recommendations",
      "Wedding planner collaboration tools",
      "Enhanced memory archive",
    ],
  },
  explore: {
    title: "Explore Weddi",
    text: "Experience how couples can plan weddings, manage guests, and create personalized wedding websites in one seamless platform.",
    exploreUrl: prev.explore?.exploreUrl || prev.hero?.exploreUrl || "#",
    ctaLabel: "Explore Live Product",
    images: prev.explore?.images?.length
      ? prev.explore.images
      : [{ src: "assets/img/placeholders/product-live.svg", alt: "Weddi live product" }],
  },
  next: prev.next || { slug: "feelshop", title: "FeelShop" },
};

syncUiUxCardFromDetail(card);
cms.projects.uiUx[idx] = card;
fs.writeFileSync(cmsPath, JSON.stringify(cms, null, 2) + "\n", "utf8");
console.log("Updated data/cms.json");

syncProjectsDataFile(cms);
console.log("Updated assets/js/projects-data.js");

const { written } = regenerateUiUxFromCms(cms, { rootDir: root, slug: "weddi" });
console.log("Regenerated:", written.join(", "));
