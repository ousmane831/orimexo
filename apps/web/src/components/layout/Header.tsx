"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/fr";
import { company, telHref } from "@/content/company";
import { cn } from "@/lib/cn";
import { Logo } from "@/components/ui/Logo";
import { buttonClass } from "@/components/ui/ButtonLink";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function Header({ lang, nav }: { lang: Locale; nav: Dictionary["nav"] }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  // Referme le menu mobile à chaque changement de page.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const links = [
    { label: nav.group, path: "/le-groupe" },
    { label: nav.metiers, path: "/metiers" },
    { label: nav.sectors, path: "/secteurs" },
    { label: nav.international, path: "/groupes-internationaux" },
    { label: nav.commitments, path: "/engagements" },
    { label: nav.contact, path: "/contact" },
  ];
  const isActive = (path: string) => pathname.startsWith(href(lang, path));

  return (
    <>
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-4 focus:py-3 focus:text-ivory"
      >
        {nav.skip}
      </a>
      <header
        className={cn(
          "sticky top-0 z-40 transition-[background-color,box-shadow,backdrop-filter] duration-500",
          scrolled ? "bg-ivory/85 shadow-[0_1px_0_var(--color-line)] backdrop-blur-xl" : "bg-ivory",
        )}
      >
        <div className="mx-auto flex max-w-[86rem] items-center justify-between gap-6 px-5 py-3 md:px-10 lg:py-4">
          <Link href={href(lang)} aria-label={nav.home} className="shrink-0">
            <span className="lg:hidden"><Logo size="sm" /></span>
            <span className="hidden lg:block"><Logo /></span>
          </Link>

          <nav aria-label={nav.mainNav} className="hidden xl:block">
            <ul className="flex items-center gap-8 text-[0.8rem] font-medium tracking-[0.04em]">
              {links.map((l) => (
                <li key={l.path}>
                  <Link
                    href={href(lang, l.path)}
                    aria-current={isActive(l.path) ? "page" : undefined}
                    className={cn(
                      "relative py-2 transition-colors hover:text-bronze",
                      "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-gold-deep after:transition-transform after:duration-500 hover:after:scale-x-100",
                      isActive(l.path) && "text-bronze after:scale-x-100",
                    )}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3 md:gap-5">
            <div className="hidden sm:block">
              <LanguageSwitcher current={lang} label={nav.language} />
            </div>
            <Link
              href={href(lang, "/espace-client")}
              className={buttonClass("dark", "min-h-11 px-5 max-md:hidden")}
            >
              {nav.clientArea}
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="menu-mobile"
              className="inline-flex min-h-11 items-center gap-3 border border-ink/25 px-4 text-xs font-semibold tracking-[0.16em] uppercase xl:hidden"
            >
              {nav.menu}
              <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
                <path d="M4 9h16M4 15h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Menu plein écran sur mobile et tablette */}
      <div
        id="menu-mobile"
        role="dialog"
        aria-modal="true"
        aria-label={nav.mainNav}
        hidden={!open}
        className="fixed inset-0 z-50 overflow-y-auto bg-night text-ivory xl:hidden"
      >
        <div className="flex items-center justify-between px-5 py-3 md:px-10">
          <Logo size="sm" tone="light" />
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="inline-flex min-h-11 items-center gap-3 border border-ivory/30 px-4 text-xs font-semibold tracking-[0.16em] uppercase"
          >
            {nav.close}
            <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <nav aria-label={nav.mainNav} className="px-5 pt-8 md:px-10">
          <ol className="border-t border-night-line">
            {links.map((l, i) => (
              <li key={l.path} className="border-b border-night-line">
                <Link
                  href={href(lang, l.path)}
                  className="flex items-baseline gap-5 py-5 font-display text-[2rem] leading-none transition-colors hover:text-gold"
                >
                  <span className="font-brand text-xs text-on-night-muted">{String(i + 1).padStart(2, "0")}</span>
                  {l.label}
                </Link>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-6 pb-10">
            <LanguageSwitcher current={lang} label={nav.language} tone="light" />
            <Link href={href(lang, "/devis")} className={buttonClass("gold")}>
              {nav.quote}
            </Link>
            <a href={telHref(company.phones[0].tel)} className="w-full text-sm text-on-night-muted">
              {company.phones[0].display} · {company.email}
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
