/** B2B "Why Solenne?" feature cards. */
import { Megaphone, Snowflake, Sparkles, TrendingUp } from "lucide-react";
import { FeatureCard } from "@/components/shared";
import { Doodles } from "@/components/doodles/Doodles";
import { b2bCopy } from "@/data/pages/b2b";
import { doodlePlacements } from "@/data/doodles";

const icons = { sparkles: Sparkles, trending: TrendingUp, snowflake: Snowflake, megaphone: Megaphone };

export function B2BWhy() {
  return (
    <section className="slant-bottom relative bg-yellow px-5 py-16 text-navy md:px-10 md:py-24">
      <div className="mx-auto max-w-[1920px]">
        <h2 className="display-md mb-10">{b2bCopy.whyTitle}</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {b2bCopy.why.map((w) => {
            const Icon = icons[w.icon];
            return <FeatureCard key={w.title} icon={<Icon />} title={w.title} text={w.text} />;
          })}
        </div>
      </div>
      <Doodles items={doodlePlacements.b2bWhy} />
    </section>
  );
}
