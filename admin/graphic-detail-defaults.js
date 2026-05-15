export function createDefaultGraphicDetail(card) {
  const title = card.title || "New Project";
  return {
    layout: "gallery",
    imageFolder: `Graphic/${title}`,
    galleryLabel: `${title} gallery`,
  };
}

export function ensureGraphicDetailForCard(card) {
  if (card.detail?.layout) {
    return {
      ...createDefaultGraphicDetail(card),
      ...card.detail,
    };
  }
  return createDefaultGraphicDetail(card);
}
