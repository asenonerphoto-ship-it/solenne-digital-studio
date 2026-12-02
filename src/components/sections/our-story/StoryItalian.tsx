/** Our Story "Italian cider" block: copy left, snow photo right. */
import { SectionLabel } from "@/components/shared";
import { Doodles } from "@/components/doodles/Doodles";
import { storyCopy } from "@/data/pages/our-story";
import { doodlePlacements } from "@/data/doodles";

export function StoryItalian() {
  const it = storyCopy.italian;
  return (
    <section className="story-block story-split bg-cream text-navy">
      <div className="story-copy"><SectionLabel tilted>{it.label}</SectionLabel><p className="mt-8 text-lg leading-relaxed">{it.text}</p></div>
      <div className="story-photo"><img src={it.src} alt={it.alt} className="w-full object-cover" /></div>
      <Doodles items={doodlePlacements.storyItalian} />
    </section>
  );
}
