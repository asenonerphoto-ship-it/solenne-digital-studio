/** Our Story page copy, photos and SEO. */
import { img } from "@/lib/images";

export const storySeo = {
  title: "Our Story — Solenne Hard Cider",
  description: "Two friends, a trip to Osaka and the apple valleys of South Tyrol. The story behind Solenne.",
  ogTitle: "Our Story — Solenne",
  ogDescription: "From Osaka to South Tyrol: how Solenne began.",
  image: img["peach-tray-cans"],
};

export const storyCopy = {
  hero: { src: img["peach-tray-cans"], alt: "Peach cans with fruit and straws", label: "Our Story", title: "Our Story" },
  founders: {
    label: "The founders",
    paragraphs: [
      "Solenne started with two friends, one kitchen table and a simple feeling: Italy makes the best food and wine in the world — so why didn't we have a cider that felt the same?",
      "We grew up between orchards and mountains, skiing in winter and chasing festivals in summer. We wanted a drink that fit that life: light, crisp, a little bit retro and always good company.",
      "So we made one. With apples from home, a can we're proud to hold, and a name that sounds like the sun.",
    ],
    quote: "Life is good. Our cider should taste like it.",
    quoteSource: "The Solenne founders",
    src: img.founders,
    alt: "The two Solenne founders smiling",
  },
  travel: {
    label: "Travel stories",
    text: "In Osaka we found vending machines and corner shops full of colorful canned drinks — playful, crisp, made for the moment. We came home to South Tyrol, one of Europe's great apple valleys, and thought: this is where that idea belongs.",
    src: img["travel-can-tattoo"],
    alt: "A Solenne can held in a hand with gold rings",
  },
  italian: {
    label: "Italian cider",
    text: "So we made one. With apples from home, a can we're proud to hold, and a name that sounds like the sun.",
    src: img["snow-deckchair-toast"],
    alt: "A Solenne toast in a deckchair in the snow",
  },
  timelineTitle: "How we got here",
  timeline: [
    { title: "The idea", text: "A trip to Osaka. Vending machines full of colorful cans. One question: why not cider?" },
    { title: "Finding the apples", text: "Back home in South Tyrol, we walked the orchards and met the growers." },
    { title: "First recipe", text: "Dozens of batches, one kitchen, too many tasting nights. Then: the one." },
    { title: "First can", text: "Waves, stripes, a script logo. Life is good — printed on aluminium." },
    { title: "Launch", text: "From the valley to the Dolomites, bars and festivals. Hello, Solenne." },
  ],
  values: [
    { icon: "mountain", title: "Made in Italy", text: "Apples from South Tyrol, made close to home." },
    { icon: "sparkles", title: "Quality you can taste", text: "Real fruit, slow fermentation, no shortcuts." },
    { icon: "sun", title: "Life is good!", text: "Made for friends, mountains and long evenings." },
  ],
  moments: [
    { src: img["apple-mirror-blossoms"], alt: "Friend checking her look in a mirror among apple blossoms with a Solenne can" },
    { src: img["yellow-cap-apple-laugh"], alt: "Laughing friend in a yellow cap holding Crispy Apple" },
    { src: img["white-tee-bar-snack"], alt: "Solenne crew tee at a bar with snacks and cider" },
    { src: img["sunny-road-trip"], alt: "Sunny road trip with Solenne cans" },
    { src: img["alpine-picnic"], alt: "Alpine picnic with Solenne cider" },
    { src: img["mountain-friends"], alt: "Friends sharing Solenne in the mountains" },
  ],
  collectionTitle: "Our collection",
  band: { src: img["ski-barrel-cans"], alt: "Solenne cans at an alpine ski bar" },
  join: { title: "Join the crew", cta: "Become part of it" },
} as const;
