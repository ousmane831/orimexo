/** Fiche d'identité d'ORIMEXO (cahier des charges, § 1.10). */
export const company = {
  legalName: "ORIMEXO SARL",
  brand: "ORIMEXO",
  tagline: "No challenge too great",
  ceo: "Emma Diouf",
  headOffice: {
    lines: ["SD City, Villa 115", "Pôle urbain de Diamniadio"],
    country: "Sénégal",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=SD+City+P%C3%B4le+urbain+de+Diamniadio",
  },
  agency: {
    lines: ["Immeuble Chester One, Villa 85 bis", "Ngor Almadies, Dakar"],
    country: "Sénégal",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Ngor+Almadies+Dakar",
  },
  phones: [
    { display: "+221 78 123 02 02", tel: "+221781230202" },
    { display: "+221 78 751 26 26", tel: "+221787512626" },
  ],
  /** Numéro utilisé pour le bouton WhatsApp, à confirmer par ORIMEXO. */
  whatsapp: "221781230202",
  email: "contact@orimexo.com",
  website: "https://orimexo.com",
  /** Données légales à communiquer par ORIMEXO (§ 1.10) : affichées « à fournir » tant qu'elles sont nulles. */
  rccm: null as string | null,
  ninea: null as string | null,
  capital: null as string | null,
} as const;

export const telHref = (tel: string) => `tel:${tel}`;
export const whatsappHref = (text?: string) =>
  `https://wa.me/${company.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
