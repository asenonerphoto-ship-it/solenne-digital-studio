/** B2B wholesale inquiry form section (#inquiry). */
import { LeadForm } from "@/components/shared/LeadForm";
import { Doodles } from "@/components/doodles/Doodles";
import { b2bCopy } from "@/data/pages/b2b";
import { doodlePlacements } from "@/data/doodles";

export function B2BInquiry() {
  const q = b2bCopy.inquiry;
  return (
    <section id="inquiry" className="relative scroll-mt-28 slant-bottom bg-yellow px-5 py-16 text-navy md:py-24">
      <div className="mx-auto max-w-3xl">
        <h2 className="display-md mb-10">{q.title}</h2>
        <LeadForm
          kind="b2b"
          submitLabel={q.submit}
          consent={q.consent}
          success={<><h3 className="text-3xl">{q.successTitle}</h3><p className="mt-3">{q.successText}</p></>}
          fields={q.fields}
        />
      </div>
      <Doodles items={doodlePlacements.b2bInquiry} />
    </section>
  );
}
