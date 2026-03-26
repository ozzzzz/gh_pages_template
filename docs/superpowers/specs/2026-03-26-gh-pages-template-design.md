# GitHub Pages Template — Design Spec

**Date:** 2026-03-26
**Status:** Approved

## Overview

A reusable starter template for quickly bootstrapping static projects published on GitHub Pages. Based on the `weeks` project's proven stack, stripped down to a lean core and extended with internationalization and responsive design from day one.

## Stack

| Layer | Choice | Notes |
|---|---|---|
| Build | Vite 6 + React 19 + TypeScript | `"strict": true` in tsconfig |
| UI | Mantine 8 + `@tabler/icons-react` | Consistent with existing projects |
| Styling | Tailwind CSS 4 via `@tailwindcss/vite` | Same setup as `ozzzzz.github.io` |
| Routing | `react-router-dom` v7 + `HashRouter` | Classical JSX API (`<HashRouter>` + `<Routes>` + `<Route>`), not v7 framework mode |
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
├── .gitignore                     # Standard Vite scaffold defaults
├── index.html
├── vite.config.ts
├── tsconfig.json
├── eslint.config.js
├── package.json
└── LICENSE                        # BSD 3-Clause (already present)
```

No `README.md` is included — the user adds their own per project.

## Routing

Uses `HashRouter` so all routes work on GitHub Pages static hosting without server-side redirect configuration. No `404.html` trick is needed — `HashRouter` never triggers a server-side navigation.

| Route | Component |
|---|---|
| `/#/` | `Home.tsx` |
| `/#/about` | `About.tsx` |

Uses the classical JSX-based routing API (`<HashRouter>`, `<Routes>`, `<Route>`), not the React Router v7 file-based framework mode.

## Responsive Layout

`AppShell` is configured with a `header` (always visible) and a `navbar` (visible on desktop, toggled by `Burger` on mobile). The `Burger` button sits in the header. On mobile, the navbar opens as a side drawer; it closes automatically when a nav link is clicked. `AppShell.Header` height: 60px. `AppShell.Navbar` width: 200px (desktop), full-height drawer on mobile. Tailwind utility classes handle spacing and layout within pages.

## Internationalization

- **Locales:** English (`en`), Russian (`ru`), Serbian (`sr`)
- **Loading:** `i18next-http-backend` with `loadPath: './locales/{{lng}}/{{ns}}.json'` (relative path). This matches Vite's `base: './'` setting and resolves correctly from `index.html` on GitHub Pages for both root repos and project repos.
- **Detection:** `i18next-browser-languagedetector` reads browser language on first visit, falls back to `en`
- **Persistence:** detected/selected language stored in `localStorage`
- **Namespace:** single `common` namespace for simplicity
- **Language switcher:** `SegmentedControl` component in the header with values `EN`, `RU`, `SR`

### Translation key structure (illustrative — expand per project)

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
    "title": "About",
    "body": "This is the about page."
  }
}
```

## Vite Configuration

`base: './'` — assets use paths relative to `index.html`. This works correctly with `HashRouter` because the browser never navigates away from `index.html`; all routing changes only the hash portion of the URL. **When using this template, no change to `base` is required for GitHub Pages deployment.**

## TypeScript Configuration

`tsconfig.json` enables `"strict": true`. No additional strictness flags beyond that.

## Deploy

```bash
npm run deploy
```

Runs `vite build` then `gh-pages -d dist`, pushing the built output to the `gh-pages` branch of the repository.

## Out of Scope

- Redux / global state management (add per-project as needed)
- Three.js or any canvas/WebGL rendering
- Backend, API calls, or authentication
- More than two demo pages (keep it minimal — easy to extend)
