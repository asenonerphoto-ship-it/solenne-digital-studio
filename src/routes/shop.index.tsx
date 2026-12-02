/** Shop overview (/shop): hero plus drinks and merch grids. */
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { shopSeo } from "@/data/pages/shop";
import { ShopHero } from "@/components/sections/shop/ShopHero";
import { ShopCategory } from "@/components/sections/shop/ShopCategory";

export const Route = createFileRoute("/shop/")({
  staticData: { sitemap: true },
  head: () => pageHead({ path: "/shop", ...shopSeo }),
  component: Shop,
});

function Shop() {
  return (
    <>
      <ShopHero />
      <ShopCategory category="cider" />
      <ShopCategory category="merch" />
    </>
  );
}
