/** Home hero: full-bleed photo with the big "Good vibes only" headline. */
import { PhotoHero } from "@/components/shared";
import { homeCopy } from "@/data/pages/home";
import { doodlePlacements } from "@/data/doodles";

export function HomeHero() {
  const { hero } = homeCopy;
  return <PhotoHero src={hero.src} alt={hero.alt} title={hero.title} className="home-hero" doodles={doodlePlacements.homeHero} />;
}
