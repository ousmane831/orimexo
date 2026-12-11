import "server-only";

import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import nodemailer from "nodemailer";
import type { SendMailOptions, Transporter } from "nodemailer";
import { company } from "@/content/company";

/**
 * Transport SMTP indépendant du fournisseur (§ 15 : pas d'enfermement).
 * N'importe quel service SMTP convient : Brevo, Mailjet, Amazon SES, Google Workspace…
 *
 * Sans SMTP_HOST :
 *  - en développement, chaque courriel est écrit dans `.outbox/` (fichier .eml lisible) ;
 *  - en production, l'envoi échoue : mieux vaut un message d'erreur visible
 *    qu'une demande client perdue en silence.
 */

export class MailNotConfiguredError extends Error {
  constructor() {
    super("SMTP non configuré : renseigner SMTP_HOST, MAIL_FROM et MAIL_TEAM_TO.");
    this.name = "MailNotConfiguredError";
  }
}

const env = process.env;

export const mailConfig = {
  from: env.MAIL_FROM || `ORIMEXO <${company.email}>`,
  teamTo: env.MAIL_TEAM_TO || company.email,
};

let transporter: Transporter | null = null;

function smtp(): Transporter | null {
  if (!env.SMTP_HOST) return null;
  if (!transporter) {
    const port = Number(env.SMTP_PORT || 587);
    transporter = nodemailer.createTransport({
      host: env.SMTP_HOST,
      port,
      secure: env.SMTP_SECURE ? env.SMTP_SECURE === "true" : port === 465,
      auth: env.SMTP_USER ? { user: env.SMTP_USER, pass: env.SMTP_PASS } : undefined,
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 20_000,
    });
  }
  return transporter;
}

const outbox = nodemailer.createTransport({ streamTransport: true, buffer: true, newline: "windows" });

export async function sendMail(message: SendMailOptions): Promise<void> {
  const transport = smtp();
  if (transport) {
    await transport.sendMail({ from: mailConfig.from, ...message });
    return;
  }
  if (process.env.NODE_ENV === "production") throw new MailNotConfiguredError();

  const info = await outbox.sendMail({ from: mailConfig.from, ...message });
  const dir = path.join(process.cwd(), ".outbox");
  await mkdir(dir, { recursive: true });
  const file = path.join(dir, `${new Date().toISOString().replace(/[:.]/g, "-")}-${Math.random().toString(36).slice(2, 8)}.eml`);
  await writeFile(file, info.message as Buffer);
  console.info(`[mail] SMTP non configuré : courriel écrit dans ${path.relative(process.cwd(), file)}`);
}
