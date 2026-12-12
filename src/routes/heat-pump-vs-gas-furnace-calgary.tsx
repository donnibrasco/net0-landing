import { createFileRoute } from "@tanstack/react-router";

import { SeoArticlePage } from "@/components/seo-article-page";
import { getSeoArticle } from "@/lib/seo-articles";
import { pageHead } from "@/lib/seo";

const slug = "heat-pump-vs-gas-furnace-calgary" as const;

export const Route = createFileRoute("/heat-pump-vs-gas-furnace-calgary")({
  head: () => {
    const article = getSeoArticle(slug);
    return pageHead({
      title: article.title,
      description: article.description,
      path: article.path,
      ogType: "article",
      ogTitle: article.ogTitle,
      ogDescription: article.ogDescription,
      jsonLd: article.jsonLd,
    });
  },
  component: HeatPumpVsGasFurnaceCalgaryPage,
});

function HeatPumpVsGasFurnaceCalgaryPage() {
  return <SeoArticlePage slug={slug} />;
}
