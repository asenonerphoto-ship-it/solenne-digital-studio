/** Home page (/): hero, intro, cider collection, "What is Solenne?" and merch. */
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { homeSeo } from "@/data/pages/home";
import { Marquee } from "@/components/layout/Marquee";
import { HomeHero } from "@/components/sections/home/HomeHero";
import { HomeHello } from "@/components/sections/home/HomeHello";
import { HomeCollection } from "@/components/sections/home/HomeCollection";
import { HomeWhatIs } from "@/components/sections/home/HomeWhatIs";
import { HomeMerch } from "@/components/sections/home/HomeMerch";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => pageHead({ path: "/", ...homeSeo }),
  component: Home,
});

function Home() {
  return (
    <>
      <HomeHero />
      <Marquee />
      <HomeHello />
      <HomeCollection />
      <HomeWhatIs />
      <HomeMerch />
    </>
  );
}
