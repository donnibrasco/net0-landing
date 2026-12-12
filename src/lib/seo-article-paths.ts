/** Root SEO articles. Dates are checked against each article's meta.json at load. */
export const seoArticleSlugs = [
  "alberta-solar-rebates",
  "net-metering-alberta",
  "solar-club-alberta",
  "ceip-solar-calgary",
  "solar-battery-storage-alberta",
  "solar-panels-hail-alberta",
  "solar-panels-winter-calgary",
  "heat-pump-vs-gas-furnace-calgary",
  "solar-panels-airdrie",
  "solar-panels-okotoks",
] as const;

export type SeoArticleSlug = (typeof seoArticleSlugs)[number];

export type SeoArticlePath = `/${SeoArticleSlug}`;

export const seoArticleLastmod: Record<SeoArticlePath, string> = {
  "/alberta-solar-rebates": "2026-12-12",
  "/net-metering-alberta": "2026-12-12",
  "/solar-club-alberta": "2026-12-12",
  "/ceip-solar-calgary": "2026-12-12",
  "/solar-battery-storage-alberta": "2026-12-12",
  "/solar-panels-hail-alberta": "2026-12-12",
  "/solar-panels-winter-calgary": "2026-12-12",
  "/heat-pump-vs-gas-furnace-calgary": "2026-12-12",
  "/solar-panels-airdrie": "2026-12-12",
  "/solar-panels-okotoks": "2026-12-12",
};
