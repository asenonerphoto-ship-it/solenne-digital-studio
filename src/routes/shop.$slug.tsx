/** Product page (/shop/$slug): overview with Buy Button, details band and related products. */
import { createFileRoute, notFound } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { getProduct } from "@/data/products";
import { productCopy } from "@/data/pages/product";
import { Doodles } from "@/components/doodles/Doodles";
import { doodlePlacements } from "@/data/doodles";
import { ProductOverview } from "@/components/sections/product/ProductOverview";
import { CiderDetails } from "@/components/sections/product/CiderDetails";
import { MerchDetails } from "@/components/sections/product/MerchDetails";
import { RelatedProducts } from "@/components/sections/product/RelatedProducts";

export const Route = createFileRoute("/shop/$slug")({
  staticData: { sitemap: true },
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { slug: product.slug };
  },
  head: ({ loaderData }) => {
    const p = loaderData ? getProduct(loaderData.slug) : undefined;
    if (!p) return { meta: [{ title: productCopy.notFoundTitle }, { name: "robots", content: "noindex" }] };
    return pageHead({ path: `/shop/${p.slug}`, title: `${p.name} — Solenne`, description: p.description, ogDescription: p.short, image: p.images[0].src, type: "product" });
  },
  component: ProductPage,
});

function ProductPage() {
  const { slug } = Route.useLoaderData();
  const p = getProduct(slug);
  if (!p) throw notFound();
  return (
    <div key={p.slug}>
      <ProductOverview key={p.slug} p={p} />
      <div className="product-info-band relative overflow-hidden">
        <Doodles items={doodlePlacements.product} />
        {p.category === "cider" ? <CiderDetails p={p} /> : <MerchDetails p={p} />}
      </div>
      <RelatedProducts p={p} />
    </div>
  );
}
