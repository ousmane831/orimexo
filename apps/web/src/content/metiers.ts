import type { Localized } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/fr";

/**
 * Les sept métiers d'ORIMEXO (cahier des charges § 1.4, § 11.4 et annexe A).
 * Ce fichier tient lieu de contenu en attendant le CMS : chaque champ deviendra
 * un champ éditable par l'équipe ORIMEXO.
 */

export type ServiceMode = keyof Dictionary["metier"]["modes"];

export interface MetierService {
  title: Localized;
  mode: ServiceMode;
  text: Localized;
  points: Localized<string[]>;
}

export interface QuoteField {
  id: string;
  label: Localized;
  placeholder: Localized;
}

export interface Metier {
  slug: string;
  code: string;
  name: string;
  promise: Localized;
  intro: Localized;
  prestations: Localized;
  clients: Localized;
  /** Description de la photo attendue, affichée tant que la photo n'est pas livrée. */
  photo: Localized;
  services: MetierService[];
  faq: { q: Localized; a?: Localized }[];
  quote: { fields: QuoteField[]; services: Localized<string[]> };
}

const cancelFaq = {
  q: {
    fr: "Puis-je modifier ou annuler une réservation ?",
    en: "Can I change or cancel a booking?",
  },
  a: {
    fr: "Oui, en ligne depuis votre espace client. Les délais de modification gratuite et les éventuels frais sont indiqués avant la confirmation.",
    en: "Yes, online from your client area. Free change deadlines and any fees are shown before you confirm.",
  },
};

const trackFaq = {
  q: {
    fr: "Comment suivre l’avancement de ma demande ?",
    en: "How do I track my request?",
  },
  a: {
    fr: "Chaque changement de statut est daté dans votre espace client, avec le rapport d’intervention, les photos et la signature à la fin de la mission.",
    en: "Every status change is time-stamped in your client area, with the service report, photos and signature at the end of the assignment.",
  },
};

export const metiers: Metier[] = [
  {
    slug: "facility",
    code: "FACILITY",
    name: "Facility",
    promise: {
      fr: "Des sites qui fonctionnent, sans interruption",
      en: "Sites that run without interruption",
    },
    intro: {
      fr: "Propreté et hygiène, maintenance technique, énergie et environnement, services généraux. Chaque passage est prouvé par QR code, chaque équipement suivi, chaque écart corrigé.",
      en: "Cleaning and hygiene, technical maintenance, energy and environment, general services. Every visit is proven by QR code, every asset tracked, every gap corrected.",
    },
    prestations: {
      fr: "Propreté et hygiène, maintenance technique, énergie et environnement, services généraux",
      en: "Cleaning and hygiene, technical maintenance, energy and environment, general services",
    },
    clients: {
      fr: "Sièges, banques, zones économiques, centres de données, administrations",
      en: "Head offices, banks, economic zones, data centres, public administrations",
    },
    photo: { fr: "Hall de siège au petit matin", en: "Head office lobby at dawn" },
    services: [
      {
        title: { fr: "Nettoyage ponctuel ou remise en état", en: "One-off cleaning or post-works clean-up" },
        mode: "immediate",
        text: {
          fr: "Une intervention précise, réservée en ligne, ou sur devis selon la surface.",
          en: "A precise intervention, booked online, or on quotation depending on the surface area.",
        },
        points: {
          fr: ["Prix connu à l’avance pour les petites surfaces", "Photos avant et après", "Check-list signée", "Remise en état après travaux"],
          en: ["Upfront price for small areas", "Before and after photos", "Signed checklist", "Post-construction clean-up"],
        },
      },
      {
        title: { fr: "Contrat de facility management", en: "Facility management contract" },
        mode: "quote",
        text: {
          fr: "Plans de nettoyage par zone, maintenance préventive et services généraux, pilotés par des niveaux de service écrits.",
          en: "Zone-based cleaning plans, preventive maintenance and general services, managed through written service levels.",
        },
        points: {
          fr: ["Plans de nettoyage par zone et fréquences", "QR code par local : passage daté et prouvé", "Registre des équipements et maintenance préventive", "Registre des clés et badges confiés"],
          en: ["Zone cleaning plans and frequencies", "QR code per room: dated, proven visits", "Asset register and preventive maintenance", "Register of keys and badges entrusted"],
        },
      },
    ],
    faq: [
      {
        q: { fr: "Comment prouvez-vous le passage de vos équipes ?", en: "How do you prove your teams’ visits?" },
        a: {
          fr: "Un QR code est posé dans chaque local ou sur chaque équipement. L’agent le scanne à chaque passage : l’heure est enregistrée et visible dans votre espace client.",
          en: "A QR code is placed in each room or on each asset. The agent scans it at every visit: the time is recorded and visible in your client area.",
        },
      },
      {
        q: { fr: "Un occupant peut-il signaler un problème ?", en: "Can an occupant report an issue?" },
        a: {
          fr: "Oui, en scannant le QR code du local, sans compte : il décrit le problème, ajoute une photo, et un ticket est créé pour nos coordinateurs.",
          en: "Yes, by scanning the room’s QR code, without an account: they describe the issue, add a photo, and a ticket is created for our coordinators.",
        },
      },
      trackFaq,
    ],
    quote: {
      fields: [
        { id: "site", label: { fr: "Site et adresse", en: "Site and address" }, placeholder: { fr: "Siège, Diamniadio", en: "Head office, Diamniadio" } },
        { id: "surface", label: { fr: "Surface (m²)", en: "Surface area (m²)" }, placeholder: { fr: "4 500", en: "4,500" } },
        { id: "frequency", label: { fr: "Fréquence souhaitée", en: "Required frequency" }, placeholder: { fr: "Quotidienne", en: "Daily" } },
      ],
      services: {
        fr: ["Propreté et hygiène", "Maintenance technique", "Énergie et environnement", "Services généraux"],
        en: ["Cleaning and hygiene", "Technical maintenance", "Energy and environment", "General services"],
      },
    },
  },
  {
    slug: "site-support",
    code: "SITE SUPPORT",
    name: "Site Support",
    promise: {
      fr: "Des bases vie à la hauteur des opérations",
      en: "Remote camps that match your operations",
    },
    intro: {
      fr: "Hébergement et accès, restauration collective, blanchisserie et vie du camp, pour les mines, les projets gaziers et portuaires et les grands chantiers.",
      en: "Accommodation and access, catering, laundry and camp life for mines, gas and port projects and major construction sites.",
    },
    prestations: {
      fr: "Hébergement et accès, restauration collective, blanchisserie, vie du camp",
      en: "Accommodation and access, catering, laundry, camp life",
    },
    clients: {
      fr: "Mines, projets gaziers et portuaires, grands chantiers",
      en: "Mines, gas and port projects, major construction sites",
    },
    photo: { fr: "Base vie au crépuscule", en: "Remote camp at dusk" },
    services: [
      {
        title: { fr: "Exploitation de base vie", en: "Camp operations" },
        mode: "quote",
        text: {
          fr: "Une base vie exploitée selon les standards HSE des grands projets, avec un suivi quotidien de l’occupation et des repas.",
          en: "A camp run to the HSE standards of major projects, with daily tracking of occupancy and meals.",
        },
        points: {
          fr: ["Plan des chambres et taux d’occupation", "Rotations des équipes", "Comptage des repas par service", "Planning de blanchisserie"],
          en: ["Room plan and occupancy rate", "Crew rotations", "Meal counts per service", "Laundry schedule"],
        },
      },
    ],
    faq: [
      {
        q: { fr: "Intervenez-vous sur des sites isolés ?", en: "Do you operate on remote sites?" },
        a: {
          fr: "Oui. Nos équipes sont mobilisables rapidement, de Dakar jusqu’aux sites les plus isolés du pays.",
          en: "Yes. Our teams can be deployed quickly, from Dakar to the most remote sites in the country.",
        },
      },
      {
        q: { fr: "Comment suivez-vous le contenu local ?", en: "How do you track local content?" },
        a: {
          fr: "Les emplois et les achats locaux sont suivis par contrat et déclarés dans les rapports remis aux donneurs d’ordre.",
          en: "Local jobs and purchases are tracked per contract and reported to the principal contractors.",
        },
      },
      trackFaq,
    ],
    quote: {
      fields: [
        { id: "site", label: { fr: "Site", en: "Site" }, placeholder: { fr: "Projet minier, Kédougou", en: "Mining project, Kédougou" } },
        { id: "headcount", label: { fr: "Effectif à héberger", en: "Headcount to accommodate" }, placeholder: { fr: "350 personnes", en: "350 people" } },
        { id: "duration", label: { fr: "Durée", en: "Duration" }, placeholder: { fr: "24 mois", en: "24 months" } },
      ],
      services: {
        fr: ["Hébergement et accès", "Restauration collective", "Blanchisserie", "Vie du camp"],
        en: ["Accommodation and access", "Catering", "Laundry", "Camp life"],
      },
    },
  },
  {
    slug: "mobility",
    code: "MOBILITY",
    name: "Mobility",
    promise: {
      fr: "Chaque trajet assuré, chaque horaire tenu",
      en: "Every journey covered, every schedule kept",
    },
    intro: {
      fr: "Transport du personnel, gestion de flotte, chauffeurs de direction et transferts depuis l’aéroport international Blaise Diagne. Suivi du véhicule en temps réel, ponctualité mesurée.",
      en: "Staff transport, fleet management, executive chauffeurs and transfers from Blaise Diagne International Airport. Live vehicle tracking, measured punctuality.",
    },
    prestations: {
      fr: "Transport du personnel, gestion de flotte, chauffeurs de direction, transferts aéroport",
      en: "Staff transport, fleet management, executive chauffeurs, airport transfers",
    },
    clients: {
      fr: "Entreprises du pôle de Diamniadio, sociétés portuaires et logistiques, ambassades",
      en: "Companies in the Diamniadio hub, port and logistics companies, embassies",
    },
    photo: { fr: "Berline noire, autoroute à péage, lumière rasante", en: "Black sedan on the toll highway, low sunlight" },
    services: [
      {
        title: { fr: "Transfert aéroport Blaise Diagne", en: "Blaise Diagne airport transfer" },
        mode: "immediate",
        text: {
          fr: "Un chauffeur accueille votre visiteur à son arrivée et le conduit à son hôtel, à vos bureaux ou à Dakar. Le prix est affiché avant de valider.",
          en: "A driver welcomes your visitor on arrival and takes them to their hotel, your offices or Dakar. The price is shown before you confirm.",
        },
        points: {
          fr: ["Numéro de vol, passagers et bagages", "Majoration de nuit affichée", "Nom du chauffeur et immatriculation", "Réservation pour le compte d’un tiers"],
          en: ["Flight number, passengers and luggage", "Night surcharge shown upfront", "Driver name and plate number", "Book on behalf of a guest"],
        },
      },
      {
        title: { fr: "Chauffeur de direction", en: "Executive chauffeur" },
        mode: "immediate",
        text: {
          fr: "Un chauffeur formé, discret et ponctuel, à l’heure ou à la journée, pour vos dirigeants et vos invités.",
          en: "A trained, discreet and punctual chauffeur, by the hour or by the day, for your executives and guests.",
        },
        points: {
          fr: ["À l’heure ou à la journée", "Réservation récurrente", "Position partagée en temps réel", "Carnet de bord numérique"],
          en: ["By the hour or by the day", "Recurring bookings", "Live location sharing", "Digital logbook"],
        },
      },
      {
        title: { fr: "Navette du personnel", en: "Staff shuttle" },
        mode: "quoteThenContract",
        text: {
          fr: "Des itinéraires optimisés, une liste de passagers par trajet et une ponctualité mesurée, rapportée chaque mois.",
          en: "Optimised routes, a passenger list per trip and measured punctuality, reported every month.",
        },
        points: {
          fr: ["Itinéraires optimisés", "Liste des passagers par trajet", "Ponctualité mesurée", "Rapport mensuel"],
          en: ["Optimised routes", "Passenger list per trip", "Measured punctuality", "Monthly report"],
        },
      },
      {
        title: { fr: "Gestion de flotte", en: "Fleet management" },
        mode: "quote",
        text: {
          fr: "Entretien, assurances, carburant, kilométrage et affectation de vos véhicules, suivis dans un seul outil.",
          en: "Maintenance, insurance, fuel, mileage and allocation of your vehicles, tracked in a single tool.",
        },
        points: {
          fr: ["Échéances d’assurance et de visite technique", "Suivi du carburant et du kilométrage", "Affectation des véhicules", "Alertes à 90, 60 et 30 jours"],
          en: ["Insurance and inspection deadlines", "Fuel and mileage tracking", "Vehicle allocation", "Alerts at 90, 60 and 30 days"],
        },
      },
    ],
    faq: [
      { q: { fr: "Que se passe-t-il si le vol a du retard ?", en: "What happens if the flight is delayed?" } },
      { q: { fr: "Puis-je réserver pour un visiteur ou un collaborateur ?", en: "Can I book for a visitor or a colleague?" },
        a: { fr: "Oui, la réservation peut être faite pour le compte d’un tiers : vous indiquez son nom et il reçoit les informations utiles.", en: "Yes, you can book on behalf of someone else: enter their name and they receive the relevant details." } },
      cancelFaq,
    ],
    quote: {
      fields: [
        { id: "route", label: { fr: "Sites à desservir", en: "Sites to serve" }, placeholder: { fr: "Dakar → Diamniadio", en: "Dakar → Diamniadio" } },
        { id: "passengers", label: { fr: "Passagers par jour", en: "Passengers per day" }, placeholder: { fr: "120", en: "120" } },
        { id: "schedule", label: { fr: "Horaires", en: "Schedule" }, placeholder: { fr: "06:30 et 18:00", en: "06:30 and 18:00" } },
      ],
      services: {
        fr: ["Navette du personnel", "Chauffeur de direction", "Transferts aéroport", "Gestion de flotte"],
        en: ["Staff shuttle", "Executive chauffeur", "Airport transfers", "Fleet management"],
      },
    },
  },
  {
    slug: "relocation",
    code: "RELOCATION",
    name: "Relocation",
    promise: {
      fr: "Une arrivée sereine, une installation réussie",
      en: "A calm arrival, a successful settling-in",
    },
    intro: {
      fr: "Immigration, logement d’entreprise, installation, déménagement et départ des collaborateurs venus de l’étranger, avec un dossier suivi étape par étape.",
      en: "Immigration, corporate housing, settling-in, moving and departure for employees relocating from abroad, with a file tracked step by step.",
    },
    prestations: {
      fr: "Immigration, logement d’entreprise, installation, déménagement et départ",
      en: "Immigration, corporate housing, settling-in, moving and departure",
    },
    clients: {
      fr: "Groupes internationaux, organisations internationales, cadres expatriés",
      en: "International groups, international organisations, expatriate executives",
    },
    photo: { fr: "Appartement meublé, vue sur l’océan", en: "Furnished apartment, ocean view" },
    services: [
      {
        title: { fr: "Pack installation", en: "Settling-in package" },
        mode: "staged",
        text: {
          fr: "L’installation d’un collaborateur et de sa famille, de l’arrivée à la première rentrée, avec un dossier unique.",
          en: "Settling in an employee and their family, from arrival to the first school term, in a single file.",
        },
        points: {
          fr: ["Dossier par collaborateur et par famille", "Étapes avec dates prévues et réelles", "Coffre-fort des documents", "Alertes avant l’échéance des titres de séjour"],
          en: ["One file per employee and family", "Steps with planned and actual dates", "Secure document vault", "Alerts before residence permits expire"],
        },
      },
      {
        title: { fr: "Logement d’entreprise meublé", en: "Furnished corporate housing" },
        mode: "availability",
        text: {
          fr: "Des logements meublés réservables selon leurs disponibilités, avec un état des lieux photographique.",
          en: "Furnished homes bookable subject to availability, with a photographic inventory.",
        },
        points: {
          fr: ["Disponibilités en ligne", "État des lieux photographique", "Séjours courts ou longs", "Facturation à l’entreprise"],
          en: ["Online availability", "Photographic inventory", "Short or long stays", "Invoiced to the company"],
        },
      },
    ],
    faq: [
      {
        q: { fr: "Comment anticipez-vous le renouvellement des titres de séjour ?", en: "How do you anticipate residence permit renewals?" },
        a: {
          fr: "Les échéances sont suivies avec des alertes à 90, 60 et 30 jours. Vous voyez l’avancement du renouvellement dans votre espace client.",
          en: "Deadlines are tracked with alerts at 90, 60 and 30 days. You can follow the renewal progress in your client area.",
        },
      },
      { q: { fr: "Accompagnez-vous aussi le départ du collaborateur ?", en: "Do you also handle the employee’s departure?" } },
      trackFaq,
    ],
    quote: {
      fields: [
        { id: "people", label: { fr: "Collaborateurs concernés", en: "Employees concerned" }, placeholder: { fr: "1 cadre, conjoint et 2 enfants", en: "1 manager, spouse and 2 children" } },
        { id: "arrival", label: { fr: "Date d’arrivée", en: "Arrival date" }, placeholder: { fr: "Mars 2027", en: "March 2027" } },
        { id: "origin", label: { fr: "Pays d’origine", en: "Country of origin" }, placeholder: { fr: "France", en: "France" } },
      ],
      services: {
        fr: ["Immigration", "Logement", "Installation", "Déménagement", "Départ"],
        en: ["Immigration", "Housing", "Settling-in", "Moving", "Departure"],
      },
    },
  },
  {
    slug: "business-development",
    code: "BUSINESS DEVELOPMENT",
    name: "Business Development",
    promise: {
      fr: "S’implanter et prospérer au Sénégal",
      en: "Set up and thrive in Senegal",
    },
    intro: {
      fr: "Implantation clé en main, premiers recrutements, fournisseurs et contenu local, prospection : une feuille de route claire pour les investisseurs et les filiales en création.",
      en: "Turnkey set-up, first hires, suppliers and local content, business prospecting: a clear roadmap for investors and new subsidiaries.",
    },
    prestations: {
      fr: "Implantation clé en main, premiers recrutements, fournisseurs et contenu local, prospection",
      en: "Turnkey set-up, first hires, suppliers and local content, prospecting",
    },
    clients: {
      fr: "Investisseurs étrangers, filiales en création, donneurs d’ordre",
      en: "Foreign investors, new subsidiaries, principal contractors",
    },
    photo: { fr: "Salle de conseil, Diamniadio", en: "Boardroom, Diamniadio" },
    services: [
      {
        title: { fr: "Implantation clé en main", en: "Turnkey set-up" },
        mode: "staged",
        text: {
          fr: "Une feuille de route par client, le suivi des formalités et une base de fournisseurs qualifiés.",
          en: "A roadmap per client, tracking of formalities and a base of qualified suppliers.",
        },
        points: {
          fr: ["Feuille de route d’implantation", "Suivi des formalités", "Base de fournisseurs qualifiés", "Rapports de contenu local"],
          en: ["Set-up roadmap", "Formalities tracking", "Qualified supplier base", "Local content reports"],
        },
      },
      {
        title: { fr: "Mission de prospection", en: "Prospecting mission" },
        mode: "staged",
        text: {
          fr: "Un programme de rendez-vous et de visites pour évaluer le marché et rencontrer les bons interlocuteurs.",
          en: "A programme of meetings and visits to assess the market and meet the right people.",
        },
        points: {
          fr: ["Programme sur mesure", "Rendez-vous qualifiés", "Logistique prise en charge", "Compte rendu de mission"],
          en: ["Tailored programme", "Qualified meetings", "Logistics handled", "Mission report"],
        },
      },
    ],
    faq: [
      { q: { fr: "Combien de temps faut-il pour s’implanter ?", en: "How long does it take to set up?" } },
      { q: { fr: "Pouvez-vous recruter nos premiers collaborateurs ?", en: "Can you hire our first employees?" } },
      trackFaq,
    ],
    quote: {
      fields: [
        { id: "activity", label: { fr: "Activité de l’entreprise", en: "Company activity" }, placeholder: { fr: "Logistique portuaire", en: "Port logistics" } },
        { id: "origin", label: { fr: "Pays du siège", en: "Head office country" }, placeholder: { fr: "Maroc", en: "Morocco" } },
        { id: "horizon", label: { fr: "Horizon d’implantation", en: "Set-up horizon" }, placeholder: { fr: "6 mois", en: "6 months" } },
      ],
      services: {
        fr: ["Implantation clé en main", "Premiers recrutements", "Fournisseurs et contenu local", "Prospection"],
        en: ["Turnkey set-up", "First hires", "Suppliers and local content", "Prospecting"],
      },
    },
  },
  {
    slug: "events",
    code: "EVENTS",
    name: "Events",
    promise: {
      fr: "Recevoir au Sénégal, à la hauteur des grands rendez-vous",
      en: "Hosting in Senegal, worthy of major events",
    },
    intro: {
      fr: "Conférences et congrès, délégations officielles, séminaires et accréditation, de l’inscription en ligne au contrôle d’accès.",
      en: "Conferences and congresses, official delegations, seminars and accreditation, from online registration to access control.",
    },
    prestations: {
      fr: "Conférences et congrès, délégations officielles, séminaires, accréditation",
      en: "Conferences and congresses, official delegations, seminars, accreditation",
    },
    clients: {
      fr: "Entreprises, institutions, organisateurs de congrès",
      en: "Companies, institutions, congress organisers",
    },
    photo: { fr: "Centre de conférences, lumière du soir", en: "Conference centre, evening light" },
    services: [
      {
        title: { fr: "Conférence, délégation, séminaire", en: "Conference, delegation, seminar" },
        mode: "staged",
        text: {
          fr: "Un événement organisé de bout en bout, avec les inscriptions, les chambres et les transferts des participants.",
          en: "An event organised end to end, including registrations, rooms and participant transfers.",
        },
        points: {
          fr: ["Inscriptions en ligne", "Badges à QR code et accréditation", "Contrôle d’accès à l’entrée", "Chambres et transferts des participants"],
          en: ["Online registration", "QR code badges and accreditation", "Entrance access control", "Participant rooms and transfers"],
        },
      },
    ],
    faq: [
      { q: { fr: "Combien de temps à l’avance faut-il vous contacter ?", en: "How far in advance should we contact you?" } },
      { q: { fr: "Gérez-vous l’accueil des délégations officielles ?", en: "Do you handle official delegations?" },
        a: { fr: "Oui : accueil, accréditation, transferts et hébergement des délégations font partie du métier Events.", en: "Yes: welcome, accreditation, transfers and accommodation for delegations are part of our Events business." } },
      trackFaq,
    ],
    quote: {
      fields: [
        { id: "type", label: { fr: "Type d’événement", en: "Event type" }, placeholder: { fr: "Congrès international", en: "International congress" } },
        { id: "participants", label: { fr: "Nombre de participants", en: "Number of participants" }, placeholder: { fr: "400", en: "400" } },
        { id: "dates", label: { fr: "Dates", en: "Dates" }, placeholder: { fr: "Juin 2027, 3 jours", en: "June 2027, 3 days" } },
      ],
      services: {
        fr: ["Inscriptions et badges", "Accréditation", "Hébergement", "Transferts", "Logistique sur place"],
        en: ["Registration and badges", "Accreditation", "Accommodation", "Transfers", "On-site logistics"],
      },
    },
  },
  {
    slug: "concierge",
    code: "CONCIERGE",
    name: "Concierge",
    promise: {
      fr: "L’attention réservée à ceux qui comptent",
      en: "The attention reserved for those who matter",
    },
    intro: {
      fr: "Conciergerie d’entreprise, programme Executive, marque blanche et privilèges : un concierge attitré, des préférences retenues, un délai de réponse garanti.",
      en: "Corporate concierge, Executive programme, white label and privileges: a dedicated concierge, remembered preferences, a guaranteed response time.",
    },
    prestations: {
      fr: "Conciergerie d’entreprise, programme Executive, marque blanche, privilèges",
      en: "Corporate concierge, Executive programme, white label, privileges",
    },
    clients: {
      fr: "Employeurs, dirigeants, banques, assureurs, opérateurs",
      en: "Employers, executives, banks, insurers, operators",
    },
    photo: { fr: "Comptoir de conciergerie, laiton et bois", en: "Concierge desk, brass and wood" },
    services: [
      {
        title: { fr: "Conciergerie d’entreprise", en: "Corporate concierge" },
        mode: "subscription",
        text: {
          fr: "Un service offert à vos collaborateurs, dans un cadre défini par l’employeur.",
          en: "A service offered to your employees, within a framework set by the employer.",
        },
        points: {
          fr: ["Demandes en ligne ou par WhatsApp", "Cadre défini par l’employeur", "Suivi des demandes", "Statistiques d’usage"],
          en: ["Requests online or via WhatsApp", "Framework set by the employer", "Request tracking", "Usage statistics"],
        },
      },
      {
        title: { fr: "Programme Executive", en: "Executive programme" },
        mode: "subscription",
        text: {
          fr: "Un accès prioritaire, un concierge attitré et une messagerie directe pour les dirigeants.",
          en: "Priority access, a dedicated concierge and direct messaging for executives.",
        },
        points: {
          fr: ["Concierge attitré", "Carnet de préférences", "Rappels personnalisés", "Délai de réponse garanti"],
          en: ["Dedicated concierge", "Preference book", "Personalised reminders", "Guaranteed response time"],
        },
      },
      {
        title: { fr: "Marque blanche", en: "White label" },
        mode: "quote",
        text: {
          fr: "Une conciergerie aux couleurs de votre banque, de votre assurance ou de votre opérateur, offerte à vos clients.",
          en: "A concierge service in the colours of your bank, insurer or operator, offered to your customers.",
        },
        points: {
          fr: ["Portail à vos couleurs", "Statistiques d’usage", "Facturation par membre", "Rapports réguliers"],
          en: ["Portal in your colours", "Usage statistics", "Per-member billing", "Regular reports"],
        },
      },
    ],
    faq: [
      { q: { fr: "Quel est le délai de réponse du programme Executive ?", en: "What is the Executive programme’s response time?" } },
      { q: { fr: "Mes préférences sont-elles confidentielles ?", en: "Are my preferences kept confidential?" },
        a: { fr: "Oui. La discrétion fait partie de nos valeurs : informations, accès et clés confiés sont traités avec la plus grande confidentialité.", en: "Yes. Discretion is one of our values: information, access and keys entrusted to us are handled with the utmost confidentiality." } },
      trackFaq,
    ],
    quote: {
      fields: [
        { id: "beneficiaries", label: { fr: "Bénéficiaires", en: "Beneficiaries" }, placeholder: { fr: "50 collaborateurs", en: "50 employees" } },
        { id: "programme", label: { fr: "Formule envisagée", en: "Intended plan" }, placeholder: { fr: "Executive, entreprise ou marque blanche", en: "Executive, corporate or white label" } },
        { id: "start", label: { fr: "Démarrage souhaité", en: "Preferred start" }, placeholder: { fr: "Janvier 2027", en: "January 2027" } },
      ],
      services: {
        fr: ["Conciergerie d’entreprise", "Programme Executive", "Marque blanche", "Privilèges"],
        en: ["Corporate concierge", "Executive programme", "White label", "Privileges"],
      },
    },
  },
];

export const getMetier = (slug: string) => metiers.find((m) => m.slug === slug);

/** Secteurs servis (§ 1.5). */
export const sectors: Localized[] = [
  { fr: "Mines, gaz et énergie", en: "Mining, gas and energy" },
  { fr: "Industrie et zones économiques", en: "Industry and economic zones" },
  { fr: "Technologie et centres de données", en: "Technology and data centres" },
  { fr: "Banques, assurances et sièges", en: "Banks, insurers and head offices" },
  { fr: "Institutions et organisations internationales", en: "Institutions and international organisations" },
  { fr: "Groupes internationaux et investisseurs", en: "International groups and investors" },
];
