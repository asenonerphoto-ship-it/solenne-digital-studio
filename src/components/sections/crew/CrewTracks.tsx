/** Crew tracks: yellow Sellers and navy Faces blocks. */
import { Reveal } from "@/components/shared";
import { Doodles } from "@/components/doodles/Doodles";
import { crewCopy } from "@/data/pages/crew";
import { doodlePlacements } from "@/data/doodles";

const tones = ["h-full bg-yellow p-8 text-navy md:p-14", "h-full bg-navy p-8 text-yellow md:p-14"];

export function CrewTracks() {
  return (
    <section className="mx-auto grid max-w-[1920px] gap-8 px-5 py-16 md:grid-cols-2 md:px-10 md:py-24">
      {crewCopy.tracks.map((t, i) => (
        <Reveal key={t.title} delay={i * 100} className={tones[i] ?? tones[0]}>
          <p className="eyebrow">{t.eyebrow}</p>
          <h2 className="display-lg mt-3">{t.title}</h2>
          <p className="mt-6 text-lg">{t.text}</p>
        </Reveal>
      ))}
      <Doodles items={doodlePlacements.crewTracks} />
    </section>
  );
}
