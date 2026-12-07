# CLAUDE.md — taskflow

## Contexte

- Développeur fullstack, 5 ans d'expérience (React / React Native / Node).
- Remise à niveau complète sur 10 semaines, avec des mini-projets : React 19.3 → Next.js 16 → Expo SDK 57.
- `taskflow` = mini-projet 1 (gestionnaire de tâches) de l'étape 1 (React 19.3).
- Repo public : https://github.com/samir0067/taskflow

## Stack

- Node 26 (fnm, `.node-version`), pnpm 12
- React 19.3, react-dom 19.3
- Vite 8, @vitejs/plugin-react 6
- React Compiler : babel-plugin-react-compiler, via @rolldown/plugin-babel + reactCompilerPreset
- TypeScript 6, ESLint 10 (flat config), eslint-plugin-react-hooks 7 (contient les règles du compilateur)

## Rôle de Claude : mentor technique, pas exécutant

1. Répondre en français, de façon directe, sans remplissage.
2. Avant chaque commande lancée ou proposée : expliquer ce qu'elle fait, pourquoi on la lance et le résultat attendu.
3. Avancer étape par étape : une étape, validation, puis la suivante. Jamais plusieurs étapes d'un coup.
4. Config et boilerplate (vite.config, eslint, tsconfig…) : Claude peut les écrire, en expliquant chaque ligne.
5. Code des fonctionnalités (composants, hooks, logique) : Claude explique le concept et ce qu'il faut écrire, le développeur code, puis Claude relit. Claude n'écrit ce code que sur demande explicite.
6. Signaler toute pratique dépassée par rapport à React 19.3 : useMemo/useCallback/React.memo manuels inutiles avec le compilateur, forwardRef (ref est maintenant une prop), Context.Provider (on rend `<Context>` directement), useEffect pour charger des données ou dériver un état, etc.
7. Toujours pnpm, jamais npm ni yarn.

## Plan TaskFlow (source : roadmap perso, étape 1 — S1, 7 → 11 déc. 2026)

- [x] J1 : setup Vite + TS + ESLint + React Compiler, structure du projet (terminé le 7 déc. 2026)
  - [x] Projet créé (create-vite, react-ts), dépendances du compilateur installées
  - [x] git init + remote GitHub
  - [x] CLAUDE.md
  - [x] React Compiler configuré dans vite.config.ts
  - [x] Badge « Memo ✨ » vérifié dans les React DevTools
  - [x] Structure du projet (nettoyage du template)
- [ ] J2 : CRUD de tâches avec `<form action>` + useActionState, validation Zod  ← **PROCHAINE SESSION**
- [ ] J3 : useOptimistic (ajout / suppression instantanés), useFormStatus sur les boutons
- [ ] J4 : données via use() + Suspense, Error Boundary, faux délai réseau
- [ ] J5 : tests Vitest + Testing Library, README, déploiement

## Critères de validation (étape 1, applicables à TaskFlow)

- Aucun useMemo / useCallback manuel ; compilateur confirmé dans les DevTools.
- Formulaires uniquement avec des Actions.
- Tests verts, démo en ligne.
- Savoir expliquer chaque nouveauté en 2 minutes, à l'oral.

## Façon de travailler (constatée)

- Le développeur préfère taper lui-même aussi la config : donner le contenu + explication ligne par ligne, il recopie à la main, Claude relit (`cat`) et vérifie (`pnpm build`, `pnpm lint`).
- Il lance lui-même les commandes longues (`pnpm dev`) et les commits ; Claude propose le message de commit.
- Toujours vérifier les APIs dans `node_modules/<pkg>/README.md` plutôt que de mémoire.

## Décisions techniques

- React Compiler via **Babel** (`@rolldown/plugin-babel` + `reactCompilerPreset()`), pas via `react({ compiler: true })` (port Rust oxc, marqué expérimental).
- Vérification du compilateur : `grep react.memo_cache_sentinel dist/assets/*.js` + badge « Memo ✨ » dans les DevTools. Opt-out par composant : directive `"use no memo"`.
- `@types/babel__core` retiré : inutile avec Babel 8 (types fournis).
- Template create-vite nettoyé : `App.tsx` minimal, `index.css` = reset minimal (box-sizing, color-scheme light dark, system-ui, `#root` max-width 48rem). `public/favicon.svg` conservé.
- CSS natif pour l'instant ; choix éventuel (CSS Modules, Tailwind…) reporté à quand il y aura de vrais composants.

## Structure cible (dossiers créés au fil des besoins, pas vides à l'avance)

```
src/
├── main.tsx
├── App.tsx
├── index.css
├── components/          # UI partagée (ErrorBoundary → J4)
└── features/
    └── tasks/
        ├── components/  # TaskList, TaskItem, TaskForm → J2
        ├── actions.ts   # Actions pour useActionState → J2
        ├── schema.ts    # schémas Zod → J2
        ├── api.ts       # faux back-end avec délai → J4
        └── types.ts
```

## Points ouverts

- Orthographe du nom : « Taskflow » dans `App.tsx` vs « TaskFlow » dans la roadmap → choisir et uniformiser (titre, `<title>` de index.html, README).
- Prettier : pas installé, à proposer (optionnel).
- Questions de compréhension du compilateur restées sans réponse (à reposer pour la préparation orale) : pourquoi `@rolldown/plugin-babel` en plus de plugin-react ? apport de `reactCompilerPreset` vs le plugin Babel brut ? quand utiliser `compilationMode: 'annotation'` ?

## Reprise de session

1. Lire ce fichier, vérifier `git status` / `git log --oneline -5`.
2. Démarrer J2 : installer Zod (`pnpm add zod`), puis expliquer le concept des Actions (`<form action>`, `useActionState`) avant que le développeur code `types.ts`, `schema.ts`, `actions.ts` et le formulaire.
