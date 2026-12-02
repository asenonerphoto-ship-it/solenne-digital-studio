/** Imprint page (/imprint): text content comes from src/data/pages/info.ts. */
import { createFileRoute } from "@tanstack/react-router";
import { InfoPageFromData, infoHead } from "@/components/shared/InfoPage";
import { imprintPage } from "@/data/pages/info";

export const Route = createFileRoute("/imprint")({
  staticData: { sitemap: true },
  head: infoHead(imprintPage),
  component: () => <InfoPageFromData page={imprintPage} />,
});
