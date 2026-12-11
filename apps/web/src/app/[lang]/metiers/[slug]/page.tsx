import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { href } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getMetier, metiers } from "@/content/metiers";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PhotoPlaceholder } from "@/components/ui/PhotoPlaceholder";
import { ServiceTabs } from "@/components/metier/ServiceTabs";

export function generateStaticParams() {
  return metiers.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/metiers/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const { locale } = await getDictionary();
  const m = getMetier(slug);
  if (!m) return {};
  return {
    title: `${m.name} · ${m.promise[locale]}`,
    description: m.intro[locale],
    alternates: {
      canonical: `/${locale}/metiers/${slug}`,
      languages: { fr: `/fr/metiers/${slug}`, en: `/en/metiers/${slug}` },
    },
  };
}

export default async function MetierPage({ params }: PageProps<"/[lang]/metiers/[slug]">) {
  const { slug } = await params;
  const { t, locale } = await getDictionary();
  const m = getMetier(slug);
  if (!m) notFound();

  const index = metiers.indexOf(m);
  const others = metiers.filter((o) => o.slug !== m.slug);
  const quoteHref = href(locale, `/devis?metier=${m.slug}`);

  return (
    <>
      {/* Héros du métier */}
      <section className="bg-night text-ivory">
        <div className="mx-auto max-w-[86rem] px-5 pt-10 pb-20 md:px-10 md:pb-24">
          <nav aria-label={t.metier.breadcrumb} className="text-sm text-on-night-muted">
            <ol className="flex flex-wrap gap-2">
              <li><Link className="hover:text-ivory" href={href(locale)}>{t.metier.breadcrumbHome}</Link> /</li>
              <li><Link className="hover:text-ivory" href={href(locale, "/metiers")}>{t.nav.metiers}</Link> /</li>
              <li aria-current="page" className="text-ivory">{m.name}</li>
            </ol>
          </nav>
          <div className="mt-14 grid items-end gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
            <div>
              <p className="rise font-brand text-sm tracking-[0.4em] text-gold">
                ORIMEXO · {String(index + 1).padStart(2, "0")} · {m.code}
              </p>
              <h1 className="rise rise-delay-1 mt-6 font-display text-[clamp(2.9rem,6vw,5.6rem)] leading-[1] font-normal">
                {m.promise[locale]}
              </h1>
              <p className="rise rise-delay-2 mt-7 max-w-2xl text-[1.05rem] leading-8 text-on-night">{m.intro[locale]}</p>
              <div className="rise rise-delay-3 mt-9 flex flex-wrap gap-3">
                <ButtonLink href={quoteHref}>{t.common.requestQuote}</ButtonLink>
                <ButtonLink href={href(locale, "/contact")} variant="ghost-light">{t.common.callback}</ButtonLink>
              </div>
            </div>
            <PhotoPlaceholder label={`${t.common.photo} · ${m.photo[locale]}`} tone="dark" className="rise rise-delay-2 aspect-[4/3] border border-gold/25" />
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-[86rem] px-5 py-24 md:px-10 md:py-28">
        <h2 className="mb-10 font-brand text-[clamp(1.6rem,2.6vw,2.25rem)] tracking-[0.06em]">{t.metier.services}</h2>
        <ServiceTabs
          cta={t.common.requestQuote}
          services={m.services.map((s, i) => ({
            title: s.title[locale],
            mode: t.metier.modes[s.mode],
            text: s.text[locale],
            points: s.points[locale],
            quoteHref: href(locale, `/devis?service=${m.slug}~${i}`),
          }))}
        />
      </section>

      {/* Pour qui + FAQ */}
      <section className="border-t border-line bg-sand">
        <div className="mx-auto grid max-w-[86rem] gap-16 px-5 py-24 md:px-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div className="reveal">
            <h2 className="font-brand text-2xl tracking-[0.06em]">{t.metier.forWhom}</h2>
            <p className="mt-6 font-display text-[2rem] leading-[1.3]">{m.clients[locale]}.</p>
          </div>
          <div className="reveal">
            <h2 className="font-brand text-2xl tracking-[0.06em]">{t.metier.faq}</h2>
            <div className="mt-6 border-t border-line">
              {m.faq.map((f, i) => (
                <details key={f.q.fr} open={i === 0} className="group border-b border-line">
                  <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 text-[1.05rem] font-medium [&::-webkit-details-marker]:hidden">
                    {f.q[locale]}
                    <span aria-hidden="true" className="text-xl text-gold-deep transition-transform duration-300 group-open:rotate-45">+</span>
                  </summary>
                  <p className="pb-6 leading-7 text-ink-soft">{f.a?.[locale] ?? t.metier.faqPending}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Autres métiers */}
      <section className="mx-auto max-w-[86rem] px-5 py-24 md:px-10">
        <h2 className="font-brand text-2xl tracking-[0.06em]">{t.metier.otherMetiers}</h2>
        <ul className="mt-10 grid border-t border-l border-line sm:grid-cols-2 lg:grid-cols-3">
          {others.map((o) => (
            <li key={o.slug} className="border-r border-b border-line">
              <Link
                href={href(locale, `/metiers/${o.slug}`)}
                className="flex h-full min-h-48 flex-col justify-between gap-8 p-7 transition-colors duration-500 hover:bg-ink hover:text-ivory"
              >
                <span className="font-brand text-xs tracking-[0.2em] text-gold-deep">ORIMEXO {o.code}</span>
                <span>
                  <span className="block font-display text-[1.9rem] leading-tight">{o.name}</span>
                  <span className="mt-2 block text-sm opacity-75">{o.promise[locale]}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
