import "server-only";

import { company } from "@/content/company";
import { getMetier } from "@/content/metiers";
import type { Locale } from "@/i18n/config";
import en from "@/i18n/dictionaries/en";
import fr from "@/i18n/dictionaries/fr";
import type { Lead } from "@/lib/leads";

/**
 * Gabarits des courriels transactionnels, charte « Ivoire & Or ».
 * Mise en page en tableaux et styles en ligne : seule forme rendue de façon fiable
 * par Outlook, Gmail et les messageries mobiles. Aucune image distante.
 */

export type MailContent = { subject: string; html: string; text: string };

const dictionaries = { fr, en } satisfies Record<Locale, typeof fr>;

const C = {
  ivory: "#f7f2e8",
  sand: "#efe7d7",
  line: "#d8cdb8",
  ink: "#1a1814",
  inkSoft: "#4a453d",
  muted: "#6b655b",
  bronze: "#8a5a06",
  gold: "#f0b424",
  night: "#0e0d0c",
  onNight: "#d9d3c7",
};
const serif = "Georgia,'Times New Roman',serif";
const sans = "'Helvetica Neue',Arial,sans-serif";

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const fill = (template: string, values: Record<string, string>) =>
  template.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? "");

/**
 * Le nom saisi n'est repris dans l'accusé de réception que s'il ressemble à un nom :
 * lettres, espaces, traits d'union, apostrophes. Le formulaire ne peut ainsi pas servir
 * à faire envoyer un lien ou un texte arbitraire à un tiers.
 */
function safeName(name: string): string | null {
  const trimmed = name.trim().replace(/\s+/g, " ");
  return trimmed.length <= 60 && /^[\p{L}][\p{L}\p{M} '’.-]*$/u.test(trimmed) ? trimmed : null;
}

function layout(lang: Locale, preheader: string, body: string): string {
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light">
<title>ORIMEXO</title>
</head>
<body style="margin:0;padding:0;background:${C.sand};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${escapeHtml(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.sand};">
<tr><td align="center" style="padding:32px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:${C.ivory};border:1px solid ${C.line};">
<tr><td style="background:${C.night};padding:28px 36px;border-bottom:2px solid ${C.gold};">
<span style="font-family:${serif};font-size:22px;letter-spacing:6px;color:${C.gold};">ORIMEXO</span><br>
<span style="font-family:${sans};font-size:11px;letter-spacing:2px;text-transform:uppercase;color:${C.onNight};">${escapeHtml(company.tagline)}</span>
</td></tr>
<tr><td style="padding:36px;font-family:${sans};font-size:15px;line-height:1.65;color:${C.ink};">
${body}
</td></tr>
<tr><td style="padding:24px 36px;border-top:1px solid ${C.line};font-family:${sans};font-size:12px;line-height:1.6;color:${C.muted};">
<strong style="color:${C.inkSoft};">${escapeHtml(company.legalName)}</strong><br>
${company.headOffice.lines.map(escapeHtml).join(" · ")}<br>
${company.phones.map((p) => escapeHtml(p.display)).join(" · ")} · <a href="${company.website}" style="color:${C.bronze};">orimexo.com</a>
</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;
}

const paragraph = (html: string) => `<p style="margin:0 0 16px;">${html}</p>`;

/* ------------------------------------------------------------------ */
/* Accusé de réception au client, dans sa langue                       */
/* ------------------------------------------------------------------ */

export function clientAcknowledgement(lead: Lead): MailContent {
  const lang: Locale = lead.locale === "en" ? "en" : "fr";
  const t = dictionaries[lang].emails;
  const name = safeName(lead.name);
  const greeting = name ? fill(t.greeting, { name }) : t.greetingAnonymous;
  const phone = company.phones[0].display;

  let intro: string;
  let services: string[] = [];
  if (lead.kind === "quote") {
    const metier = getMetier(lead.metier);
    intro = fill(t.quoteIntro, { metier: metier?.name ?? "" });
    // Seules les prestations du catalogue sont reprises, jamais un texte libre.
    const known = new Set(metier?.quote.services[lang] ?? []);
    services = lead.services.filter((s) => known.has(s));
  } else {
    intro = t.contactIntro;
  }
  const subject = lead.kind === "quote" ? t.quoteSubject : t.contactSubject;
  const urgent = fill(t.urgent, { phone });

  const servicesHtml = services.length
    ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:8px 0 24px;border-left:2px solid ${C.gold};background:${C.sand};">
<tr><td style="padding:16px 20px;">
<div style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:${C.bronze};margin-bottom:8px;">${escapeHtml(t.servicesLabel)}</div>
${services.map((s) => `<div style="color:${C.ink};">${escapeHtml(s)}</div>`).join("\n")}
</td></tr></table>`
    : "";

  const html = layout(
    lang,
    intro,
    [
      `<p style="margin:0 0 20px;font-family:${serif};font-size:24px;line-height:1.3;color:${C.ink};">${escapeHtml(greeting)}</p>`,
      paragraph(escapeHtml(intro)),
      servicesHtml,
      paragraph(
        escapeHtml(urgent).replace(
          escapeHtml(phone),
          `<a href="tel:${company.phones[0].tel}" style="color:${C.bronze};text-decoration:none;font-weight:bold;">${escapeHtml(phone)}</a>`,
        ),
      ),
      `<p style="margin:24px 0 0;font-family:${serif};font-size:17px;color:${C.inkSoft};">${escapeHtml(t.signature)}</p>`,
      `<p style="margin:28px 0 0;font-size:12px;line-height:1.55;color:${C.muted};">${escapeHtml(t.automatic)}</p>`,
    ].join("\n"),
  );

  const text = [
    greeting,
    "",
    intro,
    ...(services.length ? ["", `${t.servicesLabel} :`, ...services.map((s) => `- ${s}`)] : []),
    "",
    urgent,
    "",
    t.signature,
    "",
    "--",
    t.automatic,
  ].join("\n");

  return { subject, html, text };
}

/* ------------------------------------------------------------------ */
/* Notification interne à l'équipe ORIMEXO (en français)               */
/* ------------------------------------------------------------------ */

type Row = [label: string, value: string];

function rowsHtml(rows: Row[]): string {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin:0 0 24px;">
${rows
  .map(
    ([label, value]) => `<tr>
<td valign="top" style="padding:10px 16px 10px 0;border-bottom:1px solid ${C.line};width:34%;font-size:12px;letter-spacing:1px;text-transform:uppercase;color:${C.bronze};">${escapeHtml(label)}</td>
<td valign="top" style="padding:10px 0;border-bottom:1px solid ${C.line};color:${C.ink};white-space:pre-wrap;">${escapeHtml(value)}</td>
</tr>`,
  )
  .join("\n")}
</table>`;
}

const dakarTime = (date: Date) =>
  new Intl.DateTimeFormat("fr-FR", { dateStyle: "full", timeStyle: "short", timeZone: "Africa/Dakar" }).format(date);

export function teamNotification(lead: Lead, receivedAt: Date): MailContent {
  const contactRows: Row[] = [
    ["Nom", lead.name],
    ...(lead.kind === "quote" && lead.company ? ([["Entreprise", lead.company]] as Row[]) : []),
    ["Courriel", lead.email],
    ["Téléphone", lead.phone || "Non renseigné"],
    ["Langue", lead.locale === "en" ? "Anglais" : "Français"],
    ["Reçue le", `${dakarTime(receivedAt)} (heure de Dakar)`],
  ];

  let title: string;
  let subject: string;
  let requestRows: Row[];
  let freeText: [label: string, value: string] | null;

  if (lead.kind === "quote") {
    const metier = getMetier(lead.metier);
    const metierName = metier ? `ORIMEXO ${metier.name}` : lead.metier;
    title = "Nouvelle demande de devis";
    subject = `[Devis] ${metierName} · ${lead.name}${lead.company ? ` (${lead.company})` : ""}`;
    requestRows = [
      ["Métier", metierName],
      ["Prestations", lead.services.length ? lead.services.join("\n") : "Aucune sélectionnée"],
      ...(metier?.quote.fields ?? [])
        .filter((f) => lead.answers[f.id])
        .map((f): Row => [f.label.fr, lead.answers[f.id]]),
    ];
    freeText = lead.details ? ["Précisions du client", lead.details] : null;
  } else {
    title = "Nouveau message de contact";
    subject = `[Contact] ${lead.subject} · ${lead.name}`;
    requestRows = [["Objet", lead.subject]];
    freeText = ["Message", lead.message];
  }

  const html = layout(
    "fr",
    subject,
    [
      `<p style="margin:0 0 6px;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:${C.bronze};">Site orimexo.com</p>`,
      `<p style="margin:0 0 24px;font-family:${serif};font-size:26px;line-height:1.25;color:${C.ink};">${escapeHtml(title)}</p>`,
      rowsHtml(requestRows),
      freeText
        ? `<div style="font-size:12px;letter-spacing:1px;text-transform:uppercase;color:${C.bronze};margin:0 0 8px;">${escapeHtml(freeText[0])}</div>
<div style="padding:16px 20px;background:${C.sand};border-left:2px solid ${C.gold};white-space:pre-wrap;margin:0 0 24px;">${escapeHtml(freeText[1])}</div>`
        : "",
      `<div style="font-size:12px;letter-spacing:1px;text-transform:uppercase;color:${C.bronze};margin:0 0 8px;">Client</div>`,
      rowsHtml(contactRows),
      paragraph(
        `<span style="color:${C.muted};font-size:13px;">Répondez directement à ce courriel pour écrire au client.</span>`,
      ),
    ].join("\n"),
  );

  const text = [
    title.toUpperCase(),
    "",
    ...requestRows.map(([l, v]) => `${l} : ${v}`),
    ...(freeText ? ["", `${freeText[0]} :`, freeText[1]] : []),
    "",
    "CLIENT",
    ...contactRows.map(([l, v]) => `${l} : ${v}`),
    "",
    "Répondez directement à ce courriel pour écrire au client.",
  ].join("\n");

  return { subject: subject.replace(/[\r\n]+/g, " ").slice(0, 200), html, text };
}
