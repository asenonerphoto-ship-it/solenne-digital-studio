/** Navy marquee strip: slows on hover, nudged by scroll speed, paused offscreen. */
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { prefersReducedMotion, usePauseOffscreen } from "@/hooks/use-motion";
import { marqueeCopy } from "@/data/site";

export function Marquee({ text = marqueeCopy.text, className }: { text?: string; className?: string }) {
  const row = Array.from({ length: 8 }, () => text).join("");
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  usePauseOffscreen(wrap);
  useEffect(() => {
    const el = track.current;
    if (!el || prefersReducedMotion()) return;
    const anim = el.getAnimations()[0];
    if (!anim) return;
    let hover = false, boost = 0, lastY = window.scrollY, raf = 0, rate = 1;
    const tick = () => {
      boost *= 0.92;
      const target = (hover ? 0.35 : 1) + boost;
      rate += (target - rate) * 0.08;
      anim.playbackRate = rate;
      raf = Math.abs(target - rate) > 0.01 || boost > 0.01 ? requestAnimationFrame(tick) : 0;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const onScroll = () => { const y = window.scrollY; boost = Math.min(2, boost + Math.abs(y - lastY) / 300); lastY = y; kick(); };
    const enter = () => { hover = true; kick(); };
    const leave = () => { hover = false; kick(); };
    const w = wrap.current;
    w?.addEventListener("pointerenter", enter);
    w?.addEventListener("pointerleave", leave);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { cancelAnimationFrame(raf); w?.removeEventListener("pointerenter", enter); w?.removeEventListener("pointerleave", leave); window.removeEventListener("scroll", onScroll); };
  }, []);
  return (
    <div ref={wrap} data-m-skip className={cn("overflow-hidden bg-navy py-4 text-yellow", className)} aria-label={marqueeCopy.label}>
      <div ref={track} className="flex w-max animate-marquee whitespace-nowrap font-display text-lg font-semibold tracking-normal md:text-2xl" aria-hidden>
        <span className="pr-2">{row}</span>
        <span className="pr-2">{row}</span>
      </div>
    </div>
  );
}
