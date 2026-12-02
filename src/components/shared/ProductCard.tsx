/** Product card: square photo with sticker, name and short text; desktop hover swaps text for SHOP NOW, touch swipes images. */
import { useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import type { Product } from "@/data/products";
import { cardCopy } from "@/data/site";
import { Button } from "./Button";
import { CardSticker } from "./CardSticker";

export function ProductCard({ product }: { product: Product }) {
  const [alternate, setAlternate] = useState(false);
  const touchStart = useRef<number | null>(null);
  const alt = (src: string, fallback: string) => product.images.find((i) => i.src === src)?.alt ?? fallback;
  return (
    <article data-category={product.category} className="product-card group relative flex h-full min-w-0 flex-col">
      <div
        className="card-media relative aspect-square w-full overflow-hidden rounded-2xl"
        data-alternate={alternate}
        onTouchStart={(e) => { touchStart.current = e.touches[0]?.clientX ?? null; }}
        onTouchEnd={(e) => {
          const end = e.changedTouches[0]?.clientX;
          if (touchStart.current !== null && end !== undefined && Math.abs(end - touchStart.current) > 30) setAlternate((v) => !v);
          touchStart.current = null;
        }}
        onClick={() => { if (window.matchMedia("(hover: none), (max-width: 767px)").matches) setAlternate((v) => !v); }}
      >
        <img src={product.image} alt={alt(product.image, product.name)} loading="lazy" draggable={false} className="card-primary absolute inset-0 h-full w-full object-cover" />
        <img src={product.hoverImage} alt={alt(product.hoverImage, `${product.name} lifestyle`)} loading="lazy" draggable={false} className="card-alternate absolute inset-0 h-full w-full object-cover" />
        <Link to="/shop/$slug" params={{ slug: product.slug }} aria-label={`Shop ${product.name}`} className="card-photo-link absolute inset-0 z-[1]" />
        {product.badge && <CardSticker text={product.badge} />}
        <div className="card-dots absolute inset-x-0 bottom-2 z-10 flex justify-center gap-1" aria-label="Product images">
          {[false, true].map((value, i) => (
            <Button variant="outline" key={i} type="button" aria-label={`Show ${product.name} image ${i + 1}`} aria-pressed={alternate === value} onClick={(e) => { e.stopPropagation(); setAlternate(value); }} className="grid h-7 w-7 place-items-center border-0 p-0">
              <span className={cn("h-2 w-2 rounded-full bg-background shadow", alternate !== value && "opacity-50")} />
            </Button>
          ))}
        </div>
      </div>
      <div className="card-body relative pt-4">
        <div className="card-default">
          <h3 className="text-2xl uppercase leading-[1.05] md:text-[1.75rem]">
            <Link to="/shop/$slug" params={{ slug: product.slug }} className="card-link after:absolute after:inset-0 after:z-[1] after:rounded-[22px] focus-visible:outline-none">{product.name}</Link>
          </h3>
          <p className="card-description mt-3 font-light">{product.short}</p>
        </div>
        <div className="card-hover absolute inset-0 flex flex-col items-center justify-center gap-2.5 pt-4" aria-hidden>
          <span className="inline-flex h-[54px] w-full items-center justify-center card-action font-display text-sm uppercase tracking-normal">{cardCopy.shopNow}</span>
          <span className="card-sub text-xs font-semibold uppercase tracking-normal underline underline-offset-4">
            {product.category === "merch" ? cardCopy.merchHint : cardCopy.ciderHint}
          </span>
        </div>
      </div>
    </article>
  );
}
