import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { getSeoArticle, type ArticleBlock, type SeoArticle } from "@/lib/seo-articles";
import type { SeoArticleSlug } from "@/lib/seo-article-paths";
import { isAppPath, site, type AppPath } from "@/lib/site";

const linkClass =
  "font-medium text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary";

function toAppPath(href: string): AppPath | undefined {
  if (isAppPath(href)) return href;
  let url: URL;
  try {
    url = new URL(href);
  } catch {
    return undefined;
  }
  if (url.origin !== site.url) return undefined;
  const path = url.pathname.replace(/\/+$/, "") || "/";
  return isAppPath(path) ? path : undefined;
}

function TextLink({ href, label }: { href: string; label: string }) {
  const internal = toAppPath(href);
  if (internal) {
    return (
      <Link to={internal} className={linkClass}>
        {label}
      </Link>
    );
  }
  if (href.startsWith("tel:") || href.startsWith("mailto:")) {
    return (
      <a href={href} className={linkClass}>
        {label}
      </a>
    );
  }
  return (
    <a href={href} className={linkClass} target="_blank" rel="noopener">
      {label}
    </a>
  );
}

function Inline({ text }: { text: string }) {
  const nodes: ReactNode[] = [];
  const pattern = /(\*\*([^*]+)\*\*)|(\[([^\]]+)\]\(([^)]+)\))/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let key = 0;
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    const bold = match[2];
    const label = match[4];
    const href = match[5];
    if (bold) {
      nodes.push(
        <strong key={key} className="font-semibold text-foreground">
          {bold}
        </strong>,
      );
    } else if (label && href) {
      nodes.push(<TextLink key={key} href={href} label={label} />);
    } else {
      nodes.push(match[0]);
    }
    last = match.index + match[0].length;
    key += 1;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return <>{nodes}</>;
}

function BlockView({ block }: { block: ArticleBlock }) {
  switch (block.kind) {
    case "p":
      return (
        <p className="mt-5 leading-[1.8] text-muted-foreground">
          <Inline text={block.text} />
        </p>
      );
    case "ul":
      return (
        <ul className="mt-5 list-disc space-y-3 pl-5 leading-[1.8] text-muted-foreground">
          {block.items.map((item, index) => (
            <li key={`${index}-${item}`}>
              <Inline text={item} />
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol className="mt-5 list-decimal space-y-3 pl-5 leading-[1.8] text-muted-foreground">
          {block.items.map((item, index) => (
            <li key={`${index}-${item}`}>
              <Inline text={item} />
            </li>
          ))}
        </ol>
      );
    case "h3":
      return (
        <h3 className="mt-10 font-display text-xl font-medium leading-tight sm:text-2xl">
          {block.text}
        </h3>
      );
    case "table":
      return (
        <div className="mt-6 max-w-full overflow-x-auto">
          <table className="w-full min-w-[44rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border text-foreground">
                {block.headers.map((header) => (
                  <th key={header} scope="col" className="py-3 pr-4 font-medium whitespace-nowrap">
                    <Inline text={header} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, rowIndex) => (
                <tr key={`${row[0] ?? "row"}-${rowIndex}`} className="border-b border-border">
                  {row.map((cell, cellIndex) => (
                    <td
                      key={`${rowIndex}-${cellIndex}`}
                      className="py-3 pr-4 align-top text-muted-foreground"
                    >
                      <Inline text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

function ArticleBody({ article }: { article: SeoArticle }) {
  return (
    <article className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
      <h1 className="font-display text-4xl font-medium leading-[1.05] sm:text-5xl">{article.h1}</h1>

      <p className="mt-8 leading-relaxed text-muted-foreground">
        <Inline text={article.updatedLine} />
      </p>
      <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
        <Inline text={article.shortAnswer} />
      </p>

      {article.sections.map((section) => (
        <section key={section.heading} className="mt-14">
          <h2 className="font-display text-2xl font-medium leading-tight sm:text-3xl">
            {section.heading}
          </h2>
          {section.blocks.map((block, index) => (
            <BlockView key={`${section.heading}-${index}`} block={block} />
          ))}
        </section>
      ))}

      <section className="mt-14" id="faq">
        <h2 className="font-display text-2xl font-medium leading-tight sm:text-3xl">FAQ</h2>
        <div className="mt-8 divide-y divide-border border-y border-border">
          {article.faqs.map((faq) => (
            <div key={faq.question} className="py-6">
              <h3 className="font-display text-xl font-medium">{faq.question}</h3>
              <p className="mt-3 leading-[1.8] text-muted-foreground">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="font-display text-2xl font-medium leading-tight sm:text-3xl">Next step</h2>
        {article.nextStep.map((block, index) => (
          <BlockView key={`next-${index}`} block={block} />
        ))}
      </section>
    </article>
  );
}

export function SeoArticlePage({ slug }: { slug: SeoArticleSlug }) {
  const article = getSeoArticle(slug);
  return (
    <main className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <ArticleBody article={article} />
      <SiteFooter />
    </main>
  );
}
