/**
 * Checks the production worker HTML for the 10 root SEO articles.
 * Usage: node scripts/check-seo-articles.mjs
 * Expects `bun run build` to have written .output/server.
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const contentRoot = join(root, "src/content/seo-articles");
const slugs = [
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
];

const inbound = [
  ["/solar-panel-cost-calgary", "Alberta solar rebates and grants, December 2026", "/alberta-solar-rebates"],
  ["/blog", "Alberta Solar Rebates and Grants in 2026", "/alberta-solar-rebates"],
  ["/solar-panel-installation-calgary", "how Alberta micro-generation credits work", "/net-metering-alberta"],
  ["/solar-panels-calgary", "net metering in Alberta", "/net-metering-alberta"],
  ["/solar-panel-cost-calgary", "Solar Club and seasonal solar plans compared", "/solar-club-alberta"],
  ["/solar-panel-cost-calgary", "how Calgary CEIP solar financing works", "/ceip-solar-calgary"],
  ["/heat-pump-calgary", "CEIP financing in Calgary", "/ceip-solar-calgary"],
  ["/solar-panels-calgary", "whether a home battery is worth it in Alberta", "/solar-battery-storage-alberta"],
  ["/solar-panels-calgary", "solar panels and hail: ratings and insurance", "/solar-panels-hail-alberta"],
  ["/solar-panels-calgary", "Calgary winter solar production by month", "/solar-panels-winter-calgary"],
  ["/heat-pump-calgary", "heat pump vs gas furnace running costs in Calgary", "/heat-pump-vs-gas-furnace-calgary"],
  ["/heat-pump-grants-alberta", "heat pump vs gas furnace in Calgary", "/heat-pump-vs-gas-furnace-calgary"],
  ["/solar-panels-calgary", "solar panels in Airdrie", "/solar-panels-airdrie"],
  ["/", "Airdrie", "/solar-panels-airdrie"],
  ["/solar-panels-calgary", "solar panels in Okotoks", "/solar-panels-okotoks"],
  ["/", "Okotoks", "/solar-panels-okotoks"],
];

const failures = [];

function fail(message) {
  failures.push(message);
}

function deepEqual(left, right) {
  return JSON.stringify(left) === JSON.stringify(right);
}

function findServerEntry() {
  const candidates = [
    join(root, ".output/server/index.mjs"),
    join(root, ".output/server/index.js"),
  ];
  for (const candidate of candidates) {
    try {
      statSync(candidate);
      return candidate;
    } catch {
      // try the next location
    }
  }
  const serverDir = join(root, ".output/server");
  const files = readdirSync(serverDir);
  throw new Error(`No server entry in ${serverDir}. Found: ${files.join(", ")}`);
}

async function loadHandler() {
  const entry = findServerEntry();
  const loaded = await import(pathToFileURL(entry).href);
  const handler = loaded.default?.fetch ?? loaded.fetch ?? loaded.default;
  if (typeof handler !== "function") {
    throw new Error(`Server entry ${entry} did not export a fetch handler`);
  }
  return { entry, handler };
}

async function getHtml(handler, path) {
  const response = await handler(
    new Request(`https://gonet0.ca${path === "/" ? "/" : path}`),
    {},
    { waitUntil() {} },
  );
  const html = await response.text();
  return { status: response.status, html, contentType: response.headers.get("content-type") ?? "" };
}

function jsonLdBlocks(html) {
  const blocks = [];
  const pattern = /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g;
  let match;
  while ((match = pattern.exec(html)) !== null) {
    blocks.push(JSON.parse(match[1]));
  }
  return blocks;
}

function decodeEntities(value) {
  return value
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

function visibleFaqText(html) {
  const start = html.indexOf('id="faq"');
  if (start < 0) return "";
  const slice = html.slice(start);
  const end = slice.indexOf("</section>");
  const section = end === -1 ? slice : slice.slice(0, end);
  return decodeEntities(section.replace(/<[^>]+>/g, " "));
}

function hasLinkedText(html, href, text) {
  const escapedHref = href.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const escapedText = text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const direct = new RegExp(
    `<a\\b[^>]*href="${escapedHref}"[^>]*>\\s*${escapedText}\\s*</a>`,
  );
  if (direct.test(html)) return true;
  const wrapped = new RegExp(
    `<a\\b[^>]*href="${escapedHref}"[^>]*>[\\s\\S]{0,800}?${escapedText}`,
  );
  return wrapped.test(html);
}

const articles = slugs.map((slug) => {
  const meta = JSON.parse(readFileSync(join(contentRoot, slug, "meta.json"), "utf8"));
  return { slug, meta };
});

const { entry, handler } = await loadHandler();
console.log(`server: ${entry}`);

const pages = new Map();
async function page(path) {
  if (!pages.has(path)) pages.set(path, await getHtml(handler, path));
  return pages.get(path);
}

for (const { slug, meta } of articles) {
  const path = `/${slug}`;
  const result = await page(path);
  if (result.status !== 200) fail(`${path} returned ${result.status}`);
  const h1 = new RegExp(`<h1\\b[^>]*>\\s*${meta.h1.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*</h1>`);
  if (!h1.test(result.html)) fail(`${path} is missing its H1`);
  const canonical = new RegExp(
    `<link\\b[^>]*rel="canonical"[^>]*href="${meta.canonical_url}"|<link\\b[^>]*href="${meta.canonical_url}"[^>]*rel="canonical"`,
  );
  if (!canonical.test(result.html)) fail(`${path} is missing canonical ${meta.canonical_url}`);
  const blocks = jsonLdBlocks(result.html);
  const articleLd = blocks.find((block) => block["@type"] === "Article");
  const faqLd = blocks.find((block) => block["@type"] === "FAQPage");
  if (!articleLd) fail(`${path} is missing Article JSON-LD`);
  if (!faqLd) fail(`${path} is missing FAQPage JSON-LD`);
  if (articleLd && !deepEqual(articleLd, meta.jsonld[0])) {
    fail(`${path} Article JSON-LD does not match meta.json`);
  }
  if (faqLd && !deepEqual(faqLd, meta.jsonld[1])) {
    fail(`${path} FAQPage JSON-LD does not match meta.json`);
  }
  const faqText = visibleFaqText(result.html);
  if (!faqText) fail(`${path} is missing the visible FAQ section`);
  const questions = meta.jsonld[1]?.mainEntity ?? [];
  for (const question of questions) {
    if (!faqText.includes(question.name)) {
      fail(`${path} is missing visible FAQ question: ${question.name}`);
    }
    if (!faqText.includes(question.acceptedAnswer.text)) {
      fail(`${path} visible FAQ answer does not match JSON-LD: ${question.name}`);
    }
  }
  const articleStart = result.html.indexOf("<article");
  const articleEnd = result.html.indexOf("</article>");
  const articleHtml =
    articleStart === -1 || articleEnd === -1
      ? ""
      : result.html.slice(articleStart, articleEnd);
  const externalLinks = [...articleHtml.matchAll(/<a\b[^>]*href="https?:[^"]+"[^>]*>/g)].map(
    (match) => match[0],
  );
  for (const link of externalLinks) {
    if (!link.includes('rel="noopener"')) fail(`${path} external link is missing rel="noopener"`);
  }
  if (readFileSync(join(contentRoot, slug, "article.md"), "utf8").includes("\n|")) {
    if (!articleHtml.includes("overflow-x-auto")) {
      fail(`${path} table is missing a horizontal scroll container`);
    }
  }
  if (result.html.includes("587-288-7237")) fail(`${path} contains 587-288-7237`);
  if (/\bLumi\b/.test(result.html)) fail(`${path} contains Lumi`);
}

const sitemap = await page("/sitemap.xml");
if (sitemap.status !== 200) fail(`sitemap returned ${sitemap.status}`);
for (const slug of slugs) {
  const loc = `https://gonet0.ca/${slug}`;
  if (!sitemap.html.includes(`<loc>${loc}</loc>`)) fail(`sitemap is missing ${loc}`);
}

for (const [from, anchor, href] of inbound) {
  const result = await page(from);
  if (result.status !== 200) fail(`${from} returned ${result.status} while checking inbound links`);
  if (!hasLinkedText(result.html, href, anchor)) {
    fail(`${from} is missing the link "${anchor}" to ${href}`);
  }
}

const sitemapLocs = [...sitemap.html.matchAll(/<loc>https:\/\/gonet0\.ca([^<]*)<\/loc>/g)].map(
  (match) => match[1] || "/",
);
for (const loc of sitemapLocs) {
  const path = loc === "" ? "/" : loc;
  const result = await page(path.startsWith("/blog/") ? path : path);
  if (result.status !== 200) {
    fail(`${path} returned ${result.status} during the brand scan`);
    continue;
  }
  if (result.html.includes("587-288-7237")) fail(`${path} contains 587-288-7237`);
  if (/\bLumi\b/.test(result.html)) fail(`${path} contains Lumi`);
}

if (failures.length > 0) {
  console.error(`FAILED ${failures.length} check(s):`);
  for (const message of failures) console.error(`- ${message}`);
  process.exit(1);
}

console.log(
  `PASS ${slugs.length} articles, sitemap, ${inbound.length} inbound links, ${sitemapLocs.length} pages scanned for Lumi and 587-288-7237`,
);
