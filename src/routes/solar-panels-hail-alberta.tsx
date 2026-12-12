import { createFileRoute } from "@tanstack/react-router";

import { SeoArticlePage } from "@/components/seo-article-page";
import { getSeoArticle } from "@/lib/seo-articles";
import { pageHead } from "@/lib/seo";

const slug = "solar-panels-hail-alberta" as const;

export const Route = createFileRoute("/solar-panels-hail-alberta")({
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
  component: SolarPanelsHailAlbertaPage,
});

function SolarPanelsHailAlbertaPage() {
  return <SeoArticlePage slug={slug} />;
}
