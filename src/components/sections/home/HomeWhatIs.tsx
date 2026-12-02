/** Home "What is Solenne?" split block: yellow text side and pour photo. */
import { Reveal, Words } from "@/components/shared";
import { Doodles } from "@/components/doodles/Doodles";
import { homeCopy } from "@/data/pages/home";
import { doodlePlacements } from "@/data/doodles";

export function HomeWhatIs() {
  const { what } = homeCopy;
  return (
    <section className="slant-bottom relative grid bg-yellow text-navy md:grid-cols-2">
      <div className="flex flex-col items-end justify-center px-6 py-16 text-right md:px-14 md:py-24">
        <Reveal className="flex flex-col items-end">
          <Words className="display-xl text-white" text={what.title} />
          <p className="mt-8 max-w-md text-lg uppercase">{what.text}</p>
        </Reveal>
      </div>
      <div className="split-photo film-photo relative min-h-[420px]"><img src={what.src} alt={what.alt} className="h-full w-full object-cover" /></div>
      <Doodles items={doodlePlacements.homeWhat} />
    </section>
  );
}
