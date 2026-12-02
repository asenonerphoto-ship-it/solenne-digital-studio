/** Small tilted yellow flag with a scalloped bottom edge, shown on product photos. */
import { cn } from "@/lib/utils";

export function CardSticker({ text, className }: { text: string; className?: string }) {
  return (
    <span className={cn("pointer-events-none absolute right-2.5 top-0 z-20 flex w-[76px] rotate-[3deg] flex-col items-center text-center", className)} aria-hidden>
      <span className="w-full rounded-t-[10px] bg-yellow px-1.5 pb-1 pt-2 font-display text-[11px] font-bold uppercase leading-[1.2] tracking-normal text-navy">
        {text.split(" ").map((w, i) => <span key={i} className="block">{w}</span>)}
      </span>
      <svg viewBox="0 0 80 12" preserveAspectRatio="none" className="-mt-px block h-3 w-full" aria-hidden>
        <path d="M0 0 H80 V4 Q70 12 60 4 T40 4 T20 4 T0 4 Z" className="fill-yellow" />
      </svg>
    </span>
  );
}
