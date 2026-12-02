/** Our Story "How we got here" timeline. */
import { StepTimeline } from "@/components/shared";
import { Doodles } from "@/components/doodles/Doodles";
import { storyCopy } from "@/data/pages/our-story";
import { doodlePlacements } from "@/data/doodles";

export function StoryTimeline() {
  return (
    <section className="relative bg-paper px-5 py-16 md:px-10 md:py-24">
      <div className="mx-auto max-w-[1920px]">
        <h2 className="display-md mb-14">{storyCopy.timelineTitle}</h2>
        <StepTimeline steps={storyCopy.timeline} className="text-navy" />
      </div>
      <Doodles items={doodlePlacements.storyTimeline} />
    </section>
  );
}
