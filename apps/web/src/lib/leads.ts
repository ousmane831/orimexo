import "server-only";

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

/**
 * Point unique de sortie des demandes du site.
 *
 * Lot 1 (actuel) : la demande est journalisée côté serveur.
 * À brancher avant la mise en ligne :
 *  - envoi d'un courriel transactionnel à l'équipe et d'un accusé de réception au client (§ 12) ;
 *  - puis, au lot 2, création de la demande dans l'outil de pilotage via l'API (POST /demandes),
 *    qui attribue le numéro DEM-AAAA-000001 en séquence continue (§ 14.6).
 */
export async function deliverLead(lead: Lead): Promise<void> {
  console.info("[lead]", JSON.stringify({ ...lead, receivedAt: new Date().toISOString() }));
}
