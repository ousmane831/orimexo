"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, type Locale } from "@/i18n/config";
import { cn } from "@/lib/cn";

/** Bascule FR / EN en gardant la même page. */
export function LanguageSwitcher({
  current,
  label,
  tone = "dark",
}: {
  current: Locale;
  label: string;
  tone?: "dark" | "light";
}) {
  const pathname = usePathname();
  const rest = pathname.split("/").slice(2).join("/");

  return (
    <nav aria-label={label} className="flex items-center gap-1 text-xs font-medium tracking-[0.12em]">
      {locales.map((locale, i) => (
        <span key={locale} className="flex items-center gap-1">
          {i > 0 && <span aria-hidden="true" className={tone === "light" ? "text-on-night-muted" : "text-line"}>/</span>}
          <Link
            href={`/${locale}${rest ? `/${rest}` : ""}`}
            hrefLang={locale}
            lang={locale}
            aria-current={locale === current ? "true" : undefined}
            className={cn(
              "inline-flex min-h-11 min-w-9 items-center justify-center uppercase transition-colors",
              locale === current
                ? tone === "light" ? "text-gold" : "text-ink"
                : tone === "light" ? "text-on-night-muted hover:text-ivory" : "text-muted hover:text-ink",
            )}
          >
            {locale}
          </Link>
        </span>
      ))}
    </nav>
  );
}
