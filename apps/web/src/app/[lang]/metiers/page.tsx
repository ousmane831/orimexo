import type { Metadata } from "next";
import Link from "next/link";
import { href } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { metiers } from "@/content/metiers";
import { ArrowIcon } from "@/components/ui/ButtonLink";

export async function generateMetadata(): Promise<Metadata> {
  const { t, locale } = await getDictionary();
  return {
    title: t.metiersPage.eyebrow,
    description: t.metiersPage.lead,
    alternates: { canonical: `/${locale}/metiers`, languages: { fr: "/fr/metiers", en: "/en/metiers" } },
  };
}

export default async function MetiersPage() {
  const { t, locale } = await getDictionary();

  return (
    <>
      <section className="mx-auto max-w-[86rem] px-5 pt-16 pb-16 md:px-10 md:pt-24">
        <p className="rise eyebrow text-bronze">{t.metiersPage.eyebrow}</p>
        <h1 className="rise rise-delay-1 mt-6 max-w-5xl font-display text-[clamp(2.6rem,5.4vw,5rem)] leading-[1.02] font-normal">
          {t.metiersPage.title}
        </h1>
        <p className="rise rise-delay-2 mt-7 max-w-2xl text-[1.05rem] leading-8 text-ink-soft">{t.metiersPage.lead}</p>
      </section>

      <section className="mx-auto max-w-[86rem] px-5 pb-28 md:px-10">
        <ol className="border-t border-ink">
          {metiers.map((m, i) => (
            <li key={m.slug} className="reveal border-b border-line">
              <Link
                href={href(locale, `/metiers/${m.slug}`)}
                className="group grid items-center gap-x-8 gap-y-3 py-9 md:grid-cols-[4rem_minmax(0,1fr)_minmax(0,1.2fr)_auto] md:py-11"
              >
                <span className="font-brand text-sm text-muted">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-display text-[clamp(2.2rem,3.6vw,3.25rem)] leading-none transition-colors duration-300 group-hover:text-bronze">
                  {m.name}
                </span>
                <span>
                  <span className="block text-[1.02rem] font-medium">{m.promise[locale]}</span>
                  <span className="mt-1 block text-sm leading-6 text-muted">{m.prestations[locale]}</span>
                </span>
                <span className="hidden size-14 items-center justify-center rounded-full border border-line transition-all duration-500 group-hover:border-ink group-hover:bg-ink group-hover:text-ivory md:flex">
                  <ArrowIcon className="size-5" />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
