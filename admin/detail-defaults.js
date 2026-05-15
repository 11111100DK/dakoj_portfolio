/** Browser-safe default detail (mirrors scripts/ui-ux-case-study-lib.mjs). */

const DEFAULT_PAINS = [
  {
    n: 1,
    title: "Friction in core flows",
    desc: "Users struggle to complete primary tasks without confusion or rework.",
    symptoms: ["Abandoned flows", "Support questions"],
  },
  {
    n: 2,
    title: "Unclear status and feedback",
    desc: "The system does not communicate progress, errors, or next steps clearly.",
    symptoms: ["Repeated actions", "Low trust"],
  },
  {
    n: 3,
    title: "Fragmented experience",
    desc: "Key jobs span multiple tools or screens without a coherent journey.",
    symptoms: ["Duplicate data entry", "Slow outcomes"],
  },
];

const DEFAULT_WORKS_WELL = [
  {
    title: "1. Clear Task Focus",
    body: "Primary journeys are prioritized over edge cases in the MVP.",
    note: "→ Users complete key tasks with fewer steps.",
  },
  {
    title: "2. Predictable Patterns",
    body: "Shared components reduce learning cost across screens.",
    note: "→ Faster build and QA for the team.",
  },
  {
    title: "3. Scalable Structure",
    body: "IA and UI system support future modules without redesigning the shell.",
    note: "→ Room to grow post-launch.",
  },
];

function defaultImage(src, alt) {
  return { src, alt: alt || "" };
}

export function createDefaultDetail(card, next) {
  const title = card.title || "New Project";
  const lead = card.description || "Case study overview — edit this content in admin.";
  const heroSrc = card.image || "assets/img/placeholders/project.svg";
  const ph = (name, alt) =>
    defaultImage(`assets/img/placeholders/${name}`, alt || `${title} — ${name}`);
  const sectionVisibility = Object.fromEntries(
    [
      "hero",
      "overview",
      "problem",
      "research",
      "sitemap",
      "userflow",
      "wireframes",
      "uidesign",
      "designsystem",
      "explore",
    ].map((k) => [k, true])
  );

  return {
    sectionVisibility,
    hero: {
      exploreUrl: "#",
      coverImages: [defaultImage(heroSrc, `${title} — Hero cover`)],
    },
    overview: {
      paragraphs: [lead, "Add a second paragraph describing scope, users, or outcomes."],
      platform: "Web App",
      industry: "Digital Product",
      team: "4 Members",
      logoImage: "assets/img/placeholders/logo-client.svg",
      role: "Product Designer - End-to-End",
      checklist: [
        "Led discovery, IA, and UX strategy",
        "Designed user flows, wireframes, and UI",
        "Built interactive prototypes for testing",
        "Collaborated with PM and developers",
      ],
      users: ["Primary users completing core jobs", "Stakeholders reviewing outcomes"],
      why: "Existing tools were fragmented and hard to use at scale.",
      hmw: `How might we make ${title} simple, clear, and reliable?`,
    },
    problem: {
      intro: "Users need a focused product experience that respects their time and mental load.",
      pains: DEFAULT_PAINS.map((p) => ({ ...p })),
      goalsIntro:
        "The primary goal is to deliver a focused MVP that solves core user pain while staying scalable for future iterations.",
      bizGoals: ["Validate product-market fit", "Improve activation and retention", "Reduce support load"],
      projGoals: ["Ship a focused MVP", "Design scalable UI patterns", "Enable fast iteration post-launch"],
      userGoals: ["Complete tasks with confidence", "Understand system status", "Achieve outcomes faster"],
    },
    research: {
      featureIntro:
        "To validate direction, core flows were reviewed against user tasks, business constraints, and technical feasibility.",
      featureImages: [ph("research-feature-analysis.svg", `${title} feature analysis`)],
      worksWell: DEFAULT_WORKS_WELL.map((w) => ({ ...w })),
      functionalNeeds: "Users need reliable paths to complete their primary jobs with minimal friction.",
      painItems: ["Friction in core flows", "Unclear status and feedback", "Fragmented tools"],
      gainItems: ["Faster outcomes", "Confidence in system state", "One place to get work done"],
      emotionalNeeds: "Users want clarity, trust, and a sense of control — especially on mobile.",
    },
    sitemap: {
      intro: "Information architecture groups content and tasks so users and stakeholders can navigate without guesswork.",
      images: [ph("sitemap.svg", `${title} site map`)],
    },
    userflow: {
      intro: "Critical paths from entry to success — including branches, empty states, and error recovery.",
      images: [ph("user-flow.svg", `${title} user flow`)],
    },
    wireframes: {
      intro: "Low-fidelity wireframes validated layout hierarchy and interaction patterns before visual design.",
      images: [ph("wireframes.svg", `${title} wireframes`)],
    },
    uidesign: {
      intro: "High-fidelity screens apply brand, typography, and component rules to the validated structure.",
      images: [ph("ui-screens.svg", `${title} UI design`)],
      gridImages: [
        ph("ui-detail-1.svg", `${title} UI detail`),
        ph("ui-detail-2.svg", `${title} UI detail 2`),
      ],
    },
    designsystem: {
      intro: "Components, tokens, and guidelines keep the product consistent and speed up iteration.",
      images: [ph("design-system.svg", `${title} design system`)],
    },
    explore: {
      title: "Explore Website",
      text: lead,
      exploreUrl: "#",
      images: [ph("product-live.svg", `${title} live product`)],
    },
    next: next ? { slug: next.slug, title: next.title } : { slug: "", title: "" },
  };
}

export function ensureDetailForCard(card, orderedUiUx) {
  if (card.detail && typeof card.detail === "object") return card.detail;
  const idx = orderedUiUx.findIndex((x) => x.slug === card.slug);
  const next = idx >= 0 ? orderedUiUx[(idx + 1) % orderedUiUx.length] : null;
  return createDefaultDetail(card, next && next.slug !== card.slug ? next : null);
}
