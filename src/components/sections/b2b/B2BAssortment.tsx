/** B2B assortment cards (case size and minimum order per flavor). */
import { Doodles } from "@/components/doodles/Doodles";
import { b2bCopy } from "@/data/pages/b2b";
import { doodlePlacements } from "@/data/doodles";
import { getProduct } from "@/data/products";

export function B2BAssortment() {
  const a = b2bCopy.assortment;
  return (
    <section className="relative mx-auto max-w-[1920px] px-5 py-16 md:px-10 md:py-24">
      <h2 className="display-md mb-10">{b2bCopy.assortmentTitle}</h2>
      <div className="grid gap-8 md:grid-cols-2">
        {a.slugs.map((s) => {
          const p = getProduct(s);
          if (!p) return null;
          return (
            <div key={s} className="flex flex-col gap-6 rounded-lg bg-yellow p-5 text-navy sm:flex-row">
              <img src={p.images[0].src} alt={p.images[0].alt} className="h-36 w-36 shrink-0 rounded-2xl object-cover md:h-44 md:w-44" />
              <div>
                <h3 className="text-3xl text-navy">{p.name}</h3>
                <p className="mt-3">{a.case}</p>
                <p>{a.minimum}</p>
                <p className="mt-2 text-xs opacity-70">{a.note}</p>
              </div>
            </div>
          );
        })}
      </div>
      <Doodles items={doodlePlacements.b2bAssortment} />
    </section>
  );
}
