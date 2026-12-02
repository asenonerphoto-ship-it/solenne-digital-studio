/** Privacy page (/privacy): text content comes from src/data/pages/info.ts. */
import { createFileRoute } from "@tanstack/react-router";
import { InfoPageFromData, infoHead } from "@/components/shared/InfoPage";
import { privacyPage } from "@/data/pages/info";

export const Route = createFileRoute("/privacy")({
  staticData: { sitemap: true },
  head: infoHead(privacyPage),
  component: () => <InfoPageFromData page={privacyPage} />,
});
