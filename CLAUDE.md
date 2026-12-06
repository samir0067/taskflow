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

- [ ] J1 : setup Vite + TS + ESLint + React Compiler, structure du projet
  - [x] Projet créé (create-vite, react-ts), dépendances du compilateur installées
  - [x] git init + remote GitHub
  - [x] CLAUDE.md
  - [x] React Compiler configuré dans vite.config.ts
  - [ ] Badge « Memo ✨ » vérifié dans les React DevTools
  - [ ] Structure du projet (nettoyage du template, dossiers)
- [ ] J2 : CRUD de tâches avec `<form action>` + useActionState, validation Zod
- [ ] J3 : useOptimistic (ajout / suppression instantanés), useFormStatus sur les boutons
- [ ] J4 : données via use() + Suspense, Error Boundary, faux délai réseau
- [ ] J5 : tests Vitest + Testing Library, README, déploiement

## Critères de validation (étape 1, applicables à TaskFlow)

- Aucun useMemo / useCallback manuel ; compilateur confirmé dans les DevTools.
- Formulaires uniquement avec des Actions.
- Tests verts, démo en ligne.
- Savoir expliquer chaque nouveauté en 2 minutes, à l'oral.
