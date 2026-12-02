/** Home crew photo band followed by the "Our collection" cider slider. */
import { PhotoBand, ProductCard, SectionLabel, Slider, slideClass } from "@/components/shared";
import { Doodles } from "@/components/doodles/Doodles";
import { homeCopy } from "@/data/pages/home";
import { doodlePlacements } from "@/data/doodles";
import { productsIn } from "@/data/products";

export function HomeCollection() {
  return (
    <>
      <PhotoBand src={homeCopy.crewBand.src} alt={homeCopy.crewBand.alt} />
      <section className="relative bg-cream pb-12 md:pb-20">
        <SectionLabel>{homeCopy.collectionLabel}</SectionLabel>
        <Doodles items={doodlePlacements.collection} />
        <div className="collection-band bg-yellow">
          <Slider>{productsIn("cider").map((p) => <div key={p.slug} className={slideClass}><ProductCard product={p} /></div>)}</Slider>
        </div>
      </section>
    </>
  );
}
