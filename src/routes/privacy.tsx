import { createFileRoute } from "@tanstack/react-router";

import { ContactEmail, LegalPage, LegalSection } from "@/components/legal-page";
import { pageHead } from "@/lib/seo";
import { site } from "@/lib/site";

const title = "Privacy Policy | net0";
const description =
  "How net0 collects and uses information you submit on gonet0.ca, including a quote or roof-scan request. Email info@gonet0.ca with privacy questions.";

export const Route = createFileRoute("/privacy")({
  head: () =>
    pageHead({
      title,
      description,
      path: "/privacy",
    }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <LegalPage eyebrow="net0" title="Privacy policy">
      <p>
        {site.name} ({site.legalName}) publishes this website for homeowners looking at residential
        solar and related home upgrades in Calgary. This policy says, in plain language, what
        happens to information you send us.
      </p>
      <LegalSection heading="What you can send us">
        <p>
          If you email <ContactEmail />, call the number published on this site, or type a name,
          email, phone number, or address into a form, we use those details to reply and to prepare
          a quote or a roof scan. Please don’t send sensitive information we did not ask for.
        </p>
      </LegalSection>
      <LegalSection heading="How that information is used">
        <p>
          We use it to answer you, schedule a visit, and keep a record of the conversation about
          your house. {site.name} does not sell personal information. We share it only when that is
          needed to respond to you, to operate the site, or when the law requires it.
        </p>
      </LegalSection>
      <LegalSection heading="Other data">
        <p>
          A normal visit also sends the usual technical details a web server receives, such as a
          browser type and the page you requested. We use that to keep the site working. This site
          does not run a separate cookie notice.
        </p>
      </LegalSection>
      <LegalSection heading="Questions">
        <p>
          Email <ContactEmail /> and ask about this privacy policy. We will respond to a reasonable
          request about the information we have from you.
        </p>
      </LegalSection>
      <p>Last updated November 28, 2026.</p>
    </LegalPage>
  );
}
