/** Full-bleed photo band with a slanted top edge and optional overlay content and doodles. */
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Doodles, type DoodlePlacement } from "@/components/doodles/Doodles";

export function PhotoBand({ src, alt, className, children, doodles }: { src: string; alt: string; className?: string; children?: ReactNode; doodles?: readonly DoodlePlacement[] }) {
  return (
    <section className={cn("photo-band film-photo relative overflow-hidden slant-top", className)}>
      <img src={src} alt={alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      {children}
      {doodles && <Doodles items={doodles} />}
    </section>
  );
}
