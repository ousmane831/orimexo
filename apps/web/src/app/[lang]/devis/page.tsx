import type { Metadata } from "next";
import { href } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getMetier, metiers } from "@/content/metiers";
import { QuoteForm } from "@/components/forms/QuoteForm";

export async function generateMetadata(): Promise<Metadata> {
  const { t, locale } = await getDictionary();
  return {
    title: t.quote.metaTitle,
    alternates: { canonical: `/${locale}/devis`, languages: { fr: "/fr/devis", en: "/en/devis" } },
  };
}

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v)?.slice(0, 200);

export default async function QuotePage({ searchParams }: PageProps<"/[lang]/devis">) {
  const { t, locale } = await getDictionary();
  const sp = await searchParams;

  // Pré-remplissage depuis la barre de l'accueil (?service=mobility~0&date=…&lieu=…) ou une page métier (?metier=…).
  const [serviceSlug, serviceIndex] = (one(sp.service) ?? "").split("~");
  const initialMetier = getMetier(one(sp.metier) ?? serviceSlug ?? "")?.slug;
  const service = initialMetier ? getMetier(initialMetier)?.services[Number(serviceIndex)] : undefined;
  const date = one(sp.date);
  const place = one(sp.lieu);
  const labels = t.home.booking;
  const initialDetails = [
    service && `${labels.service} : ${service.title[locale]}`,
    date && `${labels.date} : ${date}`,
    place && `${labels.place} : ${place}`,
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <section className="mx-auto max-w-[86rem] px-5 pt-14 pb-28 md:px-10 md:pt-20">
      <h1 className="sr-only">{t.quote.metaTitle}</h1>
      <QuoteForm
        locale={locale}
        t={t.quote}
        homeHref={href(locale)}
        initialMetier={initialMetier}
        initialDetails={initialDetails || undefined}
        metiers={metiers.map((m) => ({
          slug: m.slug,
          name: m.name,
          hint: m.promise[locale],
          fields: m.quote.fields.map((f) => ({ id: f.id, label: f.label[locale], placeholder: f.placeholder[locale] })),
          services: m.quote.services[locale],
        }))}
      />
    </section>
  );
}
