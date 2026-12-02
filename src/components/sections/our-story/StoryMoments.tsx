/** Our Story photo grid of Solenne moments (square, center-cropped tiles). */
import { Doodles } from "@/components/doodles/Doodles";
import { storyCopy } from "@/data/pages/our-story";
import { doodlePlacements } from "@/data/doodles";

export function StoryMoments() {
  return (
    <section className="story-moments photo-grid relative mx-auto grid max-w-[1920px] grid-cols-2 gap-4 px-5 py-16 md:grid-cols-3 md:gap-6 md:px-10 md:py-24">
      {storyCopy.moments.map((m) => <img key={m.src} src={m.src} alt={m.alt} loading="lazy" />)}
      <Doodles items={doodlePlacements.storyMoments} />
    </section>
  );
}
