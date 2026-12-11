"use client";

import { startTransition, useActionState, type FormEvent } from "react";
import type { Dictionary } from "@/i18n/dictionaries/fr";
import { submitContact, type FormState } from "@/app/[lang]/devis/actions";
import { buttonClass, ArrowIcon } from "@/components/ui/ButtonLink";
import { ConsentField, Honeypot, TextArea, TextField } from "./Field";

const initial: FormState = { status: "idle" };

export function ContactForm({ locale, t, q }: { locale: string; t: Dictionary["contact"]; q: Dictionary["quote"] }) {
  const [state, action, pending] = useActionState(submitContact, initial);
  const err = (key: string) => (state.errors?.[key] ? q.errors[state.errors[key]!] : undefined);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    startTransition(() => action(data));
  };

  if (state.status === "success") {
    return (
      <p role="status" className="rise border border-gold/40 bg-night p-8 font-display text-2xl leading-snug text-ivory">
        {t.success}
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="relative grid gap-5 md:grid-cols-2">
      <input type="hidden" name="locale" value={locale} />
      <Honeypot />
      {state.status === "error" && (
        <p role="alert" className="border-l-2 border-[#a3261b] bg-white/70 px-4 py-3 text-sm text-[#a3261b] md:col-span-2">
          {q.errors[state.message ?? "generic"]}
        </p>
      )}
      <TextField name="name" label={q.name} autoComplete="name" required error={err("name")} />
      <TextField name="email" type="email" label={q.email} autoComplete="email" required error={err("email")} />
      <TextField name="phone" type="tel" label={q.phone} autoComplete="tel" placeholder="+221" error={err("phone")} />
      <TextField name="subject" label={t.subject} required error={err("subject")} />
      <TextArea name="message" label={t.message} required error={err("message")} className="md:col-span-2" />
      <div className="md:col-span-2">
        <ConsentField label={q.consent} error={err("consent")} />
      </div>
      <div className="md:col-span-2">
        <button type="submit" disabled={pending} className={buttonClass("gold", "disabled:opacity-60")}>
          {pending ? q.sending : t.send} <ArrowIcon />
        </button>
      </div>
    </form>
  );
}
