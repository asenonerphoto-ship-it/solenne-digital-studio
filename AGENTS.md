<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Site content (products, steps, FAQs) lives in src/data/*; pages read from there so copy is easy to edit.
- Forms submit through src/lib/forms.ts `submitForm` stub; swap it for a backend call when one is connected.
- Shared page chrome lives in src/components/layout (SiteHeader, MainNav, MobileMenu, SiteFooter, NewsletterForm, AgeGate, Logo); page building blocks stay in src/components/site; menu and footer links come from src/data/navigation.ts so navigation is edited in one place.
- Every route builds its head() with pageHead (src/lib/seo.ts) so each page has its own title, description, og:url and canonical.
- Styles: src/styles.css only holds the Tailwind bridge (@theme, @utility) and imports plain CSS from src/styles/ (tokens, base, components, motion, layout, retro); new layout styling goes in semantic classes there, not utility strings. Import order matters: layout and retro override motion.
- No unused UI kit: shadcn components were removed; add only what a page actually uses.

- External Shopify embeds use a browser-only SDK provider with one shared Shopify cart; product selections come from src/config/shopify.ts so placeholders never make store requests.
- Reusable product cards read primary and alternate imagery from the product catalog; touch state and desktop hover remain local presentation only.
- Motion: timing/easing tokens and all animation CSS live in the Motion layer section of src/styles.css; scroll reveals are auto-assigned per route by useAutoReveal (src/lib/motion.tsx) via data-m attributes, so new page content animates without extra wiring (opt out with data-m-skip).
- The shared RouteContent wrapper manages per-route scroll reveals without page-entry animations or navigation overlays, keeping navigation immediate and other motion independent.

- Retro lifestyle photo slots are centralized by their supplied hyphenated names in src/lib/images.ts so replacements require only one path change.
- Doodles are independently replaceable SVG components, placed through per-section data in src/data/doodles.ts to keep art positioning editable.
- Shared retro photo bands, tilted frames and section labels live in the site Retro module; product-card color comes from category, never flavor.
- Our Story uses page-scoped split and mosaic classes in the global stylesheet so its photo grid can change without altering shared photo layouts.
- Repeated lifestyle photo grids use the shared photo-grid class for consistent square, center-cropped tiles; dedicated hero and product gallery frames retain their own proportions.
