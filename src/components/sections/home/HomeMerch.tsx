/** Home "The merch" navy slider and closing merch photo band. */
import { PhotoBand, ProductCard, SectionLabel, Slider, slideClass } from "@/components/shared";
import { Doodles } from "@/components/doodles/Doodles";
import { homeCopy } from "@/data/pages/home";
import { doodlePlacements } from "@/data/doodles";
import { productsIn } from "@/data/products";

export function HomeMerch() {
  return (
    <>
      <section className="relative bg-cream">
        <SectionLabel>{homeCopy.merchLabel}</SectionLabel>
        <Doodles items={doodlePlacements.merch} />
        <Doodles items={doodlePlacements.homeMerch} />
        <div className="collection-band bg-navy">
          <Slider>{productsIn("merch").map((p) => <div key={p.slug} className={slideClass}><ProductCard product={p} /></div>)}</Slider>
        </div>
      </section>
      <PhotoBand src={homeCopy.merchBand.src} alt={homeCopy.merchBand.alt} />
    </>
  );
}
