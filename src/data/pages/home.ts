/** Home page copy, photos and SEO. */
import { img } from "@/lib/images";

export const homeSeo = {
  title: "Solenne — Original Hard Cider. Good vibes only.",
  description: "Italian hard cider from South Tyrol. Crispy Apple and White Peach in 330 ml cans, 5.1% ABV.",
  ogTitle: "Solenne — Original Hard Cider",
  ogDescription: "Italian hard cider from South Tyrol. Life is good!",
  image: img["hero-hat-can-sky"],
};

export const homeCopy = {
  hero: { title: "Good vibes|only", src: img["hero-hat-can-sky"], alt: "Solenne can on a striped towel" },
  hello: {
    title: "Say ciao!|to Solenne",
    text: "We started Solenne with the goal to create a cider that feels and tastes like something Italian made should.",
    bold: "We think we did a pretty good job!",
    cta: "Explore our story",
    src: img["tray-sandwich"],
    alt: "Tattooed hand holding a Solenne can on a blue tray",
  },
  crewBand: { src: img["crew-gear-flatlay-yellow"], alt: "Solenne crew clothing, hats and accessories laid out together" },
  collectionLabel: "Our collection",
  what: {
    title: "What is|Solenne?",
    text: "Apples from South Tyrol, a can inspired by Osaka, and a whole lot of Italian style.",
    src: img["apple-pour-yellow-closeup"],
    alt: "Solenne cider pouring from a can against a yellow background",
  },
  merchLabel: "The merch",
  merchBand: { src: img["merch-folded-stack"], alt: "Stacked Solenne clothing and hats" },
};
