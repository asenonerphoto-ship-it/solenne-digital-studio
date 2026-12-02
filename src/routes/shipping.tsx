/** Shipping page (/shipping): text content comes from src/data/pages/info.ts. */
import { createFileRoute } from "@tanstack/react-router";
import { InfoPageFromData, infoHead } from "@/components/shared/InfoPage";
import { shippingPage } from "@/data/pages/info";

export const Route = createFileRoute("/shipping")({
  staticData: { sitemap: true },
  head: infoHead(shippingPage),
  component: () => <InfoPageFromData page={shippingPage} />,
});
