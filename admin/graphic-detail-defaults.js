export function createDefaultGraphicDetail(card) {
  const title = card.title || "New Project";
  return {
    layout: "gallery",
    imageFolder: `Graphic/${title}`,
    galleryLabel: `${title} gallery`,
  };
}

function orderedGraphicForDisplay(list) {
  return (list || [])
    .filter((p) => p.visible !== false && p.slug)
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

function resolveGraphicNext(slug, list) {
  const ordered = orderedGraphicForDisplay(list);
  if (ordered.length < 2) return { slug: "", title: "" };
  const idx = ordered.findIndex((p) => p.slug === slug);
  if (idx < 0) return { slug: "", title: "" };
  const next = ordered[(idx + 1) % ordered.length];
  return { slug: next.slug, title: next.title || "" };
}

export function syncAllGraphicNextFromOrder(cms) {
  const list = cms?.projects?.graphic || [];
  for (const card of list) {
    if (!card.detail || typeof card.detail !== "object") card.detail = {};
    card.detail.next = resolveGraphicNext(card.slug, list);
  }
  return cms;
}

export function ensureGraphicDetailForCard(card, graphicList) {
  const base = createDefaultGraphicDetail(card);
  const list = graphicList || [];
  if (card.detail?.layout) {
    return {
      ...base,
      ...card.detail,
      next: resolveGraphicNext(card.slug, list),
    };
  }
  return { ...base, next: resolveGraphicNext(card.slug, list) };
}
