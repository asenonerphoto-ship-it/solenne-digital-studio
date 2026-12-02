/** Our Story values: three navy feature cards on yellow. */
import { Mountain, Sparkles, Sun } from "lucide-react";
import { FeatureCard } from "@/components/shared";
import { Doodles } from "@/components/doodles/Doodles";
import { storyCopy } from "@/data/pages/our-story";
import { doodlePlacements } from "@/data/doodles";

const icons = { mountain: Mountain, sparkles: Sparkles, sun: Sun };

export function StoryValues() {
  return (
    <section className="slant-bottom relative bg-yellow px-5 py-16 text-navy md:px-10 md:py-24">
      <div className="mx-auto grid max-w-[1920px] gap-6 md:grid-cols-3">
        {storyCopy.values.map((v) => {
          const Icon = icons[v.icon];
          return <FeatureCard key={v.title} icon={<Icon />} title={v.title} text={v.text} />;
        })}
      </div>
      <Doodles items={doodlePlacements.storyValues} />
    </section>
  );
}
