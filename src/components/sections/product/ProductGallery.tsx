/** Product photo gallery; each photo opens the lightbox. */
import { Button } from "@/components/shared";
import type { Product } from "@/data/products";
import { productCopy } from "@/data/pages/product";

export function ProductGallery({ p, onOpen }: { p: Product; onOpen: (index: number) => void }) {
  return (
    <div className="product-gallery grid gap-3">
      <Button variant="outline" onClick={() => onOpen(0)} aria-label={productCopy.enlarge(p.name, 1)} className="overflow-hidden rounded-xl border-0 p-0">
        <img key={p.slug} src={p.images[0].src} alt={p.images[0].alt} className="fade-swap aspect-square w-full object-cover transition-transform duration-700 hover:scale-105" />
      </Button>
      {p.images.slice(1).map((im, i) => (
        <Button variant="outline" key={im.src + i} onClick={() => onOpen(i + 1)} aria-label={productCopy.enlarge(p.name, i + 2)} className="overflow-hidden rounded-xl border-0 p-0">
          <img src={im.src} alt={im.alt} loading="lazy" className="aspect-square w-full object-cover transition-transform duration-500 hover:scale-105" />
        </Button>
      ))}
    </div>
  );
}
