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

## Courriels des formulaires

Chaque demande de devis ou de contact envoie deux courriels ([apps/web/src/lib/mail/](apps/web/src/lib/mail/)) :

1. **à l'équipe** (en français, toutes les informations, « Répondre à » sur l'adresse du client) ;
   si cet envoi échoue, le visiteur est invité à réessayer ou à appeler ;
2. **au client**, un accusé de réception dans sa langue, qui ne reprend que des éléments sûrs
   (son nom s'il ressemble à un nom, le métier, les prestations du catalogue) : le formulaire ne peut
   pas servir à faire envoyer un texte libre à un tiers.

Protections : champ piège anti-robot, 5 demandes par connexion et par 10 minutes, échappement HTML,
aucune donnée personnelle dans les journaux. Textes dans les dictionnaires (`emails`).

En développement sans SMTP, les courriels sont écrits dans `apps/web/.outbox/` (fichiers `.eml`, ignorés par git).

## Reste à brancher avant la mise en ligne

- **SMTP de production** : renseigner les variables de [apps/web/.env.example](apps/web/.env.example) chez l'hébergeur
  (fournisseur au choix : Brevo, Mailjet, Amazon SES…), avec un domaine expéditeur authentifié (SPF, DKIM, DMARC).
  Sans SMTP, en production, les formulaires affichent une erreur d'envoi plutôt que de perdre la demande.
- **API du lot 2** : créer la demande via `POST /demandes` dans [apps/web/src/lib/leads.ts](apps/web/src/lib/leads.ts).
- **Données légales** : RCCM, NINEA, capital social et hébergeur dans [apps/web/src/content/company.ts](apps/web/src/content/company.ts).
- **Textes juridiques** : conditions générales, politique de confidentialité et cookies (ORIMEXO et son conseil juridique).
- **Photos** : les emplacements affichent la photo attendue ; remplacer `PhotoPlaceholder` par `next/image` à la livraison.
- **CMS** (Payload ou Strapi) pour que l'équipe ORIMEXO modifie les contenus de `src/content/` sans développeur.
- Horaires d'ouverture, numéro WhatsApp à confirmer, réponses des FAQ marquées « en cours de rédaction ».
- Déclarations à la Commission des Données Personnelles (§ 16.1).
