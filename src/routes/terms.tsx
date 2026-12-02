/** Terms page (/terms): text content comes from src/data/pages/info.ts. */
import { createFileRoute } from "@tanstack/react-router";
import { InfoPageFromData, infoHead } from "@/components/shared/InfoPage";
import { termsPage } from "@/data/pages/info";

export const Route = createFileRoute("/terms")({
  staticData: { sitemap: true },
  head: infoHead(termsPage),
  component: () => <InfoPageFromData page={termsPage} />,
});
