/**
 * Apply QTable POS case study content → cms.json + regenerate qtablepos.html
 *   node scripts/patch-qtablepos-content.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { regenerateUiUxFromCms } from "./ui-ux-case-study-lib.mjs";
import { syncProjectsDataFile } from "./cms-lib.mjs";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const cmsPath = path.join(root, "data", "cms.json");
const cms = JSON.parse(fs.readFileSync(cmsPath, "utf8"));

const idx = cms.projects.uiUx.findIndex((p) => p.slug === "qtablepos");
if (idx < 0) {
  console.error("qtablepos not found in cms.json");
  process.exit(1);
}

const card = cms.projects.uiUx[idx];
const prev = card.detail || {};

card.title = "QTable POS";
card.description =
  "QTable POS is a tablet and mobile-based point-of-sale system built to simplify in-store operations, accelerate checkout flows, and centralize sales management for growing businesses.";
card.tags = [
  "Point of Sale",
  "Retail Operations",
  "Mobile POS",
  "QR Payment",
  "Sales Management",
];
card.image = card.image || "assets/img/Project/QTablePOS.png";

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
    eyebrow: "Fast, touch-first POS designed for modern retail operations.",
    exploreUrl: prev.hero?.exploreUrl || "#",
    exploreCta: "Explore the Product",
    coverImages: prev.hero?.coverImages?.length
      ? prev.hero.coverImages
      : [{ src: "assets/img/Project/QTablePOS.png", alt: "QTable POS — Hero cover" }],
  },
  overview: {
    paragraphs: [
      "QTable POS is a mobile-first POS application within the QTable ecosystem, designed for retail stores, cafes, service businesses, and small operational teams. The product focuses on fast checkout interactions, simplified inventory management, and flexible QR payment experiences.",
      "The challenge was creating a lightweight POS experience that remained powerful enough for operational workflows while still being easy for new staff to learn within minutes.",
    ],
    platform: "iOS, Android, Tablet POS",
    industry: "RetailTech / POS / Operations",
    team: "Small Product Team",
    timeline: "~3 Months",
    teamStructure: ["Product Designer", "Developers", "Stakeholders"],
    logoImage: prev.overview?.logoImage || "assets/img/placeholders/logo-client.svg",
    role: "Product Designer",
    checklist: [
      "UX Research",
      "Product Strategy",
      "User Flow",
      "Wireframing",
      "UI Design",
      "Design System",
    ],
    users: [
      "Cashiers",
      "Store Owners",
      "Retail Staff",
      "Small Businesses",
      "Fashion stores, accessory shops, cafes, booking services",
    ],
    why: "Many small businesses still rely on fragmented POS tools, slow checkout systems, or manual workflows that reduce operational efficiency during busy hours. QTable POS was created to provide a faster, touch-optimized experience that centralizes sales, customers, inventory, and payments into one scalable system.",
    hmw: "How might we design a fast and intuitive POS experience that reduces operational friction while remaining scalable for multiple business types?",
  },
  problem: {
    intro: "",
    pains: [
      {
        n: 1,
        title: "Slow Checkout Operations",
        desc: "Busy stores struggled with inefficient order creation and payment workflows.",
        symptoms: [
          "Too many manual actions",
          "Slow product searching",
          "Delayed payment handling",
        ],
      },
      {
        n: 2,
        title: "Difficult Inventory Visibility",
        desc: "Staff lacked quick access to accurate stock information during sales operations.",
        symptoms: [
          "Inventory mismatches",
          "Weak stock tracking",
          "Poor product organization",
        ],
      },
      {
        n: 3,
        title: "Complex POS Interfaces",
        desc: "Many POS systems felt overwhelming for new employees.",
        symptoms: [
          "Dense dashboards",
          "High learning curve",
          "Inconsistent mobile usability",
        ],
      },
    ],
    bizGoals: [
      "Improve checkout speed",
      "Reduce operational friction",
      "Support QR-based payments",
      "Centralize sales management",
      "Create scalable POS infrastructure",
    ],
    userGoals: [
      "Create orders faster",
      "Find products instantly",
      "Process payments smoothly",
      "Reduce training time",
      "Manage operations on mobile/tablet",
    ],
  },
  research: {
    summaryIntro:
      "Research focused on retail cashier workflows, mobile POS behaviors, and operational bottlenecks during high-traffic hours. Methods included POS competitor analysis, workflow observation, store operation interviews, and mobile usability reviews.",
    featureImages: prev.research?.featureImages?.length
      ? prev.research.featureImages
      : [
          {
            src: "assets/img/placeholders/research-feature-analysis.svg",
            alt: "QTable POS research summary",
          },
        ],
    keyInsights: [
      {
        label: "Insight 01",
        body: "Speed was more important than feature density — cashiers prioritized fast interactions over advanced configurations.",
      },
      {
        label: "Insight 02",
        body: "Scanning reduced checkout friction — barcode and QR scanning significantly improved operational speed.",
      },
      {
        label: "Insight 03",
        body: "Touch-optimized layouts improved accuracy — large touch targets reduced mistakes during fast-paced sales operations.",
      },
    ],
    userQuotes: [
      '"I need to create orders in seconds, not minutes."',
      '"Searching products manually slows down the whole line."',
      '"Simple interfaces help new staff adapt much faster."',
    ],
    functionalNeedsList: [
      "Fast order creation",
      "Barcode & QR scanning",
      "Inventory visibility",
      "Customer tracking",
      "Flexible payment handling",
      "Mobile accessibility",
    ],
    emotionalNeedsList: [
      "Confidence during busy hours",
      "Faster customer service",
      "Lower operational stress",
      "Simpler onboarding experience",
    ],
    worksWell: [
      {
        title: "1. Fast Order Creation",
        body: "Touch-first order flow optimized for speed and minimal taps.",
        note: "→ Reduces checkout time during peak hours.",
      },
      {
        title: "2. Barcode & QR Scanning",
        body: "Supports camera scanning and external scanner devices.",
        note: "→ Improves product discovery and operational accuracy.",
      },
      {
        title: "3. QR Payment System",
        body: "Generate dynamic payment QR codes directly from orders.",
        note: "→ Creates a seamless cashless payment experience.",
      },
      {
        title: "4. Customer Management",
        body: "Track customer profiles, purchase history, and loyalty data.",
        note: "→ Supports repeat purchases and personalized service.",
      },
      {
        title: "5. Inventory Monitoring",
        body: "Real-time stock visibility with low-stock alerts.",
        note: "→ Helps businesses manage inventory proactively.",
      },
      {
        title: "6. Dashboard Analytics",
        body: "Sales overview with operational and revenue insights.",
        note: "→ Provides quick visibility into business performance.",
      },
    ],
  },
  sitemap: {
    intro:
      "The IA focused on high-frequency cashier actions and reducing navigation depth. Core actions remained reachable within 1–2 interactions to support fast-paced retail environments.",
    images: prev.sitemap?.images?.length
      ? prev.sitemap.images
      : [{ src: "assets/img/placeholders/sitemap.svg", alt: "QTable POS site map" }],
  },
  userflow: {
    intro:
      "The flows prioritized speed, minimal interaction cost, and touch-first usability. Most high-frequency actions were optimized for fast completion within busy retail environments.",
    images: prev.userflow?.images?.length
      ? prev.userflow.images
      : [{ src: "assets/img/placeholders/user-flow.svg", alt: "QTable POS user flow" }],
  },
  wireframes: {
    intro:
      "Wireframes focused heavily on checkout efficiency, touch interactions, and reducing operational friction during busy sales periods.",
    images: prev.wireframes?.images?.length
      ? prev.wireframes.images
      : [{ src: "assets/img/placeholders/wireframes.svg", alt: "QTable POS wireframes" }],
  },
  uidesign: {
    intro:
      "The interface was designed to feel fast, lightweight, and operationally clear. The UI prioritized visibility, touch accessibility, and quick interaction scanning.",
    images: prev.uidesign?.images?.length
      ? prev.uidesign.images
      : [{ src: "assets/img/placeholders/ui-screens.svg", alt: "QTable POS UI design" }],
    gridImages: prev.uidesign?.gridImages || [
      { src: "assets/img/placeholders/ui-detail-1.svg", alt: "QTable POS UI detail" },
      { src: "assets/img/placeholders/ui-detail-2.svg", alt: "QTable POS UI detail 2" },
    ],
  },
  designsystem: {
    intro:
      "The design system was built for scalability across multiple business types and operational workflows.",
    images: prev.designsystem?.images?.length
      ? prev.designsystem.images
      : [
          {
            src: "assets/img/placeholders/design-system.svg",
            alt: "QTable POS design system",
          },
        ],
  },
  impact: {
    outcomes: [
      "Faster checkout experience",
      "Reduced cashier interaction steps",
      "Improved mobile POS usability",
      "Simplified QR payment operations",
    ],
    improvements: [
      "Better operational visibility",
      "Faster onboarding for new staff",
      "Improved stock management flow",
      "Cleaner payment experience",
    ],
    future: [
      "AI sales recommendations",
      "Offline POS mode",
      "Kitchen display integration",
      "Multi-branch analytics",
      "Staff performance tracking",
      "Smart inventory forecasting",
    ],
  },
  explore: {
    title: "Live Product",
    text: "QTable POS was designed to simplify modern retail operations through a fast, touch-first checkout experience optimized for mobile and tablet environments.",
    exploreUrl: prev.explore?.exploreUrl || prev.hero?.exploreUrl || "#",
    ctaLabel: "View Product Experience",
    images: prev.explore?.images?.length
      ? prev.explore.images
      : [{ src: "assets/img/placeholders/product-live.svg", alt: "QTable POS live product" }],
  },
  next: prev.next || { slug: "netiq", title: "NetIQ" },
};

cms.projects.uiUx[idx] = card;
fs.writeFileSync(cmsPath, JSON.stringify(cms, null, 2) + "\n", "utf8");
console.log("Updated data/cms.json");

syncProjectsDataFile(cms);
console.log("Updated assets/js/projects-data.js");

const { written } = regenerateUiUxFromCms(cms, { rootDir: root, slug: "qtablepos" });
console.log("Regenerated:", written.join(", "));
