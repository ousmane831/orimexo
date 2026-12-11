import Link from "next/link";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/fr";
import { company, telHref } from "@/content/company";
import { metiers } from "@/content/metiers";
import { Logo } from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/ButtonLink";

export function Footer({ lang, t }: { lang: Locale; t: Dictionary }) {
  const f = t.footer;
  const pending = t.legal.pending;
  return (
    <footer className="bg-night text-ivory">
      <div className="mx-auto max-w-[86rem] px-5 pt-24 pb-28 md:px-10 md:pb-10">
        <div className="flex flex-wrap items-end justify-between gap-10 border-b border-night-line pb-16">
          <h2 className="reveal max-w-3xl font-display text-[clamp(2.4rem,4.6vw,4.25rem)] leading-[1.05] font-normal">
            {t.home.cta.title} <em className="text-gold">{t.home.cta.titleAccent}</em>
          </h2>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={href(lang, "/devis")}>{t.common.requestQuote}</ButtonLink>
            <ButtonLink href={href(lang, "/contact")} variant="ghost-light">
              {t.common.callback}
            </ButtonLink>
          </div>
        </div>

        <div className="grid gap-12 pt-14 text-sm leading-7 text-on-night-muted sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <Logo tone="light" size="sm" />
            <p className="mt-4 max-w-xs">{f.tagline}</p>
            <p className="mt-3 font-brand text-xs tracking-[0.3em] text-gold">{company.tagline.toUpperCase()}</p>
          </div>
          <div>
            <h3 className="eyebrow mb-3 text-gold">{t.nav.metiers}</h3>
            <ul>
              {metiers.map((m) => (
                <li key={m.slug}>
                  <Link className="hover:text-ivory" href={href(lang, `/metiers/${m.slug}`)}>
                    {m.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="eyebrow mb-3 text-gold">{f.headOffice}</h3>
            <address className="not-italic">
              {company.headOffice.lines.map((l) => (
                <span key={l} className="block">{l}</span>
              ))}
            </address>
            <h3 className="eyebrow mt-6 mb-3 text-gold">{f.agency}</h3>
            <address className="not-italic">
              {company.agency.lines.map((l) => (
                <span key={l} className="block">{l}</span>
              ))}
            </address>
          </div>
          <div>
            <h3 className="eyebrow mb-3 text-gold">{f.contact}</h3>
            <ul>
              {company.phones.map((p) => (
                <li key={p.tel}>
                  <a className="hover:text-ivory" href={telHref(p.tel)}>{p.display}</a>
                </li>
              ))}
              <li>
                <a className="hover:text-ivory" href={`mailto:${company.email}`}>{company.email}</a>
              </li>
            </ul>
            <ul className="mt-6">
              <li><Link className="hover:text-ivory" href={href(lang, "/carrieres")}>{t.nav.careers}</Link></li>
              <li><Link className="hover:text-ivory" href={href(lang, "/espace-client")}>{t.nav.clientArea}</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap justify-between gap-6 border-t border-night-line pt-6 text-xs text-on-night-muted">
          <p>
            © {new Date().getFullYear()} {company.legalName} · RCCM {company.rccm ?? pending} · NINEA {company.ninea ?? pending} · {f.rights}
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li><Link className="hover:text-ivory" href={href(lang, "/mentions-legales")}>{f.legal}</Link></li>
            <li><Link className="hover:text-ivory" href={href(lang, "/mentions-legales#conditions")}>{f.terms}</Link></li>
            <li><Link className="hover:text-ivory" href={href(lang, "/mentions-legales#confidentialite")}>{f.privacy}</Link></li>
            <li><Link className="hover:text-ivory" href={href(lang, "/mentions-legales#cookies")}>{f.cookies}</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
