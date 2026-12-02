/** Crew application form section (#apply). */
import { LeadForm } from "@/components/shared/LeadForm";
import { Doodles } from "@/components/doodles/Doodles";
import { crewCopy } from "@/data/pages/crew";
import { doodlePlacements } from "@/data/doodles";

export function CrewApply() {
  const a = crewCopy.apply;
  return (
    <section id="apply" className="relative scroll-mt-28 bg-cream px-5 py-16 text-navy md:py-24">
      <div className="mx-auto max-w-3xl">
        <h2 className="display-md mb-10">{a.title}</h2>
        <LeadForm
          kind="crew"
          submitLabel={a.submit}
          consent={a.consent}
          success={<><h3 className="text-3xl">{a.successTitle}</h3><p className="mt-3">{a.successText}</p></>}
          fields={a.fields}
        />
      </div>
      <Doodles items={doodlePlacements.crewApply} />
    </section>
  );
}
