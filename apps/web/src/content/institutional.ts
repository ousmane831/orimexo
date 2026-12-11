import type { Localized } from "@/i18n/config";

/**
 * Contenu des pages institutionnelles (cahier des charges § 1.1 à 1.9).
 * Comme metiers.ts, ce fichier sera remplacé par le CMS.
 */

type Block = { title: Localized; text: Localized };

export const groupPage = {
  meta: { fr: "Le groupe", en: "The group" },
  eyebrow: { fr: "Le groupe", en: "The group" },
  title: {
    fr: "Le partenaire de référence de ceux qui exigent des standards internationaux et une connaissance intime du terrain.",
    en: "The partner of choice for those who demand international standards and in-depth knowledge of the ground.",
  },
  intro: {
    fr: "ORIMEXO est un groupe sénégalais de services aux entreprises. Il réunit sous une même marque sept métiers complémentaires, du facility management à la conciergerie haut de gamme, en passant par l’exploitation des bases vie, la mobilité, l’installation des collaborateurs venus de l’étranger, le développement des affaires et l’événementiel.",
    en: "ORIMEXO is a Senegalese business services group. It brings together seven complementary businesses under one brand, from facility management to premium concierge, including remote camp operations, mobility, relocation of employees from abroad, business development and events.",
  },
  location: {
    fr: "Implanté à Diamniadio, au cœur du nouveau pôle économique du pays, entre Dakar, l’aéroport international Blaise Diagne et les zones économiques spéciales, ORIMEXO accompagne les entreprises, les grands projets, les institutions et les groupes internationaux qui investissent au Sénégal.",
    en: "Based in Diamniadio, at the heart of the country’s new economic hub, between Dakar, Blaise Diagne International Airport and the special economic zones, ORIMEXO supports companies, major projects, institutions and international groups investing in Senegal.",
  },
  statements: [
    {
      title: { fr: "Notre mission", en: "Our mission" },
      text: {
        fr: "Prendre en charge les services qui font fonctionner les sites, les équipes et les projets de nos clients, afin qu’ils se consacrent pleinement à leur cœur de métier.",
        en: "To take care of the services that keep our clients’ sites, teams and projects running, so they can focus entirely on their core business.",
      },
    },
    {
      title: { fr: "Notre vision", en: "Our vision" },
      text: {
        fr: "Devenir le groupe de services de référence en Afrique de l’Ouest, à la hauteur des grands acteurs internationaux, avec l’ancrage et l’agilité d’une entreprise locale.",
        en: "To become the leading services group in West Africa, on a par with major international players, with the roots and agility of a local company.",
      },
    },
    {
      title: { fr: "Notre promesse", en: "Our promise" },
      text: { fr: "Un interlocuteur, un engagement, un résultat mesuré.", en: "One point of contact, one commitment, measured results." },
    },
  ] satisfies Block[],
  valuesTitle: { fr: "Nos valeurs", en: "Our values" },
  values: [
    { title: { fr: "Rigueur", en: "Rigour" }, text: { fr: "Des procédures écrites, des contrôles réguliers et des engagements chiffrés dans chaque contrat.", en: "Written procedures, regular checks and quantified commitments in every contract." } },
    { title: { fr: "Discrétion", en: "Discretion" }, text: { fr: "Les informations, les accès et les clés confiés sont traités avec la plus grande confidentialité.", en: "Information, access and keys entrusted to us are handled with the utmost confidentiality." } },
    { title: { fr: "Engagement", en: "Commitment" }, text: { fr: "Une parole tenue, un responsable de compte disponible, des écarts expliqués et corrigés.", en: "Our word kept, an available account manager, gaps explained and corrected." } },
    { title: { fr: "Ancrage local", en: "Local roots" }, text: { fr: "Des emplois et des fournisseurs sénégalais en priorité, au service du développement du pays.", en: "Senegalese jobs and suppliers first, serving the country’s development." } },
    { title: { fr: "Sécurité", en: "Safety" }, text: { fr: "La santé et la sécurité des équipes, des clients et des sites passent avant toute autre considération.", en: "The health and safety of teams, clients and sites come before any other consideration." } },
  ] satisfies Block[],
  strengthsTitle: { fr: "Ce qui nous distingue", en: "What sets us apart" },
  strengths: [
    { title: { fr: "Une entreprise sénégalaise", en: "A Senegalese company" }, text: { fr: "Société de droit sénégalais, ORIMEXO satisfait aux règles de contenu local des donneurs d’ordre.", en: "A company under Senegalese law, ORIMEXO meets principal contractors’ local content rules." } },
    { title: { fr: "Des équipes formées et encadrées", en: "Trained, supervised teams" }, text: { fr: "Des collaborateurs recrutés, formés et évalués par ORIMEXO, encadrés sur chaque site.", en: "Employees recruited, trained and assessed by ORIMEXO, supervised on every site." } },
    { title: { fr: "Des standards internationaux", en: "International standards" }, text: { fr: "Procédures documentées, standards HSE des grands projets, contrôles qualité réguliers.", en: "Documented procedures, HSE standards of major projects, regular quality checks." } },
    { title: { fr: "Un emplacement stratégique", en: "A strategic location" }, text: { fr: "Diamniadio, entre Dakar, l’aéroport international Blaise Diagne et les zones économiques spéciales.", en: "Diamniadio, between Dakar, Blaise Diagne International Airport and the special economic zones." } },
    { title: { fr: "Un réseau de partenaires", en: "A partner network" }, text: { fr: "Des spécialistes sélectionnés pour la santé, la restauration, le droit et la finance.", en: "Selected specialists in health, catering, law and finance." } },
    { title: { fr: "Une capacité de déploiement", en: "Deployment capacity" }, text: { fr: "Des équipes mobilisables rapidement, de Dakar jusqu’aux sites les plus isolés du pays.", en: "Teams that can be deployed quickly, from Dakar to the most remote sites in the country." } },
  ] satisfies Block[],
};

export const sectorsPage = {
  eyebrow: { fr: "Secteurs", en: "Sectors" },
  title: { fr: "Des services pensés pour les exigences de chaque secteur.", en: "Services designed around each sector’s requirements." },
  items: [
    { title: { fr: "Mines, gaz et énergie", en: "Mining, gas and energy" }, text: { fr: "Bases vie, transport des équipes, contenu local", en: "Remote camps, crew transport, local content" }, metiers: ["site-support", "mobility", "business-development"] },
    { title: { fr: "Industrie et zones économiques", en: "Industry and economic zones" }, text: { fr: "Facility management, maintenance, navettes du personnel", en: "Facility management, maintenance, staff shuttles" }, metiers: ["facility", "mobility"] },
    { title: { fr: "Technologie et centres de données", en: "Technology and data centres" }, text: { fr: "Nettoyage technique, maintenance, services généraux", en: "Technical cleaning, maintenance, general services" }, metiers: ["facility"] },
    { title: { fr: "Banques, assurances et sièges", en: "Banks, insurers and head offices" }, text: { fr: "Services généraux, conciergerie d’entreprise, marque blanche", en: "General services, corporate concierge, white label" }, metiers: ["facility", "concierge"] },
    { title: { fr: "Institutions et organisations internationales", en: "Institutions and international organisations" }, text: { fr: "Délégations, conférences, installation des expatriés", en: "Delegations, conferences, expatriate relocation" }, metiers: ["events", "relocation", "mobility"] },
    { title: { fr: "Groupes internationaux et investisseurs", en: "International groups and investors" }, text: { fr: "Implantation, partenariat local, immigration", en: "Market entry, local partnership, immigration" }, metiers: ["business-development", "relocation"] },
  ],
};

export const internationalPage = {
  eyebrow: { fr: "Groupes internationaux", en: "International groups" },
  title: {
    fr: "Votre partenaire local au Sénégal.",
    en: "Your local partner in Senegal.",
  },
  intro: {
    fr: "Les groupes internationaux de services qui interviennent au Sénégal s’appuient sur des entreprises locales, en particulier dans les secteurs soumis au contenu local. ORIMEXO leur propose quatre formes de collaboration.",
    en: "International service groups operating in Senegal rely on local companies, especially in sectors subject to local content rules. ORIMEXO offers them four forms of collaboration.",
  },
  forms: [
    { title: { fr: "Sous-traitance", en: "Subcontracting" }, text: { fr: "Nous exécutons localement tout ou partie de vos contrats, selon vos procédures et vos standards.", en: "We deliver all or part of your contracts locally, following your procedures and standards." } },
    { title: { fr: "Marque blanche", en: "White label" }, text: { fr: "Des prestations délivrées sous votre enseigne, par des équipes formées à vos exigences.", en: "Services delivered under your brand, by teams trained to your requirements." } },
    { title: { fr: "Partenariat de contenu local", en: "Local content partnership" }, text: { fr: "Emplois et achats locaux suivis par contrat et déclarés, pour satisfaire vos obligations.", en: "Local jobs and purchases tracked per contract and reported, to meet your obligations." } },
    { title: { fr: "Coentreprise", en: "Joint venture" }, text: { fr: "Pour les contrats de grande envergure, une structure commune qui associe vos moyens et notre ancrage.", en: "For large-scale contracts, a joint structure combining your resources and our local presence." } },
  ] satisfies Block[],
  cta: { fr: "Parler à notre équipe", en: "Talk to our team" },
  otherLanguage: { fr: "Read in English", en: "Lire en français" },
};

export const commitmentsPage = {
  eyebrow: { fr: "Engagements", en: "Commitments" },
  title: { fr: "Des engagements écrits, mesurés et tenus.", en: "Commitments that are written, measured and kept." },
  items: [
    { title: { fr: "Niveaux de service écrits", en: "Written service levels" }, text: { fr: "Délais d’intervention, taux de présence, pénalités et bonus inscrits au contrat.", en: "Response times, attendance rates, penalties and bonuses written into the contract." } },
    { title: { fr: "Santé, sécurité, environnement", en: "Health, safety, environment" }, text: { fr: "Plan HSE, équipes formées et équipées, registre des incidents.", en: "HSE plan, trained and equipped teams, incident register." } },
    { title: { fr: "Contenu local", en: "Local content" }, text: { fr: "Emplois et fournisseurs sénégalais en priorité, achats locaux suivis et déclarés.", en: "Senegalese jobs and suppliers first, local purchases tracked and reported." } },
    { title: { fr: "Confidentialité", en: "Confidentiality" }, text: { fr: "Informations, accès et clés confiés traités avec la plus grande discrétion.", en: "Information, access and keys entrusted to us handled with the utmost discretion." } },
    { title: { fr: "Méthode", en: "Method" }, text: { fr: "Comprendre, convenir, déployer, mesurer, avec un rapport et des actions correctives chaque mois.", en: "Understand, agree, deploy, measure, with a report and corrective actions every month." } },
  ] satisfies Block[],
  iso: {
    fr: "Les procédures d’ORIMEXO s’inscrivent dans le cadre des normes ISO 9001 pour la qualité, ISO 45001 pour la santé et la sécurité au travail et ISO 14001 pour l’environnement.",
    en: "ORIMEXO’s procedures are aligned with ISO 9001 for quality, ISO 45001 for occupational health and safety, and ISO 14001 for the environment.",
  },
};

export const careersPage = {
  eyebrow: { fr: "Carrières", en: "Careers" },
  title: { fr: "Rejoindre des équipes formées, encadrées et fières de leur travail.", en: "Join teams that are trained, supervised and proud of their work." },
  empty: { fr: "Aucune offre n’est publiée pour le moment.", en: "No job openings are published at the moment." },
  spontaneous: {
    fr: "Envoyez votre candidature spontanée et votre CV à",
    en: "Send your speculative application and CV to",
  },
};

export const clientAreaPage = {
  eyebrow: { fr: "Espace client", en: "Client area" },
  title: { fr: "Votre espace client ouvre bientôt.", en: "Your client area opens soon." },
  text: {
    fr: "Réservation, suivi en temps réel, documents, factures et paiement en ligne : l’espace client est en cours de construction. En attendant, votre responsable de compte reste votre interlocuteur.",
    en: "Booking, real-time tracking, documents, invoices and online payment: the client area is under construction. Meanwhile, your account manager remains your point of contact.",
  },
};
