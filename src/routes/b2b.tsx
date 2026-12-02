/** B2B / wholesale page (/b2b): benefits, assortment, use cases, process and inquiry form. */
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { b2bSeo } from "@/data/pages/b2b";
import { B2BHero } from "@/components/sections/b2b/B2BHero";
import { B2BWhy } from "@/components/sections/b2b/B2BWhy";
import { B2BAssortment } from "@/components/sections/b2b/B2BAssortment";
import { B2BUseCases } from "@/components/sections/b2b/B2BUseCases";
import { B2BProcess } from "@/components/sections/b2b/B2BProcess";
import { B2BInquiry } from "@/components/sections/b2b/B2BInquiry";

export const Route = createFileRoute("/b2b")({
  staticData: { sitemap: true },
  head: () => pageHead({ path: "/b2b", ...b2bSeo }),
  component: B2B,
});

function B2B() {
  return (
    <div className="retro-page">
      <B2BHero />
      <B2BWhy />
      <B2BAssortment />
      <B2BUseCases />
      <B2BProcess />
      <B2BInquiry />
    </div>
  );
}
