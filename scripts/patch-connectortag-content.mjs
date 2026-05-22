/**
 * Apply Connector Tags case study content → cms.json + regenerate connectortag.html
 *   node scripts/patch-connectortag-content.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { regenerateUiUxFromCms } from "./ui-ux-case-study-lib.mjs";
import { syncProjectsDataFile } from "./cms-lib.mjs";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const cmsPath = path.join(root, "data", "cms.json");
const cms = JSON.parse(fs.readFileSync(cmsPath, "utf8"));

const idx = cms.projects.uiUx.findIndex((p) => p.slug === "connectortag");
if (idx < 0) {
  console.error("connectortag not found in cms.json");
  process.exit(1);
}

const card = cms.projects.uiUx[idx];
card.title = "Connector Tags";
card.description =
  "A web-based social platform that connects people through shared interests using a smart tag-based matching system.";
card.tags = ["Social", "Matching", "UX"];
card.image = "assets/img/Project/ConnectorTag.png";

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
    eyebrow: "Matching people through shared interests — not endless swiping.",
    exploreUrl: "#",
    exploreCta: "Explore Project",
    coverImages: [
      { src: "assets/img/Project/ConnectorTag.png", alt: "Connector Tags — Hero cover" },
    ],
  },
  overview: {
    paragraphs: [
      "Connector Tags is a web-based social platform that helps users connect through shared interests using a smart tag-based matching system.",
      "Unlike traditional swipe-heavy platforms, Connector Tags focuses on passive discovery — allowing users to define themselves through interests while the system automatically generates meaningful matches.",
    ],
    platform: "Web App",
    industry: "Social Matching / Community",
    team: "4 Members",
    timeline: "3 Months",
    teamStructure: [
      "1 Product Manager",
      "2 Developers",
      "1 Product Designer (Me)",
    ],
    logoImage: "assets/img/placeholders/logo-client.svg",
    role: "Product Designer — End-to-End",
    checklist: [
      "Feature research and analysis",
      "UX strategy and problem definition",
      "User flow and information architecture",
      "Wireframes and UI design",
      "Interactive prototyping",
      "Design QA and developer collaboration",
    ],
    users: [
      "People seeking meaningful connections",
      "Users interested in shared hobbies and communities",
      "Users tired of endless swiping apps",
    ],
    why: "Most social matching platforms optimize for engagement volume rather than relevance.",
    hmw: "How might we help users connect with the right people — not just more people?",
  },
  problem: {
    intro: "",
    pains: [
      {
        n: 1,
        title: "Irrelevant Matches",
        desc: "Most platforms prioritize profile appearance over shared interests, resulting in low-quality connections.",
        symptoms: [
          "Low conversation quality",
          "Weak long-term engagement",
          "Random matching experience",
        ],
      },
      {
        n: 2,
        title: "Swipe Fatigue",
        desc: "Users spend too much time browsing and swiping without meaningful outcomes.",
        symptoms: ["Mentally exhausting", "High time investment", "Low success rate"],
      },
      {
        n: 3,
        title: "No Conversation Context",
        desc: "Users struggle to start conversations because they lack common ground.",
        symptoms: [
          "Awkward first messages",
          "Low reply rates",
          "Early conversation drop-off",
        ],
      },
    ],
    bizGoals: [
      "Validate the tag-based matching concept",
      "Increase match-to-conversation conversion",
      "Encourage long-term engagement",
      "Build scalable infrastructure for future AI matching",
    ],
    userGoals: [
      "Find people with shared interests",
      "Discover relevant connections faster",
      "Reduce effort in matching",
      "Feel more confident starting conversations",
    ],
  },
  research: {
    summaryIntro:
      "To evaluate the MVP experience, I analyzed the product based on usability, matching logic, and behavioral patterns.",
    featureImages: [
      {
        src: "assets/img/placeholders/research-feature-analysis.svg",
        alt: "Connector Tags research summary",
      },
    ],
    keyInsights: [
      { label: "Insight 01", body: "Users prefer transparency in matching systems." },
      {
        label: "Insight 02",
        body: "Shared interests create stronger conversation starters.",
      },
      {
        label: "Insight 03",
        body: "Passive matching reduces cognitive load and swipe fatigue.",
      },
    ],
    userQuotes: [
      '"I\'m tired of meaningless swiping."',
      '"I want to meet people with similar interests."',
      '"I need a reason to start conversations."',
    ],
    functionalNeedsList: [
      "Quick tag setup",
      "Relevant matching",
      "Easy conversation start",
      "Flexible identity management",
    ],
    emotionalNeedsList: ["Clarity", "Belonging", "Confidence", "Efficiency"],
  },
  sitemap: {
    intro:
      "The platform structure was designed to simplify onboarding, tag management, matching, and communication flows. Core areas include Tag Management, Matching System, Messaging, User Profile, and Discovery System.",
    images: [{ src: "assets/img/placeholders/sitemap.svg", alt: "Connector Tags sitemap" }],
  },
  userflow: {
    intro:
      "The user flow focuses on minimizing friction from onboarding to first conversation.",
    images: [{ src: "assets/img/placeholders/user-flow.svg", alt: "Connector Tags user flow" }],
  },
  wireframes: {
    intro:
      "Low-fidelity wireframes were used to validate navigation patterns, layout hierarchy, and interaction flow before visual design — covering onboarding, tag selection, match discovery, and chat.",
    images: [{ src: "assets/img/placeholders/wireframes.svg", alt: "Connector Tags wireframes" }],
  },
  uidesign: {
    intro:
      "The final interface balances social interaction, visual clarity, and scalable component usage — modern, minimal, and social with soft gradients and clean hierarchy.",
    images: [{ src: "assets/img/placeholders/ui-screens.svg", alt: "Connector Tags UI design" }],
    gridImages: [
      { src: "assets/img/placeholders/ui-detail-1.svg", alt: "Connector Tags UI detail" },
      { src: "assets/img/placeholders/ui-detail-2.svg", alt: "Connector Tags UI detail 2" },
    ],
  },
  designsystem: {
    intro:
      "A scalable component system was created to maintain consistency and accelerate future development — typography, color tokens, spacing, components, and interaction states.",
    images: [
      { src: "assets/img/placeholders/design-system.svg", alt: "Connector Tags design system" },
    ],
  },
  impact: {
    outcomes: [
      "Simplified onboarding experience",
      "Reduced matching friction",
      "Improved conversation context",
      "Built scalable MVP foundation",
    ],
    improvements: [
      "Clearer matching logic",
      "Faster discovery flow",
      "Better user engagement potential",
    ],
    future: [
      "AI-powered recommendations",
      "Semantic tag grouping",
      "Smart compatibility scoring",
      "Community-based discovery",
    ],
  },
  explore: {
    title: "Explore Product",
    text: "Explore the live experience of Connector Tags and see how the matching system works in practice.",
    exploreUrl: "#",
    ctaLabel: "Visit Website",
    images: [{ src: "assets/img/placeholders/product-live.svg", alt: "Connector Tags live product" }],
  },
  next: card.detail?.next || { slug: "qtablepos", title: "QTable POS" },
};

cms.projects.uiUx[idx] = card;
fs.writeFileSync(cmsPath, JSON.stringify(cms, null, 2) + "\n", "utf8");
console.log("Updated data/cms.json");

syncProjectsDataFile(cms);
console.log("Updated assets/js/projects-data.js");

const { written } = regenerateUiUxFromCms(cms, { rootDir: root, slug: "connectortag" });
console.log("Regenerated:", written.join(", "));
