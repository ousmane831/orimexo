import type { Metadata } from "next";
import { href } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { internationalPage as p } from "@/content/institutional";
import { ButtonLink } from "@/components/ui/ButtonLink";

export async function generateMetadata(): Promise<Metadata> {
  const { locale } = await getDictionary();
  return {
    title: p.eyebrow[locale],
    description: p.intro[locale],
    alternates: {
      canonical: `/${locale}/groupes-internationaux`,
      languages: { fr: "/fr/groupes-internationaux", en: "/en/groupes-internationaux" },
    },
  };
}

export default async function InternationalPage() {
  const { locale } = await getDictionary();

  return (
    <div className="bg-night text-ivory">
      <section className="mx-auto max-w-[86rem] px-5 pt-16 pb-20 md:px-10 md:pt-24">
        <p className="rise eyebrow text-gold">{p.eyebrow[locale]}</p>
        <h1 className="rise rise-delay-1 mt-6 max-w-5xl font-display text-[clamp(2.8rem,6vw,5.6rem)] leading-[1] font-normal">
          {p.title[locale]}
        </h1>
        <p className="rise rise-delay-2 mt-8 max-w-3xl text-[1.05rem] leading-8 text-on-night">{p.intro[locale]}</p>
      </section>
      <section className="mx-auto max-w-[86rem] px-5 pb-28 md:px-10">
        <ol className="grid gap-px bg-night-line sm:grid-cols-2">
          {p.forms.map((f, i) => (
            <li key={f.title.fr} className="reveal bg-night p-8 md:p-12">
              <p className="font-display text-5xl text-gold-gradient">{String(i + 1).padStart(2, "0")}</p>
              <h2 className="mt-6 font-display text-[2.2rem] leading-tight font-normal">{f.title[locale]}</h2>
              <p className="mt-3 max-w-md leading-7 text-on-night">{f.text[locale]}</p>
            </li>
          ))}
        </ol>
        <div className="mt-14 flex flex-wrap gap-3">
          <ButtonLink href={href(locale, "/contact")} arrow>{p.cta[locale]}</ButtonLink>
          <ButtonLink href={href(locale === "fr" ? "en" : "fr", "/groupes-internationaux")} variant="ghost-light">
            {p.otherLanguage[locale]}
          </ButtonLink>
        </div>
      </section>
    </div>
  );
}
