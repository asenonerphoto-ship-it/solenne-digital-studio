/** Headline with a word-by-word slide-up reveal. Use "|" in text for line breaks. */
import { Fragment, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { observeOnce } from "@/hooks/use-motion";

export function Words({ text, as: Tag = "h2", className }: { text: string; as?: "h1" | "h2"; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => (ref.current ? observeOnce(ref.current) : undefined), []);
  let n = 0;
  return (
    <Tag ref={ref} data-m-skip className={cn("words", className)} aria-label={text.replace(/\|/g, " ")}>
      {text.split("|").map((line, li) => (
        <Fragment key={li}>
          {li > 0 && <br />}
          {line.trim().split(" ").map((w, wi) => (
            <Fragment key={wi}>
              {wi > 0 && " "}
              <span className="w" aria-hidden><span style={{ ["--i" as string]: n++ }}>{w}</span></span>
            </Fragment>
          ))}
        </Fragment>
      ))}
    </Tag>
  );
}
