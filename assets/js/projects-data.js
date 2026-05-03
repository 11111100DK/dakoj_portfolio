/**
 * Portfolio project content — edit slugs, titles, hrefs, and per-card CTA here.
 * Optional field: ctaLabel (example: "View Case Study", "View Project", "Open Demo")
 */

const P = "assets/img/placeholders/project.svg";

/** Figma rhythm: 2 wide + 3 tall (+ repeat). Last solo card stays wide. */
function withLayoutRows(list) {
  const largeAt = new Set([0, 1 ]);
  return list.map((p, i) => ({
    ...p,
    row: largeAt.has(i) ? "large" : "tall",
  })); 
}

export const uiUxProjects = withLayoutRows([
  {
    slug: "connector-tags",
    title: "Connector Tags",
    ctaLabel: "View Case Study",
    tags: ["Social", "Matching", "UX"],
    description:
      "A social app that connects users through a smart tag-based matching system.",
    image: "assets/img/placeholders/Product 3.png",
    href: "projects/connector-tags.html",
  },
  {
    slug: "qtable",
    title: "QTable",
    tags: ["SaaS", "Data", "UX"],
    description: "Workspace analytics dashboard for operations teams.",
    image: "assets/img/placeholders/Product 2.png",
    href: "projects/qtable.html",
  },
  {
    slug: "weddi",
    title: "Weddi",
    tags: ["Mobile", "Lifestyle", "UI"],
    description: "Wedding planning companion with vendor discovery.",
    image: "assets/img/placeholders/Product 1.png",
    href: "projects/weddi.html",
  },
  {
    slug: "feelshop",
    title: "Feelshop",
    tags: ["E‑commerce", "Retail", "UI"],
    description: "Emotion-led shopping experience for lifestyle brands.",
    image: P,
    href: "projects/feelshop.html",
  },
  {
    slug: "true-moto-care",
    title: "True Moto Care",
    tags: ["Service", "Automotive", "UX"],
    description: "End-to-end booking flow for motorcycle maintenance.",
    image: P,
    href: "projects/true-moto-care.html",
  },
  {
    slug: "nomad-wallet",
    title: "Nomad Wallet",
    tags: ["Fintech", "Mobile", "UX"],
    description: "Cross-border payments with transparent FX insights.",
    image: P,
    href: "projects/nomad-wallet.html",
  },
  {
    slug: "orbit-hr",
    title: "Orbit HR",
    tags: ["Enterprise", "HR", "UI"],
    description: "People operations suite for distributed teams.",
    image: P,
    href: "projects/orbit-hr.html",
  },
  {
    slug: "pulse-health",
    title: "Pulse Health",
    tags: ["Health", "AI", "UX"],
    description: "Patient triage assistant with clinician handoff.",
    image: P,
    href: "projects/pulse-health.html",
  },
  {
    slug: "studio-desk",
    title: "Studio Desk",
    tags: ["Creative", "Tooling", "UI"],
    description: "Asset review and approval for design studios.",
    image: P,
    href: "projects/studio-desk.html",
  },
  {
    slug: "lane-traffic",
    title: "Lane Traffic",
    tags: ["Maps", "Civic", "UX"],
    description: "Real-time commuter insights for growing cities.",
    image: P,
    href: "projects/lane-traffic.html",
  },
  {
    slug: "vault-ledger",
    title: "Vault Ledger",
    tags: ["Security", "B2B", "UI"],
    description: "Immutable audit trails for finance compliance teams.",
    image: P,
    href: "projects/vault-ledger.html",
  },
]);

export const graphicProjects = withLayoutRows([
  {
    slug: "brand-wave",
    title: "Brand Wave 2025",
    ctaLabel: "View Project",
    tags: ["Identity", "Print"],
    description: "Annual visual system refresh for a coastal retail group.",
    image: P,
    href: "projects/graphic-brand-wave.html",
  },
  {
    slug: "sky-cards",
    title: "SKY Collectibles",
    tags: ["Packaging", "Sports"],
    description: "Limited-run trading cards with holographic foils.",
    image: P,
    href: "projects/graphic-sky-cards.html",
  },
  ...[3, 4, 5, 6, 7, 8, 9, 10, 11].map((n) => ({
    slug: `graphic-piece-${n}`,
    title: `Graphic Study ${String(n).padStart(2, "0")}`,
    tags: ["Editorial", "Layout"],
    description: "Editorial layout exploration and typographic rhythm.",
    image: P,
    href: `projects/graphic-piece-${n}.html`,
  })),
]);

export const feProjects = withLayoutRows([
  {
    slug: "connector-tags-fe",
    title: "Connector Tags — Front-end",
    ctaLabel: "View Build",
    tags: ["React", "Design system"],
    description: "Production UI kit wired to live API contracts.",
    image: P,
    href: "projects/connector-tags.html",
  },
  {
    slug: "portfolio-2026",
    title: "Portfolio 2026",
    tags: ["HTML", "SCSS", "A11y"],
    description: "Static build with modular SCSS and inclusive patterns.",
    image: P,
    href: "index.html",
  },
  ...[3, 4, 5, 6, 7, 8, 9, 10, 11].map((n) => ({
    slug: `fe-build-${n}`,
    title: `Interface Build ${String(n).padStart(2, "0")}`,
    tags: ["Vanilla", "Performance"],
    description: "High-performance landing experiences with lazy media.",
    image: P,
    href: `projects/fe-build-${n}.html`,
  })),
]);
