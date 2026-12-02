/** Merch info band: material, care and shipping accordion with photo grid. */
import { Accordion } from "@/components/shared";
import { cn } from "@/lib/utils";
import type { Product } from "@/data/products";
import { productCopy } from "@/data/pages/product";

export function MerchDetails({ p }: { p: Product }) {
  const m = productCopy.merch;
  return (
    <section className="bg-yellow text-navy">
      <div className="mx-auto grid max-w-[1920px] gap-12 px-5 py-16 md:grid-cols-2 md:px-10 md:py-24">
        <Accordion items={[{ q: m.material, a: p.material }, { q: m.care, a: p.care }, m.shipping]} />
        <div className="photo-grid grid grid-cols-2 gap-4">
          {p.images.slice(0, 4).map((im, i) => (
            <img key={im.src + i} src={im.src} alt={im.alt} loading="lazy" className={cn("aspect-square w-full rounded-[var(--radius-card)] object-cover shadow-tilt", i % 2 ? "rotate-2" : "-rotate-2")} />
          ))}
        </div>
      </div>
    </section>
  );
}
