/** Native details/summary accordion used for FAQs and product details. */
import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export function Accordion({ items, className }: { items: readonly { q: string; a: ReactNode }[]; className?: string }) {
  return (
    <div className={cn("divide-y divide-current/20 border-y border-current/20", className)}>
      {items.map((it) => (
        <details key={it.q} className="group py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold uppercase md:text-xl [&::-webkit-details-marker]:hidden">
            {it.q}
            <ChevronDown className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180" />
          </summary>
          <div className="pt-3 leading-relaxed opacity-90">{it.a}</div>
        </details>
      ))}
    </div>
  );
}
