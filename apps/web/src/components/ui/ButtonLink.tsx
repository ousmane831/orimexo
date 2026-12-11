import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

type Variant = "gold" | "dark" | "outline" | "outline-light" | "ghost-light";

const variants: Record<Variant, string> = {
  gold: "bg-gold-gradient text-night hover:brightness-105",
  dark: "bg-ink text-ivory hover:bg-night",
  outline: "border border-ink/30 text-ink hover:border-ink hover:bg-ink hover:text-ivory",
  "outline-light": "border border-gold/60 text-gold hover:border-gold hover:bg-gold hover:text-night",
  "ghost-light": "border border-ivory/35 text-ivory hover:border-ivory hover:bg-ivory hover:text-night",
};

export const buttonClass = (variant: Variant = "gold", className?: string) =>
  cn(
    "inline-flex min-h-12 items-center justify-center gap-3 px-6 text-xs font-semibold tracking-[0.16em] uppercase",
    "transition-[background-color,color,border-color,filter,transform] duration-300 ease-out-soft active:scale-[0.98]",
    variants[variant],
    className,
  );

export function ButtonLink({
  variant = "gold",
  className,
  arrow = false,
  children,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant; arrow?: boolean }) {
  return (
    <Link className={buttonClass(variant, className)} {...props}>
      {children}
      {arrow && <ArrowIcon />}
    </Link>
  );
}

export function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg
      className={cn("size-4 shrink-0", className)}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      aria-hidden="true"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
