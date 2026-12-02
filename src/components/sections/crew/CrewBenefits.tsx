/** Crew benefits cards and "How it works" steps. */
import { CalendarHeart, Percent, Rocket, Shirt } from "lucide-react";
import { FeatureCard, StepTimeline } from "@/components/shared";
import { Doodles } from "@/components/doodles/Doodles";
import { crewCopy } from "@/data/pages/crew";
import { doodlePlacements } from "@/data/doodles";

const icons = { shirt: Shirt, percent: Percent, calendar: CalendarHeart, rocket: Rocket };

export function CrewBenefits() {
  return (
    <section className="relative bg-yellow px-5 py-16 text-navy md:px-10 md:py-24">
      <div className="mx-auto max-w-[1920px]">
        <h2 className="display-md mb-10">{crewCopy.benefitsTitle}</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {crewCopy.benefits.map((b) => {
            const Icon = icons[b.icon];
            return <FeatureCard key={b.title} icon={<Icon />} title={b.title} text={b.text} />;
          })}
        </div>
        <h2 className="display-md mb-14 mt-20">{crewCopy.stepsTitle}</h2>
        <StepTimeline steps={crewCopy.steps} />
      </div>
      <Doodles items={doodlePlacements.crewBenefits} />
    </section>
  );
}
