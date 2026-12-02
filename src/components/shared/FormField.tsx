/** Labelled input, textarea or select with an inline error message. */
import type { InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import { formCopy } from "@/data/site";

export function FormField({ label, error, id, as, options, className, ...p }: InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string | undefined; id: string; as?: "textarea" | "select" | undefined; options?: readonly string[] | undefined }) {
  const fieldCls = "mt-2 w-full rounded-2xl border-2 border-current/30 bg-transparent px-4 py-3 text-base placeholder:opacity-50 focus:border-current focus:outline-none";
  return (
    <div className={className}>
      <label htmlFor={id} className="eyebrow">{label}</label>
      {as === "textarea" ? (
        <textarea id={id} name={p.name} rows={4} className={fieldCls} placeholder={p.placeholder} aria-invalid={!!error} />
      ) : as === "select" ? (
        <select id={id} name={p.name} className={cn(fieldCls, "[&>option]:text-navy")} aria-invalid={!!error} defaultValue="">
          <option value="" disabled>{formCopy.choose}</option>
          {options?.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      ) : (
        <input id={id} className={fieldCls} aria-invalid={!!error} {...p} />
      )}
      {error && <p className="mt-1.5 text-sm font-semibold text-destructive" role="alert">{error}</p>}
    </div>
  );
}
