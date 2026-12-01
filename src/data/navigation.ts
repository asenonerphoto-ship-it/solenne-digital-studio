/** Site-wide navigation: main menu, footer columns and legal links. */
export const navLinks = [
  { to: "/shop", label: "Shop" },
  { to: "/our-story", label: "Our Story" },
  { to: "/crew", label: "Our Crew" },
  { to: "/b2b", label: "B2B" },
] as const;

export const footerColumns = [
  { title: "Shop", links: [{ to: "/shop", label: "All products" }, { to: "/b2b", label: "Wholesale" }] },
  { title: "Learn", links: [{ to: "/our-story", label: "Our Story" }, { to: "/crew", label: "Crew" }] },
  { title: "Help", links: [{ to: "/faq", label: "FAQ" }, { to: "/contact", label: "Contact" }, { to: "/shipping", label: "Shipping" }] },
  { title: "More", links: [{ to: "/b2b", label: "B2B" }, { to: "/press", label: "Press" }] },
] as const;

export const legalLinks = [
  { to: "/imprint", label: "Imprint" },
  { to: "/privacy", label: "Privacy" },
  { to: "/terms", label: "Terms" },
] as const;
