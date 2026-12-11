import type { Metadata } from "next";
import { getDictionary } from "@/i18n/get-dictionary";
import { careersPage as c } from "@/content/institutional";
import { company } from "@/content/company";
import { PageHero } from "@/components/ui/PageHero";

export async function generateMetadata(): Promise<Metadata> {
  const { locale } = await getDictionary();
  return {
    title: c.eyebrow[locale],
    alternates: { canonical: `/${locale}/carrieres`, languages: { fr: "/fr/carrieres", en: "/en/carrieres" } },
  };
}

/**
 * Offres d'emploi (SITE-10) : la liste et le dépôt de CV en ligne arriveront avec le CMS
 * et le stockage sécurisé des pièces jointes. En attendant, candidature spontanée par courriel.
 */
export default async function CareersPage() {
  const { locale } = await getDictionary();

  return (
    <>
      <PageHero eyebrow={c.eyebrow[locale]} title={c.title[locale]} />
      <section className="mx-auto max-w-[86rem] px-5 pb-28 md:px-10">
        <div className="border border-line bg-white/60 p-8 md:p-12">
          <p className="font-display text-[2rem] leading-tight">{c.empty[locale]}</p>
          <p className="mt-4 text-ink-soft">
            {c.spontaneous[locale]}{" "}
            <a className="font-medium text-bronze underline-offset-4 hover:underline" href={`mailto:${company.email}`}>
              {company.email}
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
