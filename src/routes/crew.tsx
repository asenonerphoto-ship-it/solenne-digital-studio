/** Our Crew page (/crew): tracks, benefits, gallery and application form. */
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { crewSeo } from "@/data/pages/crew";
import { CrewHero } from "@/components/sections/crew/CrewHero";
import { CrewTracks } from "@/components/sections/crew/CrewTracks";
import { CrewBenefits } from "@/components/sections/crew/CrewBenefits";
import { CrewGallery } from "@/components/sections/crew/CrewGallery";
import { CrewApply } from "@/components/sections/crew/CrewApply";
import { CrewFinal } from "@/components/sections/crew/CrewFinal";

export const Route = createFileRoute("/crew")({
  staticData: { sitemap: true },
  head: () => pageHead({ path: "/crew", ...crewSeo }),
  component: Crew,
});

function Crew() {
  return (
    <div className="retro-page crew-page">
      <CrewHero />
      <CrewTracks />
      <CrewBenefits />
      <CrewGallery />
      <CrewApply />
      <CrewFinal />
    </div>
  );
}
