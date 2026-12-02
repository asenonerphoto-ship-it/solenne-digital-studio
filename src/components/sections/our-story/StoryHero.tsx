/** Our Story hero: peach-cans photo with the tilted "Our Story" label. */
import { PhotoHero } from "@/components/shared";
import { storyCopy } from "@/data/pages/our-story";
import { doodlePlacements } from "@/data/doodles";

export function StoryHero() {
  const { hero } = storyCopy;
  return (
    <>
      <PhotoHero src={hero.src} alt={hero.alt} label={hero.label} doodles={doodlePlacements.storyHero} />
      <h1 className="sr-only">{hero.title}</h1>
    </>
  );
}
