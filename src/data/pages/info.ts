/** Copy and SEO for the simple text pages: FAQ, contact, press, shipping and legal pages. */
export type InfoBlock =
  | { text: string }
  | { note: string }
  | { lines: readonly string[] }
  | { link: { href: string; label: string } };

export type InfoPageData = { path: string; title: string; description: string; blocks: readonly InfoBlock[] };

export const faqPage = { path: "/faq", title: "FAQ", description: "Answers to common questions about Solenne hard cider." };

export const faqs = [
  { q: "What is hard cider?", a: "Hard cider is fermented apple juice — naturally sparkling, fruity and lightly alcoholic. Solenne is 5.1% ABV." },
  { q: "Where are your apples from?", a: "Our apples come from South Tyrol's growing region in northern Italy." },
  { q: "Is Solenne gluten-free?", a: "Cider is naturally made without grains. Final gluten-free certification is to be confirmed." },
  { q: "How should I serve it?", a: "Cold. Straight from the can or over ice with a slice of lime or peach." },
  { q: "Where do you ship?", a: "We currently ship within Italy. More countries coming soon." },
  { q: "Do I need to be 18?", a: "Yes. You must be of legal drinking age (18+) to buy and enjoy Solenne." },
];

export const contactPage = {
  path: "/contact",
  title: "Contact",
  description: "Get in touch with the Solenne team.",
  intro: "Questions, store finder, gifts or just saying ciao — drop us a line.",
  submit: "Send message",
  consent: "I agree that Solenne may reply to my message.",
  success: "Thanks! We will get back to you soon.",
  fields: [
    { name: "name", label: "Name", required: true },
    { name: "email", label: "Email", type: "email", required: true },
    { name: "message", label: "Message", as: "textarea", required: true },
  ],
} as const;

export const pressPage: InfoPageData = {
  path: "/press",
  title: "Press",
  description: "Press resources and media contact for Solenne.",
  blocks: [
    { text: "Writing about Solenne? We would love to hear from you. Download our press kit or reach out to the team." },
    { link: { href: "/downloads/solenne-press-kit-placeholder.pdf", label: "Download press kit (placeholder)" } },
    { text: "Press contact: press@solenne.example (placeholder)" },
  ],
};

export const shippingPage: InfoPageData = {
  path: "/shipping",
  title: "Shipping & Returns",
  description: "Shipping and returns information for Solenne orders.",
  blocks: [
    { text: "We currently ship within Italy. Orders leave our warehouse within 1–3 business days. Free shipping over €60." },
    { text: "Merch can be returned unworn within 30 days. For hygiene and safety reasons, opened cider cannot be returned." },
    { note: "PLACEHOLDER — shipping terms to be confirmed." },
  ],
};

export const imprintPage: InfoPageData = {
  path: "/imprint",
  title: "Imprint",
  description: "Legal information about Solenne.",
  blocks: [
    { lines: ["Solenne S.r.l. (PLACEHOLDER)", "Address, South Tyrol, Italy", "VAT ID: to be added"] },
    { note: "Legal details to be confirmed." },
  ],
};

export const privacyPage: InfoPageData = {
  path: "/privacy",
  title: "Privacy Policy",
  description: "How Solenne handles your personal data.",
  blocks: [
    { text: "We only collect the data you give us through our forms (newsletter, crew applications, wholesale inquiries) and use it to respond to you. We never sell your data." },
    { note: "PLACEHOLDER — full privacy policy to be provided by legal counsel." },
  ],
};

export const termsPage: InfoPageData = {
  path: "/terms",
  title: "Terms & Conditions",
  description: "Terms and conditions for using the Solenne website and shop.",
  blocks: [
    { text: "You must be 18 or older to purchase Solenne. Please enjoy responsibly." },
    { note: "PLACEHOLDER — full terms to be provided by legal counsel." },
  ],
};
