/** Product top section: gallery, name, description, options, Shopify Buy Button and overlays. */
import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Gift, Leaf, MapPin } from "lucide-react";
import { btnClass } from "@/components/shared";
import { ShopifyBuyButton } from "@/components/shared/ShopifyBuyButton";
import { Doodles } from "@/components/doodles/Doodles";
import type { Product } from "@/data/products";
import { productCopy } from "@/data/pages/product";
import { doodlePlacements } from "@/data/doodles";
import { DEFAULT_PACK_SIZE, getShopifySelection, type PackSize } from "@/config/shopify";
import { ProductGallery } from "./ProductGallery";
import { ProductOptions } from "./ProductOptions";
import { ProductLightbox, SizeGuideDialog } from "./ProductDialogs";

export function ProductOverview({ p }: { p: Product }) {
  const isCider = p.category === "cider";
  const [packSize, setPackSize] = useState<PackSize>(DEFAULT_PACK_SIZE);
  const [size, setSize] = useState(p.sizes?.[0] ?? "");
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [sizeGuide, setSizeGuide] = useState(false);
  const selection = getShopifySelection(p.slug, isCider ? packSize : size);
  return (
    <>
    <section className="relative bg-cream pb-16 text-navy md:pb-24">
      <div className="mx-auto grid max-w-[1920px] gap-10 px-5 pt-10 md:px-10 md:pt-16 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <ProductGallery p={p} onOpen={setLightbox} />
        <div className="lg:sticky lg:top-32 lg:self-start">
          <p className="eyebrow opacity-80">{productCopy.eyebrow[p.category]}</p>
          <h1 className="product-title display-lg mt-3">{p.name}</h1>
          <p className="mt-5 text-lg md:text-xl">{p.description}</p>
          <ProductOptions p={p} packSize={packSize} onPack={setPackSize} size={size} onSize={setSize} onSizeGuide={() => setSizeGuide(true)} />
          <div className="mt-5">
            <ShopifyBuyButton productId={selection.productId} variantId={selection.variantId} tone="yellow" />
          </div>
          <div className="mt-3 flex flex-wrap gap-3">
            <Link to="/contact" className={btnClass("white", "py-2.5 normal-case")}><MapPin className="h-4 w-4" /> {productCopy.findInStore}</Link>
            <Link to="/contact" className={btnClass("white", "py-2.5 normal-case")}><Gift className="h-4 w-4" /> {productCopy.sendGift}</Link>
          </div>
          <p className="mt-8 flex items-center gap-2 border-t border-current/30 pt-6 text-sm"><Leaf className="h-4 w-4" />{productCopy.sustainability[p.category]}</p>
          <p className="mt-2 text-xs opacity-70">{productCopy.priceNote}</p>
        </div>
      </div>
      <Doodles items={doodlePlacements.productDetails} />
    </section>
      {lightbox !== null && <ProductLightbox p={p} index={lightbox} onClose={() => setLightbox(null)} />}
      {sizeGuide && <SizeGuideDialog onClose={() => setSizeGuide(false)} />}
    </>
  );
}
