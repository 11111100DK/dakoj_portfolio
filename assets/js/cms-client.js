/**
 * Load site content from data/cms.json (dev) with fallback to bundled projects-data.
 */
import { sitePath } from "./site-base.js";

let cache = null;

async function fallbackCms() {
  try {
    const { uiUxProjects, graphicProjects, feProjects } = await import("./projects-data.js");
    const map = (p, i) => ({
      id: p.slug,
      slug: p.slug,
      title: p.title,
      description: p.description || "",
      tags: p.tags || [],
      image: p.image,
      href: p.href,
      ctaLabel: p.ctaLabel || (String(p.href || "").startsWith("http") ? "Open Link" : "View Case Study"),
      visible: true,
      order: i,
    });
    return {
      version: 1,
      home: null,
      projects: {
        uiUx: uiUxProjects.map(map),
        graphic: graphicProjects.map(map),
        frontend: feProjects.map(map),
      },
    };
  } catch (e) {
    console.error("[cms-client] projects-data.js invalid:", e);
    return { version: 1, home: null, projects: { uiUx: [], graphic: [], frontend: [] } };
  }
}

export async function loadCms({ force = false } = {}) {
  if (cache && !force) return cache;

  try {
    const res = await fetch(sitePath("data/cms.json"), { cache: "no-store" });
    if (res.ok) {
      cache = await res.json();
      return cache;
    }
  } catch {
    /* static host without cms.json */
  }

  cache = await fallbackCms();
  return cache;
}

export function cmsToProjectLists(cms) {
  const sortVisible = (list) =>
    (list || [])
      .filter((p) => p.visible !== false)
      .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

  return {
    uiUx: sortVisible(cms.projects?.uiUx),
    graphic: sortVisible(cms.projects?.graphic),
    frontend: sortVisible(cms.projects?.frontend),
  };
}
