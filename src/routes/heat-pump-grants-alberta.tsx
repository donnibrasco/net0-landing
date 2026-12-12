import { createFileRoute } from "@tanstack/react-router";

import { HeatPumpGrantsPage } from "@/components/heat-pump-grants-page";
import { heatPumpGrantsFaqs, heatPumpGrantsPage } from "@/lib/heat-pump-grants-alberta";
import { faqJsonLd, pageHead } from "@/lib/seo";
import { absoluteUrl, site } from "@/lib/site";

const canonical = absoluteUrl(heatPumpGrantsPage.path);
const image = absoluteUrl(site.ogImagePath);

export const Route = createFileRoute("/heat-pump-grants-alberta")({
  head: () =>
    pageHead({
      title: heatPumpGrantsPage.title,
      description: heatPumpGrantsPage.description,
      path: heatPumpGrantsPage.path,
      ogType: "article",
      ogTitle: heatPumpGrantsPage.ogTitle,
      ogDescription: heatPumpGrantsPage.ogDescription,
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: heatPumpGrantsPage.h1,
          description: heatPumpGrantsPage.description,
          datePublished: heatPumpGrantsPage.publishedOn,
          dateModified: heatPumpGrantsPage.publishedOn,
          mainEntityOfPage: {
            "@type": "WebPage",
            "@id": canonical,
          },
          url: canonical,
          image,
          author: {
            "@type": "Organization",
            name: site.name,
            url: site.url,
          },
          publisher: {
            "@type": "Organization",
            name: site.name,
            url: site.url,
            logo: {
              "@type": "ImageObject",
              url: image,
            },
          },
          inLanguage: "en-CA",
        },
        faqJsonLd(heatPumpGrantsFaqs),
      ],
    }),
  component: HeatPumpGrantsPage,
});
