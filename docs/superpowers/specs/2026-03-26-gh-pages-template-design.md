# GitHub Pages Template — Design Spec

**Date:** 2026-03-26
**Status:** Approved

## Overview

A reusable starter template for quickly bootstrapping static projects published on GitHub Pages. Based on the `weeks` project's proven stack, stripped down to a lean core and extended with internationalization and responsive design from day one.

## Stack

| Layer | Choice | Notes |
|---|---|---|
| Build | Vite 6 + React 19 + TypeScript | Strict mode enabled |
| UI | Mantine 8 + `@tabler/icons-react` | Consistent with existing projects |
| Styling | Tailwind CSS 4 via `@tailwindcss/vite` | Same setup as `ozzzzz.github.io` |
| Routing | `react-router-dom` v7 + `HashRouter` | Hash routing works on GH Pages without server config |
| i18n | `react-i18next` + `i18next` + `i18next-browser-languagedetector` + `i18next-http-backend` | Runtime JSON loading, browser detection, localStorage persistence |
| Deploy | `gh-pages` npm package | `npm run deploy` builds and pushes `dist/` to `gh-pages` branch |
| Linting | ESLint with `typescript-eslint` | Matches existing project tooling |

## File Structure

```
gh_pages_template/
├── public/
│   └── locales/
│       ├── en/
│       │   └── common.json
│       ├── ru/
│       │   └── common.json
│       └── sr/
│           └── common.json
├── src/
│   ├── components/
│   │   └── Navigation.tsx         # Responsive nav: links + language switcher
│   ├── pages/
│   │   ├── Home.tsx               # Demo home page with translated content
│   │   └── About.tsx              # Demo about page with translated content
│   ├── i18n/
│   │   └── config.ts              # i18next initialization
│   ├── theme.ts                   # Mantine theme configuration
│   ├── App.tsx                    # HashRouter + AppShell + Routes
│   ├── main.tsx                   # Entry point: MantineProvider + i18n + render
│   └── main.css                   # Global styles + Tailwind base
├── index.html
├── vite.config.ts
├── tsconfig.json
├── eslint.config.js
├── package.json
└── LICENSE
```

## Routing

Uses `HashRouter` so all routes work on GitHub Pages static hosting without a server-side redirect.

| Route | Component |
|---|---|
| `/#/` | `Home.tsx` |
| `/#/about` | `About.tsx` |

## Responsive Layout

`AppShell` from Mantine provides the shell. On mobile, the nav collapses behind a `Burger` toggle controlled by `useDisclosure`. Tailwind utility classes handle spacing and layout within pages.

## Internationalization

- **Locales:** English (`en`), Russian (`ru`), Serbian (`sr`)
- **Loading:** `i18next-http-backend` fetches `public/locales/{lang}/common.json` at runtime — compatible with GitHub Pages static hosting
- **Detection:** `i18next-browser-languagedetector` reads browser language on first visit, falls back to `en`
- **Persistence:** detected/selected language stored in `localStorage`
- **Namespace:** single `common` namespace for simplicity
- **Language switcher:** button group in `Navigation` — EN / RU / SR

### Translation key structure

```json
{
  "nav": {
    "home": "Home",
    "about": "About"
  },
  "home": {
    "title": "Hello",
    "subtitle": "Welcome to my project"
  },
  "about": {
    "title": "About"
  }
}
```

## Deploy

```bash
npm run deploy
```

Runs `vite build` then `gh-pages -d dist`, pushing the built output to the `gh-pages` branch of the repository. The `vite.config.ts` sets `base: './'` for correct asset paths.

## Out of Scope

- Redux / global state management (add per-project as needed)
- Three.js or any canvas/WebGL rendering
- Backend, API calls, or authentication
- More than two demo pages (keep it minimal — easy to extend)
