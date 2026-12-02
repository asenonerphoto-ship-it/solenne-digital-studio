/** Product overlays: photo lightbox and merch size guide. */
import { X } from "lucide-react";
import { Button } from "@/components/shared";
import type { Product } from "@/data/products";
import { productCopy } from "@/data/pages/product";

export function ProductLightbox({ p, index, onClose }: { p: Product; index: number; onClose: () => void }) {
  return (
    <div className="lightbox-in fixed inset-0 z-50 grid place-items-center bg-navy/95 p-4" role="dialog" aria-modal="true" onClick={onClose}>
      <Button variant="outline" className="absolute right-6 top-6 border-0 p-0 text-white" aria-label={productCopy.close}><X className="h-8 w-8" /></Button>
      <img src={p.images[index]?.src} alt={p.images[index]?.alt ?? ""} className="max-h-[85vh] max-w-full rounded-[var(--radius-card)]" />
    </div>
  );
}

export function SizeGuideDialog({ onClose }: { onClose: () => void }) {
  const t = productCopy.sizeTable;
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-navy/80 p-4" role="dialog" aria-modal="true" aria-label={t.title}>
      <div className="w-full max-w-md rounded-[var(--radius-card)] bg-background p-8 text-navy">
        <div className="flex items-center justify-between"><h2 className="text-3xl">{t.title}</h2><Button variant="outline" className="border-0 p-0" onClick={onClose} aria-label={productCopy.close}><X /></Button></div>
        <table className="mt-6 w-full text-left">
          <thead><tr className="border-b">{t.head.map((h, i) => <th key={h} className={i === 0 ? "py-2" : undefined}>{h}</th>)}</tr></thead>
          <tbody>{t.rows.map((r) => <tr key={r[0]} className="border-b"><td className="py-2 font-semibold">{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td></tr>)}</tbody>
        </table>
        <p className="mt-4 text-xs">{t.note}</p>
      </div>
    </div>
  );
}
