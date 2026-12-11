import type { Metadata } from "next";
import Image from "next/image";
import { getDictionary } from "@/i18n/get-dictionary";
import { groupPage as g } from "@/content/institutional";
import { BlockGrid, PageHero } from "@/components/ui/PageHero";
import { PhotoPlaceholder } from "@/components/ui/PhotoPlaceholder";
import heroImage from "../../../../public/images/hall-orimexo.jpg";

export async function generateMetadata(): Promise<Metadata> {
  const { locale } = await getDictionary();
  return {
    title: g.meta[locale],
    description: g.intro[locale],
    alternates: { canonical: `/${locale}/le-groupe`, languages: { fr: "/fr/le-groupe", en: "/en/le-groupe" } },
  };
}

export default async function GroupPage() {
  const { t, locale } = await getDictionary();
  const q = t.home.quote;

  return (
    <>
      <PageHero eyebrow={g.eyebrow[locale]} title={g.title[locale]} lead={g.intro[locale]} />

      <section className="mx-auto max-w-[86rem] px-5 md:px-10">
        <div className="relative aspect-[21/9] min-h-72 overflow-hidden">
          <Image src={heroImage} alt={t.home.heroImageAlt} fill placeholder="blur" sizes="100vw" className="object-cover" />
        </div>
        <p className="reveal mt-10 max-w-3xl text-[1.05rem] leading-8 text-ink-soft">{g.location[locale]}</p>
      </section>

      <section className="mx-auto max-w-[86rem] px-5 py-24 md:px-10">
        <dl className="grid gap-12 md:grid-cols-3">
          {g.statements.map((s) => (
            <div key={s.title.fr} className="reveal border-t-2 border-ink pt-6">
              <dt className="eyebrow text-bronze">{s.title[locale]}</dt>
              <dd className="mt-4 font-display text-[1.7rem] leading-snug">{s.text[locale]}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-sand py-24">
        <div className="mx-auto max-w-[86rem] px-5 md:px-10">
          <h2 className="mb-12 font-brand text-[clamp(1.6rem,2.6vw,2.25rem)] tracking-[0.06em]">{g.valuesTitle[locale]}</h2>
          <BlockGrid items={g.values.map((v) => ({ title: v.title[locale], text: v.text[locale] }))} />
        </div>
      </section>

      <section className="mx-auto grid max-w-[86rem] items-center gap-12 px-5 py-24 md:px-10 lg:grid-cols-[22rem_1fr] lg:gap-20">
        <PhotoPlaceholder label={`${t.common.photo} · ${q.author}`} className="reveal aspect-[3/4] max-w-sm" />
        <figure className="reveal">
          <blockquote className="font-display text-[clamp(1.8rem,3.2vw,2.85rem)] leading-[1.28] italic">
            {locale === "fr" ? `« ${q.text} »` : `“${q.text}”`}
          </blockquote>
          <figcaption className="mt-8 font-brand text-xs tracking-[0.3em] text-bronze uppercase">
            {q.author} · {q.role}
          </figcaption>
        </figure>
      </section>

      <section className="border-t border-line py-24">
        <div className="mx-auto max-w-[86rem] px-5 md:px-10">
          <h2 className="mb-12 font-brand text-[clamp(1.6rem,2.6vw,2.25rem)] tracking-[0.06em]">{g.strengthsTitle[locale]}</h2>
          <BlockGrid items={g.strengths.map((v) => ({ title: v.title[locale], text: v.text[locale] }))} />
        </div>
      </section>
    </>
  );
}
