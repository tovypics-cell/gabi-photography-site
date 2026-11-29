export const siteUrl = "https://tovyphotography.com";

export const targetSeoKeywords = [
  "Skokie family photographer",
  "Skokie newborn photographer",
  "Skokie maternity photographer",
  "family photographer North Shore Chicago",
  "newborn photographer North Shore Chicago",
  "Evanston family photographer",
  "Wilmette family photographer",
  "in-home newborn photographer Chicago",
  "family photo mini sessions Skokie",
  "Bar Mitzvah photographer Skokie",
];

export const serviceAreas = [
  "Skokie",
  "Evanston",
  "Lincolnwood",
  "Wilmette",
  "Morton Grove",
  "Glenview",
  "Chicago",
];

export const seoServices = [
  "family photography",
  "newborn photography",
  "maternity photography",
  "milestone photography",
  "mini sessions",
  "event photography",
  "Bar Mitzvah photography",
];

// Search results cut a title off at about 60 characters. The brand goes on the end only
// when the whole title still fits; a longer title keeps its own words and drops the brand.
export const TITLE_MAX = 60;
const TITLE_BRAND = "Tovy Photography";

export function pageTitle(title: string): { absolute: string } {
  const bare = title.replace(/\s*\|\s*Tovy Photography(?: Blog)?\s*$/, "").trim();
  const full = `${bare} | ${TITLE_BRAND}`;
  return { absolute: full.length <= TITLE_MAX ? full : bare };
}
