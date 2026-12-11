import type { Metadata } from "next";
import { getDictionary } from "@/i18n/get-dictionary";
import { company, telHref, whatsappHref } from "@/content/company";
import { ContactForm } from "@/components/forms/ContactForm";

export async function generateMetadata(): Promise<Metadata> {
  const { t, locale } = await getDictionary();
  return {
    title: t.contact.metaTitle,
    description: t.contact.lead,
    alternates: { canonical: `/${locale}/contact`, languages: { fr: "/fr/contact", en: "/en/contact" } },
  };
}

export default async function ContactPage() {
  const { t, locale } = await getDictionary();
  const c = t.contact;

  const offices = [
    { title: c.headOffice, place: company.headOffice },
    { title: c.agency, place: company.agency },
  ];

  return (
    <>
      <section className="mx-auto max-w-[86rem] px-5 pt-16 pb-14 md:px-10 md:pt-24">
        <p className="rise eyebrow text-bronze">{c.eyebrow}</p>
        <h1 className="rise rise-delay-1 mt-6 max-w-4xl font-display text-[clamp(2.6rem,5.4vw,5rem)] leading-[1.02] font-normal">
          {c.title}
        </h1>
        <p className="rise rise-delay-2 mt-6 max-w-2xl text-[1.05rem] leading-8 text-ink-soft">{c.lead}</p>
      </section>

      <section className="mx-auto grid max-w-[86rem] gap-16 px-5 pb-28 md:px-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <div className="space-y-10">
          {offices.map((o) => (
            <div key={o.title} className="border-t border-ink pt-6">
              <h2 className="eyebrow text-bronze">{o.title}</h2>
              <address className="mt-3 font-display text-[1.7rem] leading-snug not-italic">
                {o.place.lines.map((l) => (
                  <span key={l} className="block">{l}</span>
                ))}
              </address>
              <a href={o.place.mapUrl} target="_blank" rel="noopener" className="mt-3 inline-block text-sm font-medium text-bronze hover:underline">
                {c.map} →
              </a>
            </div>
          ))}
          <div className="grid gap-8 border-t border-ink pt-6 sm:grid-cols-2">
            <div>
              <h2 className="eyebrow text-bronze">{c.phones}</h2>
              <ul className="mt-3 space-y-1 text-lg">
                {company.phones.map((p) => (
                  <li key={p.tel}><a className="hover:text-bronze" href={telHref(p.tel)}>{p.display}</a></li>
                ))}
                <li>
                  <a className="text-sm font-medium text-bronze hover:underline" href={whatsappHref()} target="_blank" rel="noopener">
                    {t.common.whatsapp} →
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="eyebrow text-bronze">{c.email}</h2>
              <a className="mt-3 block text-lg hover:text-bronze" href={`mailto:${company.email}`}>{company.email}</a>
              <h2 className="eyebrow mt-6 text-bronze">{c.hours}</h2>
              <p className="mt-3 text-ink-soft">{c.hoursValue}</p>
            </div>
          </div>
        </div>

        <div className="bg-sand p-7 md:p-12">
          <h2 className="font-display text-[2.4rem] leading-none">{c.formTitle}</h2>
          <div className="mt-8">
            <ContactForm locale={locale} t={c} q={t.quote} />
          </div>
        </div>
      </section>
    </>
  );
}
