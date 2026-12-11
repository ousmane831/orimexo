import type { Metadata } from "next";
import { getDictionary } from "@/i18n/get-dictionary";
import { company } from "@/content/company";

export async function generateMetadata(): Promise<Metadata> {
  const { t, locale } = await getDictionary();
  return {
    title: t.legal.title,
    alternates: { canonical: `/${locale}/mentions-legales`, languages: { fr: "/fr/mentions-legales", en: "/en/mentions-legales" } },
  };
}

/**
 * Mentions légales (loi 2008-08 et décret 2008-718, § 16.2).
 * Les textes des conditions générales, de la politique de confidentialité et des cookies
 * sont rédigés par ORIMEXO et son conseil juridique (§ 16.3) : leurs emplacements sont prêts.
 */
export default async function LegalPage() {
  const { t } = await getDictionary();
  const l = t.legal;
  const p = l.pending;

  const rows: [string, string][] = [
    [l.companyName, company.legalName],
    [l.headOffice, `${company.headOffice.lines.join(", ")}, ${company.headOffice.country}`],
    ["RCCM", company.rccm ?? p],
    ["NINEA", company.ninea ?? p],
    [l.capital, company.capital ?? p],
    [l.phone, company.phones.map((x) => x.display).join(" · ")],
    [l.email, company.email],
    [l.director, `${company.ceo}`],
    [l.hosting, p],
  ];

  const sections = [
    { id: "conditions", title: t.footer.terms },
    { id: "confidentialite", title: t.footer.privacy },
    { id: "cookies", title: t.footer.cookies },
  ];

  return (
    <section className="mx-auto max-w-4xl px-5 pt-16 pb-28 md:px-10 md:pt-24">
      <h1 className="font-display text-[clamp(2.6rem,5vw,4.2rem)] leading-none font-normal">{l.title}</h1>
      <h2 className="eyebrow mt-14 text-bronze">{l.publisher}</h2>
      <dl className="mt-4 border-t border-line">
        {rows.map(([k, v]) => (
          <div key={k} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[14rem_1fr]">
            <dt className="text-sm font-medium text-muted">{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      {sections.map((s) => (
        <div key={s.id} id={s.id} className="mt-14 scroll-mt-28">
          <h2 className="font-display text-[2.2rem]">{s.title}</h2>
          <p className="mt-3 text-ink-soft">{p}</p>
        </div>
      ))}
    </section>
  );
}
