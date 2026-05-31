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
      "impact",
      "explore",
    ].map((k) => [k, true])
  );

  return {
    sectionVisibility,
    hero: {
      eyebrow: lead,
      exploreUrl: "#",
      exploreCta: "Explore Project",
      coverImages: [defaultImage(heroSrc, `${title} — Hero cover`)],
    },
    overview: {
      paragraphs: [lead, "Add a second paragraph describing scope, users, or outcomes."],
      platform: "Web App",
      industry: "Digital Product",
      team: "4 Members",
      timeline: "3 Months",
      teamStructure: ["1 Product Manager", "2 Developers", "1 Product Designer (Me)"],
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
      users: ["Primary users completing core jobs", "Stakeholders reviewing outcomes"],
      why: "Existing tools were fragmented and hard to use at scale.",
      hmw: `How might we make ${title} simple, clear, and reliable?`,
    },
    problem: {
      intro: "",
      pains: DEFAULT_PAINS.map((p) => ({ ...p })),
      bizGoals: ["Validate product-market fit", "Improve activation and retention", "Reduce support load"],
      userGoals: ["Complete tasks with confidence", "Understand system status", "Achieve outcomes faster"],
    },
    research: {
      summaryIntro:
        "To validate direction, core flows were reviewed against user tasks, business constraints, and technical feasibility.",
      featureImages: [ph("research-feature-analysis.svg", `${title} research summary`)],
      keyInsights: [
        { label: "Insight 01", body: "Users prefer transparency in how the product works." },
        { label: "Insight 02", body: "Shared context creates stronger engagement." },
        { label: "Insight 03", body: "Reduced cognitive load improves completion rates." },
      ],
      userQuotes: [
        '"The current flow takes too many steps."',
        '"I need clarity before I commit."',
        '"I want one place to get this done."',
      ],
      functionalNeedsList: [
        "Reliable paths to complete primary jobs",
        "Clear status and feedback",
        "Fast setup with minimal friction",
      ],
      emotionalNeedsList: ["Clarity", "Trust", "Confidence", "Efficiency"],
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
    impact: {
      outcomes: [
        "Simplified core user flows",
        "Reduced friction in key tasks",
        "Improved clarity for stakeholders",
        "Built scalable MVP foundation",
      ],
      improvements: ["Clearer information hierarchy", "Faster discovery paths", "Better engagement potential"],
      future: ["AI-assisted recommendations", "Expanded modules", "Deeper personalization", "Community features"],
    },
    explore: {
      title: "Explore Product",
      text: `Explore the live experience of ${title} and see how the product works in practice.`,
      exploreUrl: "#",
      ctaLabel: "Visit Website",
      images: [ph("product-live.svg", `${title} live product`)],
    },
    next: next ? { slug: next.slug, title: next.title } : { slug: "", title: "" },
  };
}

function asLines(val) {
  if (Array.isArray(val)) return val.filter(Boolean);
  if (typeof val === "string" && val.trim()) return [val.trim()];
  return [];
}

function orderedUiUxForDisplay(list) {
  return (list || [])
    .filter((p) => p.visible !== false && p.slug)
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

function resolveUiUxNext(slug, list) {
  const ordered = orderedUiUxForDisplay(list);
  if (ordered.length < 2) return { slug: "", title: "" };
  const idx = ordered.findIndex((p) => p.slug === slug);
  if (idx < 0) return { slug: "", title: "" };
  const next = ordered[(idx + 1) % ordered.length];
  return { slug: next.slug, title: next.title || "" };
}

/** Align legacy detail JSON with sample-project schema (browser admin). */
export function migrateDetailForAdmin(detail, card, uiUxList) {
  const nextMeta = resolveUiUxNext(card.slug, uiUxList);
  const base = createDefaultDetail(card, nextMeta.slug ? nextMeta : null);
  const d = detail && typeof detail === "object" ? { ...detail } : {};
  const vis = { ...base.sectionVisibility, ...(d.sectionVisibility || {}) };

  const hero = { ...base.hero, ...(d.hero || {}) };
  if (!hero.eyebrow) hero.eyebrow = card.description || base.hero.eyebrow;
  if (!hero.exploreCta) hero.exploreCta = "Explore Project";

  const overview = { ...base.overview, ...(d.overview || {}) };
  if (!overview.timeline) overview.timeline = base.overview.timeline;
  if (!overview.teamStructure?.length) overview.teamStructure = base.overview.teamStructure;

  const problem = { ...base.problem, ...(d.problem || {}) };

  const research = { ...base.research, ...(d.research || {}) };
  if (!research.summaryIntro) research.summaryIntro = d.research?.featureIntro || base.research.summaryIntro;
  if (!research.keyInsights?.length && d.research?.worksWell?.length) {
    research.keyInsights = d.research.worksWell.map((w, i) => ({
      label: String(w.title || `Insight ${String(i + 1).padStart(2, "0")}`),
      body: w.body || "",
    }));
  }
  if (!research.functionalNeedsList?.length) {
    research.functionalNeedsList =
      asLines(d.research?.functionalNeeds).length > 0
        ? asLines(d.research.functionalNeeds)
        : asLines(d.research?.painItems).length > 0
          ? asLines(d.research.painItems)
          : base.research.functionalNeedsList;
  }
  if (!research.emotionalNeedsList?.length) {
    research.emotionalNeedsList =
      asLines(d.research?.emotionalNeeds).length > 0
        ? asLines(d.research.emotionalNeeds)
        : asLines(d.research?.gainItems).length > 0
          ? asLines(d.research.gainItems)
          : base.research.emotionalNeedsList;
  }
  if (!research.userQuotes?.length) research.userQuotes = base.research.userQuotes;

  const impact = { ...base.impact, ...(d.impact || {}) };
  const explore = { ...base.explore, ...(d.explore || {}) };
  if (!explore.title || explore.title === "Explore Website") explore.title = "Explore Product";
  if (!explore.ctaLabel) explore.ctaLabel = "Visit Website";

  return {
    sectionVisibility: vis,
    hero,
    overview,
    problem,
    research,
    sitemap: { ...base.sitemap, ...(d.sitemap || {}) },
    userflow: { ...base.userflow, ...(d.userflow || {}) },
    wireframes: { ...base.wireframes, ...(d.wireframes || {}) },
    uidesign: { ...base.uidesign, ...(d.uidesign || {}) },
    designsystem: { ...base.designsystem, ...(d.designsystem || {}) },
    impact,
    explore,
    next: resolveUiUxNext(card.slug, uiUxList),
  };
}

export function syncAllUiUxNextFromOrder(cms) {
  const list = cms?.projects?.uiUx || [];
  for (const card of list) {
    if (!card.detail || typeof card.detail !== "object") continue;
    card.detail.next = resolveUiUxNext(card.slug, list);
  }
  return cms;
}

/** UI/UX card meta mirrors detail hero (eyebrow → description on homepage). */
export function syncUiUxCardFromDetail(card) {
  if (!card || typeof card !== "object") return card;
  const eyebrow = String(card.detail?.hero?.eyebrow || "").trim();
  if (eyebrow) card.description = eyebrow;
  return card;
}

export function syncAllUiUxCardsFromDetail(cms) {
  for (const card of cms?.projects?.uiUx || []) syncUiUxCardFromDetail(card);
  return cms;
}

export function ensureDetailForCard(card, uiUxList) {
  if (card.detail && typeof card.detail === "object") {
    return migrateDetailForAdmin(card.detail, card, uiUxList);
  }
  const nextMeta = resolveUiUxNext(card.slug, uiUxList);
  return createDefaultDetail(card, nextMeta.slug ? nextMeta : null);
}
