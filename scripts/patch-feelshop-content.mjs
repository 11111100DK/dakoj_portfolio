/**
 * Apply FeelShop case study content → cms.json + regenerate feelshop.html
 *   node scripts/patch-feelshop-content.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { regenerateUiUxFromCms } from "./ui-ux-case-study-lib.mjs";
import { syncProjectsDataFile, syncUiUxCardFromDetail } from "./cms-lib.mjs";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const cmsPath = path.join(root, "data", "cms.json");
const cms = JSON.parse(fs.readFileSync(cmsPath, "utf8"));

const idx = cms.projects.uiUx.findIndex((p) => p.slug === "feelshop");
if (idx < 0) {
  console.error("feelshop not found in cms.json");
  process.exit(1);
}

const card = cms.projects.uiUx[idx];
const prev = card.detail || {};

card.title = "FeelShop";
card.tags = [
  "Product Design",
  "UX Research",
  "E-commerce",
  "SaaS Plugin System",
  "Design System",
];
card.image = card.image || "assets/img/Project/FeelShop.png";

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
    eyebrow:
      "Creating a smoother online shopping experience — for both customers and store owners.",
    exploreUrl: prev.hero?.exploreUrl || "#",
    exploreCta: "Explore Case Study",
    coverImages: prev.hero?.coverImages?.length
      ? prev.hero.coverImages
      : [{ src: "assets/img/Project/FeelShop.png", alt: "FeelShop — Hero cover" }],
  },
  overview: {
    paragraphs: [
      "FeelShop is an e-commerce platform focused on improving the online shopping experience through intuitive purchasing flows, transparent product information, and simplified checkout.",
      "Alongside the storefront experience, the platform introduces FeelShop Kit — a modular plugin ecosystem that enables businesses to integrate features like reviews, login, payments, and promotions into their existing stores with minimal technical effort.",
      "An e-commerce platform designed to improve product discovery, checkout, and trust, while introducing a modular plugin ecosystem that helps online stores scale faster.",
    ],
    platform: "Responsive Web Platform",
    industry: "E-commerce / SaaS",
    team: "Small Product Team",
    timeline: "3 Months",
    teamStructure: ["Stakeholders", "Product Designer", "Developers"],
    logoImage: prev.overview?.logoImage || "assets/img/placeholders/logo-client.svg",
    role: "UX Researcher & UX/UI Designer",
    checklist: [
      "UX Research",
      "User Interviews",
      "Information Architecture",
      "User Flows",
      "Wireframes",
      "UI Design",
      "Prototyping",
    ],
    users: [
      "Online shoppers",
      "Small business owners",
      "Mid-size e-commerce businesses",
    ],
    why: "Existing shopping experiences often feel fragmented, while plugin integrations remain overly technical.",
    hmw: "How might we simplify online shopping while making e-commerce tools easier to integrate and scale?",
  },
  problem: {
    intro: "",
    pains: [
      {
        n: 1,
        title: "Friction in Online Shopping",
        desc: "Users often struggle with unclear navigation and inefficient checkout experiences.",
        symptoms: [
          "Difficult product discovery",
          "Complicated checkout flows",
          "Poor mobile shopping experience",
        ],
      },
      {
        n: 2,
        title: "Low Trust During Purchase",
        desc: "Customers hesitate when product information lacks transparency.",
        symptoms: [
          "Limited product reviews",
          "Unclear order tracking",
          "Low payment confidence",
        ],
      },
      {
        n: 3,
        title: "Complex Plugin Integration",
        desc: "Store owners want additional features without technical complexity.",
        symptoms: [
          "Difficult installation process",
          "Performance concerns",
          "Lack of onboarding documentation",
        ],
      },
    ],
    bizGoals: [
      "Increase trust in online purchasing",
      "Improve store scalability through plugins",
      "Reduce operational friction for merchants",
      "Strengthen FeelShop as a reliable ecosystem",
    ],
    userGoals: [
      "Find products faster",
      "Checkout with confidence",
      "Access flexible payment methods",
      "Easily install and manage plugins",
    ],
  },
  research: {
    summaryIntro:
      "Research included stakeholder interviews, competitive analysis, and remote user interviews across shoppers and business owners — focusing on purchase behaviors, technical barriers, and trust signals (3 frequent online shoppers, 3 small store owners, 2 mid-sized business owners).",
    featureImages: prev.research?.featureImages?.length
      ? prev.research.featureImages
      : [
          {
            src: "assets/img/placeholders/research-feature-analysis.svg",
            alt: "FeelShop research summary",
          },
        ],
    keyInsights: [
      {
        label: "Insight 01",
        body: "Trust directly impacts conversion — users relied heavily on authentic reviews, transparent product details, and order visibility before purchasing.",
      },
      {
        label: "Insight 02",
        body: "First-time usability matters — clear navigation and frictionless checkout strongly influenced purchase confidence.",
      },
      {
        label: "Insight 03",
        body: "Store owners prioritize simplicity — businesses wanted plug-and-play integrations without slowing down website performance.",
      },
    ],
    userQuotes: [
      "\"I want to find products quickly without getting lost.\"",
      "\"Plugins should be easy to install without technical headaches.\"",
      "\"I only trust stores with real reviews and clear delivery updates.\"",
    ],
    functionalNeedsList: [
      "Smart product search",
      "Secure checkout",
      "Order tracking",
      "Product reviews",
      "Flexible payment options",
      "Plugin customization",
    ],
    emotionalNeedsList: [
      "Feel confident before purchasing",
      "Save time while shopping",
      "Reduce technical frustration",
      "Build trust in the platform",
    ],
    worksWell: [
      {
        title: "1. Smart Product Discovery",
        body: "Improved search and filtering to help users find products faster.",
        note: "→ Reduces browsing friction.",
      },
      {
        title: "2. Secure Checkout",
        body: "Simplified checkout with multiple payment methods.",
        note: "→ Creates purchase confidence.",
      },
      {
        title: "3. Product Review System",
        body: "Verified ratings and customer feedback.",
        note: "→ Builds trust before purchase.",
      },
      {
        title: "4. Order Management",
        body: "Track order progress and delivery updates.",
        note: "→ Improves purchase transparency.",
      },
      {
        title: "5. FeelShop Kit Plugins",
        body: "Modular integrations for payments, login, reviews, and promotions.",
        note: "→ Makes store customization easier.",
      },
      {
        title: "6. Personalized Recommendations",
        body: "AI-driven product suggestions based on browsing behavior.",
        note: "→ Helps users discover relevant products faster.",
      },
    ],
  },
  sitemap: {
    intro:
      "The information architecture was designed around two core experiences: shopping efficiency and merchant management — making product discovery, checkout, account, merchant dashboard, and FeelShop Kit plugin areas easy to navigate with reduced friction.",
    images: prev.sitemap?.images?.length
      ? prev.sitemap.images
      : [{ src: "assets/img/placeholders/sitemap.svg", alt: "FeelShop site map" }],
  },
  userflow: {
    intro:
      "Critical journeys include the shopping path (browse → product detail → cart → checkout → confirmation), user registration, product reviews from order history, FeelShop Kit plugin installation from the merchant dashboard, and merchant order fulfillment — each with clear decision points and success states.",
    images: prev.userflow?.images?.length
      ? prev.userflow.images
      : [{ src: "assets/img/placeholders/user-flow.svg", alt: "FeelShop user flow" }],
  },
  wireframes: {
    intro:
      "Low-fidelity wireframes validated navigation, shopping hierarchy, and checkout simplicity — exploring homepage, product listing, product detail, cart, checkout, and merchant dashboard with a focus on reducing cognitive load across critical shopping flows.",
    images: prev.wireframes?.images?.length
      ? prev.wireframes.images
      : [{ src: "assets/img/placeholders/wireframes.svg", alt: "FeelShop wireframes" }],
  },
  uidesign: {
    intro:
      "The interface was designed to feel modern, reliable, and conversion-focused — balancing clean layouts with product clarity through clear hierarchy, sticky purchase actions, progressive checkout, fast filtering, and mobile-first responsiveness.",
    images: prev.uidesign?.images?.length
      ? prev.uidesign.images
      : [{ src: "assets/img/placeholders/ui-screens.svg", alt: "FeelShop UI design" }],
    gridImages: prev.uidesign?.gridImages || [
      { src: "assets/img/placeholders/ui-detail-1.svg", alt: "FeelShop UI detail" },
      { src: "assets/img/placeholders/ui-detail-2.svg", alt: "FeelShop UI detail 2" },
    ],
  },
  designsystem: {
    intro:
      "The design system supports a scalable e-commerce ecosystem across storefronts and plugin experiences — with typography scale, grid system, color hierarchy, responsive spacing, and components including product cards, navigation, checkout forms, filters, modals, status tags, tables, and plugin cards.",
    images: prev.designsystem?.images?.length
      ? prev.designsystem.images
      : [
          {
            src: "assets/img/placeholders/design-system.svg",
            alt: "FeelShop design system",
          },
        ],
  },
  impact: {
    outcomes: [
      "Simplified shopping journeys",
      "Reduced checkout friction",
      "Improved trust signals through reviews",
      "Easier plugin onboarding for merchants",
    ],
    improvements: [
      "Faster product discovery",
      "Better payment flexibility",
      "Clearer order visibility",
      "More scalable merchant ecosystem",
    ],
    future: [
      "Mobile application",
      "International payment support",
      "Marketing automation tools",
      "Loyalty & rewards system",
      "AI-powered customer support",
    ],
  },
  explore: {
    title: "Explore FeelShop",
    text: "Discover a shopping platform designed to improve customer confidence and simplify store management through modular integrations.",
    exploreUrl: prev.explore?.exploreUrl || prev.hero?.exploreUrl || "#",
    ctaLabel: "View Prototype",
    images: prev.explore?.images?.length
      ? prev.explore.images
      : [{ src: "assets/img/placeholders/product-live.svg", alt: "FeelShop live product" }],
  },
  next: prev.next || { slug: "sbsschool", title: "SBS School" },
};

syncUiUxCardFromDetail(card);
cms.projects.uiUx[idx] = card;
fs.writeFileSync(cmsPath, JSON.stringify(cms, null, 2) + "\n", "utf8");
console.log("Updated data/cms.json");

syncProjectsDataFile(cms);
console.log("Updated assets/js/projects-data.js");

const { written } = regenerateUiUxFromCms(cms, { rootDir: root, slug: "feelshop" });
console.log("Regenerated:", written.join(", "));
