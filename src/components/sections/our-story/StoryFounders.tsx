/** Our Story "The founders" block: story copy, quote and founders photo. */
import { QuoteBlock, Reveal, SectionLabel } from "@/components/shared";
import { Doodles } from "@/components/doodles/Doodles";
import { storyCopy } from "@/data/pages/our-story";
import { doodlePlacements } from "@/data/doodles";

export function StoryFounders() {
  const f = storyCopy.founders;
  return (
    <section className="story-block story-founders">
      <div className="text-center">
        <SectionLabel tilted>{f.label}</SectionLabel>
      </div>
      <div className="story-split">
        <Reveal className="story-copy space-y-5 text-lg leading-relaxed [&>p:first-child]:font-display [&>p:first-child]:text-base [&>p:first-child]:text-center [&>p:first-child]:uppercase">
          {f.paragraphs.map((p) => <p key={p}>{p}</p>)}
          <QuoteBlock quote={f.quote} source={f.quoteSource} className="!text-left pt-6 [&_blockquote]:text-3xl" />
        </Reveal>
        <div className="story-photo"><img src={f.src} alt={f.alt} className="w-full object-cover" /></div>
      </div>
      <Doodles items={doodlePlacements.storyFounders} />
    </section>
  );
}
