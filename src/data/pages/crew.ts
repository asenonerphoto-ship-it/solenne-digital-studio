/** Our Crew page copy, photos, form fields and SEO. */
import { img } from "@/lib/images";

export const crewSeo = {
  title: "Join the Solenne Crew",
  description: "Become a Solenne Seller or Face. Free merch, crew discounts, events and 20% commission.",
  ogTitle: "Join the Solenne Crew",
  ogDescription: "Our community of friends who bring Solenne everywhere.",
  image: img["fleece-bar-cheers"],
};

export const crewCopy = {
  hero: {
    src: img["fleece-bar-cheers"],
    alt: "Solenne crew member in a fleece at a bar",
    title: "The crew",
    text: "The Crew is our community of friends who bring Solenne to bars, parties, mountains and festivals.",
    cta: "Apply now",
  },
  tracks: [
    { eyebrow: "Track 01", title: "Sellers", text: "Sell Solenne to your friends, bars and shops — and earn 20% commission on every order." },
    { eyebrow: "Track 02", title: "Faces", text: "Be part of our look. No posting obligations, just good vibes." },
  ],
  benefitsTitle: "Crew benefits",
  benefits: [
    { icon: "shirt", title: "Free merch", text: "Hats, fleeces and crewnecks for the whole season." },
    { icon: "percent", title: "Crew discounts", text: "Special prices on every order." },
    { icon: "calendar", title: "Events & festivals", text: "Guest lists, après-ski and summer parties." },
    { icon: "rocket", title: "Early access", text: "Taste new flavors before anyone else." },
  ],
  stepsTitle: "How it works",
  steps: [
    { title: "Apply", text: "Fill in the form and tell us who you are." },
    { title: "Meet us", text: "Quick call, good vibes, no pressure." },
    { title: "Join the crew", text: "Get your welcome kit and start sharing Solenne." },
  ],
  gallery: [
    { src: img["snow-orange-beanie-can"], alt: "Crew member in an orange beanie holding a Solenne can in the snow" },
    { src: img["snow-orange-glasses-can"], alt: "Crew member in orange sunglasses with a Solenne can on the slopes" },
    { src: img["white-tee-ski-goggles"], alt: "Crew member in a Solenne tee and ski goggles" },
    { src: img["navy-jacket-snow-balcony"], alt: "Crew member in a navy Solenne jacket on a snowy balcony" },
  ],
  apply: {
    title: "Apply to the crew",
    submit: "Send application",
    consent: "I'm 18+ and agree that Solenne may contact me about my application.",
    successTitle: "Welcome aboard!",
    successText: "Thanks for applying. We'll get back to you within a few days.",
    fields: [
      { name: "name", label: "Name", required: true },
      { name: "email", label: "Email", type: "email", required: true },
      { name: "instagram", label: "Instagram" },
      { name: "city", label: "City", required: true },
      { name: "track", label: "Track", as: "select", options: ["Sellers", "Faces"], required: true, full: true },
      { name: "motivation", label: "Why do you want to join?", as: "textarea", required: true },
    ],
  },
  final: { src: img["snow-mustard-deckchair"], alt: "Solenne crew relaxing in the snow", title: "The crew", label: "Solenne" },
} as const;
