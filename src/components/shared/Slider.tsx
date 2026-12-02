/** Product slider: native scroll snap, mouse drag with momentum and mobile previous/next arrows. */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { prefersReducedMotion } from "@/hooks/use-motion";
import { Button } from "./Button";

export function Slider({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [canGoBack, setCanGoBack] = useState(false);
  const [canGoForward, setCanGoForward] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const updateArrows = () => {
      setCanGoBack(el.scrollLeft > 4);
      setCanGoForward(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
    };
    updateArrows();
    el.addEventListener("scroll", updateArrows, { passive: true });
    window.addEventListener("resize", updateArrows);
    return () => { el.removeEventListener("scroll", updateArrows); window.removeEventListener("resize", updateArrows); };
  }, []);
  const move = (direction: -1 | 1) => {
    const el = ref.current;
    const slide = el?.firstElementChild as HTMLElement | null;
    if (!el || !slide) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    el.scrollBy({ left: direction * (slide.offsetWidth + gap), behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let startX = 0, startScroll = 0, lastX = 0, lastT = 0, v = 0, down = false, moved = false, raf = 0;
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      cancelAnimationFrame(raf);
      down = true; moved = false; startX = lastX = e.clientX; startScroll = el.scrollLeft; lastT = performance.now(); v = 0;
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (!moved && Math.abs(dx) > 6) { moved = true; el.dataset["dragging"] = "true"; }
      if (!moved) return;
      const now = performance.now();
      v = (e.clientX - lastX) / Math.max(1, now - lastT);
      lastX = e.clientX; lastT = now;
      el.scrollLeft = startScroll - dx;
    };
    const onUp = () => {
      if (!down) return;
      down = false;
      if (!moved) return;
      let vel = v * 16;
      const glide = () => {
        el.scrollLeft -= vel; vel *= 0.92;
        if (Math.abs(vel) > 0.5 && !prefersReducedMotion()) raf = requestAnimationFrame(glide);
        else el.dataset["dragging"] = "false";
      };
      glide();
    };
    const blockClick = (e: MouseEvent) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } };
    el.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    el.addEventListener("click", blockClick, true);
    el.addEventListener("dragstart", (e) => e.preventDefault());
    return () => { cancelAnimationFrame(raf); el.removeEventListener("pointerdown", onDown); window.removeEventListener("pointermove", onMove); window.removeEventListener("pointerup", onUp); el.removeEventListener("click", blockClick, true); };
  }, []);
  return (
    <div>
      <div ref={ref} className="slider-fade no-scrollbar -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-6 md:-mx-10 md:gap-8 md:px-10">
        {children}
      </div>
      <div className="flex justify-center gap-3 pb-2 md:hidden" aria-label="Browse products">
        <Button variant="outline" type="button" aria-label="Previous product" disabled={!canGoBack} onClick={() => move(-1)} className="h-12 w-12 border-2 p-0">
          <ArrowLeft className="h-6 w-6" aria-hidden />
        </Button>
        <Button variant="outline" type="button" aria-label="Next product" disabled={!canGoForward} onClick={() => move(1)} className="h-12 w-12 border-2 p-0">
          <ArrowRight className="h-6 w-6" aria-hidden />
        </Button>
      </div>
    </div>
  );
}
export const slideClass = "w-full shrink-0 snap-center sm:w-[46%] sm:snap-start lg:w-[31%]";

