/**
 * Apply True Moto Care Website case study content → cms.json + regenerate tmcbooking.html
 *   node scripts/patch-tmcbooking-content.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { regenerateUiUxFromCms } from "./ui-ux-case-study-lib.mjs";
import { syncProjectsDataFile, syncUiUxCardFromDetail } from "./cms-lib.mjs";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const cmsPath = path.join(root, "data", "cms.json");
const cms = JSON.parse(fs.readFileSync(cmsPath, "utf8"));

const idx = cms.projects.uiUx.findIndex((p) => p.slug === "tmcbooking");
if (idx < 0) {
  console.error("tmcbooking not found in cms.json");
  process.exit(1);
}

const card = cms.projects.uiUx[idx];
const prev = card.detail || {};

card.title = "True Moto Care Website";
card.tags = [
  "Automotive Service",
  "Booking Platform",
  "E-commerce",
  "Roadside Assistance",
  "Insurance Services",
];
card.image = card.image || "assets/img/Project/TMCBooking.png";

card.detail = {
  sectionVisibility: {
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
    eyebrow: "A digital ecosystem for smarter motorcycle ownership.",
    exploreUrl: prev.hero?.exploreUrl || "https://truemotocare.com/",
    exploreCta: "Explore Platform",
    coverImages: prev.hero?.coverImages?.length
      ? prev.hero.coverImages
      : [{ src: "assets/img/Project/TMCBooking.png", alt: "True Moto Care Website — Hero cover" }],
  },
  overview: {
    paragraphs: [
      "True Moto Care is a service-focused platform that connects motorcycle owners with maintenance, repair, insurance, rescue, and vehicle care services through a centralized web experience. The platform combines booking, commerce, memberships, and emergency support into a single ecosystem.",
      "The project focused on simplifying a traditionally fragmented industry by improving transparency, reducing service friction, and creating a more trustworthy customer journey.",
      "True Moto Care helps riders book maintenance services, purchase genuine parts, access roadside assistance, and manage vehicle protection through a unified digital experience.",
    ],
    platform: "Responsive Website",
    industry: "Automotive Services & Mobility",
    team: "5–8 Members",
    timeline: "~3 Months",
    teamStructure: [
      "Product Designer",
      "Developers",
      "Marketing Team",
      "Business Stakeholders",
    ],
    logoImage: prev.overview?.logoImage || "assets/img/placeholders/logo-client.svg",
    role: "Product Designer",
    checklist: [
      "UX Research",
      "Information Architecture",
      "User Flow Design",
      "Wireframing",
      "UI Design",
      "Design System",
      "Responsive Experience Design",
    ],
    users: [
      "Motorcycle Owners",
      "Daily Commuters",
      "Delivery Drivers",
      "Riders Seeking Vehicle Protection",
      "Customers Looking for Trusted Repair Services",
    ],
    why: "Motorcycle maintenance often lacks transparency, convenience, and service consistency. Users struggle with pricing uncertainty, unreliable repair experiences, and limited emergency support options.",
    hmw: "How might we make motorcycle maintenance, protection, and emergency support feel as simple as booking a modern digital service?",
  },
  problem: {
    intro: "",
    pains: [
      {
        n: 1,
        title: "Low Trust in Repair Services",
        desc: "Users often feel uncertain before bringing their vehicles to repair shops.",
        symptoms: [
          "Unclear repair pricing",
          "Fear of unnecessary services",
          "Inconsistent service quality",
        ],
      },
      {
        n: 2,
        title: "Fragmented Service Experience",
        desc: "Vehicle-related services are spread across multiple channels.",
        symptoms: [
          "Separate booking processes",
          "No centralized vehicle management",
          "Difficult service tracking",
        ],
      },
      {
        n: 3,
        title: "Emergency Situations Are Stressful",
        desc: "Roadside breakdowns create urgency and uncertainty.",
        symptoms: [
          "Difficult rescue access",
          "Slow support response",
          "Limited service visibility",
        ],
      },
    ],
    bizGoals: [
      "Increase online bookings",
      "Expand membership adoption",
      "Drive product and insurance sales",
      "Improve service conversion rates",
      "Strengthen ecosystem retention",
    ],
    userGoals: [
      "Book services faster",
      "Compare pricing transparently",
      "Access roadside support instantly",
      "Manage vehicle maintenance digitally",
      "Purchase trusted products confidently",
    ],
  },
  research: {
    summaryIntro:
      "Research included customer interviews, service booking analysis, competitor benchmarking, and support journey reviews — focusing on trust barriers and operational friction across vehicle ownership experiences.",
    featureImages: prev.research?.featureImages?.length
      ? prev.research.featureImages
      : [
          {
            src: "assets/img/placeholders/research-feature-analysis.svg",
            alt: "True Moto Care Website research summary",
          },
        ],
    keyInsights: [
      {
        label: "Insight 01",
        body: "Transparency builds confidence — users want to know pricing and service details before visiting a workshop.",
      },
      {
        label: "Insight 02",
        body: "Convenience drives adoption — fast booking and scheduling significantly improve conversion behavior.",
      },
      {
        label: "Insight 03",
        body: "Emergency services need visibility — roadside assistance must remain accessible from any stage of the experience.",
      },
    ],
    userQuotes: [
      "\"I want to know repair costs before I arrive.\"",
      "\"Booking should be faster than calling a shop.\"",
      "\"If my bike breaks down, I need help immediately.\"",
    ],
    functionalNeedsList: [
      "Service booking",
      "Product purchasing",
      "Insurance registration",
      "Rescue support",
      "Vehicle maintenance tracking",
      "Store discovery",
    ],
    emotionalNeedsList: [
      "Trust in technicians",
      "Confidence in pricing",
      "Safety while traveling",
      "Convenience and control",
    ],
    worksWell: [
      {
        title: "1. Service Booking",
        body: "Book maintenance and repair appointments online.",
        note: "→ Reduce waiting time and improve scheduling flexibility.",
      },
      {
        title: "2. Product Marketplace",
        body: "Browse genuine spare parts, oils, and accessories.",
        note: "→ Increase purchasing confidence and product compatibility.",
      },
      {
        title: "3. Motorcycle Rescue Service",
        body: "Request emergency roadside assistance directly from the platform.",
        note: "→ Provide immediate support during breakdown situations.",
      },
      {
        title: "4. Membership Programs",
        body: "Purchase maintenance and protection packages.",
        note: "→ Reduce long-term maintenance costs.",
      },
      {
        title: "5. Motorcycle Insurance",
        body: "Purchase rescue and vehicle protection coverage.",
        note: "→ Increase safety and ownership confidence.",
      },
      {
        title: "6. Knowledge & Promotions Hub",
        body: "Educational content, maintenance tips, and promotional campaigns.",
        note: "→ Support informed ownership decisions.",
      },
    ],
  },
  sitemap: {
    intro:
      "The structure prioritized high-frequency actions including booking, rescue requests, product purchases, and membership enrollment — keeping core services accessible across home, booking, products, membership, insurance, rescue, store network, knowledge hub, and account areas.",
    images: prev.sitemap?.images?.length
      ? prev.sitemap.images
      : [{ src: "assets/img/placeholders/sitemap.svg", alt: "True Moto Care Website site map" }],
  },
  userflow: {
    intro:
      "UX flows focused on reducing service friction while improving trust, conversion, and emergency accessibility — covering service booking, product purchase, rescue requests, membership purchase, and insurance registration with clear success states.",
    images: prev.userflow?.images?.length
      ? prev.userflow.images
      : [{ src: "assets/img/placeholders/user-flow.svg", alt: "True Moto Care Website user flow" }],
  },
  wireframes: {
    intro:
      "Wireframes focused on simplifying booking journeys while balancing commerce, service discovery, and emergency actions — validating homepage hierarchy, service discovery flow, booking conversion path, insurance registration, product purchasing, and mobile responsiveness.",
    images: prev.wireframes?.images?.length
      ? prev.wireframes.images
      : [{ src: "assets/img/placeholders/wireframes.svg", alt: "True Moto Care Website wireframes" }],
  },
  uidesign: {
    intro:
      "The visual language was designed around trust, safety, and operational clarity — with large service entry points, clear CTAs, sticky actions, card-based services, multi-step booking forms, and responsive layouts to reduce decision-making effort.",
    images: prev.uidesign?.images?.length
      ? prev.uidesign.images
      : [{ src: "assets/img/placeholders/ui-screens.svg", alt: "True Moto Care Website UI design" }],
    gridImages: prev.uidesign?.gridImages || [
      { src: "assets/img/placeholders/ui-detail-1.svg", alt: "True Moto Care Website UI detail" },
      { src: "assets/img/placeholders/ui-detail-2.svg", alt: "True Moto Care Website UI detail 2" },
    ],
  },
  designsystem: {
    intro:
      "A scalable system supporting service booking, commerce, memberships, and insurance experiences — with typography, trust-focused colors, responsive grid, spacing, and components including service cards, product cards, pricing tables, booking calendar, membership cards, insurance forms, and store locator cards.",
    images: prev.designsystem?.images?.length
      ? prev.designsystem.images
      : [
          {
            src: "assets/img/placeholders/design-system.svg",
            alt: "True Moto Care Website design system",
          },
        ],
  },
  impact: {
    outcomes: [
      "Improved booking accessibility",
      "Better service transparency",
      "Increased ecosystem visibility",
      "Stronger conversion-focused experience",
    ],
    improvements: [
      "Simplified booking journey",
      "Easier emergency access",
      "Better membership discovery",
      "More structured service information",
    ],
    future: [
      "Real-time booking availability",
      "Service progress tracking",
      "AI maintenance recommendations",
      "Loyalty rewards ecosystem",
      "Vehicle health dashboard",
    ],
  },
  explore: {
    title: "True Moto Care Website",
    text: "Explore a digital ecosystem built to simplify motorcycle maintenance, product purchasing, insurance registration, and roadside assistance.",
    exploreUrl: prev.explore?.exploreUrl || prev.hero?.exploreUrl || "https://truemotocare.com/",
    ctaLabel: "Visit Live Website",
    images: prev.explore?.images?.length
      ? prev.explore.images
      : [{ src: "assets/img/placeholders/product-live.svg", alt: "True Moto Care Website live product" }],
  },
  next: prev.next || { slug: "qtablebooking", title: "QTable Booking" },
};

syncUiUxCardFromDetail(card);
cms.projects.uiUx[idx] = card;
fs.writeFileSync(cmsPath, JSON.stringify(cms, null, 2) + "\n", "utf8");
console.log("Updated data/cms.json");

syncProjectsDataFile(cms);
console.log("Updated assets/js/projects-data.js");

const { written } = regenerateUiUxFromCms(cms, { rootDir: root, slug: "tmcbooking" });
console.log("Regenerated:", written.join(", "));
