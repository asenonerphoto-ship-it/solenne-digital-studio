/** "You might also like" row with up to three products from the same category. */
import { ProductCard, SectionLabel } from "@/components/shared";
import { cn } from "@/lib/utils";
import { productsIn, type Product } from "@/data/products";
import { productCopy } from "@/data/pages/product";

export function RelatedProducts({ p }: { p: Product }) {
  const related = productsIn(p.category).filter((x) => x.slug !== p.slug).slice(0, 3);
  return (
    <section className={cn("collection-band", p.category === "cider" ? "bg-yellow text-navy" : "bg-navy text-white")}>
      <SectionLabel>{productCopy.related}</SectionLabel>
      <div className="grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 md:gap-6 lg:grid-cols-3">
        {related.map((r) => <ProductCard key={r.slug} product={r} />)}
      </div>
    </section>
  );
}
