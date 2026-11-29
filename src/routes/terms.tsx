import { createFileRoute } from "@tanstack/react-router";

import { ContactEmail, LegalPage, LegalSection } from "@/components/legal-page";
import { pageHead } from "@/lib/seo";
import { site } from "@/lib/site";

const title = "Terms of Use | net0";
const description =
  "Terms for the net0 website. Guides and the savings calculator are general Calgary information, not a quote or a guarantee. Email info@gonet0.ca.";

export const Route = createFileRoute("/terms")({
  head: () =>
    pageHead({
      title,
      description,
      path: "/terms",
    }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <LegalPage eyebrow="net0" title="Terms of use">
      <p>
        These terms cover your use of the {site.name} website. The site is published by {site.name}{" "}
        ({site.legalName}).
      </p>
      <LegalSection heading="Information, not a quote">
        <p>
          Guides, articles, and the savings calculator are general information for Calgary-area
          homes. They are not a quote, a production guarantee, a financing offer, or professional
          engineering advice. A price and a scope exist only in a written proposal from {site.name}.
        </p>
      </LegalSection>
      <LegalSection heading="Using the site">
        <p>
          You may read the site for your own home. Don’t misuse it, try to break it, or present its
          content as if you are {site.name}.
        </p>
      </LegalSection>
      <LegalSection heading="The site as it is">
        <p>
          Pages can change, and a program or a credit mentioned on a page may have closed. The site
          is provided as available. These terms are governed by the laws of Alberta and the federal
          laws of Canada that apply in Alberta.
        </p>
      </LegalSection>
      <LegalSection heading="Contact">
        <p>
          Questions about these terms: <ContactEmail />.
        </p>
      </LegalSection>
      <p>Last updated November 28, 2026.</p>
    </LegalPage>
  );
}
