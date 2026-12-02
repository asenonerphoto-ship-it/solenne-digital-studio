/** Shopify Buy Button (JS SDK) for one product variant; shows a disabled "Coming soon" button until configured. */
import { useEffect, useRef, useState } from "react";
import { isShopifyConfigured, isShopifySelectionConfigured } from "@/config/shopify";
import { useShopify, shopifyTheme, type ShopifyComponent, type ShopifyUI } from "@/lib/shopify";
import { Button } from "./Button";

export function ShopifyBuyButton({ productId, variantId, tone = "yellow" }: { productId: string; variantId: string; tone?: "yellow" }) {
  const node = useRef<HTMLDivElement>(null);
  const { getUI } = useShopify();
  const [status, setStatus] = useState<"loading" | "ready" | "unavailable">("loading");
  const configured = isShopifyConfigured() && isShopifySelectionConfigured({ productId, variantId });
  useEffect(() => {
    const mount = node.current;
    if (!configured || !mount) { setStatus("unavailable"); return; }
    let cancelled = false;
    let component: ShopifyComponent | undefined;
    let ui: ShopifyUI | undefined;
    // Keep asynchronous SDK renders isolated from the next pack/size selection.
    const container = document.createElement("div");
    mount.replaceChildren(container);
    const dispose = () => {
      component?.destroy();
      if (ui && component) ui.components.product = ui.components.product.filter((item) => item !== component);
      container.remove();
    };
    setStatus("loading");
    void getUI().then(async (instance) => {
      if (cancelled) return;
      ui = instance;
      const theme = shopifyTheme();
      component = await instance.createComponent("product", {
        id: productId, storefrontVariantId: `gid://shopify/ProductVariant/${variantId}`, node: container,
        options: {
          product: {
            iframe: false,
            contents: { img: false, imgWithCarousel: false, title: false, variantTitle: false, price: false, description: false, options: false, quantity: true, button: false, buttonWithQuantity: true },
            text: { button: "ADD TO CART" },
            buttonDestination: "cart",
            styles: { product: { width: "100%", "max-width": "none", margin: "0" }, button: { "border-radius": "999px", "background-color": theme.yellow, color: theme.navy, "font-family": theme.displayFont } },
          },
        },
      });
      if (cancelled) { dispose(); return; }
      // Do not silently sell the default variant if the configured ID is wrong.
      if (!component || String(component.selectedVariant?.id) !== `gid://shopify/ProductVariant/${variantId}`) { dispose(); setStatus("unavailable"); return; }
      setStatus("ready");
    }).catch(() => { dispose(); if (!cancelled) setStatus("unavailable"); });
    return () => { cancelled = true; dispose(); };
  }, [productId, variantId, tone, configured]);
  return (
    <div className={`shopify-buy-button shopify-buy-button-${tone}`}>
      <div ref={node} hidden={status !== "ready" || !configured} />
      {(status !== "ready" || !configured) && <div className="flex gap-3"><label className="sr-only" htmlFor="purchase-quantity">Quantity</label><input id="purchase-quantity" type="number" min="1" defaultValue="1" className="w-20 rounded-lg border-2 border-navy bg-cream px-3 text-navy" /><Button variant="yellow" className="w-full rounded-full shadow-none" disabled>{configured && status === "loading" ? "Loading…" : "Coming soon"}</Button></div>}
    </div>
  );
}