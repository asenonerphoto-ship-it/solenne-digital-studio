/** Scroll reveal wrapper: fades/slides its children in once when they enter the viewport. */
import { useEffect, useRef, type ReactNode } from "react";
import { observeOnce } from "@/hooks/use-motion";

export function Reveal({ children, className, delay = 0, kind = "up" }: { children: ReactNode; className?: string; delay?: number; kind?: "up" | "pop" }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => (ref.current ? observeOnce(ref.current) : undefined), []);
  return (
    <div ref={ref} data-m={kind} className={className} style={{ ["--m-delay" as string]: `${delay}ms` }}>
      {children}
    </div>
  );
}
