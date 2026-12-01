import { pageHead } from "@/lib/seo";
import type { ReactNode } from "react";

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

export const infoHead = (path: string, title: string, description: string) => () =>
  pageHead({ path, title: `${title} — Solenne`, description });
