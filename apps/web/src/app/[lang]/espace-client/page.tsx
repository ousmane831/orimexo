import type { Metadata } from "next";
import { href } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { clientAreaPage as c } from "@/content/institutional";
import { company, telHref } from "@/content/company";
import { ButtonLink } from "@/components/ui/ButtonLink";

export async function generateMetadata(): Promise<Metadata> {
  const { locale } = await getDictionary();
  return { title: c.eyebrow[locale], robots: { index: false } };
}

/** Page d'attente : l'espace client est livré au lot 2. */
export default async function ClientAreaPage() {
  const { t, locale } = await getDictionary();

  return (
    <section className="bg-night text-ivory">
      <div className="mx-auto max-w-[86rem] px-5 py-24 md:px-10 md:py-36">
        <p className="rise eyebrow text-gold">{c.eyebrow[locale]}</p>
        <h1 className="rise rise-delay-1 mt-6 max-w-4xl font-display text-[clamp(2.6rem,5.4vw,5rem)] leading-[1.03] font-normal">
          {c.title[locale]}
        </h1>
        <p className="rise rise-delay-2 mt-7 max-w-2xl text-[1.05rem] leading-8 text-on-night">{c.text[locale]}</p>
        <div className="rise rise-delay-3 mt-10 flex flex-wrap gap-3">
          <ButtonLink href={href(locale, "/devis")}>{t.common.requestQuote}</ButtonLink>
          <a href={telHref(company.phones[0].tel)} className="inline-flex min-h-12 items-center border border-ivory/35 px-6 text-sm tracking-[0.08em] hover:border-ivory">
            {company.phones[0].display}
          </a>
        </div>
      </div>
    </section>
  );
}
