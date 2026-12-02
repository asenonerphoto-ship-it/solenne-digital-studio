/** Shared button styles (btnClass for links styled as buttons) and the Button element. */
import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const btnBase =
  "inline-flex items-center justify-center gap-2 rounded-lg px-7 py-3.5 text-sm font-display uppercase tracking-normal btn-fx hover:-translate-y-0.5 disabled:opacity-50 disabled:pointer-events-none";
const btnVariants = {
  cream: "btn-fill bg-yellow text-navy hover:brightness-105",
  yellow: "btn-fill bg-yellow text-navy hover:brightness-105",
  navy: "btn-fill bg-navy text-yellow hover:brightness-110",
  outline: "border-2 border-current bg-transparent overflow-visible",
  white: "btn-fill bg-background text-navy hover:bg-paper",
} as const;
export type BtnVariant = keyof typeof btnVariants;
export const btnClass = (v: BtnVariant = "cream", extra?: string) => cn(btnBase, btnVariants[v], extra);

export function Button({ variant = "cream", className, ...p }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: BtnVariant }) {
  return <button className={btnClass(variant, className)} {...p} />;
}
