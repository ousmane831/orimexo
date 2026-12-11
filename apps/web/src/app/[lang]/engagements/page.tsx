import type { Metadata } from "next";
import { getDictionary } from "@/i18n/get-dictionary";
import { commitmentsPage as c } from "@/content/institutional";
import { BlockGrid, PageHero } from "@/components/ui/PageHero";

export async function generateMetadata(): Promise<Metadata> {
  const { locale } = await getDictionary();
  return {
    title: c.eyebrow[locale],
    description: c.iso[locale],
    alternates: { canonical: `/${locale}/engagements`, languages: { fr: "/fr/engagements", en: "/en/engagements" } },
  };
}

export default async function CommitmentsPage() {
  const { locale } = await getDictionary();

  return (
    <>
      <PageHero eyebrow={c.eyebrow[locale]} title={c.title[locale]} />
      <section className="mx-auto max-w-[86rem] px-5 pb-20 md:px-10">
        <BlockGrid items={c.items.map((i) => ({ title: i.title[locale], text: i.text[locale] }))} />
      </section>
      <section className="bg-sand">
        <div className="mx-auto flex max-w-[86rem] flex-wrap items-center gap-10 px-5 py-20 md:px-10">
          <ul className="flex gap-3 font-brand text-sm tracking-[0.15em]">
            {["9001", "45001", "14001"].map((n) => (
              <li key={n} className="flex size-24 flex-col items-center justify-center rounded-full border border-ink">
                <span className="text-[0.65rem] text-muted">ISO</span>
                {n}
              </li>
            ))}
          </ul>
          <p className="reveal max-w-2xl font-display text-[1.8rem] leading-snug">{c.iso[locale]}</p>
        </div>
      </section>
    </>
  );
}
