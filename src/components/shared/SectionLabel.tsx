/** Navy rectangle section label with yellow display text, optionally tilted. */
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionLabel({ children, tilted = false, className }: { children: ReactNode; tilted?: boolean; className?: string }) {
  return <h2 className={cn("section-label inline-block bg-navy px-5 py-4 font-display text-2xl uppercase text-yellow md:px-10 md:text-4xl", tilted && "-rotate-6", className)}>{children}</h2>;
}
