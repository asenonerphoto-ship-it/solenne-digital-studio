/** B2B / wholesale page copy, photos, form fields and SEO. */
import { img } from "@/lib/images";

export const b2bSeo = {
  title: "B2B & Wholesale — Solenne for Bars, Restaurants & Shops",
  description: "Stock Solenne hard cider in your bar, restaurant, hotel or shop. Request samples and wholesale prices.",
  ogTitle: "Solenne Wholesale",
  ogDescription: "Solenne for your bar, restaurant & shop.",
  image: img["cans-ski-bucket"],
};

export const b2bCopy = {
  hero: { src: img["cans-ski-bucket"], alt: "Solenne cans chilling beside the ski slopes", title: "Solenne for your bar, restaurant & shop", cta: "Request wholesale info" },
  whyTitle: "Why Solenne?",
  why: [
    { icon: "sparkles", title: "Stands out", text: "A drink your guests haven't seen before — and will order again." },
    { icon: "trending", title: "Strong margin", text: "Premium positioning with healthy margins for your business." },
    { icon: "snowflake", title: "Easy to store", text: "Cans stack, chill fast and never break." },
    { icon: "megaphone", title: "Great branding", text: "POS material and merch to make your fridge pop." },
  ],
  assortmentTitle: "Assortment",
  assortment: { slugs: ["crispy-apple", "white-peach"], case: "Case: 24 × 330 ml cans", minimum: "Minimum order: 5 cases", note: "PLACEHOLDER — to be confirmed." },
  useCases: [
    { title: "Bars & Clubs", src: img["navy-jacket-night-bar"] },
    { title: "Restaurants", src: img["table-peanuts"] },
    { title: "Hotels & Après-Ski", src: img["fleece-ski"] },
    { title: "Retail", src: img["shop-fridge-jacket"] },
    { title: "Events & Festivals", src: img["cheers-palms"] },
  ],
  processTitle: "The process",
  steps: [
    { title: "Inquiry", text: "Tell us about your venue using the form below." },
    { title: "Samples", text: "We send a tasting box so your team can try both flavors." },
    { title: "Order", text: "Pick your mix, cases and POS material." },
    { title: "Delivery", text: "Delivered cold-ready to your door across Italy." },
  ],
  downloads: [
    { href: "/downloads/solenne-price-list-placeholder.pdf", label: "Price list (PDF)", variant: "navy" },
    { href: "/downloads/solenne-press-kit-placeholder.pdf", label: "Press kit (PDF)", variant: "outline" },
  ],
  inquiry: {
    title: "Let's talk",
    submit: "Send inquiry",
    consent: "I agree that Solenne may contact me about this inquiry.",
    successTitle: "Thanks!",
    successText: "Our team will reach out within 2 business days.",
    fields: [
      { name: "company", label: "Company", required: true },
      { name: "name", label: "Name", required: true },
      { name: "email", label: "Email", type: "email", required: true },
      { name: "phone", label: "Phone", type: "tel" },
      { name: "location", label: "Location", required: true },
      { name: "businessType", label: "Business type", as: "select", options: ["Bar / Club", "Restaurant", "Hotel / Après-Ski", "Retail", "Events / Festivals", "Other"], required: true },
      { name: "flavors", label: "Flavors of interest", as: "select", options: ["Crispy Apple", "White Peach", "Both"] },
      { name: "quantity", label: "Estimated quantity (cases / month)" },
      { name: "message", label: "Message", as: "textarea" },
    ],
  },
} as const;
