/** Photo rotated about -6deg with a navy offset frame behind it. */
import { cn } from "@/lib/utils";

export function TiltPhoto({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return (
    <div className={cn("tilt-photo film-photo relative -rotate-6", className)}>
      <img src={src} alt={alt} loading="lazy" className="relative z-[1] aspect-[4/5] w-full object-cover" />
    </div>
  );
}
