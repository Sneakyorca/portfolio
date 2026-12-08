import data from "./projects.json";

/**
 * Every project on the site comes from projects.json (see PROJECTS.md).
 * This file only fills in what can be worked out from the slug, so the
 * JSON stays short: images live at /assets/<slug>.webp and clips at
 * /media/<slug>.mp4 (+ .webp poster).
 */
const withMedia = (p) => ({
  ...p,
  image: p.image || `/assets/${p.slug}.webp`,
  clip: p.clip ? `/media/${p.slug}` : null,
});

const show = (p) => !p.hidden;

// Big case-study rows on the homepage, numbered in the order listed.
export const featured = data.featured
  .filter(show)
  .map((p, i) => ({ ...withMedia(p), id: i + 1 }));

// Short "More client work" list under the case studies.
export const moreWork = data.more.filter(show).map(withMedia);

// "Products I've launched" cards.
export const products = data.products.filter(show).map(withMedia);

// Hero screenshot stack (and the intro reel), front card first.
export const heroStack = data.heroStack
  .map((slug) => featured.find((p) => p.slug === slug))
  .filter(Boolean);

export const bySlug = (slug) =>
  [...featured, ...moreWork, ...products].find((p) => p.slug === slug);

// Everything shipped for clients and on my own: featured + more work.
export const allWork = [...featured, ...moreWork];
export const totalProjects = allWork.length;
