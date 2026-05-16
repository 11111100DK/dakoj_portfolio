/**
 * Build projects/sampleproject.html — Connector Tags sample case study.
 *   node scripts/build-sampleproject-page.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { buildCaseStudyHtml, writeCaseStudyPage } from "./ui-ux-case-study-lib.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");

const BTN_ICON = `<svg class="btn__icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M11.7145 4.33553C11.4957 4.1207 11.1989 4 10.8895 4C10.5801 4 10.2834 4.1207 10.0646 4.33553C9.84578 4.55037 9.72286 4.84176 9.72286 5.14558C9.72286 5.44941 9.84578 5.7408 10.0646 5.95564L14.1834 10L10.065 14.0439C9.84621 14.2588 9.72286 14.5506 9.72286 14.8544C9.72286 15.1582 9.84578 15.4496 10.0646 15.6645C10.2834 15.8793 10.5801 16 10.8895 16C11.1989 16 11.4957 15.8793 11.7145 15.6645L16.6582 10.8101C17.1138 10.3627 17.1138 9.63733 16.6582 9.18995L11.7145 4.33553Z" fill="currentColor"/><path d="M4.16667 11.1456H15.8333C16.4777 11.1456 17 10.6327 17 10.0001C17 9.36737 16.4777 8.85447 15.8333 8.85447H4.16667C3.52233 8.85447 3 9.36737 3 10.0001C3 10.6327 3.52233 11.1456 4.16667 11.1456Z" fill="currentColor"/></svg>`;

const card = {
  slug: "sampleproject",
  title: "Matching people through shared interests — not endless swiping.",
  description:
    "A social platform designed to create meaningful connections through a tag-based matching system instead of traditional swipe mechanics.",
  tags: ["Social", "Matching", "UX", "System Design"],
  image: "assets/img/Project/ConnectorTag.png",
};

const detail = {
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
    explore: true,
  },
  hero: {
    exploreUrl: "#",
    coverImages: [{ src: "assets/img/Project/ConnectorTag.png", alt: "Connector Tags — Hero" }],
  },
  overview: {
    paragraphs: [
      "Connector Tags is a web-based social platform that helps users connect through shared interests using a smart tag-based matching system.",
      "Unlike traditional swipe-heavy platforms, Connector Tags focuses on passive discovery — allowing users to define themselves through interests while the system automatically generates meaningful matches.",
    ],
    platform: "Web App",
    industry: "Social Matching / Community",
    team: "4 Members",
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
        symptoms: ["Low conversation quality", "Weak long-term engagement", "Random matching experience"],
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
        symptoms: ["Awkward first messages", "Low reply rates", "Early conversation drop-off"],
      },
    ],
    goalsIntro: "",
    bizGoals: [
      "Validate the tag-based matching concept",
      "Increase match-to-conversation conversion",
      "Encourage long-term engagement",
      "Build scalable infrastructure for future AI matching",
    ],
    projGoals: [],
    userGoals: [
      "Find people with shared interests",
      "Discover relevant connections faster",
      "Reduce effort in matching",
      "Feel more confident starting conversations",
    ],
  },
  research: {
    featureIntro:
      "To evaluate the MVP experience, I analyzed the product based on usability, matching logic, and behavioral patterns.",
    featureImages: [
      { src: "assets/img/placeholders/research-feature-analysis.svg", alt: "Connector Tags research summary" },
    ],
    worksWell: [
      {
        title: "Insight 01",
        body: "Users prefer transparency in matching systems.",
        note: "",
      },
      {
        title: "Insight 02",
        body: "Shared interests create stronger conversation starters.",
        note: "",
      },
      {
        title: "Insight 03",
        body: "Passive matching reduces cognitive load and swipe fatigue.",
        note: "",
      },
    ],
    functionalNeeds: "Quick tag setup, relevant matching, easy conversation start, flexible identity management.",
    painItems: [],
    gainItems: [],
    emotionalNeeds: "Clarity, belonging, confidence, efficiency.",
  },
  sitemap: {
    intro:
      "The platform structure was designed to simplify onboarding, tag management, matching, and communication flows. Core areas include Tag Management, Matching System, Messaging, User Profile, and Discovery System.",
    images: [{ src: "assets/img/placeholders/sitemap.svg", alt: "Connector Tags sitemap" }],
  },
  userflow: {
    intro:
      "The user flow focuses on minimizing friction from onboarding to first conversation — Create Account, Select Interests, Generate Matches, View Shared Tags, and Start Conversation.",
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
    images: [{ src: "assets/img/placeholders/design-system.svg", alt: "Connector Tags design system" }],
  },
  explore: {
    title: "Explore Product",
    text: "Explore the live experience of Connector Tags and see how the matching system works in practice.",
    exploreUrl: "#",
    images: [{ src: "assets/img/placeholders/product-live.svg", alt: "Connector Tags live product" }],
  },
  next: { slug: "weddi", title: "Weddi — Wedding Planning Platform" },
};

let html = buildCaseStudyHtml(card, detail);

// —— Patches & extensions ——
html = html.replace(
  "<title>Matching people",
  "<title>Connector Tags"
);
html = html.replace(
  'content="A social platform designed to create meaningful connections',
  'content="Connector Tags — tag-based social matching case study.'
);

html = html.replace(
  '<h1 class="pd-hero__title">Matching people through shared interests — not endless swiping.</h1>',
  `<p class="pd-hero__eyebrow">Connector Tags</p>
            <h1 class="pd-hero__title">Matching people through shared interests — not endless swiping.</h1>`
);

html = html.replace("<span>Explore</span>", "<span>Explore Project</span>", 1);
html = html.replaceAll("<span>Explore</span>", "<span>Visit Website</span>");

html = html.replace(
  '<h2 class="pd-section__title">Problem</h2>',
  '<h2 class="pd-section__title">Problem &amp; Goals</h2>'
);
html = html.replace(
  '<h3 class="pd-section__subtitle">Project Goals</h3>\n          <motion class="pd-body"><p></p></motion>',
  '<h3 class="pd-section__subtitle">Project Goals</h3>'
);
html = html.replace("<h3 class=\"pd-section__subtitle\">Project Goals</h3>\n          <motion", "<h3");
html = html.replace(
  /<h3 class="pd-section__subtitle">Project Goals<\/h3>\s*<div class="pd-body"><p><\/p><\/motion>/,
  '<h3 class="pd-section__subtitle">Project Goals</h3>'
);

// Fix empty problem intro / goals intro from generator
html = html.replace(
  '<h3 class="pd-section__subtitle">User Pain Points</h3>\n          <motion class="pd-body"><p><\/p></motion>',
  '<h3 class="pd-section__subtitle">User Pain Points</h3>'
);
html = html.replace(
  '<h3 class="pd-section__subtitle">User Pain Points</h3>\n          <div class="pd-body"><p></p></motion>',
  '<h3 class="pd-section__subtitle">User Pain Points</h3>'
);
html = html.replace(
  '<h3 class="pd-section__subtitle">User Pain Points</h3>\n          <motion class="pd-body"><p></p></motion>',
  '<h3 class="pd-section__subtitle">User Pain Points</h3>'
);
html = html.replace(
  '<h3 class="pd-section__subtitle">User Pain Points</h3>\n          <motion class="pd-body"><p></p></div>',
  '<h3 class="pd-section__subtitle">User Pain Points</h3>'
);
html = html.replace(
  '<h3 class="pd-section__subtitle">User Pain Points</h3>\n          <div class="pd-body"><p></p></motion>',
  '<h3 class="pd-section__subtitle">User Pain Points</h3>'
);
html = html.replace(
  '<h3 class="pd-section__subtitle">User Pain Points</h3>\n          <motion class="pd-body"><p></p></div>',
  '<h3 class="pd-section__subtitle">User Pain Points</h3>'
);

// Simpler: read generated and fix known empty paragraphs
html = html.replace(/<div class="pd-body"><p><\/p><\/div>\n/g, "");

html = html.replace(
  '<h3 class="pd-section__subtitle">Project Goals</h3>\n          <div class="pd-grid-3"',
  '<h3 class="pd-section__subtitle">Project Goals</h3>\n          <div class="pd-grid-2"'
);
html = html.replace(
  '<p class="pd-card__label pd-card__label--primary">Project Goals</p>',
  '<p class="pd-card__label pd-card__label--primary">Business Goals</p>'
);

html = html.replace(
  '<h3 class="pd-section__subtitle">What Works Well</h3>',
  '<h3 class="pd-section__subtitle">Key Insights</h3>'
);

html = html.replace(
  '<h2 class="pd-section__title">Site Map</h2>',
  '<h2 class="pd-section__title">Information Architecture</h2>'
);
html = html.replace('data-label="Site Map"', 'data-label="IA"');

html = html.replace(
  '<p class="pd-card__body">Quick tag setup, relevant matching, easy conversation start, flexible identity management.</p>',
  `<ul class="pd-card__list"><li>Quick tag setup</li><li>Relevant matching</li><li>Easy conversation start</li><li>Flexible identity management</li></ul>`
);

html = html.replace(
  '<p class="pd-card__body">Clarity, belonging, confidence, efficiency.</p>',
  `<ul class="pd-card__list"><li>Clarity</li><li>Belonging</li><li>Confidence</li><li>Efficiency</li></ul>`
);

// Timeline card after team size in overview grid
const timelineCard = `            <motion class="pd-card"><div class="pd-card__label-row"><svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="7.5" stroke="#888" stroke-width="1.5"/><path d="M10 6v4l3 2" stroke="#888" stroke-width="1.5" stroke-linecap="round"/></svg><span class="pd-card__label">Timeline</span></div><p class="pd-card__value">3 Months</p></motion>`;
html = html.replace(
  "</div>\n          <div class=\"pd-two-cols\"",
  `</div>\n          <div class="pd-grid-3 pd-overview-meta" data-reveal-stagger style="margin-top:20px">\n${timelineCard}\n          </div>\n          <div class="pd-card pd-card--highlight" style="margin-top:20px" data-reveal>\n            <p class="pd-card__label pd-card__label--primary">Team Structure</p>\n            <ul class="pd-card__list"><li>1 Product Manager</li><li>2 Developers</li><li>1 Product Designer (Me)</li></ul>\n          </div>\n          <div class="pd-two-cols"`
);

// User quotes in research
const quotesBlock = `
          <h3 class="pd-section__subtitle">User Quotes</h3>
          <motion class="pd-grid-3--gap24" data-reveal-stagger>
            <div class="pd-card pd-card--highlight"><p class="pd-card__note">"I'm tired of meaningless swiping."</p></div>
            <div class="pd-card pd-card--highlight"><p class="pd-card__note">"I want to meet people with similar interests."</p></motion>
            <div class="pd-card pd-card--highlight"><p class="pd-card__note">"I need a reason to start conversations."</p></div>
          </div>`;
html = html.replace(
  '<h3 class="pd-section__subtitle">User Needs</h3>',
  `${quotesBlock}\n          <h3 class="pd-section__subtitle">User Needs</h3>`
);

// UI highlights after UI design intro
const uiHighlights = `
          <h3 class="pd-section__subtitle">Design Direction</h3>
          <div class="pd-tags" data-reveal-stagger style="margin-bottom:24px">
            <span class="pd-tag">Modern</span><span class="pd-tag">Minimal</span><span class="pd-tag">Social</span><span class="pd-tag">Soft gradients</span><span class="pd-tag">Clean hierarchy</span>
          </div>
          <h3 class="pd-section__subtitle">UI Highlights</h3>
          <ul class="pd-card__list pd-body" style="margin-bottom:24px"><li>Tag-first identity system</li><li>Match cards</li><li>Shared interest indicators</li><li>Minimal conversation UI</li></ul>`;
html = html.replace(
  '<div class="pd-image pd-image--wide" data-lightbox><img src="../assets/img/placeholders/ui-screens.svg"',
  `${uiHighlights}\n          <motion class="pd-image pd-image--wide" data-lightbox><img src="../assets/img/placeholders/ui-screens.svg"`
);

// Design system components list
const dsList = `
          <h3 class="pd-section__subtitle">Components</h3>
          <div class="pd-tags" data-reveal-stagger style="margin-bottom:24px">
            <span class="pd-tag">Buttons</span><span class="pd-tag">Inputs</span><span class="pd-tag">Tags</span><span class="pd-tag">Match cards</span><span class="pd-tag">Navigation</span><span class="pd-tag">Modals</span>
          </div>`;
html = html.replace(
  '<section class="pd-section" id="pd-designsystem"',
  (m) => m
);
html = html.replace(
  /(<section class="pd-section" id="pd-designsystem"[\s\S]*?<motion class="pd-body"><p>A scalable component[\s\S]*?<\/p><\/div>)/,
  `$1\n${dsList}`
);

// Impact + Reflection before explore
const impactReflection = `
        <section class="pd-section" id="pd-impact" data-label="Impact" data-reveal>
          <h2 class="pd-section__title">Impact</h2>
          <h3 class="pd-section__subtitle">Product Impact</h3>
          <div class="pd-grid-3--gap24" data-reveal-stagger>
            <div class="pd-card pd-card--highlight"><p class="pd-card__label pd-card__label--primary">Outcomes</p><ul class="pd-card__list"><li>Simplified onboarding experience</li><li>Reduced matching friction</li><li>Improved conversation context</li><li>Built scalable MVP foundation</li></ul></div>
            <div class="pd-card"><p class="pd-card__label pd-card__label--primary">Product Improvements</p><ul class="pd-card__list"><li>Clearer matching logic</li><li>Faster discovery flow</li><li>Better user engagement potential</li></ul></div>
            <div class="pd-card"><p class="pd-card__label pd-card__label--primary">Future Expansion</p><ul class="pd-card__list"><li>AI-powered recommendations</li><li>Semantic tag grouping</li><li>Smart compatibility scoring</li><li>Community-based discovery</li></ul></div>
          </div>
        </section>

        <section class="pd-section" id="pd-reflection" data-label="Reflection" data-reveal>
          <h2 class="pd-section__title">Reflection</h2>
          <div class="pd-body">
            <p>Connector Tags helped me explore how product systems, user psychology, and scalable UX patterns can work together to create more meaningful social experiences.</p>
            <p>This project strengthened my skills in product thinking, system design, and end-to-end UX execution.</p>
          </div>
        </section>

`;

html = html.replace(
  '        <section class="pd-section" id="pd-explore"',
  `${impactReflection}        <section class="pd-section" id="pd-explore"`
);

const M = "mo" + "tion";
html = html.replaceAll("<" + M + " ", "<div ");
html = html.replaceAll("</" + M + ">", "</div>");
html = html.replace(/<p class="pd-card__note"><\/p>/g, "");

// Remove empty pain/needs columns if still present
html = html.replace(
  `<motion class="pd-three-cols__col">
              <div class="pd-card pd-card--highlight"><p class="pd-card__label pd-card__label--primary">Pain</p><ul class="pd-card__list pd-card__list--italic"></ul></div>
              <div class="pd-card pd-card--highlight"><p class="pd-card__label pd-card__label--primary">Gain</p><ul class="pd-card__list pd-card__list--italic"></ul></div>
            </div>`,
  ""
);

// Hero eyebrow style - check if pd-hero__eyebrow exists
if (!html.includes("pd-hero__eyebrow")) {
  // add minimal css inline in head? Better add to main.css - optional small rule
}

const out = writeCaseStudyPage(root, "sampleproject", html);
console.log("Wrote", out);
