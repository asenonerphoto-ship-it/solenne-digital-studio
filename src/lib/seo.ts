/** Per-page head metadata: title, description, social tags, share image, og:url and canonical. */
import { SITE_URL } from "@/config/site";
import { img } from "@/lib/images";

export { SITE_URL };

/** Share image used by pages that do not pass their own. */
export const DEFAULT_SHARE_IMAGE = img["hero-hat-can-sky"];

type PageHead = {
  path: string;
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  image?: string;
  type?: "website" | "product" | "article";
};

/** Site-relative image paths (CDN assets) become absolute so social crawlers can fetch them. */
export const absoluteUrl = (src: string) => (src.startsWith("https://") ? src : `${SITE_URL}${src.startsWith("/") ? "" : "/"}${src}`);

export function pageHead({ path, title, description, ogTitle = title, ogDescription = description, image = DEFAULT_SHARE_IMAGE, type = "website" }: PageHead) {
  const url = `${SITE_URL}${path === "/" ? "" : path}`;
  const shareImage = absoluteUrl(image);
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: ogTitle },
      { property: "og:description", content: ogDescription },
      { property: "og:type", content: type },
      { property: "og:url", content: url },
      { property: "og:image", content: shareImage },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: ogTitle },
      { name: "twitter:description", content: ogDescription },
      { name: "twitter:image", content: shareImage },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
