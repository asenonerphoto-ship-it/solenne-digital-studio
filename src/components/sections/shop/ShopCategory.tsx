/** Shop product grid for one category (yellow band for drinks, navy band for merch). */
import { ProductCard, SectionLabel } from "@/components/shared";
import { Doodles } from "@/components/doodles/Doodles";
import { shopCopy } from "@/data/pages/shop";
import { doodlePlacements } from "@/data/doodles";
import { productsIn, type Category } from "@/data/products";

export function ShopCategory({ category }: { category: Category }) {
  const isCider = category === "cider";
  return (
    <section className={isCider ? "relative bg-cream" : "relative bg-cream pb-12 md:pb-20"}>
      <SectionLabel>{shopCopy.labels[category]}</SectionLabel>
      <Doodles items={isCider ? doodlePlacements.collection : doodlePlacements.merch} />
      <div className={isCider ? "collection-band bg-yellow" : "collection-band bg-navy"}>
        <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {productsIn(category).map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      </div>
    </section>
  );
}
