/** Crew closing photo band with giant "The crew" and tilted Solenne label. */
import { PhotoBand, Words } from "@/components/shared";
import { crewCopy } from "@/data/pages/crew";
import { doodlePlacements } from "@/data/doodles";

export function CrewFinal() {
  const f = crewCopy.final;
  return (
    <PhotoBand src={f.src} alt={f.alt} doodles={doodlePlacements.crewEnd} className="crew-final">
      <div className="relative z-10 px-5 py-20 md:px-10">
        <Words className="display-xl text-white" text={f.title} />
        <span className="mt-8 inline-block -rotate-6 bg-yellow px-6 py-3 font-display text-4xl text-navy">{f.label}</span>
      </div>
    </PhotoBand>
  );
}
