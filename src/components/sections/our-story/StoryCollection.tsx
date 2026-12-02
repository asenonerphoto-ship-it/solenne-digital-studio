/** Our Story cider slider. */
import { ProductCard, Slider, slideClass } from "@/components/shared";
import { Doodles } from "@/components/doodles/Doodles";
import { storyCopy } from "@/data/pages/our-story";
import { doodlePlacements } from "@/data/doodles";
import { productsIn } from "@/data/products";

export function StoryCollection() {
  return (
    <section className="collection-band relative bg-yellow">
      <h2 className="display-md mb-10">{storyCopy.collectionTitle}</h2>
      <Slider>
        {productsIn("cider").map((p) => <div key={p.slug} className={slideClass}><ProductCard product={p} /></div>)}
      </Slider>
      <Doodles items={doodlePlacements.storyCollection} />
    </section>
  );
}
