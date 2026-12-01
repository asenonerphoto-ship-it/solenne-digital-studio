import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { products } from "@/data/products";
import { img } from "@/lib/images";
import { ProductCard } from "@/components/site/ui";
import { PhotoHero, SectionLabel } from "@/components/site/Retro";
import { Doodles } from "@/components/site/doodles";
import { doodlePlacements } from "@/data/doodles";
export const Route = createFileRoute("/shop/")({
 head: () => pageHead({
  path: "/shop",
  title: "Shop — Solenne Hard Cider & Merch",
  description: "Shop Solenne Crispy Apple, White Peach, Mixed Packs and merch.",
  ogTitle: "Shop Solenne",
  ogDescription: "Hard cider and merch from South Tyrol.",
  image: img["shop-fridge-navy-jacket"],
 }), component: Shop,
});
function Shop() {
 return <>
 <PhotoHero src={img["shop-fridge-navy-jacket"]} alt="Solenne navy crewneck at a shop fridge" title="Shop" label="Life is good!" doodles={doodlePlacements.shopHero} />
 {(["cider", "merch"] as const).map(category => <section key={category} className={category === "merch" ? "relative bg-cream pb-12 md:pb-20" : "relative bg-cream"}>
 <SectionLabel>{category === "cider" ? "Our drinks" : "The merch"}</SectionLabel>
 <Doodles items={category === "cider" ? doodlePlacements.collection : doodlePlacements.merch} />
 <div className={category === "cider" ? "collection-band bg-yellow" : "collection-band bg-navy"}>
 <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
 {products.filter(p => p.category === category).map(p => <ProductCard key={p.slug} product={p} />)}</div></div>
 </section>)}
 </>;
}
