@AGENTS.md

# Arlioz Education

Site vitrine d'Arlioz Education (cours d'informatique, mentorat et revues de code par Guy Moins), branche formation
d'Arlioz. Une page par langue (`/fr`, `/en`, `/nl`), déployée sur Vercel.

## Origine du code

Le socle vient du site principal **arlioz-website** (`github.com/arlioz/arlioz-website`, arlioz.be) : `app/globals.css`,
polices, `components/layout`, `components/motion`, `components/ui`, `lib/`, `proxy.ts`, configuration. Garder ces
fichiers alignés sur arlioz-website : une correction faite là-bas (accessibilité, animations, sécurité) se reporte ici,
et inversement. Ce qui est propre à Education :

- `components/sections/` : Hero, Stats, Audience, Path, Teacher, Formats (Faq et Contact viennent d'arlioz.be)
- `content/` : textes FR/EN/NL et types (`SiteContent` simplifié, sans projets ni pages services)
- le bloc « Arlioz Education » à la fin de `app/globals.css` (dégradé vert du titre, grilles de trois cartes,
  section enseignant)
- `components/ui/EduBadge.tsx` (badge « education » à côté du logo), icônes `GraduationCap` et `School`
- `lib/site.ts` : URL `education.arlioz.be` ; les pages légales sont celles d'arlioz.be (`site.parent.legal`)

## Stack

Next.js 16.5 (App Router, Turbopack, Cache Components, React Compiler), React 19, TypeScript strict, Tailwind CSS v4
(tokens dans `@theme` de `app/globals.css`), GSAP + Lenis, pnpm 10 (via `corepack pnpm` si pnpm n'est pas installé).

Lire la doc embarquée `node_modules/next/dist/docs/` avant d'utiliser une API Next.js (voir AGENTS.md).

## Design

- Thème sombre par défaut, clair si l'appareil est en mode clair (`prefers-color-scheme`), sans bouton. Les composants
  n'utilisent que les tokens de rôle (`ink` = page, `paper` = texte, `line` = filets…). Vérifier les deux thèmes.
- Code couleur : sur Education le vert (transmettre) mène ; l'orange reste la couleur d'action (bouton principal) ; le
  bleu sert au RGPD et aux écoles.
- Animations : reveals en CSS scroll-driven (`rv`, `lm`, `sx-*`, `ln`), GSAP en repli, hero WebGL `ChromaCurrent`. Ne pas
  ajouter d'effets décoratifs en dehors de ce système.

## Contenu

Aucun texte en dur dans les composants : tout est dans `content/fr.ts`, `en.ts`, `nl.ts` (même forme, type
`SiteContent`). Tout changement de texte se fait dans les trois fichiers. Le néerlandais écrit « GDPR » et vouvoie
(« u »). Apostrophe typographique (’) partout.

Le contenu de la première passe (publics, formats, parcours, FAQ, durée du mentorat) est provisoire et doit être validé.

Relire les textes avec le skill antislop (`.claude/skills/detect-ai-slop`). Les tirets cadratins ne servent que de
séparateurs dans les titres de page et les objets d'e-mail.

## Commandes

```bash
corepack pnpm install
corepack pnpm dev          # http://localhost:3000 (redirige vers /fr, /en ou /nl)
corepack pnpm build        # doit passer avant tout commit
corepack pnpm typecheck && corepack pnpm lint && corepack pnpm format:check
```

## Skills du projet

`.claude/skills/` : `frontend-design`, `ui-ux-pro-max` (générateur :
`python .claude/skills/ui-ux-pro-max/scripts/search.py "<requête>" --design-system`), `detect-ai-slop`,
`remove-ai-slop`, `score-ai-slop` (ces trois-là utilisent `.claude/shared/`).
