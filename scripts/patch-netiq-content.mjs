/**
 * Apply NetIQ case study content → cms.json + regenerate netiq.html
 *   node scripts/patch-netiq-content.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { regenerateUiUxFromCms } from "./ui-ux-case-study-lib.mjs";
import { syncProjectsDataFile } from "./cms-lib.mjs";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const cmsPath = path.join(root, "data", "cms.json");
const cms = JSON.parse(fs.readFileSync(cmsPath, "utf8"));

const idx = cms.projects.uiUx.findIndex((p) => p.slug === "netiq");
if (idx < 0) {
  console.error("netiq not found in cms.json");
  process.exit(1);
}

const card = cms.projects.uiUx[idx];
const prev = card.detail || {};

card.title = "NetIQ";
card.description =
  "NetIQ is a consulting and transformation platform that helps organizations understand how people connect, collaborate, and drive change through network intelligence, AI, and strategic insights.";
card.tags = [
  "Landing Page",
  "Consulting Platform",
  "AI Strategy",
  "Network Intelligence",
  "Brand Experience",
];
card.image = card.image || "assets/img/Project/NetIQ.png";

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
    eyebrow: "Unlocking organizational intelligence through people, data, and collaboration.",
    exploreUrl: prev.hero?.exploreUrl || "#",
    exploreCta: "Explore the Experience",
    coverImages: prev.hero?.coverImages?.length
      ? prev.hero.coverImages
      : [{ src: "assets/img/Project/NetIQ.png", alt: "NetIQ — Hero cover" }],
  },
  overview: {
    paragraphs: [
      "NetIQ is a corporate website and landing experience designed to introduce the company's consulting, training, and network intelligence services. The platform communicates complex organizational concepts through a more accessible, modern, and trust-driven digital experience.",
      "The project focused on simplifying service positioning, strengthening brand credibility, and creating a scalable foundation for future content, programs, and consulting offerings.",
    ],
    platform: "Responsive Landing Page",
    industry: "Consulting / AI / Organizational Transformation",
    team: "Small Design & Development Team",
    timeline: "~3 Weeks",
    teamStructure: ["Stakeholders", "Product Designer", "Developer"],
    logoImage: prev.overview?.logoImage || "assets/img/placeholders/logo-client.svg",
    role: "Product Designer",
    checklist: [
      "UX Strategy",
      "Information Architecture",
      "Wireframes",
      "UI Design",
      "Visual Direction",
    ],
    users: [
      "Business Leaders",
      "HR Teams",
      "Managers",
      "Organizations",
    ],
    why: "NetIQ helps organizations uncover hidden collaboration patterns and improve decision-making through network intelligence and people-centric transformation strategies. The landing page needed to clearly communicate expertise, services, and business value while building trust with potential clients unfamiliar with concepts like ONA and people analytics.",
    hmw: "How might we make complex organizational intelligence services feel approachable, credible, and actionable for business leaders?",
  },
  problem: {
    intro: "",
    pains: [
      {
        n: 1,
        title: "Complex Service Understanding",
        desc: "Many visitors were unfamiliar with organizational network analysis and transformation frameworks.",
        symptoms: [
          "Abstract terminology",
          "Difficult value perception",
          "Unclear business outcomes",
        ],
      },
      {
        n: 2,
        title: "Low Trust During First Visit",
        desc: "Consulting services often require credibility before engagement.",
        symptoms: [
          "Limited social proof",
          "Unclear expertise visibility",
          "Weak differentiation",
        ],
      },
      {
        n: 3,
        title: "Fragmented Service Discovery",
        desc: "Users struggled to understand how services connected together.",
        symptoms: [
          "Multiple service categories",
          "Lack of structured journey",
          "Information overload",
        ],
      },
    ],
    bizGoals: [
      "Increase lead generation",
      "Improve service clarity",
      "Strengthen brand positioning",
      "Build credibility and trust",
      "Support future service expansion",
    ],
    userGoals: [
      "Understand services quickly",
      "Discover business value",
      "Explore expertise areas",
      "Learn transformation approaches",
      "Contact the team easily",
    ],
  },
  research: {
    summaryIntro:
      "Research focused on consulting websites, transformation platforms, and B2B service experiences. The goal was identifying how trust, expertise, and service value are communicated digitally.",
    featureImages: prev.research?.featureImages?.length
      ? prev.research.featureImages
      : [
          {
            src: "assets/img/placeholders/research-feature-analysis.svg",
            alt: "NetIQ research summary",
          },
        ],
    keyInsights: [
      {
        label: "Insight 01",
        body: "Business outcomes matter more than methodology — users cared more about results than frameworks.",
      },
      {
        label: "Insight 02",
        body: "Credibility drives conversion — trust indicators significantly influence inquiry decisions.",
      },
      {
        label: "Insight 03",
        body: "Simplicity improves service discovery — structured storytelling helps explain complex offerings faster.",
      },
    ],
    userQuotes: [
      '"I need to understand the value before booking a consultation."',
      '"Too much consulting jargon makes services harder to trust."',
      '"I want to know how this helps my team immediately."',
    ],
    functionalNeedsList: [
      "Service exploration",
      "Company information",
      "Contact access",
      "Program discovery",
      "Case study visibility",
      "Consultation requests",
    ],
    emotionalNeedsList: [
      "Trust in expertise",
      "Confidence in outcomes",
      "Strategic clarity",
      "Sense of innovation",
    ],
    worksWell: [
      {
        title: "1. Service Overview Sections",
        body: "Structured presentation of consulting and transformation services.",
        note: "→ Helps visitors understand offerings quickly.",
      },
      {
        title: "2. Organizational Intelligence Storytelling",
        body: "Visual explanation of network intelligence concepts.",
        note: "→ Makes complex topics easier to understand.",
      },
      {
        title: "3. Training Program Showcase",
        body: "Dedicated sections for workshops and executive programs.",
        note: "→ Highlights practical learning opportunities.",
      },
      {
        title: "4. Credibility & Expertise Display",
        body: "Company expertise, methodology, and leadership visibility.",
        note: "→ Builds trust during early exploration.",
      },
      {
        title: "5. Lead Generation Flow",
        body: "Strategic consultation and contact entry points.",
        note: "→ Reduces friction for business inquiries.",
      },
      {
        title: "6. Responsive Content Experience",
        body: "Optimized layouts across desktop and mobile devices.",
        note: "→ Ensures accessibility and readability.",
      },
    ],
  },
  sitemap: {
    intro:
      "The structure focused on progressive storytelling — guiding users from understanding the problem space to discovering services, expertise, and conversion opportunities across hero, about, services, training programs, expertise, social proof, and contact areas.",
    images: prev.sitemap?.images?.length
      ? prev.sitemap.images
      : [{ src: "assets/img/placeholders/sitemap.svg", alt: "NetIQ site map" }],
  },
  userflow: {
    intro:
      "The experience focused on guiding visitors from awareness to trust-building and conversion through a lightweight, content-driven journey — including service discovery, consultation requests, training program exploration, and mobile landing flows.",
    images: prev.userflow?.images?.length
      ? prev.userflow.images
      : [{ src: "assets/img/placeholders/user-flow.svg", alt: "NetIQ user flow" }],
  },
  wireframes: {
    intro:
      "Wireframes focused on storytelling hierarchy, service discovery, and conversion placement — exploring hero messaging, section sequencing, CTA positioning, mobile content structure, and trust-building components.",
    images: prev.wireframes?.images?.length
      ? prev.wireframes.images
      : [{ src: "assets/img/placeholders/wireframes.svg", alt: "NetIQ wireframes" }],
  },
  uidesign: {
    intro:
      "The visual language focused on intelligence, innovation, and professional trust — combining strategic consulting credibility with modern technology aesthetics and human-centered communication through clarity, guided storytelling, and responsive consistency.",
    images: prev.uidesign?.images?.length
      ? prev.uidesign.images
      : [{ src: "assets/img/placeholders/ui-screens.svg", alt: "NetIQ UI design" }],
    gridImages: prev.uidesign?.gridImages || [
      { src: "assets/img/placeholders/ui-detail-1.svg", alt: "NetIQ UI detail" },
      { src: "assets/img/placeholders/ui-detail-2.svg", alt: "NetIQ UI detail 2" },
    ],
  },
  designsystem: {
    intro:
      "The design system was built around clarity, scalability, and consistency — with reusable typography, color variables, grid system, radius tokens, and responsive spacing prepared for multi-page expansion, blog integration, and future program landing pages.",
    images: prev.designsystem?.images?.length
      ? prev.designsystem.images
      : [
          {
            src: "assets/img/placeholders/design-system.svg",
            alt: "NetIQ design system",
          },
        ],
  },
  impact: {
    outcomes: [
      "Improved service communication",
      "Stronger brand positioning",
      "Clearer conversion pathways",
      "Better mobile accessibility",
    ],
    improvements: [
      "Simplified service discovery",
      "More structured storytelling",
      "Increased consultation visibility",
      "Stronger trust-building experience",
    ],
    future: [
      "Case study ecosystem",
      "Training platform integration",
      "Event registration flows",
      "AI-powered consultation tools",
      "Knowledge hub experience",
    ],
  },
  explore: {
    title: "Live Product",
    text: "Explore how NetIQ communicates organizational intelligence, consulting expertise, and transformation services through a modern B2B landing experience.",
    exploreUrl: prev.explore?.exploreUrl || prev.hero?.exploreUrl || "#",
    ctaLabel: "Visit Live Website",
    images: prev.explore?.images?.length
      ? prev.explore.images
      : [{ src: "assets/img/placeholders/product-live.svg", alt: "NetIQ live product" }],
  },
  next: prev.next || { slug: "truemotocareapp", title: "True Moto Care App" },
};

cms.projects.uiUx[idx] = card;
fs.writeFileSync(cmsPath, JSON.stringify(cms, null, 2) + "\n", "utf8");
console.log("Updated data/cms.json");

syncProjectsDataFile(cms);
console.log("Updated assets/js/projects-data.js");

const { written } = regenerateUiUxFromCms(cms, { rootDir: root, slug: "netiq" });
console.log("Regenerated:", written.join(", "));
