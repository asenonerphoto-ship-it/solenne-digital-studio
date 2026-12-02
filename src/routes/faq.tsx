/** FAQ page (/faq): questions and answers from src/data/pages/info.ts. */
import { createFileRoute } from "@tanstack/react-router";
import { InfoPage, infoHead } from "@/components/shared/InfoPage";
import { Accordion } from "@/components/shared";
import { faqPage, faqs } from "@/data/pages/info";

export const Route = createFileRoute("/faq")({
  staticData: { sitemap: true },
  head: infoHead(faqPage),
  component: () => (
    <InfoPage title={faqPage.title}>
      <Accordion items={faqs} />
    </InfoPage>
  ),
});
