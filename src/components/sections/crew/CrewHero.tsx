/** Crew hero: bar photo with giant "The crew", intro and Apply now link. */
import { PhotoHero, btnClass } from "@/components/shared";
import { crewCopy } from "@/data/pages/crew";
import { doodlePlacements } from "@/data/doodles";

export function CrewHero() {
  const { hero } = crewCopy;
  return (
    <PhotoHero src={hero.src} alt={hero.alt} title={hero.title} doodles={doodlePlacements.crewHero}>
      <p className="mt-6 max-w-md bg-navy px-4 py-3 text-white">{hero.text}</p>
      <a href="#apply" className={btnClass("yellow", "mt-6")}>{hero.cta}</a>
    </PhotoHero>
  );
}
