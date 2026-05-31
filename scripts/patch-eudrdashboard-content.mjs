/**
 * Apply EUDR Dashboard case study content → cms.json + regenerate eudrdashboard.html
 *   node scripts/patch-eudrdashboard-content.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { regenerateUiUxFromCms } from "./ui-ux-case-study-lib.mjs";
import { syncProjectsDataFile, syncUiUxCardFromDetail } from "./cms-lib.mjs";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const cmsPath = path.join(root, "data", "cms.json");
const cms = JSON.parse(fs.readFileSync(cmsPath, "utf8"));

const idx = cms.projects.uiUx.findIndex((p) => p.slug === "eudrdashboard");
if (idx < 0) {
  console.error("eudrdashboard not found in cms.json");
  process.exit(1);
}

const card = cms.projects.uiUx[idx];
const prev = card.detail || {};

card.title = "EUDR Dashboard";
card.tags = [
  "Product Design",
  "UX Research",
  "Enterprise Dashboard",
  "Supply Chain Transparency",
  "AgriTech",
];
card.image = card.image || "assets/img/Project/EUDRDashboard.png";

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
    eyebrow: "Making agricultural traceability accessible for every stakeholder in the supply chain.",
    exploreUrl: prev.hero?.exploreUrl || "#",
    exploreCta: "View Case Study",
    coverImages: prev.hero?.coverImages?.length
      ? prev.hero.coverImages
      : [{ src: "assets/img/Project/EUDRDashboard.png", alt: "EUDR Dashboard — Hero cover" }],
  },
  overview: {
    paragraphs: [
      "EUDR Dashboard is a web-based compliance and traceability platform designed to help agricultural stakeholders meet the requirements of the European Union Deforestation Regulation (EUDR).",
      "The platform centralizes land records, cultivation data, transportation history, and verification workflows into a single system, making compliance easier while improving supply chain transparency.",
      "A digital platform that helps farmers, cooperatives, government officers, and exporters comply with EUDR requirements through transparent land management, verification workflows, and end-to-end traceability.",
    ],
    platform: "Web Application & Dashboard",
    industry: "AgriTech / Supply Chain Compliance",
    team: "Small Product Team",
    timeline: "2 Months",
    teamStructure: ["Product Designer", "Stakeholders", "Developers"],
    logoImage: prev.overview?.logoImage || "assets/img/placeholders/logo-client.svg",
    role: "UX Researcher & Product Designer",
    checklist: [
      "Research",
      "UX Strategy",
      "Information Architecture",
      "User Flows",
      "Wireframing",
      "UI Design",
      "Prototyping",
    ],
    users: ["Farmers", "Cooperatives", "Exporters", "Government Officers"],
    why: "EUDR compliance requires transparent land data and supply chain traceability, which are often managed through fragmented and manual processes.",
    hmw: "How might we simplify EUDR compliance while making traceability accessible for both technical and non-technical users?",
  },
  problem: {
    intro: "",
    pains: [
      {
        n: 1,
        title: "Complex Compliance Processes",
        desc: "Users struggle to understand and complete EUDR reporting requirements.",
        symptoms: [
          "Multiple manual reporting steps",
          "Inconsistent data collection",
          "Difficult verification process",
        ],
      },
      {
        n: 2,
        title: "Limited Traceability Visibility",
        desc: "Supply chain information is scattered across different systems and documents.",
        symptoms: [
          "Hard to verify land origin",
          "Limited transportation tracking",
          "Slow audit preparation",
        ],
      },
      {
        n: 3,
        title: "Low Digital Accessibility",
        desc: "Many users have limited experience with enterprise systems.",
        symptoms: [
          "Mobile-first users",
          "Language barriers",
          "Difficult map interactions",
        ],
      },
    ],
    bizGoals: [
      "Support EUDR compliance requirements",
      "Improve supply chain transparency",
      "Standardize agricultural data collection",
      "Create a scalable compliance platform",
    ],
    userGoals: [
      "Easily register land plots",
      "Track verification status",
      "Generate compliance reports",
      "Manage records from one place",
    ],
  },
  research: {
    summaryIntro:
      "Research included stakeholder interviews, workflow analysis, and process mapping across farmers, cooperatives, local authorities, and exporters to understand compliance challenges and reporting requirements.",
    featureImages: prev.research?.featureImages?.length
      ? prev.research.featureImages
      : [
          {
            src: "assets/img/placeholders/research-feature-analysis.svg",
            alt: "EUDR Dashboard research summary",
          },
        ],
    keyInsights: [
      {
        label: "Insight 01",
        body: "Compliance is a usability problem — users often understand regulations but struggle with the reporting process itself.",
      },
      {
        label: "Insight 02",
        body: "Mobile accessibility is essential — many farmers primarily use smartphones and require simple, guided interactions.",
      },
      {
        label: "Insight 03",
        body: "Transparency builds trust — exporters and regulators need reliable verification records to reduce compliance risks.",
      },
    ],
    userQuotes: [
      "\"I need a simpler way to submit land information.\"",
      "\"We spend too much time validating data from different sources.\"",
      "\"Having reports ready for audits would save us a lot of effort.\"",
    ],
    functionalNeedsList: [
      "Land registration",
      "Map-based plot management",
      "Verification workflows",
      "Traceability tracking",
      "Compliance reporting",
      "Status notifications",
    ],
    emotionalNeedsList: [
      "Confidence in compliance",
      "Trust in submitted data",
      "Reduced administrative burden",
      "Clear visibility into progress",
    ],
    worksWell: [
      {
        title: "1. Land Plot Registration",
        body: "Register and manage agricultural land information.",
        note: "→ Standardize land records.",
      },
      {
        title: "2. GIS Mapping Integration",
        body: "Visualize plot boundaries and location data.",
        note: "→ Improve traceability accuracy.",
      },
      {
        title: "3. Verification Workflow",
        body: "Structured approval process for local authorities.",
        note: "→ Ensure data validity.",
      },
      {
        title: "4. Supply Chain Tracking",
        body: "Track products from cultivation to export.",
        note: "→ Create transparent traceability records.",
      },
      {
        title: "5. Compliance Reporting",
        body: "Generate export-ready reports.",
        note: "→ Reduce audit preparation time.",
      },
      {
        title: "6. Notification Center",
        body: "Alerts for approvals, updates, and missing information.",
        note: "→ Improve task completion and compliance readiness.",
      },
    ],
  },
  sitemap: {
    intro:
      "The platform was organized around four core areas: land management, compliance verification, traceability, and reporting — supporting operational workflows and regulatory requirements across dashboard overview, land plots, verification queues, traceability batches, reports, and user administration.",
    images: prev.sitemap?.images?.length
      ? prev.sitemap.images
      : [{ src: "assets/img/placeholders/sitemap.svg", alt: "EUDR Dashboard site map" }],
  },
  userflow: {
    intro:
      "Critical journeys include land registration (add plot → documents → map pin → review → verification status), compliance verification for authorities, traceability management from product batches, and compliance reporting with PDF/Excel export — each with clear success states.",
    images: prev.userflow?.images?.length
      ? prev.userflow.images
      : [{ src: "assets/img/placeholders/user-flow.svg", alt: "EUDR Dashboard user flow" }],
  },
  wireframes: {
    intro:
      "Wireframes focused on simplifying complex compliance workflows into manageable steps — exploring land registration flow, verification workflow, GIS map interactions, reporting experience, and dashboard hierarchy to reduce cognitive load and improve navigation.",
    images: prev.wireframes?.images?.length
      ? prev.wireframes.images
      : [{ src: "assets/img/placeholders/wireframes.svg", alt: "EUDR Dashboard wireframes" }],
  },
  uidesign: {
    intro:
      "The visual language balances government-grade trust with modern digital usability — through clarity-first hierarchy, step-by-step forms, status-based workflows, contextual guidance, and dashboard-first navigation with clear compliance indicators.",
    images: prev.uidesign?.images?.length
      ? prev.uidesign.images
      : [{ src: "assets/img/placeholders/ui-screens.svg", alt: "EUDR Dashboard UI design" }],
    gridImages: prev.uidesign?.gridImages || [
      { src: "assets/img/placeholders/ui-detail-1.svg", alt: "EUDR Dashboard UI detail" },
      { src: "assets/img/placeholders/ui-detail-2.svg", alt: "EUDR Dashboard UI detail 2" },
    ],
  },
  designsystem: {
    intro:
      "The design system supports multiple user roles, regions, and compliance workflows — with typography scale, responsive grid, color hierarchy, spacing system, and components including data tables, status badges, forms, maps, notifications, and report cards.",
    images: prev.designsystem?.images?.length
      ? prev.designsystem.images
      : [
          {
            src: "assets/img/placeholders/design-system.svg",
            alt: "EUDR Dashboard design system",
          },
        ],
  },
  impact: {
    outcomes: [
      "Simplified EUDR reporting workflows",
      "Improved traceability visibility",
      "Faster verification processes",
      "Better compliance readiness",
    ],
    improvements: [
      "Reduced manual data handling",
      "Increased reporting consistency",
      "Improved cross-stakeholder collaboration",
      "More transparent audit records",
    ],
    future: [
      "Satellite monitoring integration",
      "AI-assisted compliance checks",
      "Blockchain traceability",
      "ERP integrations",
      "Green financing partnerships",
    ],
  },
  explore: {
    title: "Explore the Platform",
    text: "Discover how EUDR Dashboard transforms compliance requirements into a streamlined digital workflow for agricultural stakeholders.",
    exploreUrl: prev.explore?.exploreUrl || prev.hero?.exploreUrl || "#",
    ctaLabel: "View Prototype",
    images: prev.explore?.images?.length
      ? prev.explore.images
      : [{ src: "assets/img/placeholders/product-live.svg", alt: "EUDR Dashboard live product" }],
  },
  next: prev.next || { slug: "drduydangpham", title: "Dr. Duy Dang Pham" },
};

syncUiUxCardFromDetail(card);
cms.projects.uiUx[idx] = card;
fs.writeFileSync(cmsPath, JSON.stringify(cms, null, 2) + "\n", "utf8");
console.log("Updated data/cms.json");

syncProjectsDataFile(cms);
console.log("Updated assets/js/projects-data.js");

const { written } = regenerateUiUxFromCms(cms, { rootDir: root, slug: "eudrdashboard" });
console.log("Regenerated:", written.join(", "));
