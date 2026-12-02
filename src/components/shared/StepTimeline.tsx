/** Numbered steps with a wavy connector line that draws in on scroll. */
import { cn } from "@/lib/utils";
import { observeOnce } from "@/hooks/use-motion";

export function StepTimeline({ steps, className }: { steps: readonly { title: string; text: string }[]; className?: string }) {
  return (
    <ol className={cn("relative grid gap-10 md:grid-cols-[repeat(var(--n),minmax(0,1fr))] md:gap-6", className)} style={{ ["--n" as string]: steps.length }}>
      <svg data-m-skip ref={(el) => { if (el) observeOnce(el); }} className="line-draw pointer-events-none absolute left-0 right-0 top-7 hidden h-6 w-full md:block" viewBox="0 0 1000 24" preserveAspectRatio="none" aria-hidden>
        <path d="M0 12 Q62 0 125 12 T250 12 T375 12 T500 12 T625 12 T750 12 T875 12 T1000 12" className="fill-none stroke-current opacity-40" strokeWidth="3" pathLength={1} />
      </svg>
      {steps.map((s, i) => (
        <li key={s.title} className="relative flex gap-5 md:flex-col md:gap-0">
          <span className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-full bg-navy font-display text-xl font-bold text-cream">{i + 1}</span>
          <div className="md:mt-6">
            <h3 className="text-xl md:text-2xl">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed md:text-base">{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
