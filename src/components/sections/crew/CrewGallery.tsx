/** Crew photo grid with slightly tilted square tiles. */
import { cn } from "@/lib/utils";
import { crewCopy } from "@/data/pages/crew";

export function CrewGallery() {
  return (
    <section className="photo-grid mx-auto grid max-w-[1920px] grid-cols-2 gap-4 px-5 py-16 md:grid-cols-4 md:gap-8 md:px-10">
      {crewCopy.gallery.map((g, i) => (
        <img key={g.src} src={g.src} alt={g.alt} loading="lazy" className={cn("aspect-square w-full rounded-[var(--radius-card)] object-cover shadow-tilt", i % 2 ? "rotate-2" : "-rotate-2")} />
      ))}
    </section>
  );
}
