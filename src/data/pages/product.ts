/** Product page copy shared by every product (labels, facts, nutrition, size guide, lifestyle photos). */
import { img } from "@/lib/images";

export const productCopy = {
  eyebrow: { cider: "Original Hard Cider · 330 ml · 5.1%", merch: "Solenne Merch" },
  tabs: [
    { slug: "crispy-apple", label: "Single Flavors", pack: "single" },
    { slug: "mixed-pack", label: "Variety Packs", pack: "variety" },
  ],
  singleFlavors: ["crispy-apple", "white-peach"],
  size: "Size",
  sizeGuide: "Size guide",
  packSize: "Pack size",
  packLabel: (n: number) => `${n} cans`,
  bestValue: "Best value",
  findInStore: "Find me in store",
  sendGift: "Send as a gift",
  sustainability: { cider: "Infinitely recyclable aluminium cans. Apples sourced in South Tyrol.", merch: "Made to last. Shipped plastic-free." },
  priceNote: "Prices are placeholders, to be confirmed.",
  enlarge: (name: string, n: number) => `Enlarge ${name} photo ${n}`,
  close: "Close",
  related: "You might also like",
  notFoundTitle: "Product not found — Solenne",
  about: { title: "About this cider", suffix: " Lightly sparkling, never syrupy, made to be shared." },
  taste: { sweet: "Sweet", refreshing: "Refreshing", sparkling: "Sparkling" },
  facts: ["5.1% ABV", "330 ml", "Made in South Tyrol", "Gluten-free *"],
  factsNote: "* To be confirmed.",
  serveTitle: "Serve it like this",
  ingredients: { q: "Ingredients", a: "Fermented apple juice from South Tyrol, natural flavors, carbon dioxide. (PLACEHOLDER — to be confirmed)" },
  nutrition: {
    q: "Nutrition facts",
    rows: [["Energy", "~45 kcal / 100 ml"], ["Carbohydrates", "~4 g"], ["of which sugars", "~3.5 g"], ["Protein", "0 g"], ["Fat", "0 g"]],
    note: "PLACEHOLDER values — to be confirmed.",
  },
  allergens: { q: "Allergens", a: "May contain sulphites. (PLACEHOLDER — to be confirmed)" },
  lifestyle: [
    { src: img["apple-telephone-yellow"], alt: "Crispy Apple can next to a retro yellow telephone" },
    { src: img["apple-can-snow-splash"], alt: "Solenne can splashing in fresh snow" },
    { src: img.pool, alt: "Solenne can by the pool" },
    { src: img["can-sky-toast"], alt: "Friends toasting Solenne cans against a blue sky" },
  ],
  merch: { material: "Material", care: "Care", shipping: { q: "Shipping & returns", a: "Free shipping in Italy over €60. Returns within 30 days, unworn and with tags. (PLACEHOLDER — to be confirmed)" } },
  sizeTable: {
    title: "Size guide",
    head: ["Size", "Chest (cm)", "Length (cm)"],
    rows: [["S", "104", "68"], ["M", "110", "70"], ["L", "116", "72"], ["XL", "122", "74"]],
    note: "PLACEHOLDER measurements — to be confirmed.",
  },
} as const;
