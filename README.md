# Arlioz Education

Site vitrine d'Arlioz Education : cours d'informatique, mentorat et revues de code pour les jeunes développeurs, les écoles et les entreprises. Charte reprise d'[arlioz.be](https://arlioz.be).

## Démarrer

```bash
npm install
npm run dev
```

Le site est sur http://localhost:3000.

## Modifier les textes

Tous les textes sont dans [`content/fr.ts`](content/fr.ts). L'adresse de contact et l'URL du site sont en haut du fichier (`CONTACT_EMAIL`, `SITE_URL`).

## Déployer sur Vercel

1. Pousser le dépôt sur GitHub.
2. Sur Vercel : **Add New → Project**, importer `arlioz/arlioz-education`. Le framework Next.js est détecté automatiquement, aucun réglage n'est nécessaire.
3. Ajouter le domaine (par exemple `education.arlioz.be`) dans **Settings → Domains**, puis mettre à jour `SITE_URL` dans `content/fr.ts` s'il est différent.

## Stack

Next.js 16, React 19, Tailwind CSS v4, Motion, TypeScript.
