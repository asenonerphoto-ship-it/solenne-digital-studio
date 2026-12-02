/** Full-bleed hero photo with Ken Burns zoom, optional big headline, tilted label and doodles. */
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { usePauseOffscreen } from "@/hooks/use-motion";
import { Doodles, type DoodlePlacement } from "@/components/doodles/Doodles";
import { Words } from "./Words";

export function PhotoHero({ src, alt, title, label, children, className, doodles }: { src: string; alt: string; title?: string; label?: string; children?: ReactNode; className?: string; doodles?: readonly DoodlePlacement[] }) {
  const ref = useRef<HTMLElement>(null);
  usePauseOffscreen(ref);
  return (
    <section ref={ref} className={cn("photo-hero film-photo relative overflow-hidden", className)} data-m-skip>
      <img src={src} alt={alt} className="ken-burns absolute inset-0 h-full w-full object-cover" />
      {doodles && <Doodles items={doodles} />}
      <div className="hero-content relative z-10 flex h-full flex-col items-end justify-end px-5 py-12 text-right md:px-10 md:py-16">
        {title && <Words as="h1" className="hero-title text-yellow" text={title} />}
        {label && <span className="mt-5 inline-block -rotate-6 bg-yellow px-6 py-3 font-display text-3xl uppercase text-navy md:text-5xl">{label}</span>}
        {children}
      </div>
    </section>
  );
}
