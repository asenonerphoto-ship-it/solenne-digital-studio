/** Navy card with an optional round icon, title and text (benefits, values). */
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function FeatureCard({ icon, title, text, className }: { icon?: ReactNode; title: string; text: string; className?: string }) {
  return (
    <div className={cn("rounded-lg bg-navy p-7 text-yellow transition-transform duration-300 hover:-translate-y-1", className)}>
      {icon && <div className="mb-5 grid h-14 w-14 place-items-center rounded-full bg-yellow text-navy">{icon}</div>}
      <h3 className="text-2xl">{title}</h3>
      <p className="mt-3 leading-relaxed">{text}</p>
    </div>
  );
}
