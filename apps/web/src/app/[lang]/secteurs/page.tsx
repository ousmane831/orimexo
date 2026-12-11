import type { Metadata } from "next";
import Link from "next/link";
import { href } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { sectorsPage as s } from "@/content/institutional";
import { getMetier } from "@/content/metiers";
import { PageHero } from "@/components/ui/PageHero";

export async function generateMetadata(): Promise<Metadata> {
  const { locale } = await getDictionary();
  return {
    title: s.eyebrow[locale],
    description: s.title[locale],
    alternates: { canonical: `/${locale}/secteurs`, languages: { fr: "/fr/secteurs", en: "/en/secteurs" } },
  };
}

export default async function SectorsPage() {
  const { locale } = await getDictionary();

  return (
    <>
      <PageHero eyebrow={s.eyebrow[locale]} title={s.title[locale]} />
      <section className="mx-auto max-w-[86rem] px-5 pb-28 md:px-10">
        <ol className="border-t border-ink">
          {s.items.map((item, i) => (
            <li key={item.title.fr} className="reveal grid gap-x-10 gap-y-4 border-b border-line py-10 md:grid-cols-[4rem_minmax(0,1.1fr)_minmax(0,1fr)]">
              <span className="font-brand text-sm text-muted">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h2 className="font-display text-[clamp(2rem,3.2vw,2.9rem)] leading-tight font-normal">{item.title[locale]}</h2>
                <p className="mt-2 text-ink-soft">{item.text[locale]}</p>
              </div>
              <ul className="flex flex-wrap content-start gap-2">
                {item.metiers.map((slug) => {
                  const m = getMetier(slug);
                  return m ? (
                    <li key={slug}>
                      <Link
                        href={href(locale, `/metiers/${slug}`)}
                        className="inline-flex min-h-11 items-center rounded-full border border-line px-5 text-sm transition-colors hover:border-ink hover:bg-ink hover:text-ivory"
                      >
                        {m.name}
                      </Link>
                    </li>
                  ) : null;
                })}
              </ul>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
