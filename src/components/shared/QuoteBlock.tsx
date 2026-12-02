/** Large serif pull quote with a source line. */
import { cn } from "@/lib/utils";

export function QuoteBlock({ quote, source, className }: { quote: string; source: string; className?: string }) {
  return (
    <figure className={cn("mx-auto max-w-3xl text-center", className)}>
      <blockquote className="font-serif text-3xl leading-tight md:text-5xl">“{quote}”</blockquote>
      <figcaption className="eyebrow mt-6 opacity-80">{source}</figcaption>
    </figure>
  );
}
