import { describe, expect, it } from "vitest";
import { SITE_URL, pageHead } from "@/lib/seo";

describe("pageHead", () => {
  it("points canonical and og:url at the page's own URL", () => {
    const head = pageHead({ path: "/contact", title: "Contact — Solenne", description: "Get in touch." });
    expect(head.links).toEqual([{ rel: "canonical", href: `${SITE_URL}/contact` }]);
    expect(head.meta).toContainEqual({ property: "og:url", content: `${SITE_URL}/contact` });
    expect(head.meta).toContainEqual({ title: "Contact — Solenne" });
  });
});
