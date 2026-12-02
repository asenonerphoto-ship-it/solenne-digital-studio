/** Shop hero: shop-fridge photo with giant "Shop" and tilted label. */
import { PhotoHero } from "@/components/shared";
import { shopCopy } from "@/data/pages/shop";
import { doodlePlacements } from "@/data/doodles";

export function ShopHero() {
  const { hero } = shopCopy;
  return <PhotoHero src={hero.src} alt={hero.alt} title={hero.title} label={hero.label} doodles={doodlePlacements.shopHero} />;
}
