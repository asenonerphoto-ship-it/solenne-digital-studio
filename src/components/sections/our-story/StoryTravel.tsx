/** Our Story "Travel stories" block: photo left, copy right. */
import { Reveal, SectionLabel } from "@/components/shared";
import { Doodles } from "@/components/doodles/Doodles";
import { storyCopy } from "@/data/pages/our-story";
import { doodlePlacements } from "@/data/doodles";

export function StoryTravel() {
  const t = storyCopy.travel;
  return (
    <section className="story-block story-split story-travel bg-cream text-navy">
      <div className="story-copy">
        <Reveal>
          <SectionLabel tilted className="rotate-6">{t.label}</SectionLabel>
          <p className="mt-8 max-w-lg text-lg leading-relaxed">{t.text}</p>
        </Reveal>
      </div>
      <div className="story-photo md:order-first"><img src={t.src} alt={t.alt} className="w-full object-cover" /></div>
      <Doodles items={doodlePlacements.storyTravel} />
    </section>
  );
}
