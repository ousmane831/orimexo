import "server-only";

import { mailConfig, sendMail } from "@/lib/mail/transport";
import { clientAcknowledgement, teamNotification } from "@/lib/mail/templates";

export type Lead =
  | {
      kind: "quote";
      locale: string;
      metier: string;
      services: string[];
      answers: Record<string, string>;
      details: string;
      name: string;
      company: string;
      email: string;
      phone: string;
    }
  | {
      kind: "contact";
      locale: string;
      name: string;
      email: string;
      phone: string;
      subject: string;
      message: string;
    };

/** Code d'erreur seul : le message d'un serveur SMTP peut contenir l'adresse du destinataire. */
const reason = (error: unknown) => {
  const e = error as { code?: string; responseCode?: number; name?: string };
  return [e.name, e.code, e.responseCode].filter(Boolean).join(" ");
};

/**
 * Point unique de sortie des demandes du site.
 *
 * Lot 1 : deux courriels transactionnels (§ 12) :
 *  1. notification à l'équipe ORIMEXO, avec « Répondre à » sur l'adresse du client.
 *     Si elle échoue, la demande est refusée et le visiteur invité à réessayer ou appeler ;
 *  2. accusé de réception au client, dans sa langue. Un échec ici ne bloque pas la demande.
 *
 * Lot 2 : création de la demande dans l'outil de pilotage via l'API (POST /demandes),
 * qui attribue le numéro DEM-AAAA-000001 en séquence continue (§ 14.6).
 *
 * Les journaux ne contiennent aucune donnée personnelle (loi 2008-12).
 */
export async function deliverLead(lead: Lead): Promise<void> {
  const receivedAt = new Date();
  const tag = lead.kind === "quote" ? `devis ${lead.metier}` : "contact";

  const team = teamNotification(lead, receivedAt);
  try {
    await sendMail({ to: mailConfig.teamTo, replyTo: { name: lead.name, address: lead.email }, ...team });
  } catch (error) {
    console.error(`[lead] ${tag} : échec de la notification équipe :`, reason(error));
    throw error;
  }

  try {
    await sendMail({ to: lead.email, ...clientAcknowledgement(lead) });
  } catch (error) {
    console.warn(`[lead] ${tag} : accusé de réception non envoyé :`, reason(error));
  }

  console.info(`[lead] ${tag} reçu et transmis`);
}
