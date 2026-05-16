/**
 * Fill tags (3) + description for each graphic project in data/cms.json,
 * then sync projects-data.js and regenerate detail HTML.
 */
import { readCms, writeCms, syncProjectsDataFile, syncGraphicProjectPages } from "./cms-lib.mjs";

/** @type {Record<string, { tags: string[]; description: string }>} */
const GRAPHIC_META = {
  "l7-design": {
    tags: ["Hospitality", "Branding", "Visual"],
    description:
      "Visual design for L7 by LOTTE HOTELS — premium hospitality branding across key touchpoints and campaign assets.",
  },
  "poster-design": {
    tags: ["Poster", "Print", "Typography"],
    description:
      "Poster design series with strong typography, imagery, and hierarchy built for events, launches, and promotions.",
  },
  "world-cup-26-collection": {
    tags: ["Football", "Collection", "Campaign"],
    description:
      "World Cup 26 card collection — national teams, tournament themes, and high-energy sports collectible visuals.",
  },
  "football-star-card": {
    tags: ["Football", "Trading Card", "Premium"],
    description:
      "Football Star Card set featuring elite players, rarity tiers, and broadcast-ready collectible frame treatments.",
  },
  "qtable-design": {
    tags: ["Product", "Brand", "Marketing"],
    description:
      "Qtable Design graphics supporting product storytelling — layouts, visuals, and brand-forward marketing pieces.",
  },
  "skyllecta-design": {
    tags: ["Brand", "Campaign", "Visual"],
    description:
      "Skyllecta Design explorations — campaign visuals, brand accents, and cohesive graphic language across deliverables.",
  },
  "vietnam-card": {
    tags: ["Football", "National", "Collectible"],
    description:
      "Vietnam Card series celebrating national football moments, player highlights, and patriotic collectible aesthetics.",
  },
  illustration: {
    tags: ["Illustration", "Character", "Digital"],
    description:
      "Illustration portfolio of character-driven scenes, expressive linework, and polished digital shading.",
  },
  "sbb-design": {
    tags: ["Branding", "Layout", "Identity"],
    description:
      "SBB Design system work — structured layouts, brand visuals, and consistent graphic standards across materials.",
  },
  banner: {
    tags: ["Banner", "Social", "Campaign"],
    description:
      "Banner design set for web and social — clear messaging, focal imagery, and formats tuned for fast scanning.",
  },
  "logo-design": {
    tags: ["Logo", "Identity", "Mark"],
    description:
      "Logo Design collection of marks and identity studies focused on clarity, recognition, and scalable geometry.",
  },
  artwork: {
    tags: ["Artwork", "Digital", "Creative"],
    description:
      "Artwork gallery of original compositions exploring color, form, and visual narrative in static media.",
  },
  "game-card-design": {
    tags: ["Game", "Card", "Frame"],
    description:
      "Game Card Design templates with rarity frames, stat blocks, and modular layouts for in-game collectibles.",
  },
  "football-allstar-card": {
    tags: ["All-Star", "Football", "Series"],
    description:
      "Football All Star Card lineup honoring top performers with bold frames, badges, and stadium-grade presentation.",
  },
  "ambition-football-card": {
    tags: ["Football", "Series", "Collectible"],
    description:
      "Ambition Football Card series capturing rising talent and milestone moments in a collectible card format.",
  },
  "breakthrough-football-card": {
    tags: ["Football", "Edition", "Highlight"],
    description:
      "Breakthrough Football Card edition spotlighting breakout seasons, standout stats, and limited-run visual treatments.",
  },
  "vleague-card": {
    tags: ["VLeague", "Football", "Club"],
    description:
      "VLeague Card designs rooted in domestic league identity — club colors, player portraits, and match-day energy.",
  },
  "collectibles-card-design": {
    tags: ["Collectibles", "Entertainment", "Premium"],
    description:
      "Collectibles Card Design for creators and pop-culture IPs — premium frames, variants, and limited-edition finishes.",
  },
};

const cms = readCms();
const list = cms.projects?.graphic || [];
let updated = 0;

for (const card of list) {
  const meta = GRAPHIC_META[card.slug];
  if (!meta) {
    console.warn(`No meta for slug: ${card.slug}`);
    continue;
  }
  card.tags = meta.tags.slice(0, 3);
  card.description = meta.description;
  updated += 1;
}

writeCms(cms);
syncProjectsDataFile(cms);
const { written } = await syncGraphicProjectPages(cms);

console.log(`Updated ${updated} graphic project(s) in cms.json`);
console.log(`Regenerated ${written.length} detail page(s)`);
