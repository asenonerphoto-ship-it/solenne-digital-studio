/** Our Story closing photo band and "Join the crew" call to action. */
import { Link } from "@tanstack/react-router";
import { PhotoBand, btnClass } from "@/components/shared";
import { Doodles } from "@/components/doodles/Doodles";
import { storyCopy } from "@/data/pages/our-story";
import { doodlePlacements } from "@/data/doodles";

export function StoryJoin() {
  const { band, join } = storyCopy;
  return (
    <>
      <PhotoBand src={band.src} alt={band.alt} />
      <section className="slant-top relative bg-navy px-5 py-20 text-center text-yellow">
        <h2 className="display-lg">{join.title}</h2>
        <Link to="/crew" className={btnClass("yellow", "mt-8")}>{join.cta}</Link>
        <Doodles items={doodlePlacements.storyJoin} />
      </section>
    </>
  );
}
