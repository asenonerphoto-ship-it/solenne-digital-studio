/** Simple text page layout (FAQ, contact, legal), its block renderer and head() helper. */
import { Fragment, type ReactNode } from "react";
import { pageHead } from "@/lib/seo";
import type { InfoBlock, InfoPageData } from "@/data/pages/info";

export function InfoPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <section className="slant-bottom bg-yellow px-5 py-16 text-navy md:px-10 md:py-24">
        <h1 className="display-lg mx-auto max-w-4xl">{title}</h1>
      </section>
      <section className="mx-auto max-w-4xl space-y-5 px-5 py-16 text-lg leading-relaxed md:py-24">{children}</section>
    </>
  );
}

function Block({ block }: { block: InfoBlock }) {
  if ("note" in block) return <p className="text-sm opacity-70">{block.note}</p>;
  if ("lines" in block) return <p>{block.lines.map((l, i) => <Fragment key={l}>{i > 0 && <br />}{l}</Fragment>)}</p>;
  if ("link" in block) return <p><a className="underline" href={block.link.href} download>{block.link.label}</a></p>;
  return <p>{block.text}</p>;
}

/** Renders a text page straight from its data entry in src/data/pages/info.ts. */
export function InfoPageFromData({ page }: { page: InfoPageData }) {
  return <InfoPage title={page.title}>{page.blocks.map((b, i) => <Block key={i} block={b} />)}</InfoPage>;
}

export const infoHead = (page: { path: string; title: string; description: string }) => () =>
  pageHead({ path: page.path, title: `${page.title} — Solenne`, description: page.description });
