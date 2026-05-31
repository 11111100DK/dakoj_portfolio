/**
 * Apply True Moto Care App case study content → cms.json + regenerate truemotocareapp.html
 *   node scripts/patch-truemotocareapp-content.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { regenerateUiUxFromCms } from "./ui-ux-case-study-lib.mjs";
import { syncProjectsDataFile, syncUiUxCardFromDetail } from "./cms-lib.mjs";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const cmsPath = path.join(root, "data", "cms.json");
const cms = JSON.parse(fs.readFileSync(cmsPath, "utf8"));

const idx = cms.projects.uiUx.findIndex((p) => p.slug === "truemotocareapp");
if (idx < 0) {
  console.error("truemotocareapp not found in cms.json");
  process.exit(1);
}

const card = cms.projects.uiUx[idx];
const prev = card.detail || {};

card.title = "True Moto Care App";
card.tags = [
  "Motorcycle Service",
  "Booking App",
  "Roadside Assistance",
  "Mobile Commerce",
  "Vehicle Care",
];
card.image = card.image || "assets/img/Project/TrueMotoCareApp.png";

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
    eyebrow: "Making motorcycle maintenance easier, faster, and more transparent.",
    exploreUrl: prev.hero?.exploreUrl || "#",
    exploreCta: "Explore the App",
    coverImages: prev.hero?.coverImages?.length
      ? prev.hero.coverImages
      : [{ src: "assets/img/Project/TrueMotoCareApp.png", alt: "True Moto Care App — Hero cover" }],
  },
  overview: {
    paragraphs: [
      "True Moto Care is a mobile platform that helps riders book maintenance services, purchase genuine spare parts, request roadside assistance, and manage vehicle care from a single app.",
      "True Moto Care is a mobile application designed for motorcycle owners who want a more convenient and reliable vehicle maintenance experience. The platform combines service booking, spare part purchasing, rescue support, maintenance reminders, and vehicle-related content into one ecosystem.",
      "The project focused on reducing friction around vehicle maintenance while building trust through transparent pricing, genuine parts, and service accessibility.",
    ],
    platform: "iOS & Android App",
    industry: "Automotive / Service Booking",
    team: "Product Team",
    timeline: "~3–4 Months",
    teamStructure: ["Product Designer", "Developers", "Stakeholders"],
    logoImage: prev.overview?.logoImage || "assets/img/placeholders/logo-client.svg",
    role: "Product Designer",
    checklist: [
      "UX Research",
      "User Flow Design",
      "Wireframing",
      "UI Design",
      "Design System",
    ],
    users: ["Motorcycle Owners", "Daily Commuters", "Delivery Drivers"],
    why: "Motorcycle maintenance in Vietnam is often fragmented, inconsistent, and difficult to trust. Users frequently struggle with unclear pricing, long waiting times, and uncertainty around service quality. True Moto Care was designed to create a more transparent and convenient maintenance experience while connecting users directly to a trusted service ecosystem.",
    hmw: "How might we simplify motorcycle maintenance and service booking while increasing trust, convenience, and operational transparency?",
  },
  problem: {
    intro: "",
    pains: [
      {
        n: 1,
        title: "Unpredictable Maintenance Experience",
        desc: "Users often lacked visibility before visiting repair shops.",
        symptoms: ["Unclear pricing", "Long waiting times", "Inconsistent service quality"],
      },
      {
        n: 2,
        title: "Difficult Emergency Support",
        desc: "Breakdowns created stressful situations with limited support options.",
        symptoms: ["Hard to find nearby assistance", "Delayed response times", "Lack of service tracking"],
      },
      {
        n: 3,
        title: "Fragmented Vehicle Management",
        desc: "Vehicle-related services existed across multiple disconnected channels.",
        symptoms: [
          "No centralized maintenance history",
          "Difficult spare part discovery",
          "Missed maintenance schedules",
        ],
      },
    ],
    bizGoals: [
      "Increase booking conversions",
      "Strengthen customer retention",
      "Promote genuine spare part sales",
      "Expand service ecosystem adoption",
      "Improve customer engagement",
    ],
    userGoals: [
      "Book services quickly",
      "Find trusted spare parts",
      "Request roadside assistance easily",
      "Track maintenance schedules",
      "Access vehicle knowledge in one place",
    ],
  },
  research: {
    summaryIntro:
      "Research focused on motorcycle maintenance behaviors, booking experiences, and service trust challenges. User interviews and competitor reviews helped identify major friction points across the customer journey.",
    featureImages: prev.research?.featureImages?.length
      ? prev.research.featureImages
      : [
          {
            src: "assets/img/placeholders/research-feature-analysis.svg",
            alt: "True Moto Care App research summary",
          },
        ],
    keyInsights: [
      {
        label: "Insight 01",
        body: "Convenience drives adoption — users preferred booking services before arriving at stores.",
      },
      {
        label: "Insight 02",
        body: "Trust is a core decision factor — transparent pricing and genuine parts significantly influenced purchasing decisions.",
      },
      {
        label: "Insight 03",
        body: "Emergencies require immediate access — roadside assistance needed to remain highly visible and accessible.",
      },
    ],
    userQuotes: [
      "\"I don't want to wait hours just to change oil.\"",
      "\"I need to know the price before visiting a shop.\"",
      "\"When my bike breaks down, I need help immediately.\"",
    ],
    functionalNeedsList: [
      "Service booking",
      "Spare part purchasing",
      "Roadside assistance",
      "Maintenance reminders",
      "Store locator",
      "Vehicle information",
    ],
    emotionalNeedsList: [
      "Trust in service quality",
      "Confidence in pricing",
      "Safety during emergencies",
      "Convenience and time savings",
    ],
    worksWell: [
      {
        title: "1. Service Booking",
        body: "Users can schedule maintenance and repair appointments directly in the app.",
        note: "→ Reduces waiting time and improves planning.",
      },
      {
        title: "2. Spare Parts Marketplace",
        body: "Browse and select genuine replacement parts with transparent pricing.",
        note: "→ Increases purchasing confidence and product authenticity.",
      },
      {
        title: "3. Roadside Assistance",
        body: "Emergency support requests with location-based rescue services.",
        note: "→ Provides fast support during breakdown situations.",
      },
      {
        title: "4. Maintenance Reminders",
        body: "Automated reminders for regular vehicle servicing.",
        note: "→ Helps users maintain vehicle performance consistently.",
      },
      {
        title: "5. Store Locator",
        body: "Find nearby True Moto Care locations and service availability.",
        note: "→ Improves service accessibility.",
      },
      {
        title: "6. News & Knowledge Hub",
        body: "Motorcycle care articles, updates, promotions, and educational content.",
        note: "→ Keeps users informed and engaged.",
      },
    ],
  },
  sitemap: {
    intro:
      "The IA focused on high-frequency actions such as booking services, requesting rescue support, and purchasing spare parts. Core tasks remained accessible within a few interactions across authentication, home, booking, spare parts, roadside assistance, store locator, news & promotions, and profile.",
    images: prev.sitemap?.images?.length
      ? prev.sitemap.images
      : [{ src: "assets/img/placeholders/sitemap.svg", alt: "True Moto Care App site map" }],
  },
  userflow: {
    intro:
      "The experience prioritized speed, trust, and service accessibility. Critical flows include service booking (vehicle → service → store → time → confirm), spare parts purchase, roadside assistance with location-based rescue, maintenance reminders, and content discovery through the news & knowledge hub.",
    images: prev.userflow?.images?.length
      ? prev.userflow.images
      : [{ src: "assets/img/placeholders/user-flow.svg", alt: "True Moto Care App user flow" }],
  },
  wireframes: {
    intro:
      "Wireframes focused on simplifying service booking, emergency support access, and spare part discovery across mobile devices — exploring booking flow structure, emergency rescue access, product browsing patterns, vehicle management, mobile navigation hierarchy, and service status visibility.",
    images: prev.wireframes?.images?.length
      ? prev.wireframes.images
      : [{ src: "assets/img/placeholders/wireframes.svg", alt: "True Moto Care App wireframes" }],
  },
  uidesign: {
    intro:
      "The interface was designed to feel trustworthy, approachable, and operationally clear — balancing automotive reliability with modern mobile convenience through simplicity, transparent pricing, card-based navigation, sticky action buttons, and clear service progress states.",
    images: prev.uidesign?.images?.length
      ? prev.uidesign.images
      : [{ src: "assets/img/placeholders/ui-screens.svg", alt: "True Moto Care App UI design" }],
    gridImages: prev.uidesign?.gridImages || [
      { src: "assets/img/placeholders/ui-detail-1.svg", alt: "True Moto Care App UI detail" },
      { src: "assets/img/placeholders/ui-detail-2.svg", alt: "True Moto Care App UI detail 2" },
    ],
  },
  designsystem: {
    intro:
      "The system was designed for scalability across service booking, e-commerce, and roadside assistance experiences — with reusable typography, color tokens, grid system, radius values, and components including service cards, booking calendar, product cards, rescue status tracker, vehicle cards, and bottom navigation.",
    images: prev.designsystem?.images?.length
      ? prev.designsystem.images
      : [
          {
            src: "assets/img/placeholders/design-system.svg",
            alt: "True Moto Care App design system",
          },
        ],
  },
  impact: {
    outcomes: [
      "Faster service booking experience",
      "Improved maintenance planning",
      "Better visibility across services",
      "Stronger mobile accessibility",
    ],
    improvements: [
      "Simplified booking flow",
      "Easier emergency support access",
      "Better spare part discovery",
      "More centralized vehicle management",
    ],
    future: [
      "AI maintenance recommendations",
      "Real-time technician tracking",
      "Vehicle diagnostics integration",
      "Subscription maintenance plans",
      "Loyalty ecosystem expansion",
    ],
  },
  explore: {
    title: "Live Product",
    text: "Explore a mobile ecosystem designed to simplify motorcycle maintenance, service booking, roadside assistance, and vehicle care management.",
    exploreUrl: prev.explore?.exploreUrl || prev.hero?.exploreUrl || "#",
    ctaLabel: "View on Google Play",
    images: prev.explore?.images?.length
      ? prev.explore.images
      : [{ src: "assets/img/placeholders/product-live.svg", alt: "True Moto Care App live product" }],
  },
  next: prev.next || { slug: "weddi", title: "Weddi" },
};

syncUiUxCardFromDetail(card);
cms.projects.uiUx[idx] = card;
fs.writeFileSync(cmsPath, JSON.stringify(cms, null, 2) + "\n", "utf8");
console.log("Updated data/cms.json");

syncProjectsDataFile(cms);
console.log("Updated assets/js/projects-data.js");

const { written } = regenerateUiUxFromCms(cms, { rootDir: root, slug: "truemotocareapp" });
console.log("Regenerated:", written.join(", "));
