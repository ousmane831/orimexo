# Plateforme numérique ORIMEXO

Site institutionnel, espace client, outil de pilotage interne et application de terrain d'ORIMEXO SARL.
Référence fonctionnelle : [ORIMEXO-Cahier-des-charges-plateforme-numerique.pdf](ORIMEXO-Cahier-des-charges-plateforme-numerique.pdf) (v2.0).

## Démarrer

Prérequis : Node.js 20.9 ou plus récent.

```bash
npm install          # à la racine : installe tous les espaces de travail
npm run dev          # site sur http://localhost:3000 (redirige vers /fr ou /en)
npm run build        # build de production
npm run lint
npm run typecheck
```

## Organisation

```
apps/web/            Lot 1 : site institutionnel (Next.js 16, App Router, Tailwind CSS 4)
  src/app/[lang]/    Pages, toutes préfixées par la langue (/fr, /en)
  src/i18n/          Langues et dictionnaires de l'interface (aucun texte en dur)
  src/content/       Contenus : entreprise, 7 métiers, pages institutionnelles (futur CMS)
  src/components/    Mise en page, accueil, métiers, formulaires, éléments d'interface
  src/proxy.ts       Redirection vers la langue du navigateur
brand/               Logos et photo d'accueil préparés pour le web
design/              Sources des maquettes (canevas de conception)
```

Prévu : `apps/api` (NestJS, PostgreSQL) au lot 2, puis `apps/field` (React Native, Expo) au lot 3.

## Charte « Ivoire & Or »

Ivoire pour la lecture, noir et or pour les temps forts. Les couleurs et polices sont définies dans
[apps/web/src/app/globals.css](apps/web/src/app/globals.css) : Cinzel (marque), Cormorant Garamond (titres),
Montserrat (texte). Chaque couple de couleurs utilisé pour du texte respecte le contraste AA (4,5:1 minimum).

## Pages livrées (lot 1)

Accueil, Le groupe, Nos métiers et les 7 pages métier, Secteurs, Groupes internationaux, Engagements,
Carrières, Contact, Demande de devis (3 étapes, questions propres à chaque métier), Espace client (page d'attente),
Mentions légales, 404. Plan du site et robots.txt générés automatiquement.

## Reste à brancher avant la mise en ligne

- **Envoi des demandes** : [apps/web/src/lib/leads.ts](apps/web/src/lib/leads.ts) journalise aujourd'hui les demandes de devis et de contact.
  Brancher l'envoi de courriels (équipe et accusé de réception), puis l'API du lot 2.
- **Données légales** : RCCM, NINEA, capital social et hébergeur dans [apps/web/src/content/company.ts](apps/web/src/content/company.ts).
- **Textes juridiques** : conditions générales, politique de confidentialité et cookies (ORIMEXO et son conseil juridique).
- **Photos** : les emplacements affichent la photo attendue ; remplacer `PhotoPlaceholder` par `next/image` à la livraison.
- **CMS** (Payload ou Strapi) pour que l'équipe ORIMEXO modifie les contenus de `src/content/` sans développeur.
- Horaires d'ouverture, numéro WhatsApp à confirmer, réponses des FAQ marquées « en cours de rédaction ».
- Déclarations à la Commission des Données Personnelles (§ 16.1).
