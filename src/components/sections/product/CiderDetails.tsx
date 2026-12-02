/** Cider info band: about text, taste bars, key facts, serving ideas, ingredients/nutrition and lifestyle photos. */
import { Accordion, Reveal } from "@/components/shared";
import { cn } from "@/lib/utils";
import type { Product } from "@/data/products";
import { productCopy as c } from "@/data/pages/product";

function Bar({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="flex justify-between eyebrow"><span>{label}</span><span>{value}%</span></div>
      <div className="mt-2 h-3 rounded-full bg-navy/20"><div className="h-3 rounded-full bg-navy" style={{ width: `${value}%` }} /></div>
    </div>
  );
}

const nutrition = (
  <table className="w-full max-w-md text-left">
    <tbody>
      {c.nutrition.rows.map((r) => <tr key={r[0]} className="border-b"><td className="py-2">{r[0]}</td><td>{r[1]}</td></tr>)}
    </tbody>
    <caption className="caption-bottom pt-2 text-left text-xs">{c.nutrition.note}</caption>
  </table>
);

export function CiderDetails({ p }: { p: Product }) {
  return (
    <>
      <section className="bg-yellow text-navy">
        <div className="mx-auto grid max-w-[1920px] gap-12 px-5 py-16 md:grid-cols-2 md:px-10 md:py-24">
          <Reveal>
            <h2 className="display-md">{c.about.title}</h2>
            <p className="mt-6 text-lg leading-relaxed">{p.description}{c.about.suffix}</p>
          </Reveal>
          <Reveal className="space-y-6" delay={100}>
            <Bar label={c.taste.sweet} value={p.taste?.sweet ?? 0} />
            <Bar label={c.taste.refreshing} value={p.taste?.refreshing ?? 0} />
            <Bar label={c.taste.sparkling} value={p.taste?.sparkling ?? 0} />
          </Reveal>
        </div>
        <div className="mx-auto grid max-w-[1920px] grid-cols-2 gap-4 px-5 pb-16 md:grid-cols-4 md:px-10">
          {c.facts.map((f) => (
            <div key={f} className="rounded-[var(--radius-card)] border-2 border-navy p-6 text-center font-display text-xl font-bold uppercase md:text-2xl">{f}</div>
          ))}
        </div>
        <p className="px-5 pb-12 text-center text-xs opacity-70">{c.factsNote}</p>
      </section>

      <section className="mx-auto max-w-[1920px] px-5 py-16 md:px-10 md:py-24">
        <h2 className="display-md">{c.serveTitle}</h2>
        <div className="photo-grid mt-10 grid gap-8 md:grid-cols-3">
          {p.serve?.map((s, i) => (
            <Reveal key={s.title} delay={i * 100}>
              <img src={s.src} alt={s.title} loading="lazy" className={cn("aspect-square w-full rounded-[var(--radius-card)] object-cover shadow-tilt", i === 1 ? "rotate-2" : "-rotate-2")} />
              <h3 className="mt-6 text-2xl">{s.title}</h3>
              <p className="mt-2">{s.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 pb-16 md:pb-24">
        <Accordion items={[c.ingredients, { q: c.nutrition.q, a: nutrition }, c.allergens]} />
      </section>

      <section className="no-scrollbar flex gap-4 overflow-x-auto px-5 pb-16 md:grid md:grid-cols-4 md:px-10">
        {c.lifestyle.map((s, i) => (
          <img key={s.src} src={s.src} alt={s.alt} loading="lazy" className={cn("aspect-square w-64 shrink-0 rounded-[var(--radius-card)] object-cover md:w-full", i % 2 ? "rotate-2" : "-rotate-2")} />
        ))}
      </section>
    </>
  );
}
