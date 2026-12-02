/** B2B use-case photo grid (bars, restaurants, hotels, retail, events). */
import { Reveal } from "@/components/shared";
import { Doodles } from "@/components/doodles/Doodles";
import { b2bCopy } from "@/data/pages/b2b";
import { doodlePlacements } from "@/data/doodles";

export function B2BUseCases() {
  return (
    <section className="photo-grid relative mx-auto grid max-w-[1920px] grid-cols-2 gap-4 px-5 pb-16 md:grid-cols-5 md:px-10">
      {b2bCopy.useCases.map((u, i) => (
        <Reveal key={u.title} delay={i * 60} className="relative overflow-hidden rounded-[var(--radius-card)]">
          <img src={u.src} alt={`Solenne at ${u.title.toLowerCase()}`} loading="lazy" className="aspect-square w-full object-cover" />
          <p className="absolute inset-x-0 bottom-0 bg-navy p-4 font-display text-lg font-bold uppercase text-cream">{u.title}</p>
        </Reveal>
      ))}
      <Doodles items={doodlePlacements.b2bUses} />
    </section>
  );
}
