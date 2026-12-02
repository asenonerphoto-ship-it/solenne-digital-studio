/** B2B process steps and PDF downloads. */
import { Download } from "lucide-react";
import { StepTimeline, btnClass } from "@/components/shared";
import { Doodles } from "@/components/doodles/Doodles";
import { b2bCopy } from "@/data/pages/b2b";
import { doodlePlacements } from "@/data/doodles";

export function B2BProcess() {
  return (
    <section className="relative bg-paper px-5 py-16 md:px-10 md:py-24">
      <div className="mx-auto max-w-[1920px]">
        <h2 className="display-md mb-14">{b2bCopy.processTitle}</h2>
        <StepTimeline steps={b2bCopy.steps} />
        <div className="mt-16 flex flex-wrap gap-4">
          {b2bCopy.downloads.map((d) => (
            <a key={d.href} href={d.href} download className={btnClass(d.variant)}><Download className="h-4 w-4" /> {d.label}</a>
          ))}
        </div>
      </div>
      <Doodles items={doodlePlacements.b2bProcess} />
    </section>
  );
}
