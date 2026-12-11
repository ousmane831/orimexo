import Link from "next/link";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/fr";
import { company, telHref, whatsappHref } from "@/content/company";

const WhatsAppIcon = ({ className = "size-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden="true">
    <path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z" />
    <path d="M9.2 9.4c.3 2 2.4 4.1 4.4 4.4l1-1.1 1.9.8-.4 1.5c-3.6.4-7.3-3.3-6.9-6.9l1.5-.4.8 1.9z" />
  </svg>
);

/**
 * Contact rapide sur toutes les pages (exigence SITE-04) :
 * bouton WhatsApp flottant sur ordinateur, barre d'actions au pouce sur téléphone.
 */
export function QuickActions({ lang, t }: { lang: Locale; t: Dictionary }) {
  return (
    <>
      <a
        href={whatsappHref()}
        target="_blank"
        rel="noopener"
        aria-label={t.common.whatsapp}
        className="bg-gold-gradient fixed right-6 bottom-6 z-30 hidden size-14 items-center justify-center rounded-full text-night shadow-[0_14px_40px_rgb(14_13_12/0.35)] transition-transform duration-300 hover:scale-105 md:flex"
      >
        <WhatsAppIcon className="size-6" />
      </a>

      <nav
        aria-label={t.nav.quickActions}
        className="fixed inset-x-3 bottom-3 z-30 grid grid-cols-3 border border-gold/30 bg-night/95 text-ivory shadow-[0_10px_40px_rgb(0_0_0/0.35)] backdrop-blur-lg md:hidden"
      >
        <Link
          href={href(lang, "/devis")}
          className="bg-gold-gradient flex min-h-15 flex-col items-center justify-center gap-1 text-[0.65rem] font-semibold tracking-[0.12em] text-night uppercase"
        >
          <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden="true">
            <path d="M6 3h9l3 3v15H6z" />
            <path d="M9 11h6M9 15h6" />
          </svg>
          {t.nav.quoteShort}
        </Link>
        <a
          href={whatsappHref()}
          target="_blank"
          rel="noopener"
          className="flex min-h-15 flex-col items-center justify-center gap-1 text-[0.65rem] tracking-[0.12em] uppercase"
        >
          <WhatsAppIcon />
          WhatsApp
        </a>
        <a
          href={telHref(company.phones[0].tel)}
          className="flex min-h-15 flex-col items-center justify-center gap-1 text-[0.65rem] tracking-[0.12em] uppercase"
        >
          <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden="true">
            <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
          </svg>
          {t.nav.call}
        </a>
      </nav>
    </>
  );
}
