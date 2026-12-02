/** Home "Say ciao! to Solenne" yellow block with tilted photo and story link. */
import { Link } from "@tanstack/react-router";
import { Reveal, TiltPhoto, Words, btnClass } from "@/components/shared";
import { Doodles } from "@/components/doodles/Doodles";
import { homeCopy } from "@/data/pages/home";
import { doodlePlacements } from "@/data/doodles";

export function HomeHello() {
  const { hello } = homeCopy;
  return (
    <section className="slant-bottom relative bg-yellow text-navy">
      <div className="mx-auto grid max-w-[1600px] items-center gap-10 px-5 py-16 md:grid-cols-2 md:px-10 md:py-24">
        <Reveal className="px-5 md:px-14"><TiltPhoto src={hello.src} alt={hello.alt} /></Reveal>
        <Reveal className="flex flex-col items-end text-right" delay={150}>
          <Words className="display-xl text-white" text={hello.title} />
          <p className="mt-8 max-w-md text-lg uppercase">{hello.text}</p>
          <p className="mt-4 max-w-md font-display uppercase">{hello.bold}</p>
          <Link to="/our-story" className={btnClass("navy", "mt-8")}>{hello.cta}</Link>
        </Reveal>
      </div>
      <Doodles items={doodlePlacements.homeHello} />
    </section>
  );
}
