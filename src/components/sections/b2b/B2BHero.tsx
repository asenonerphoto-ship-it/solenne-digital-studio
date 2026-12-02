/** B2B hero: ski-bucket photo with headline and link to the inquiry form. */
import { Words, btnClass } from "@/components/shared";
import { Doodles } from "@/components/doodles/Doodles";
import { b2bCopy } from "@/data/pages/b2b";
import { doodlePlacements } from "@/data/doodles";

export function B2BHero() {
  const h = b2bCopy.hero;
  return (
    <section className="relative overflow-hidden slant-bottom bg-yellow text-navy">
      <img src={h.src} alt={h.alt} className="b2b-main-photo absolute inset-0 h-full w-full object-cover" />
      <div className="relative mx-auto max-w-[1920px] px-5 py-28 md:px-10 md:py-40">
        <Words as="h1" className="display-xl max-w-5xl" text={h.title} />
        <a href="#inquiry" className={btnClass("yellow", "mt-10")}>{h.cta}</a>
      </div>
      <Doodles items={doodlePlacements.b2b} />
    </section>
  );
}
