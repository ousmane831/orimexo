import Image from "next/image";
import { href } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { metiers, sectors } from "@/content/metiers";
import { company } from "@/content/company";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PhotoPlaceholder } from "@/components/ui/PhotoPlaceholder";
import { AudienceSwitcher } from "@/components/home/AudienceSwitcher";
import { MetiersExplorer } from "@/components/home/MetiersExplorer";
import { QuickBooking } from "@/components/home/QuickBooking";
import heroImage from "../../../public/images/hall-orimexo.jpg";

export default async function HomePage() {
  const { t, locale } = await getDictionary();
  const h = t.home;

  return (
    <>
      {/* ─── Héros ─── */}
      <section className="mx-auto grid max-w-[86rem] gap-10 px-5 pt-6 md:px-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-14 lg:pt-10">
        <div className="flex flex-col justify-between gap-12 py-4 lg:pt-10 lg:pb-32">
          <div>
            <p className="rise font-brand text-xs tracking-[0.45em] text-bronze uppercase">{h.eyebrow}</p>
            <h1 className="mt-7 font-display text-[clamp(3rem,6.4vw,6.25rem)] leading-[0.98] font-normal tracking-[-0.01em]">
              {h.titleLines.map((line) => (
                <span key={line} className="block">{line}</span>
              ))}
              <em className="block text-bronze">{h.titleAccent}</em>
            </h1>
            <p className="rise rise-delay-2 mt-8 max-w-xl text-[1.05rem] leading-8 text-ink-soft">{h.lead}</p>
          </div>
          <div className="rise rise-delay-3">
            <AudienceSwitcher
              label={h.audience.label}
              items={h.audience.items.map((i) => ({ ...i, href: href(locale, i.path) }))}
            />
          </div>
        </div>
        <div className="relative min-h-[26rem] overflow-hidden rounded-t-[999px] lg:min-h-[42rem]">
          <Image
            src={heroImage}
            alt={h.heroImageAlt}
            fill
            priority
            placeholder="blur"
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover object-[42%_center]"
            quality={85}
          />
        </div>
      </section>

      <section className="relative z-10 mx-auto mt-10 max-w-[86rem] px-5 md:px-10 lg:-mt-20">
        <div className="lg:ml-[8%]">
          <QuickBooking lang={locale} t={h.booking} />
        </div>
      </section>

      {/* ─── Secteurs ─── */}
      <section className="mt-24 bg-ink py-10 text-ivory">
        <div className="mx-auto max-w-[86rem] px-5 md:px-10">
          <h2 className="eyebrow text-gold">{h.sectorsLabel}</h2>
          <ul className="mt-5 grid gap-x-10 gap-y-3 font-brand text-[0.72rem] tracking-[0.2em] uppercase sm:grid-cols-2 lg:grid-cols-3">
            {sectors.map((s) => (
              <li key={s.fr} className="flex items-center gap-3">
                <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-gold" />
                {s[locale]}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ─── Signature ─── */}
      <section className="mx-auto max-w-5xl px-5 py-28 text-center md:py-36">
        <p className="reveal font-brand text-xs tracking-[0.5em] text-bronze uppercase">{company.tagline}</p>
        <p className="reveal mt-8 font-display text-[clamp(1.9rem,3.4vw,2.9rem)] leading-[1.25]">
          {h.signature} <em className="text-bronze">{h.signatureAccent}</em>
        </p>
      </section>

      {/* ─── Sept métiers ─── */}
      <section id="metiers" className="mx-auto max-w-[86rem] px-5 pb-28 md:px-10">
        <div className="reveal flex flex-wrap items-end justify-between gap-6 pb-8">
          <h2 className="font-display text-[clamp(2.4rem,4.4vw,4rem)] leading-[1.02] font-normal">
            {h.metiers.title} <span className="text-muted">{h.metiers.titleMuted}</span>
          </h2>
          <p className="max-w-md leading-7 text-ink-soft">{h.metiers.lead}</p>
        </div>
        <MetiersExplorer
          items={metiers.map((m) => ({
            slug: m.slug,
            code: m.code,
            name: m.name,
            promise: m.promise[locale],
            prestations: m.prestations[locale],
            clients: m.clients[locale],
            photo: m.photo[locale],
            href: href(locale, `/metiers/${m.slug}`),
          }))}
          labels={{
            for: h.metiers.for,
            discover: t.common.discover,
            quote: t.common.requestQuote,
            quoteHref: href(locale, "/devis"),
          }}
        />
      </section>

      {/* ─── Trois formules ─── */}
      <section className="bg-sand py-24 md:py-28">
        <div className="mx-auto max-w-[86rem] px-5 md:px-10">
          <p className="eyebrow reveal text-bronze">{h.formulas.eyebrow}</p>
          <div className="mt-12 grid gap-px bg-line md:grid-cols-3">
            {h.formulas.items.map((f, i) => (
              <article key={f.title} className="reveal flex flex-col bg-sand p-8 md:p-10">
                <p className="font-brand text-muted">{["I", "II", "III"][i]}</p>
                <h3 className="mt-5 font-display text-[2rem] leading-tight font-medium">{f.title}</h3>
                <p className="mt-4 flex-1 leading-7 text-ink-soft">{f.text}</p>
                <p className="mt-8 border-t border-line pt-4 text-sm font-medium text-bronze">{f.platform}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Plateforme ─── */}
      <section className="bg-night py-24 text-ivory md:py-32">
        <div className="mx-auto grid max-w-[86rem] items-center gap-16 px-5 md:px-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <div className="reveal">
            <p className="eyebrow text-gold">{h.platform.eyebrow}</p>
            <h2 className="mt-5 font-display text-[clamp(2.3rem,3.8vw,3.4rem)] leading-[1.08] font-normal">
              {h.platform.title} <em className="text-gold-gradient">{h.platform.titleAccent}</em>
            </h2>
            <p className="mt-6 max-w-lg leading-8 text-on-night">{h.platform.text}</p>
            <ButtonLink href={href(locale, "/espace-client")} className="mt-9">
              {h.platform.cta}
            </ButtonLink>
          </div>
          <figure className="reveal">
            <div className="bg-ivory p-6 text-ink shadow-[0_40px_120px_-20px_rgb(240_180_36/0.18)] md:p-8">
              <div className="flex items-center justify-between gap-4 text-xs">
                <span className="font-brand tracking-[0.2em]">DEM-2027-000148</span>
                <span className="bg-ink px-3 py-1.5 tracking-[0.12em] text-gold uppercase">{h.platform.demo.status}</span>
              </div>
              <p className="mt-5 font-display text-[1.8rem] leading-tight">{h.platform.demo.title}</p>
              <p className="mt-1 text-sm text-muted">{h.platform.demo.detail}</p>
              <div className="relative mt-6 h-40 overflow-hidden bg-[#f0eadd] bg-[linear-gradient(90deg,#e4dccb_1px,transparent_1px),linear-gradient(#e4dccb_1px,transparent_1px)] bg-[size:44px_44px]">
                <svg viewBox="0 0 520 160" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden="true">
                  <path d="M20 130 C 140 120, 180 46, 300 64 S 460 34, 500 28" fill="none" stroke="#c98410" strokeWidth="3" strokeDasharray="2 7" strokeLinecap="round" />
                  <circle cx="300" cy="64" r="10" fill="#1a1814" />
                  <circle cx="300" cy="64" r="4" fill="#f0b424">
                    <animate attributeName="r" values="4;6;4" dur="2s" repeatCount="indefinite" />
                  </circle>
                  <circle cx="500" cy="28" r="6" fill="none" stroke="#1a1814" strokeWidth="2" />
                </svg>
              </div>
              <ol className="mt-6 grid grid-cols-4 gap-2 text-[0.7rem] tracking-[0.06em]">
                {h.platform.demo.steps.map((s, i) => (
                  <li
                    key={s}
                    aria-current={i === 2 ? "step" : undefined}
                    className={
                      i < 2 ? "border-t-[3px] border-gold-deep pt-2" : i === 2 ? "border-t-[3px] border-ink pt-2 font-semibold" : "border-t-[3px] border-line pt-2 text-muted"
                    }
                  >
                    {s}
                  </li>
                ))}
              </ol>
            </div>
            <figcaption className="mt-3 text-xs text-on-night-muted">{h.platform.demo.caption}</figcaption>
          </figure>
        </div>
      </section>

      {/* ─── Chiffres clés ─── */}
      <section className="mx-auto max-w-[86rem] px-5 py-24 md:px-10">
        <dl className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {h.facts.map((f) => (
            <div key={f.value} className="reveal border-t border-ink pt-6">
              <dt className="sr-only">{f.label}</dt>
              <dd className="font-display text-[4rem] leading-none text-bronze">{f.value}</dd>
              <dd aria-hidden="true" className="mt-3 max-w-[16rem] text-sm leading-6 text-ink-soft">{f.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ─── Méthode ─── */}
      <section className="border-t border-line py-24 md:py-28">
        <div className="mx-auto max-w-[86rem] px-5 md:px-10">
          <p className="eyebrow reveal text-bronze">{h.method.eyebrow}</p>
          <ol className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {h.method.steps.map((s, i) => (
              <li key={s.title} className="reveal border-t-2 border-ink pt-6">
                <p className="font-brand text-sm text-bronze">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 font-display text-[2.1rem] font-medium">{s.title}</h3>
                <p className="mt-2 leading-7 text-ink-soft">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ─── Groupes internationaux ─── */}
      <section className="mx-auto max-w-[86rem] px-5 pb-24 md:px-10" lang="en">
        <div className="reveal flex flex-wrap items-center justify-between gap-10 border border-gold/30 bg-[linear-gradient(120deg,#1b160d,#0e0d0c_60%)] p-8 text-ivory md:p-16">
          <div className="max-w-3xl">
            <p className="eyebrow text-gold">{h.international.eyebrow}</p>
            <h2 className="mt-5 font-display text-[clamp(1.9rem,3vw,2.8rem)] leading-[1.15] font-normal">{h.international.title}</h2>
          </div>
          <ButtonLink href={href("en", "/groupes-internationaux")} variant="outline-light" arrow>
            {h.international.cta}
          </ButtonLink>
        </div>
      </section>

      {/* ─── Mot de la directrice générale ─── */}
      <section className="bg-sand">
        <div className="mx-auto grid max-w-[86rem] items-center gap-12 px-5 py-24 md:px-10 md:py-28 lg:grid-cols-[22rem_1fr] lg:gap-20">
          <PhotoPlaceholder label={`${t.common.photo} · ${h.quote.author}`} className="reveal aspect-[3/4] max-w-sm" />
          <figure className="reveal">
            <blockquote className="font-display text-[clamp(1.8rem,3.2vw,2.85rem)] leading-[1.28] italic">
              {locale === "fr" ? `« ${h.quote.text} »` : `“${h.quote.text}”`}
            </blockquote>
            <figcaption className="mt-8 font-brand text-xs tracking-[0.3em] text-bronze uppercase">
              {h.quote.author} · {h.quote.role}
            </figcaption>
          </figure>
        </div>
      </section>
    </>
  );
}
