/**
 * UI/UX case study HTML (connectortag layout) — CMS detail schema + generator.
 */
import fs from "fs";
import path from "path";

export const REFERENCE_SLUG = "sampleproject";

export const SECTION_KEYS = [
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
];

const META_ICONS = {
  platform: `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><rect x="2" y="2" width="16" height="16" rx="3" stroke="#888" stroke-width="1.5"/><path d="M6 10h8M6 7h8M6 13h5" stroke="#888" stroke-width="1.5" stroke-linecap="round"/></svg>`,
  industry: `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="7.5" stroke="#888" stroke-width="1.5"/><path d="M10 6v4l3 2" stroke="#888" stroke-width="1.5" stroke-linecap="round"/></svg>`,
  team: `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="8" cy="7" r="2.5" stroke="#888" stroke-width="1.5"/><circle cx="14" cy="8" r="2" stroke="#888" stroke-width="1.5"/><path d="M3 16c0-2.761 2.239-4 5-4s5 1.239 5 4" stroke="#888" stroke-width="1.5"/><path d="M14 13c1.657 0 3 .895 3 2.5" stroke="#888" stroke-width="1.5" stroke-linecap="round"/></svg>`,
  timeline: `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="7.5" stroke="#888" stroke-width="1.5"/><path d="M10 6v4l3 2" stroke="#888" stroke-width="1.5" stroke-linecap="round"/></svg>`,
};

const BTN_ICON = `<svg class="btn__icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M11.7145 4.33553C11.4957 4.1207 11.1989 4 10.8895 4C10.5801 4 10.2834 4.1207 10.0646 4.33553C9.84578 4.55037 9.72286 4.84176 9.72286 5.14558C9.72286 5.44941 9.84578 5.7408 10.0646 5.95564L14.1834 10L10.065 14.0439C9.84621 14.2588 9.72286 14.5506 9.72286 14.8544C9.72286 15.1582 9.84578 15.4496 10.0646 15.6645C10.2834 15.8793 10.5801 16 10.8895 16C11.1989 16 11.4957 15.8793 11.7145 15.6645L16.6582 10.8101C17.1138 10.3627 17.1138 9.63733 16.6582 9.18995L11.7145 4.33553Z" fill="currentColor"/><path d="M4.16667 11.1456H15.8333C16.4777 11.1456 17 10.6327 17 10.0001C17 9.36737 16.4777 8.85447 15.8333 8.85447H4.16667C3.52233 8.85447 3 9.36737 3 10.0001C3 10.6327 3.52233 11.1456 4.16667 11.1456Z" fill="currentColor"/></svg>`;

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

export function defaultSectionVisibility() {
  return Object.fromEntries(SECTION_KEYS.map((k) => [k, true]));
}

function defaultImage(src, alt) {
  return { src, alt: alt || "" };
}

export function createDefaultDetail(card, next) {
  const title = card.title || "New Project";
  const lead = card.description || "Case study overview — edit this content in admin.";
  const heroSrc = card.image || "assets/img/placeholders/project.svg";
  const ph = (name, alt) =>
    defaultImage(`assets/img/placeholders/${name}`, alt || `${title} — ${name}`);

  return {
    sectionVisibility: defaultSectionVisibility(),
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
    next: next
      ? { slug: next.slug, title: next.title }
      : { slug: "", title: "" },
  };
}

/** Map legacy generator project row → CMS detail object. */
export function legacyProjectToDetail(p) {
  const card = {
    title: p.title,
    description: p.lead,
    image: p.img ? `assets/img/Project/${p.img}` : "assets/img/placeholders/project.svg",
  };
  const d = createDefaultDetail(card, { slug: p.nextSlug, title: p.nextTitle });
  d.overview.paragraphs = [...(p.overview || [p.lead])];
  while (d.overview.paragraphs.length < 2) d.overview.paragraphs.push("");
  d.overview.platform = p.platform || d.overview.platform;
  d.overview.industry = p.industry || d.overview.industry;
  d.overview.team = p.team || d.overview.team;
  d.overview.role = p.role || d.overview.role;
  d.overview.checklist = [...(p.checklist || d.overview.checklist)];
  d.overview.users = [...(p.users || d.overview.users)];
  d.overview.why = p.why || d.overview.why;
  d.overview.hmw = p.hmw || d.overview.hmw;
  d.problem.intro = p.problemIntro || d.problem.intro;
  d.problem.pains = (p.pains || d.problem.pains).map((x, i) => ({ ...x, n: x.n ?? i + 1 }));
  d.problem.bizGoals = [...(p.bizGoals || d.problem.bizGoals)];
  d.problem.projGoals = [...(p.projGoals || d.problem.projGoals)];
  d.problem.userGoals = [...(p.userGoals || d.problem.userGoals)];
  d.hero.coverImages = [defaultImage(card.image, `${p.title} — Hero cover`)];
  d.next = { slug: p.nextSlug || "", title: p.nextTitle || "" };
  return d;
}

export function ensureProjectDetail(card, orderedUiUx) {
  if (card.detail && typeof card.detail === "object") {
    return normalizeDetail(card, card.detail, orderedUiUx);
  }
  const idx = orderedUiUx.findIndex((x) => x.slug === card.slug);
  const next = idx >= 0 ? orderedUiUx[(idx + 1) % orderedUiUx.length] : null;
  return createDefaultDetail(card, next && next.slug !== card.slug ? next : null);
}

function asLines(val) {
  if (Array.isArray(val)) return val.filter(Boolean);
  if (typeof val === "string" && val.trim()) return [val.trim()];
  return [];
}

/** Migrate legacy CMS detail fields → sample-project layout schema. */
export function migrateDetail(detail, base) {
  const d = { ...detail };
  const hero = { ...base.hero, ...(d.hero || {}) };
  if (!hero.eyebrow) hero.eyebrow = base.hero.eyebrow;
  if (!hero.exploreCta) hero.exploreCta = "Explore Project";

  const overview = { ...base.overview, ...(d.overview || {}) };
  if (!overview.timeline) overview.timeline = base.overview.timeline;
  if (!overview.teamStructure?.length) overview.teamStructure = base.overview.teamStructure;

  const problem = { ...base.problem, ...(d.problem || {}) };
  if (!problem.bizGoals?.length && d.problem?.projGoals?.length) {
    problem.bizGoals = [...(d.problem.projGoals || [])];
  }

  const research = { ...base.research, ...(d.research || {}) };
  if (!research.summaryIntro) research.summaryIntro = d.research?.featureIntro || base.research.summaryIntro;
  if (!research.keyInsights?.length && d.research?.worksWell?.length) {
    research.keyInsights = d.research.worksWell.map((w, i) => ({
      label: String(w.title || `Insight ${String(i + 1).padStart(2, "0")}`).replace(/^\d+\.\s*/, "Insight "),
      body: w.body || "",
    }));
  }
  if (!research.userQuotes?.length) research.userQuotes = base.research.userQuotes;
  if (!research.functionalNeedsList?.length) {
    research.functionalNeedsList =
      asLines(d.research?.functionalNeedsList).length > 0
        ? asLines(d.research.functionalNeedsList)
        : asLines(d.research?.functionalNeeds).length > 0
          ? asLines(d.research.functionalNeeds)
          : asLines(d.research?.painItems).length > 0
            ? asLines(d.research.painItems)
            : base.research.functionalNeedsList;
  }
  if (!research.emotionalNeedsList?.length) {
    research.emotionalNeedsList =
      asLines(d.research?.emotionalNeedsList).length > 0
        ? asLines(d.research.emotionalNeedsList)
        : asLines(d.research?.emotionalNeeds).length > 0
          ? asLines(d.research.emotionalNeeds)
          : asLines(d.research?.gainItems).length > 0
            ? asLines(d.research.gainItems)
            : base.research.emotionalNeedsList;
  }

  const impact = { ...base.impact, ...(d.impact || {}) };
  const explore = { ...base.explore, ...(d.explore || {}) };
  if (!explore.title || explore.title === "Explore Website") explore.title = "Explore Product";
  if (!explore.ctaLabel) explore.ctaLabel = "Visit Website";

  return {
    ...d,
    hero,
    overview,
    problem,
    research,
    impact,
    explore,
  };
}

export function normalizeDetail(card, detail, orderedUiUx) {
  const idx = orderedUiUx.findIndex((x) => x.slug === card.slug);
  const next = idx >= 0 ? orderedUiUx[(idx + 1) % orderedUiUx.length] : null;
  const base = createDefaultDetail(card, next && next.slug !== card.slug ? next : null);
  const d = detail && typeof detail === "object" ? detail : {};
  const migrated = migrateDetail(d, base);
  const vis = { ...base.sectionVisibility, ...(migrated.sectionVisibility || {}) };
  const merge = (key, fallback) => ({ ...fallback, ...(migrated[key] || {}) });
  return {
    sectionVisibility: vis,
    hero: merge("hero", base.hero),
    overview: merge("overview", base.overview),
    problem: merge("problem", base.problem),
    research: merge("research", base.research),
    sitemap: merge("sitemap", base.sitemap),
    userflow: merge("userflow", base.userflow),
    wireframes: merge("wireframes", base.wireframes),
    uidesign: merge("uidesign", base.uidesign),
    designsystem: merge("designsystem", base.designsystem),
    impact: merge("impact", base.impact),
    explore: merge("explore", base.explore),
    next: { ...base.next, ...(migrated.next || {}) },
  };
}

export function esc(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function toPageSrc(src) {
  if (!src) return "";
  if (/^https?:\/\//i.test(src) || src.startsWith("../")) return src;
  const clean = src.replace(/^\//, "");
  return clean.startsWith("assets/") ? `../${clean}` : `../${clean}`;
}

function li(items) {
  return (items || []).map((x) => `                <li>${esc(x)}</li>`).join("\n");
}

function tagsHtml(tags) {
  return (tags || []).map((t) => `            <span class="pd-tag">${esc(t)}</span>`).join("\n");
}

function checklistHtml(items) {
  return (items || [])
    .map(
      (t) =>
        `                  <div class="pd-checklist__item"><span class="pd-checklist__dot" aria-hidden="true"></span><span class="pd-checklist__text">${esc(t)}</span></div>`
    )
    .join("\n");
}

function painCard(p, variant) {
  const cls =
    variant === "1"
      ? "pd-card pd-card--gradient pd-card--sm-radius"
      : variant === "2"
        ? "pd-card pd-card--highlight pd-card--sm-radius"
        : "pd-card pd-card--sm-radius";
  return `            <div class="${cls}">
              <div class="pd-badge"><span class="pd-badge__num">#${p.n}</span><span class="pd-badge__label">Pain Point</span></div>
              <p class="pd-card__title">${esc(p.title)}</p>
              <p class="pd-card__desc">${esc(p.desc)}</p>
              <ul class="pd-card__list">
${li(p.symptoms)}
              </ul>
            </div>`;
}

function imagesStack(images) {
  const list = (images || []).filter((img) => img?.src);
  if (!list.length) return "";
  return list
    .map(
      (img) =>
        `          <div class="pd-image" data-lightbox><img src="${esc(toPageSrc(img.src))}" alt="${esc(img.alt)}" loading="lazy" /></div>`
    )
    .join("\n");
}

function bodyParagraphs(paragraphs) {
  return (paragraphs || [])
    .filter((p) => String(p).trim())
    .map((p) => `            <p>${esc(p)}</p>`)
    .join("\n");
}

function isVisible(vis, key) {
  return vis[key] !== false;
}

function metaCard(label, value, iconKey) {
  const icon = META_ICONS[iconKey] || META_ICONS.platform;
  return `            <div class="pd-card"><div class="pd-card__label-row">${icon}<span class="pd-card__label">${esc(label)}</span></div><p class="pd-card__value">${esc(value)}</p></div>`;
}

function insightCards(items) {
  return (items || [])
    .map(
      (x) =>
        `            <div class="pd-card pd-card--highlight"><p class="pd-card__label pd-card__label--primary">${esc(x.label)}</p><p class="pd-card__body">${esc(x.body)}</p></div>`
    )
    .join("\n");
}

function quoteCards(quotes) {
  return (quotes || [])
    .map((q) => `            <div class="pd-card pd-card--highlight"><p class="pd-card__note">${esc(q)}</p></div>`)
    .join("\n");
}

function featureCards(items) {
  return (items || [])
    .map(
      (x) =>
        `            <div class="pd-card pd-card--highlight"><p class="pd-card__label pd-card__label--primary">${esc(x.title)}</p><p class="pd-card__body">${esc(x.body)}</p>${x.note ? `<p class="pd-card__note">${esc(x.note)}</p>` : ""}</div>`
    )
    .join("\n");
}

export function buildCaseStudyHtml(card, detail) {
  const d = detail;
  const vis = d.sectionVisibility || defaultSectionVisibility();
  const t = esc(card.title);
  const meta = esc(card.description || "");
  const tags = (card.tags || []).filter((x, i, a) => a.indexOf(x) === i);
  const heroImg = toPageSrc((d.hero.coverImages || [])[0]?.src || card.image);
  const exploreHero = esc(d.hero.exploreUrl || "#");
  const exploreFooter = esc(d.explore.exploreUrl || d.hero.exploreUrl || "#");
  const heroEyebrow = esc(d.hero.eyebrow || card.description || "");
  const heroCta = esc(d.hero.exploreCta || "Explore Project");
  const exploreCta = esc(d.explore.ctaLabel || "Visit Website");
  const pains = (d.problem.pains || []).map((x, i) => painCard(x, String(i + 1)));
  const nextSlug = esc(d.next?.slug || "");
  const nextTitle = esc(d.next?.title || "");

  const sections = [];

  if (isVisible(vis, "hero")) {
    sections.push(`        <section class="pd-hero" id="pd-hero" data-label="Intro" data-reveal>
          <div class="pd-tags pd-tags--center" data-reveal-stagger>
${tagsHtml(tags)}
          </div>
          <div class="pd-hero__text">
            <h1 class="pd-hero__title">${t}</h1>
            <p class="pd-hero__eyebrow">${heroEyebrow}</p>
          </div>
          <div class="pd-hero__cover-wrap">
            <img class="pd-hero__img" src="${esc(heroImg)}" alt="${t} — Hero cover" loading="lazy" />
            <a href="${exploreHero}" target="_blank" rel="noopener noreferrer" class="pd-hero__cta btn" aria-label="Explore live project">
              <span>${heroCta}</span>
              <span class="btn__icon-wrap">${BTN_ICON}</span>
            </a>
          </div>
        </section>`);
  }

  if (isVisible(vis, "overview")) {
    const ov = d.overview;
    sections.push(`        <section class="pd-section" id="pd-overview" data-label="Overview" data-reveal>
          <h2 class="pd-section__title">Overview</h2>
          <div class="pd-body">
${bodyParagraphs(ov.paragraphs)}
          </div>
          <div class="pd-overview-meta-row" data-reveal-stagger>
            <div class="pd-overview-meta-grid">
${metaCard("Platform", ov.platform, "platform")}
${metaCard("Industry", ov.industry, "industry")}
${metaCard("Team Size", ov.team, "team")}
${metaCard("Timeline", ov.timeline, "timeline")}
            </div>
            <div class="pd-card pd-card--highlight pd-overview-team">
              <p class="pd-card__label pd-card__label--primary">Team Structure</p>
              <ul class="pd-card__list pd-card__list--lg">${li(ov.teamStructure).replace(/^\s+/gm, "")}</ul>
            </div>
          </div>
          <div class="pd-two-cols" data-reveal-stagger>
            <div class="pd-two-cols__col">
              <div class="pd-logo-card"><img src="${esc(toPageSrc(ov.logoImage))}" alt="${t} logo" /></div>
              <div class="pd-card pd-card--highlight" style="flex:1;">
                <p class="pd-card__label pd-card__label--dark">My Role</p>
                <p class="pd-card__title">${esc(ov.role)}</p>
                <div class="pd-checklist">
${checklistHtml(ov.checklist)}
                </div>
              </div>
            </div>
            <div class="pd-two-cols__col">
              <div class="pd-card pd-card--highlight">
                <p class="pd-card__label pd-card__label--primary">Target Users:</p>
                <ul class="pd-card__list pd-card__list--lg">
${li(ov.users)}
                </ul>
              </div>
              <div class="pd-card" style="flex:1;">
                <p class="pd-card__label pd-card__label--primary">Why this product exists?</p>
                <p class="pd-card__body">${esc(ov.why)}</p>
                <p class="pd-card__note">"${esc(ov.hmw)}"</p>
              </div>
            </div>
          </div>
        </section>`);
  }

  if (isVisible(vis, "problem")) {
    const pr = d.problem;
    sections.push(`        <section class="pd-section" id="pd-problem" data-label="Problem" data-reveal>
          <h2 class="pd-section__title">Problem &amp; Goals</h2>
          <h3 class="pd-section__subtitle">User Pain Points</h3>
          <div class="pd-grid-3" data-reveal-stagger>
${pains.join("\n")}
          </div>
          <h3 class="pd-section__subtitle">Project Goals</h3>
          <div class="pd-grid-2" data-reveal-stagger>
            <div class="pd-card pd-card--sm-radius"><p class="pd-card__label pd-card__label--primary">Business Goals</p><ul class="pd-card__list pd-card__list--lg">${li(pr.bizGoals).replace(/^\s+/gm, "")}</ul></div>
            <div class="pd-card pd-card--highlight pd-card--sm-radius"><p class="pd-card__label pd-card__label--primary">User Goals</p><ul class="pd-card__list pd-card__list--lg">${li(pr.userGoals).replace(/^\s+/gm, "")}</ul></div>
          </div>
        </section>`);
  }

  if (isVisible(vis, "research")) {
    const r = d.research;
    sections.push(`        <section class="pd-section" id="pd-research" data-label="Research" data-reveal>
          <h2 class="pd-section__title">Research &amp; Insights</h2>
          <h3 class="pd-section__subtitle">Research Summary</h3>
          <div class="pd-body"><p>${esc(r.summaryIntro)}</p></div>
${imagesStack(r.featureImages, "tall")}
          <h3 class="pd-section__subtitle">Key Insights</h3>
          <div class="pd-grid-3--gap24" data-reveal-stagger>
${insightCards(r.keyInsights)}
          </div>
          <h3 class="pd-section__subtitle">User Quotes</h3>
          <div class="pd-grid-3--gap24" data-reveal-stagger>
${quoteCards(r.userQuotes)}
          </div>
          <h3 class="pd-section__subtitle">User Needs</h3>
          <div class="pd-grid-2" data-reveal-stagger>
            <div class="pd-card"><p class="pd-card__label pd-card__label--primary">Functional Needs</p><ul class="pd-card__list pd-card__list--lg">${li(r.functionalNeedsList).replace(/^\s+/gm, "")}</ul></div>
            <div class="pd-card"><p class="pd-card__label pd-card__label--primary">Emotional Needs</p><ul class="pd-card__list pd-card__list--lg">${li(r.emotionalNeedsList).replace(/^\s+/gm, "")}</ul></div>
          </div>
${(r.worksWell || []).length ? `          <h3 class="pd-section__subtitle">Core Features</h3>
          <div class="pd-grid-3--gap24" data-reveal-stagger>
${featureCards(r.worksWell)}
          </div>` : ""}
        </section>`);
  }


  if (isVisible(vis, "sitemap")) {
    const s = d.sitemap;
    sections.push(`        <section class="pd-section" id="pd-sitemap" data-label="IA" data-reveal>
          <h2 class="pd-section__title">Information Architecture</h2>
          <div class="pd-body"><p>${esc(s.intro)}</p></div>
${imagesStack(s.images, "wide")}
        </section>`);
  }

  if (isVisible(vis, "userflow")) {
    const u = d.userflow;
    sections.push(`        <section class="pd-section" id="pd-userflow" data-label="User Flow" data-reveal>
          <h2 class="pd-section__title">User Flow</h2>
          <div class="pd-body">
            <p>${esc(u.intro)}</p>
          </div>
${imagesStack(u.images, "wide")}
        </section>`);
  }

  if (isVisible(vis, "wireframes")) {
    const w = d.wireframes;
    sections.push(`        <section class="pd-section" id="pd-wireframes" data-label="Wireframes" data-reveal>
          <h2 class="pd-section__title">Wireframes</h2>
          <div class="pd-body"><p>${esc(w.intro)}</p></div>
${imagesStack(w.images, "wide")}
        </section>`);
  }

  if (isVisible(vis, "uidesign")) {
    const ui = d.uidesign;
    const uiAll = [...(ui.images || []), ...(ui.gridImages || [])].filter((img) => img?.src);
    sections.push(`        <section class="pd-section" id="pd-uidesign" data-label="UI Design" data-reveal>
          <h2 class="pd-section__title">UI Design</h2>
          <div class="pd-body"><p>${esc(ui.intro)}</p></div>
${imagesStack(uiAll, "wide")}
        </section>`);
  }


  if (isVisible(vis, "designsystem")) {
    const ds = d.designsystem;
    sections.push(`        <section class="pd-section" id="pd-designsystem" data-label="Design System" data-reveal>
          <h2 class="pd-section__title">Design System</h2>
          <div class="pd-body"><p>${esc(ds.intro)}</p></div>
${imagesStack(ds.images, "wide")}
        </section>`);
  }

  if (isVisible(vis, "impact")) {
    const im = d.impact;
    sections.push(`        <section class="pd-section" id="pd-impact" data-label="Impact" data-reveal>
          <h2 class="pd-section__title">Impact</h2>
          <h3 class="pd-section__subtitle">Product Impact</h3>
          <div class="pd-grid-3--gap24" data-reveal-stagger>
            <div class="pd-card pd-card--highlight"><p class="pd-card__label pd-card__label--primary">Outcomes</p><ul class="pd-card__list">${li(im.outcomes).replace(/^\s+/gm, "")}</ul></div>
            <div class="pd-card"><p class="pd-card__label pd-card__label--primary">Product Improvements</p><ul class="pd-card__list">${li(im.improvements).replace(/^\s+/gm, "")}</ul></div>
            <div class="pd-card"><p class="pd-card__label pd-card__label--primary">Future Expansion</p><ul class="pd-card__list">${li(im.future).replace(/^\s+/gm, "")}</ul></div>
          </div>
        </section>`);
  }

  if (isVisible(vis, "explore")) {
    const ex = d.explore;
    sections.push(`        <section class="pd-section" id="pd-explore" data-label="Live Product" data-reveal>
          <h2 class="pd-section__title">${esc(ex.title || "Explore Product")}</h2>
          <div class="pd-cta-row">
            <p class="pd-cta-row__text">${esc(ex.text || meta)}</p>
            <a href="${exploreFooter}" target="_blank" rel="noopener noreferrer" class="btn" aria-label="Explore live product">
              <span>${exploreCta}</span>
              <span class="btn__icon-wrap">${BTN_ICON}</span>
            </a>
          </div>
${imagesStack(ex.images, "wide")}
        </section>`);
  }

  let nextBlock = "";
  if (nextSlug && nextTitle) {
    nextBlock = `        <div class="pd-next" data-reveal>
          <p class="pd-next__eyebrow">Next Project</p>
          <h2 class="pd-next__title">${nextTitle}</h2>
          <a href="${nextSlug}.html" class="btn btn--outline-inv">
            <span>View Case Study</span>
            <span class="btn__icon-wrap">${BTN_ICON}</span>
          </a>
        </div>`;
  }

  let html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <link rel="icon" href="../assets/favicon.svg" type="image/svg+xml" />
  <title>${t} - da'Koj</title>
  <meta name="description" content="${meta}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Poppins:wght@600&family=Plus+Jakarta+Sans:wght@500;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="../assets/css/main.css" />
</head>
<body>

  <header class="site-header" data-include="../components/header-inner.html"></header>
  <nav class="pd-progress" aria-label="Section navigation"></nav>

  <main class="pd-page">
    <div class="container">
      <div class="pd-article">

${sections.join("\n\n")}

${nextBlock}

      </div>
    </div>
  </main>

  <div class="pd-lightbox" role="dialog" aria-modal="true" aria-label="Image preview">
    <button class="pd-lightbox__close" aria-label="Close image preview">
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M1 1l16 16M17 1L1 17" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
    </button>
    <img class="pd-lightbox__img" src="" alt="" />
  </div>

  <footer class="site-footer" data-include="../components/footer-inner.html"></footer>
  <div data-include="../components/backtotop.html"></div>
  <script type="module" src="../assets/js/layout-shell.js"></script>
  <script src="../assets/js/project-detail.js"></script>
</body>
</html>`;

  return html;
}

export function writeCaseStudyPage(rootDir, slug, html) {
  const out = path.join(rootDir, "projects", `${slug}.html`);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html, "utf8");
  return out;
}

export function regenerateUiUxFromCms(cms, options = {}) {
  const rootDir = options.rootDir || process.cwd();
  const slugFilter = options.slug ? String(options.slug) : null;
  const skip = new Set(options.skipSlugs || []);
  const list = [...(cms.projects?.uiUx || [])].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  const written = [];

  for (const card of list) {
    if (!card.slug || skip.has(card.slug)) continue;
    if (slugFilter && card.slug !== slugFilter) continue;
    const detail = ensureProjectDetail(card, list);
    card.detail = detail;
    const html = buildCaseStudyHtml(card, detail);
    const out = writeCaseStudyPage(rootDir, card.slug, html);
    written.push(out);
  }

  return { written, list };
}
