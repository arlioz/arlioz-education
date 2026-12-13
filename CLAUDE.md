@AGENTS.md

# Arlioz Education

Site vitrine d'Arlioz Education (cours d'informatique, mentorat et revues de code par Guy Moins), branche formation d'Arlioz. Une seule page statique, déployée sur Vercel.

## Stack

- Next.js 16 (App Router, Turbopack, `cacheComponents`), React 19, TypeScript
- Tailwind CSS v4 : tokens dans `@theme` de `app/globals.css`, composants (`.btn`, `.card`, `.hl`, `.eyebrow`…) dans `@layer components`
- Motion (`motion/react`) pour les animations au scroll ; `MotionConfig reducedMotion="user"` dans `components/MotionProvider.tsx`
- Polices via `next/font/google` dans `app/layout.tsx`

Lire la doc embarquée `node_modules/next/dist/docs/` avant d'utiliser une API Next.js (voir AGENTS.md).

## Design

Le site reprend la charte d'arlioz.be ; ne pas inventer une autre identité.

- Titres : Bricolage Grotesque 500 (axe `opsz` chargé), letter-spacing ≈ -0.045em
- Texte : Instrument Sans. Mots mis en avant : Instrument Serif italique en dégradé (`.hl .hl-green|blue|orange`)
- Labels : JetBrains Mono en capitales (`Eyebrow` : « 01 —— POUR QUI »)
- Couleurs : `paper` #0b0d12 (texte), `muted` #505663, fonds `ink` #fff / `ink-2` #f3f5f9 en alternance, orange #fa7f13, bleu #2065cb, vert #2bbe8d. Les variantes `*-text` servent au texte coloré (contraste 4.5:1).
- Le vert est la couleur d'identité d'Education ; le bouton principal reste orange (`.btn-primary`).
- Mouvement : champ de points du hero (`DotField`), titre révélé ligne par ligne (CSS), apparitions au scroll (`Reveal`), ligne du parcours remplie au scroll (`Journey`). Ne pas ajouter d'autres effets décoratifs.

## Contenu

Tous les textes sont dans `content/fr.ts`. Ne pas écrire de texte en dur dans les composants. Le contenu de la première passe est provisoire et doit être validé (publics, formats, parcours, FAQ).

Relire les textes avec le skill antislop (`.claude/skills/detect-ai-slop`) : pas de jargon marketing, verbes simples, majuscule seulement en début de titre.

## Accessibilité

Lien d'évitement, focus visibles, cibles d'au moins 44 px, `prefers-reduced-motion` respecté (CSS et Motion), un seul `h1`, sections liées à leur titre par `aria-labelledby`. Tester à 375 / 768 / 1024 / 1440 px.

## Commandes

```bash
npm run dev     # développement
npm run build   # build de production (doit passer avant tout commit)
npm run lint
```

## Skills du projet

`.claude/skills/` : `frontend-design`, `ui-ux-pro-max` (générateur : `python .claude/skills/ui-ux-pro-max/scripts/search.py "<requête>" --design-system`), `detect-ai-slop`, `remove-ai-slop`, `score-ai-slop` (ces trois-là utilisent `.claude/shared/`).
