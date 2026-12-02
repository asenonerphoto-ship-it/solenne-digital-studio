/** Press page (/press): text content comes from src/data/pages/info.ts. */
import { createFileRoute } from "@tanstack/react-router";
import { InfoPageFromData, infoHead } from "@/components/shared/InfoPage";
import { pressPage } from "@/data/pages/info";

export const Route = createFileRoute("/press")({
  staticData: { sitemap: true },
  head: infoHead(pressPage),
  component: () => <InfoPageFromData page={pressPage} />,
});
