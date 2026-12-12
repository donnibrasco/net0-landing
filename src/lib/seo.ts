import type { JSX } from "react";

import { articles } from "./articles";
import { seoArticleLastmod } from "./seo-article-paths";
import { addonNav, guideNav, site, absoluteUrl, addressLine, mapsHref } from "./site";

type JsonLd = Record<string, unknown>;

const businessId = `${site.url}/#business`;

const serviceCities = ["Calgary", "Airdrie", "Chestermere", "Cochrane", "Okotoks"] as const;

/** Content revision date for URLs that do not have their own publish date. */
const siteUpdatedOn = "2026-11-28";

/** Root articles that are not under /blog. */
const pageUpdatedOn: Record<string, string> = {
  "/heat-pump-grants-alberta": "2026-12-12",
  ...seoArticleLastmod,
};

function areaServed(): JsonLd[] {
  return serviceCities.map((name) => ({
    "@type": "City",
    name,
    containedInPlace: {
      "@type": "State",
      name: "Alberta",
    },
  }));
}

function lastmodFor(path: string): string {
  const dated = pageUpdatedOn[path];
  if (dated) return dated;
  const article = articles.find((item) => path === `/blog/${item.slug}`);
  return article?.publishedOn ?? siteUpdatedOn;
}

type Head = {
  meta: Array<JSX.IntrinsicElements["meta"]>;
  links: Array<JSX.IntrinsicElements["link"]>;
};

type PageHeadInput = {
  title: string;
  description: string;
  path: string;
  ogType?: "website" | "article";
  /** Open Graph title when it should differ from the document title. Twitter uses this too. */
  ogTitle?: string;
  /** Open Graph description when it should differ from the meta description. Twitter uses this too. */
  ogDescription?: string;
  jsonLd?: JsonLd[];
};

export function localBusinessJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
    "@id": businessId,
    name: site.name,
    alternateName: site.legalName,
    url: absoluteUrl("/"),
    logo: absoluteUrl("/favicon.svg"),
    telephone: site.phoneSchema,
    email: site.email,
    image: absoluteUrl(site.ogImagePath),
    description: "net0 designs and installs residential solar for homes in Calgary, Alberta.",
    priceRange: "$$$",
    hasMap: mapsHref(),
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.countryCode,
    },
    areaServed: areaServed(),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "18:00",
      },
    ],
  };
}

export function serviceJsonLd(service: {
  name: string;
  serviceType: string;
  description: string;
  path: string;
}): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    serviceType: service.serviceType,
    description: service.description,
    url: absoluteUrl(service.path),
    areaServed: areaServed(),
    provider: { "@id": businessId },
  };
}

export function faqJsonLd(faqs: ReadonlyArray<{ question: string; answer: string }>): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function articleJsonLd(article: {
  title: string;
  description: string;
  slug: string;
  publishedOn: string;
}): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: article.publishedOn,
    author: {
      "@type": "Organization",
      name: site.name,
      url: absoluteUrl("/"),
    },
    publisher: {
      "@type": "Organization",
      name: site.name,
      url: absoluteUrl("/"),
    },
    image: absoluteUrl(site.ogImagePath),
    mainEntityOfPage: absoluteUrl(`/blog/${article.slug}`),
  };
}

export function pageHead({
  title,
  description,
  path,
  ogType = "website",
  ogTitle,
  ogDescription,
  jsonLd = [],
}: PageHeadInput): Head {
  const url = absoluteUrl(path);
  const image = absoluteUrl(site.ogImagePath);
  const socialTitle = ogTitle ?? title;
  const socialDescription = ogDescription ?? description;
  // TanStack Start renders `title` and `script:ld+json` meta entries at runtime.
  // The React meta element type does not list those keys, so the object is asserted.
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: socialTitle },
      { property: "og:description", content: socialDescription },
      { property: "og:type", content: ogType },
      { property: "og:url", content: url },
      { property: "og:image", content: image },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "net0 technician with a solar panel" },
      { property: "og:locale", content: site.locale },
      { property: "og:site_name", content: site.name },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: socialTitle },
      { name: "twitter:description", content: socialDescription },
      { name: "twitter:image", content: image },
      ...jsonLd.map((data) => ({ "script:ld+json": data })),
    ],
    links: [{ rel: "canonical", href: url }],
  } as Head;
}

export function indexablePaths(): string[] {
  return [
    "/",
    ...guideNav.map((item) => item.to),
    ...addonNav.map((item) => item.to),
    "/heat-pump-grants-alberta",
    ...Object.keys(seoArticleLastmod),
    "/blog",
    ...articles.map((article) => `/blog/${article.slug}`),
    "/privacy",
    "/terms",
  ];
}

export function sitemapXml(): string {
  const urls = indexablePaths()
    .map((path) => {
      const loc = absoluteUrl(path);
      const lastmod = lastmodFor(path);
      return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`;
    })
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export function robotsTxt(): string {
  return [
    "User-agent: Googlebot",
    "Allow: /",
    "",
    "User-agent: Bingbot",
    "Allow: /",
    "",
    "User-agent: Twitterbot",
    "Allow: /",
    "",
    "User-agent: facebookexternalhit",
    "Allow: /",
    "",
    "User-agent: *",
    "Allow: /",
    "",
    `Sitemap: ${absoluteUrl("/sitemap.xml")}`,
    "",
  ].join("\n");
}

export const visibleAddress = addressLine();
