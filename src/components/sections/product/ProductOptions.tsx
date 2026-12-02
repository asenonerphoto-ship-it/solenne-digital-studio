/** Product option pickers: single/variety tabs, flavor switcher, merch sizes and 12/24 pack tiles. */
import { Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { Button } from "@/components/shared";
import { cn } from "@/lib/utils";
import { getProduct, type Product } from "@/data/products";
import { productCopy } from "@/data/pages/product";
import { PACK_SIZES, type PackSize } from "@/config/shopify";

type Props = { p: Product; packSize: PackSize; onPack: (n: PackSize) => void; size: string; onSize: (s: string) => void; onSizeGuide: () => void };

export function ProductOptions({ p, packSize, onPack, size, onSize, onSizeGuide }: Props) {
  const isCider = p.category === "cider";
  return (
    <>
      {isCider && (
        <div className="mt-8 grid grid-cols-2 gap-3">
          {productCopy.tabs.map((t) => (
            <Link key={t.slug} to="/shop/$slug" params={{ slug: t.slug }} className={cn("rounded-lg border-2 border-navy py-2.5 text-center font-display text-xs uppercase", p.pack === t.pack ? "bg-yellow text-navy" : "")}>{t.label}</Link>
          ))}
        </div>
      )}
      {isCider && p.pack === "single" && (
        <div className="mt-4 flex gap-3">
          {productCopy.singleFlavors.map((s) => {
            const x = getProduct(s);
            if (!x) return null;
            return (
              <Link key={s} to="/shop/$slug" params={{ slug: s }} className={cn("overflow-hidden rounded-xl border-2 text-center text-xs font-semibold", s === p.slug ? "border-navy" : "border-transparent opacity-70")}>
                <img src={x.images[0].src} alt="" className="h-16 w-20 object-cover" />
                <span className="block bg-background py-1 text-navy">{x.name}</span>
              </Link>
            );
          })}
        </div>
      )}
      {p.sizes && p.sizes.length > 1 && (
        <div className="mt-8">
          <div className="flex items-center justify-between">
            <p className="eyebrow">{productCopy.size}</p>
            <Button variant="outline" onClick={onSizeGuide} className="border-0 p-0 text-sm underline">{productCopy.sizeGuide}</Button>
          </div>
          <div className="mt-3 flex gap-2">
            {p.sizes.map((s) => (
              <Button variant="outline" key={s} onClick={() => onSize(s)} aria-pressed={size === s} className={cn("select-pop h-12 w-14 p-0 border-current", size === s && "bg-yellow text-navy border-navy")}>{s}</Button>
            ))}
          </div>
        </div>
      )}
      {isCider && (
        <fieldset className="mt-8">
          <legend className="eyebrow">{productCopy.packSize}</legend>
          <div className="mt-3 grid grid-cols-2 gap-3">
            {PACK_SIZES.map((pack) => (
              <Button key={pack} variant="outline" aria-pressed={packSize === pack} onClick={() => onPack(pack)} className={cn("select-pop relative flex h-24 flex-col gap-1 rounded-2xl border-current/30 px-3 py-4 normal-case tracking-normal", packSize === pack && "border-navy bg-yellow text-navy")}>
                <span className="text-lg font-semibold">{productCopy.packLabel(pack)}</span>
                {pack === 24 && <span className="text-xs font-light">{productCopy.bestValue}</span>}
                {packSize === pack && <Check className="check-draw absolute right-3 top-3 h-4 w-4 opacity-60" aria-hidden />}
              </Button>
            ))}
          </div>
        </fieldset>
      )}
    </>
  );
}
