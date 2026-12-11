"use client";

import Link from "next/link";
import { startTransition, useActionState, useRef, useState, type FormEvent } from "react";
import type { Dictionary } from "@/i18n/dictionaries/fr";
import { submitQuote, type FormState } from "@/app/[lang]/devis/actions";
import { cn } from "@/lib/cn";
import { buttonClass, ArrowIcon } from "@/components/ui/ButtonLink";
import { ConsentField, Honeypot, TextArea, TextField } from "./Field";

export type QuoteMetier = {
  slug: string;
  name: string;
  hint: string;
  fields: { id: string; label: string; placeholder: string }[];
  services: string[];
};

const initial: FormState = { status: "idle" };

/**
 * Demande de devis en trois étapes (exigence SITE-03) :
 * les questions de l'étape 2 dépendent du métier choisi.
 * Toutes les étapes vivent dans un seul formulaire : les réponses sont conservées en revenant en arrière.
 */
export function QuoteForm({
  locale,
  t,
  metiers,
  initialMetier,
  initialDetails,
  homeHref,
}: {
  locale: string;
  t: Dictionary["quote"];
  metiers: QuoteMetier[];
  initialMetier?: string;
  initialDetails?: string;
  homeHref: string;
}) {
  const [state, action, pending] = useActionState(submitQuote, initial);
  const [step, setStep] = useState(initialMetier ? 2 : 1);
  const [slug, setSlug] = useState(initialMetier ?? "");
  const [chosen, setChosen] = useState<string[]>([]);
  const [stepError, setStepError] = useState(false);
  const topRef = useRef<HTMLDivElement>(null);

  const metier = metiers.find((m) => m.slug === slug);
  const err = (key: string) => (state.errors?.[key] ? t.errors[state.errors[key]!] : undefined);

  // Une erreur serveur sur les coordonnées ramène à l'étape 3, sur le métier à l'étape 1.
  const [seenState, setSeenState] = useState(state);
  if (state !== seenState) {
    setSeenState(state);
    if (state.errors?.metier) setStep(1);
    else if (state.errors) setStep(3);
  }

  // Envoi manuel : contrairement à <form action>, React ne vide pas les champs, utile si le serveur signale une erreur.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    startTransition(() => action(data));
  };

  const go = (next: number) => {
    if (next > 1 && !metier) {
      setStepError(true);
      return;
    }
    setStepError(false);
    setStep(next);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  if (state.status === "success") {
    return (
      <div role="status" className="rise border border-gold/40 bg-night p-10 text-ivory md:p-14">
        <p className="font-brand text-xs tracking-[0.3em] text-gold uppercase">{metier ? `ORIMEXO ${metier.name}` : "ORIMEXO"}</p>
        <h2 className="mt-5 font-display text-[clamp(2.2rem,4vw,3.2rem)] leading-[1.1] font-normal">{t.successTitle}</h2>
        <p className="mt-5 max-w-2xl leading-8 text-on-night">{t.successText}</p>
        <Link href={homeHref} className={buttonClass("outline-light", "mt-9")}>
          {t.home}
        </Link>
      </div>
    );
  }

  return (
    <div ref={topRef} className="grid scroll-mt-28 gap-12 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-16">
      <form onSubmit={onSubmit} noValidate className="relative min-w-0">
        <input type="hidden" name="locale" value={locale} />
        <input type="hidden" name="metier" value={slug} />
        <Honeypot />

        <ol className="grid grid-cols-3 gap-2" aria-label={t.summary}>
          {t.steps.map((label, i) => (
            <li
              key={label}
              aria-current={step === i + 1 ? "step" : undefined}
              className={cn(
                "border-t-2 pt-3 text-xs font-medium tracking-[0.1em] uppercase",
                i + 1 <= step ? "border-gold-deep text-bronze" : "border-line text-muted",
              )}
            >
              <span className="font-brand">{i + 1}</span> · {label}
            </li>
          ))}
        </ol>

        {state.status === "error" && (
          <p role="alert" className="mt-8 border-l-2 border-[#a3261b] bg-white/70 px-4 py-3 text-sm text-[#a3261b]">
            {t.errors[state.message ?? "generic"]}
          </p>
        )}

        {/* Étape 1 : métier */}
        <fieldset hidden={step !== 1} className="mt-10">
          <legend className="font-display text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.05]">{t.step1Title}</legend>
          <p className="mt-3 text-ink-soft">{t.step1Lead}</p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {metiers.map((m) => (
              <label
                key={m.slug}
                className={cn(
                  "flex min-h-28 cursor-pointer flex-col justify-between gap-3 border p-5 transition-colors duration-300 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-gold-deep",
                  slug === m.slug ? "border-ink bg-ink text-ivory" : "border-line bg-white/60 hover:border-ink",
                )}
              >
                <input
                  type="radio"
                  name="metier-choice"
                  value={m.slug}
                  checked={slug === m.slug}
                  onChange={() => {
                    setSlug(m.slug);
                    setChosen([]);
                    setStepError(false);
                  }}
                  className="sr-only"
                />
                <span className="font-display text-[1.65rem] leading-none">{m.name}</span>
                <span className={cn("text-[0.8rem] leading-5", slug === m.slug ? "text-on-night" : "text-muted")}>{m.hint}</span>
              </label>
            ))}
          </div>
          {(stepError || state.errors?.metier) && <p role="alert" className="mt-4 text-sm text-[#a3261b]">{t.errors.metier}</p>}
        </fieldset>

        {/* Étape 2 : besoin, questions propres au métier */}
        <fieldset hidden={step !== 2} className="mt-10">
          <legend className="font-display text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.05]">{t.step2Title}</legend>
          {metier && (
            <>
              <div className="mt-8 grid gap-5 md:grid-cols-3">
                {metier.fields.map((f) => (
                  <TextField key={`${metier.slug}-${f.id}`} name={`q_${f.id}`} label={f.label} placeholder={f.placeholder} />
                ))}
              </div>
              <fieldset className="mt-9">
                <legend className="text-[0.72rem] font-semibold tracking-[0.14em] text-ink-soft uppercase">{t.servicesLabel}</legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {metier.services.map((s) => {
                    const on = chosen.includes(s);
                    return (
                      <label
                        key={s}
                        className={cn(
                          "inline-flex min-h-11 cursor-pointer items-center rounded-full border px-5 text-sm transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-gold-deep",
                          on ? "border-gold bg-gold text-night" : "border-line bg-white/60 hover:border-ink",
                        )}
                      >
                        <input
                          type="checkbox"
                          name="services"
                          value={s}
                          checked={on}
                          onChange={() => setChosen(on ? chosen.filter((c) => c !== s) : [...chosen, s])}
                          className="sr-only"
                        />
                        {s}
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            </>
          )}
          <TextArea
            className="mt-8"
            name="details"
            label={t.detailsLabel}
            placeholder={t.detailsPlaceholder}
            defaultValue={initialDetails}
          />
        </fieldset>

        {/* Étape 3 : coordonnées */}
        <fieldset hidden={step !== 3} className="mt-10">
          <legend className="font-display text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.05]">{t.step3Title}</legend>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <TextField name="name" label={t.name} autoComplete="name" required error={err("name")} />
            <TextField name="company" label={t.company} autoComplete="organization" />
            <TextField name="email" type="email" label={t.email} autoComplete="email" required error={err("email")} />
            <TextField name="phone" type="tel" label={t.phone} autoComplete="tel" placeholder="+221" required error={err("phone")} />
          </div>
          <div className="mt-7">
            <ConsentField label={t.consent} error={err("consent")} />
          </div>
        </fieldset>

        <div className="mt-12 flex flex-wrap justify-between gap-4 border-t border-line pt-7">
          {step > 1 ? (
            <button type="button" onClick={() => go(step - 1)} className={buttonClass("outline")}>
              ← {t.steps[step - 2]}
            </button>
          ) : (
            <span />
          )}
          {step < 3 ? (
            <button type="button" onClick={() => go(step + 1)} className={buttonClass("dark")}>
              {t.steps[step]} <ArrowIcon />
            </button>
          ) : (
            <button type="submit" disabled={pending} className={buttonClass("gold", "disabled:opacity-60")}>
              {pending ? t.sending : t.submit} <ArrowIcon />
            </button>
          )}
        </div>
      </form>

      {/* Récapitulatif vivant */}
      <aside className="self-start border border-line bg-white/70 p-7 lg:sticky lg:top-28" aria-live="polite">
        <p className="eyebrow text-muted">{t.summary}</p>
        <p className="mt-4 font-brand text-xs tracking-[0.2em] text-bronze">ORIMEXO {metier?.name.toUpperCase() ?? "—"}</p>
        <p className="mt-2 font-display text-[1.7rem] leading-tight">{metier?.hint ?? t.step1Title}</p>
        <p className="mt-5 border-t border-line pt-4 text-sm leading-6 text-ink-soft">
          {chosen.length ? chosen.join(" · ") : t.summaryEmpty}
        </p>
        <ul className="mt-5 space-y-2 border-t border-line pt-4 text-sm text-ink-soft">
          {t.promises.map((p) => (
            <li key={p} className="flex gap-2">
              <span aria-hidden="true" className="text-gold-deep">✓</span>
              {p}
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
