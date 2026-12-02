/** Root layout: document shell, global head tags, header, footer, age gate and per-route scroll reveals. */
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Outlet, createRootRouteWithContext, useRouterState, HeadContent, Scripts } from "@tanstack/react-router";
import { useEffect, useRef, type ReactNode } from "react";
import { useAutoReveal } from "@/hooks/use-motion";

import appCss from "../styles.css?url";
import { ShopifyProvider } from "@/lib/shopify";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AgeGate } from "@/components/layout/AgeGate";
import { NotFoundPage } from "@/components/layout/NotFoundPage";
import { ErrorPage } from "@/components/layout/ErrorPage";

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  staticData: { sitemap: false },
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Solenne — Original Hard Cider from South Tyrol" },
      { name: "description", content: "Solenne Original Hard Cider. Crispy Apple and White Peach, 5.1% ABV, made in South Tyrol. Life is good!" },
      { property: "og:site_name", content: "Solenne" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/png", href: "/favicon.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Archivo+Black&family=DM+Serif+Display&family=Josefin+Sans:wght@300;400;600;700&family=Pacifico&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundPage,
  errorComponent: ErrorPage,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <ShopifyProvider>
        <a href="#main" className="skip-link">Skip to content</a>
        <Header />
        <main id="main" className="site-main">
          <RouteContent />
        </main>
        <Footer />
        <AgeGate />
      </ShopifyProvider>
    </QueryClientProvider>
  );
}

/** Route content retains scroll reveals without animating page navigation. */
function RouteContent() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const ref = useRef<HTMLDivElement>(null);
  useAutoReveal(ref, pathname);
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest?.(".btn-fill") as HTMLElement | null;
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointerover", onMove, { passive: true });
    return () => document.removeEventListener("pointerover", onMove);
  }, []);
  return (
    <div key={pathname} ref={ref}>
      <Outlet />
    </div>
  );
}
