import albertaMd from "../content/seo-articles/alberta-solar-rebates/article.md?raw";
import albertaMeta from "../content/seo-articles/alberta-solar-rebates/meta.json?raw";
import ceipMd from "../content/seo-articles/ceip-solar-calgary/article.md?raw";
import ceipMeta from "../content/seo-articles/ceip-solar-calgary/meta.json?raw";
import heatPumpVsMd from "../content/seo-articles/heat-pump-vs-gas-furnace-calgary/article.md?raw";
import heatPumpVsMeta from "../content/seo-articles/heat-pump-vs-gas-furnace-calgary/meta.json?raw";
import netMeteringMd from "../content/seo-articles/net-metering-alberta/article.md?raw";
import netMeteringMeta from "../content/seo-articles/net-metering-alberta/meta.json?raw";
import batteryMd from "../content/seo-articles/solar-battery-storage-alberta/article.md?raw";
import batteryMeta from "../content/seo-articles/solar-battery-storage-alberta/meta.json?raw";
import solarClubMd from "../content/seo-articles/solar-club-alberta/article.md?raw";
import solarClubMeta from "../content/seo-articles/solar-club-alberta/meta.json?raw";
import airdrieMd from "../content/seo-articles/solar-panels-airdrie/article.md?raw";
import airdrieMeta from "../content/seo-articles/solar-panels-airdrie/meta.json?raw";
import hailMd from "../content/seo-articles/solar-panels-hail-alberta/article.md?raw";
import hailMeta from "../content/seo-articles/solar-panels-hail-alberta/meta.json?raw";
import okotoksMd from "../content/seo-articles/solar-panels-okotoks/article.md?raw";
import okotoksMeta from "../content/seo-articles/solar-panels-okotoks/meta.json?raw";
import winterMd from "../content/seo-articles/solar-panels-winter-calgary/article.md?raw";
import winterMeta from "../content/seo-articles/solar-panels-winter-calgary/meta.json?raw";

import {
  seoArticleLastmod,
  seoArticleSlugs,
  type SeoArticlePath,
  type SeoArticleSlug,
} from "./seo-article-paths";

export type ArticleBlock =
  | { kind: "p"; text: string }
  | { kind: "ul"; items: readonly string[] }
  | { kind: "ol"; items: readonly string[] }
  | { kind: "h3"; text: string }
  | { kind: "table"; headers: readonly string[]; rows: readonly (readonly string[])[] };

export type ArticleSection = {
  heading: string;
  blocks: readonly ArticleBlock[];
};

export type SeoArticle = {
  slug: SeoArticleSlug;
  path: SeoArticlePath;
  title: string;
  description: string;
  h1: string;
  ogTitle: string;
  ogDescription: string;
  canonicalUrl: string;
  published: string;
  modified: string;
  jsonLd: Record<string, unknown>[];
  cardTitle: string;
  cardCategory: string;
  cardDate: string;
  cardReadTime: string;
  updatedLine: string;
  shortAnswer: string;
  sections: readonly ArticleSection[];
  faqs: readonly { question: string; answer: string }[];
  nextStep: readonly ArticleBlock[];
};

const cardCategory: Record<SeoArticleSlug, string> = {
  "alberta-solar-rebates": "Rebates",
  "net-metering-alberta": "Solar",
  "solar-club-alberta": "Rates",
  "ceip-solar-calgary": "Financing",
  "solar-battery-storage-alberta": "Storage",
  "solar-panels-hail-alberta": "Solar",
  "solar-panels-winter-calgary": "Solar",
  "heat-pump-vs-gas-furnace-calgary": "Heat pumps",
  "solar-panels-airdrie": "Solar",
  "solar-panels-okotoks": "Solar",
};

const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

const sources: Record<SeoArticleSlug, { markdown: string; meta: string }> = {
  "alberta-solar-rebates": { markdown: albertaMd, meta: albertaMeta },
  "net-metering-alberta": { markdown: netMeteringMd, meta: netMeteringMeta },
  "solar-club-alberta": { markdown: solarClubMd, meta: solarClubMeta },
  "ceip-solar-calgary": { markdown: ceipMd, meta: ceipMeta },
  "solar-battery-storage-alberta": { markdown: batteryMd, meta: batteryMeta },
  "solar-panels-hail-alberta": { markdown: hailMd, meta: hailMeta },
  "solar-panels-winter-calgary": { markdown: winterMd, meta: winterMeta },
  "heat-pump-vs-gas-furnace-calgary": { markdown: heatPumpVsMd, meta: heatPumpVsMeta },
  "solar-panels-airdrie": { markdown: airdrieMd, meta: airdrieMeta },
  "solar-panels-okotoks": { markdown: okotoksMd, meta: okotoksMeta },
};

function fail(slug: string, message: string): never {
  throw new Error(`${slug}: ${message}`);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readString(slug: string, record: Record<string, unknown>, key: string): string {
  const value = record[key];
  if (typeof value !== "string" || value.length === 0) {
    fail(slug, `meta.${key} must be a non-empty string`);
  }
  return value;
}

function cardTitleFromH1(h1: string): string {
  const colon = h1.indexOf(": ");
  if (colon !== -1) return h1.slice(0, colon);
  const question = h1.indexOf("? ");
  if (question !== -1) return h1.slice(0, question + 1);
  return h1;
}

function formatCardDate(slug: string, iso: string): string {
  const match = /^(\d{4})-(\d{2})-\d{2}$/.exec(iso);
  if (!match) fail(slug, `bad published date ${iso}`);
  const month = monthNames[Number(match[2]) - 1];
  if (!month) fail(slug, `bad published month ${iso}`);
  return `${month} ${match[1]}`;
}

function readTime(markdown: string): string {
  const words = markdown.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 200));
  return `${minutes} min read`;
}

function splitCells(line: string): string[] {
  let body = line.trim();
  if (body.startsWith("|")) body = body.slice(1);
  if (body.endsWith("|")) body = body.slice(0, -1);
  return body.split("|").map((cell) => cell.trim());
}

function isSeparator(line: string): boolean {
  const cells = splitCells(line);
  return cells.length > 0 && cells.every((cell) => /^:?-{3,}:?$/.test(cell));
}

type Node =
  | { kind: "h1" | "h2" | "h3"; text: string }
  | { kind: "p"; text: string }
  | { kind: "ul" | "ol"; items: string[] }
  | { kind: "table"; headers: string[]; rows: string[][] };

function parseTable(slug: string, lines: readonly string[]): Node {
  const header = lines[0];
  const separator = lines[1];
  if (!header || !separator || !isSeparator(separator)) {
    fail(slug, "table is missing a header separator");
  }
  const headers = splitCells(header);
  const rows = lines.slice(2).map((line) => {
    const cells = splitCells(line);
    if (cells.length !== headers.length) {
      fail(slug, `table row has ${cells.length} cells, header has ${headers.length}`);
    }
    return cells;
  });
  return { kind: "table", headers, rows };
}

function parseNodes(slug: string, markdown: string): Node[] {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const nodes: Node[] = [];
  let index = 0;
  while (index < lines.length) {
    const line = lines[index] ?? "";
    if (line.trim() === "") {
      index += 1;
      continue;
    }
    if (line.startsWith("#### ")) fail(slug, "h4 headings are not used");
    if (line.startsWith("### ")) {
      nodes.push({ kind: "h3", text: line.slice(4) });
      index += 1;
      continue;
    }
    if (line.startsWith("## ")) {
      nodes.push({ kind: "h2", text: line.slice(3) });
      index += 1;
      continue;
    }
    if (line.startsWith("# ")) {
      nodes.push({ kind: "h1", text: line.slice(2) });
      index += 1;
      continue;
    }
    if (line.startsWith("|")) {
      const tableLines: string[] = [];
      while (index < lines.length && (lines[index] ?? "").startsWith("|")) {
        tableLines.push(lines[index] ?? "");
        index += 1;
      }
      nodes.push(parseTable(slug, tableLines));
      continue;
    }
    if (line.startsWith("- ")) {
      const items: string[] = [];
      while (index < lines.length && (lines[index] ?? "").startsWith("- ")) {
        items.push((lines[index] ?? "").slice(2));
        index += 1;
      }
      nodes.push({ kind: "ul", items });
      continue;
    }
    if (/^\d+\. /.test(line)) {
      const items: string[] = [];
      while (index < lines.length && /^\d+\. /.test(lines[index] ?? "")) {
        items.push((lines[index] ?? "").replace(/^\d+\. /, ""));
        index += 1;
      }
      nodes.push({ kind: "ol", items });
      continue;
    }
    nodes.push({ kind: "p", text: line });
    index += 1;
  }
  return nodes;
}

function blocksFromNodes(slug: string, nodes: readonly Node[]): ArticleBlock[] {
  return nodes.map((node) => {
    switch (node.kind) {
      case "h1":
      case "h2":
        return fail(slug, `unexpected ${node.kind} inside a section`);
      case "h3":
        return { kind: "h3", text: node.text };
      case "p":
        return { kind: "p", text: node.text };
      case "ul":
        return { kind: "ul", items: node.items };
      case "ol":
        return { kind: "ol", items: node.items };
      case "table":
        return { kind: "table", headers: node.headers, rows: node.rows };
    }
  });
}

function faqsFromBlocks(
  slug: string,
  blocks: readonly ArticleBlock[],
): { question: string; answer: string }[] {
  const faqs: { question: string; answer: string }[] = [];
  for (let index = 0; index < blocks.length; index += 2) {
    const question = blocks[index];
    const answer = blocks[index + 1];
    if (!question || question.kind !== "h3" || !answer || answer.kind !== "p") {
      fail(slug, "FAQ entries must be a heading followed by one paragraph");
    }
    faqs.push({ question: question.text, answer: answer.text });
  }
  return faqs;
}

type FaqEntity = {
  name: string;
  acceptedAnswer: { text: string };
};

function faqEntities(slug: string, jsonLd: readonly Record<string, unknown>[]): FaqEntity[] {
  const faqPage = jsonLd.find((block) => block["@type"] === "FAQPage");
  if (!faqPage) fail(slug, "meta is missing FAQPage JSON-LD");
  const mainEntity = faqPage["mainEntity"];
  if (!Array.isArray(mainEntity)) fail(slug, "FAQPage.mainEntity must be an array");
  return mainEntity.map((entity) => {
    if (!isRecord(entity)) fail(slug, "FAQ entity must be an object");
    const name = entity["name"];
    const accepted = entity["acceptedAnswer"];
    if (typeof name !== "string" || !isRecord(accepted) || typeof accepted["text"] !== "string") {
      fail(slug, "FAQ entity is missing name or acceptedAnswer.text");
    }
    return { name, acceptedAnswer: { text: accepted["text"] } };
  });
}

function loadArticle(slug: SeoArticleSlug): SeoArticle {
  const source = sources[slug];
  if (/\bLumi\b/.test(source.markdown) || source.markdown.includes("587-288-7237")) {
    fail(slug, "article contains a banned brand string");
  }
  const parsedMeta: unknown = JSON.parse(source.meta);
  if (!isRecord(parsedMeta)) fail(slug, "meta.json must be an object");
  const metaSlug = readString(slug, parsedMeta, "slug");
  if (metaSlug !== slug) fail(slug, `meta slug ${metaSlug} does not match the folder`);
  const h1 = readString(slug, parsedMeta, "h1");
  const title = readString(slug, parsedMeta, "title");
  const description = readString(slug, parsedMeta, "description");
  const canonicalUrl = readString(slug, parsedMeta, "canonical_url");
  const published = readString(slug, parsedMeta, "published");
  const modified = readString(slug, parsedMeta, "modified");
  const og = parsedMeta["og"];
  if (!isRecord(og)) fail(slug, "meta.og must be an object");
  const ogTitle = readString(slug, og, "title");
  const ogDescription = readString(slug, og, "description");
  const path = `/${slug}` as SeoArticlePath;
  if (canonicalUrl !== `https://gonet0.ca${path}`) {
    fail(slug, `canonical ${canonicalUrl} does not match ${path}`);
  }
  if (readString(slug, og, "url") !== canonicalUrl) fail(slug, "og.url does not match canonical");
  if (seoArticleLastmod[path] !== modified) {
    fail(slug, `sitemap lastmod ${seoArticleLastmod[path]} does not match meta.modified`);
  }
  const jsonLdRaw = parsedMeta["jsonld"];
  if (!Array.isArray(jsonLdRaw) || jsonLdRaw.length !== 2) {
    fail(slug, "meta.jsonld must contain Article and FAQPage");
  }
  const jsonLd = jsonLdRaw.map((block) => {
    if (!isRecord(block)) fail(slug, "jsonld entries must be objects");
    return block;
  });
  const articleLd = jsonLd[0];
  const faqLd = jsonLd[1];
  if (!articleLd || articleLd["@type"] !== "Article")
    fail(slug, "first JSON-LD block must be Article");
  if (!faqLd || faqLd["@type"] !== "FAQPage") fail(slug, "second JSON-LD block must be FAQPage");
  if (articleLd["headline"] !== h1) fail(slug, "Article headline must equal the H1");
  if (articleLd["description"] !== description) {
    fail(slug, "Article description must equal the meta description");
  }

  const nodes = parseNodes(slug, source.markdown);
  const titleNode = nodes[0];
  if (!titleNode || titleNode.kind !== "h1" || titleNode.text !== h1) {
    fail(slug, "article.md H1 must match meta.h1 exactly");
  }
  const lead: string[] = [];
  let index = 1;
  while (index < nodes.length && nodes[index]?.kind === "p") {
    const paragraph = nodes[index];
    if (paragraph?.kind === "p") lead.push(paragraph.text);
    index += 1;
  }
  const updatedLine = lead[0];
  const shortAnswer = lead[1];
  if (
    !updatedLine?.startsWith("**Last updated:") ||
    !shortAnswer?.startsWith("**Short answer:**")
  ) {
    fail(slug, "article must open with the last-updated line and a short answer");
  }
  if (lead.length !== 2) fail(slug, "unexpected paragraphs before the first section");

  const sections: ArticleSection[] = [];
  let faqs: { question: string; answer: string }[] | undefined;
  let nextStep: ArticleBlock[] | undefined;
  while (index < nodes.length) {
    const headingNode = nodes[index];
    if (!headingNode || headingNode.kind !== "h2") {
      fail(slug, "content after the short answer must be h2 sections");
    }
    index += 1;
    const body: Node[] = [];
    while (index < nodes.length && nodes[index]?.kind !== "h2") {
      const node = nodes[index];
      if (node) body.push(node);
      index += 1;
    }
    const blocks = blocksFromNodes(slug, body);
    if (headingNode.text === "FAQ") {
      faqs = faqsFromBlocks(slug, blocks);
    } else if (headingNode.text === "Next step") {
      nextStep = blocks;
    } else {
      sections.push({ heading: headingNode.text, blocks });
    }
  }
  if (!faqs || faqs.length === 0) fail(slug, "article is missing the FAQ");
  if (!nextStep || nextStep.length === 0) fail(slug, "article is missing the next step");

  const entities = faqEntities(slug, jsonLd);
  if (entities.length !== faqs.length) {
    fail(slug, `FAQ has ${faqs.length} answers and JSON-LD has ${entities.length}`);
  }
  faqs.forEach((faq, faqIndex) => {
    const entity = entities[faqIndex];
    if (!entity || faq.question !== entity.name || faq.answer !== entity.acceptedAnswer.text) {
      fail(slug, `FAQ text does not match JSON-LD at item ${faqIndex + 1}`);
    }
  });

  return {
    slug,
    path,
    title,
    description,
    h1,
    ogTitle,
    ogDescription,
    canonicalUrl,
    published,
    modified,
    jsonLd,
    cardTitle: cardTitleFromH1(h1),
    cardCategory: cardCategory[slug],
    cardDate: formatCardDate(slug, published),
    cardReadTime: readTime(source.markdown),
    updatedLine,
    shortAnswer,
    sections,
    faqs,
    nextStep,
  };
}

export const seoArticles: readonly SeoArticle[] = seoArticleSlugs.map((slug) => loadArticle(slug));

const bySlug = new Map(seoArticles.map((article) => [article.slug, article]));

export function getSeoArticle(slug: SeoArticleSlug): SeoArticle {
  const article = bySlug.get(slug);
  if (!article) fail(slug, "article was not loaded");
  return article;
}
