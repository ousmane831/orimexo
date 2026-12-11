"use server";

import { z } from "zod";
import { getMetier } from "@/content/metiers";
import { headers } from "next/headers";
import { deliverLead, type Lead } from "@/lib/leads";
import { allow } from "@/lib/rate-limit";

export type ErrorCode = "required" | "email" | "phone" | "consent" | "metier";

export type FormState = {
  status: "idle" | "error" | "success";
  errors?: Partial<Record<string, ErrorCode>>;
  /** Erreur d'ensemble : envoi impossible ou trop de demandes. */
  message?: "send" | "rate";
};

/** Limite d'envoi par connexion, puis transmission ; renvoie l'état à afficher. */
async function send(lead: Lead): Promise<FormState> {
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "local";
  if (!allow(ip)) return { status: "error", message: "rate" };
  try {
    await deliverLead(lead);
    return { status: "success" };
  } catch {
    return { status: "error", message: "send" };
  }
}

const phone = z
  .string()
  .trim()
  .regex(/^\+?[0-9 ().-]{8,20}$/, "phone");

const contactFields = {
  name: z.string().trim().min(2, "required").max(120),
  email: z.email("email").max(200),
  phone,
};

/** Convertit les erreurs Zod en codes traduits côté interface. */
function toErrors(error: z.ZodError): FormState["errors"] {
  const errors: Record<string, ErrorCode> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0]);
    if (errors[key]) continue;
    const code = issue.message as ErrorCode;
    errors[key] = ["required", "email", "phone", "consent", "metier"].includes(code) ? code : "required";
  }
  return errors;
}

const quoteSchema = z.object({
  locale: z.enum(["fr", "en"]),
  metier: z.string().refine((slug) => Boolean(getMetier(slug)), "metier"),
  services: z.array(z.string().max(120)).max(12),
  details: z.string().trim().max(4000),
  company: z.string().trim().max(160),
  consent: z.literal("on", "consent"),
  ...contactFields,
});

export async function submitQuote(_prev: FormState, formData: FormData): Promise<FormState> {
  // Champ piège invisible : un robot le remplit, un humain non.
  if (formData.get("website")) return { status: "success" };

  const parsed = quoteSchema.safeParse({
    locale: formData.get("locale"),
    metier: formData.get("metier") ?? "",
    services: formData.getAll("services"),
    details: formData.get("details") ?? "",
    company: formData.get("company") ?? "",
    consent: formData.get("consent") ?? undefined,
    name: formData.get("name") ?? "",
    email: formData.get("email") ?? "",
    phone: formData.get("phone") ?? "",
  });
  if (!parsed.success) return { status: "error", errors: toErrors(parsed.error) };

  const metier = getMetier(parsed.data.metier)!;
  const answers: Record<string, string> = {};
  for (const field of metier.quote.fields) {
    const value = String(formData.get(`q_${field.id}`) ?? "").trim().slice(0, 500);
    if (value) answers[field.id] = value;
  }

  const { consent, ...data } = parsed.data;
  void consent; // accord vérifié par le schéma, non transmis
  return send({ kind: "quote", ...data, answers });
}

const contactSchema = z.object({
  locale: z.enum(["fr", "en"]),
  subject: z.string().trim().min(2, "required").max(200),
  message: z.string().trim().min(5, "required").max(4000),
  consent: z.literal("on", "consent"),
  ...contactFields,
  phone: phone.or(z.literal("")),
});

export async function submitContact(_prev: FormState, formData: FormData): Promise<FormState> {
  if (formData.get("website")) return { status: "success" };

  const parsed = contactSchema.safeParse({
    locale: formData.get("locale"),
    subject: formData.get("subject") ?? "",
    message: formData.get("message") ?? "",
    consent: formData.get("consent") ?? undefined,
    name: formData.get("name") ?? "",
    email: formData.get("email") ?? "",
    phone: formData.get("phone") ?? "",
  });
  if (!parsed.success) return { status: "error", errors: toErrors(parsed.error) };

  const { consent, ...data } = parsed.data;
  void consent;
  return send({ kind: "contact", ...data });
}
