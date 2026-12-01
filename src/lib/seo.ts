/** Per-page head metadata: title, description, social tags, og:url and canonical. */
export const SITE_URL = "https://solenne-digital-studio.lovable.app";

type PageHead = {
  path: string;
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  image?: string;
  type?: "website" | "product" | "article";
};

export function pageHead({ path, title, description, ogTitle = title, ogDescription = description, image, type = "website" }: PageHead) {
  const url = `${SITE_URL}${path === "/" ? "" : path}`;
  const shareImage = image?.startsWith("https://") ? [{ property: "og:image", content: image }, { name: "twitter:image", content: image }] : [];
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: ogTitle },
      { property: "og:description", content: ogDescription },
      { property: "og:type", content: type },
      { property: "og:url", content: url },
      { name: "twitter:card", content: "summary_large_image" },
      ...shareImage,
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
