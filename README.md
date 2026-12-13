# Arlioz Education

Site vitrine d'Arlioz Education : cours d'informatique, mentorat et revues de code pour les jeunes développeurs, les
écoles et les entreprises. Construit sur le socle du site principal [arlioz.be](https://arlioz.be)
(`arlioz/arlioz-website`) : même design, mêmes composants, mêmes animations.

## Démarrer

```bash
corepack pnpm install
corepack pnpm dev
```

Le site est sur http://localhost:3000 (redirection vers `/fr`, `/en` ou `/nl` selon la langue du navigateur).

## Modifier les textes

Tous les textes sont dans `content/fr.ts`, `content/en.ts` et `content/nl.ts`. L'URL du site et l'adresse de contact
sont dans `lib/site.ts`.

## Déployer sur Vercel

1. Pousser le dépôt sur GitHub.
2. Sur Vercel : **Add New → Project**, importer `arlioz/arlioz-education`. Next.js et pnpm sont détectés
   automatiquement.
3. Ajouter le domaine `education.arlioz.be` dans **Settings → Domains** (ou modifier `site.url` dans `lib/site.ts`).

Vercel Analytics et Speed Insights ne se chargent que sur Vercel.

## Stack

Next.js 16.5, React 19, Tailwind CSS v4, GSAP + Lenis, TypeScript, pnpm.
