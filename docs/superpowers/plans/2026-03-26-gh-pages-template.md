# GitHub Pages Template Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a reusable Vite + React + TS + Mantine + Tailwind + react-i18next starter template in `gh_pages_template/` that can be cloned to bootstrap new GitHub Pages projects.

**Architecture:** Static SPA with `HashRouter` (no server config needed on GH Pages). Mantine `AppShell` provides the responsive shell; a `Drawer` component handles the mobile nav. i18next loads translation JSON files at runtime from `public/locales/` using a relative `loadPath` compatible with `base: './'`.

**Tech Stack:** Vite 6, React 19, TypeScript (strict), Mantine 8, Tailwind 4 (`@tailwindcss/vite`), react-i18next + i18next-http-backend + i18next-browser-languagedetector, react-router-dom v7 (HashRouter, JSX API), gh-pages

---

## File Map

| File | Responsibility |
|---|---|
| `package.json` | Dependencies, scripts (dev/build/deploy/lint/typecheck) |
| `vite.config.ts` | Vite + React + Tailwind plugins, `base: './'` |
| `tsconfig.json` | TypeScript strict config |
| `eslint.config.js` | ESLint with typescript-eslint + react-hooks |
| `.gitignore` | Standard Vite defaults |
| `index.html` | HTML entry point, no SPA redirect script (HashRouter doesn't need it) |
| `src/main.tsx` | MantineProvider + i18n init + React root render |
| `src/main.css` | Tailwind base import |
| `src/theme.ts` | Mantine theme (neutral color palette matching existing projects) |
| `src/i18n/config.ts` | i18next init: http-backend, browser-detector, localStorage persistence |
| `src/App.tsx` | HashRouter + AppShell + Routes |
| `src/components/Navigation.tsx` | Header with nav links + SegmentedControl language switcher + mobile Drawer |
| `src/pages/Home.tsx` | Demo home page using `useTranslation` |
| `src/pages/About.tsx` | Demo about page using `useTranslation` |
| `public/locales/en/common.json` | English translations |
| `public/locales/ru/common.json` | Russian translations |
| `public/locales/sr/common.json` | Serbian translations |

---

## Task 1: Project scaffold

**Files:**
- Create: `package.json`
- Create: `vite.config.ts`
- Create: `tsconfig.json`
- Create: `eslint.config.js`
- Create: `.gitignore`
- Create: `index.html`

- [ ] **Step 1: Create `package.json`**

```json
{
  "name": "gh-pages-template",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "deploy": "vite build && gh-pages -d dist",
    "typecheck": "tsc --noEmit",
    "lint": "eslint src"
  },
  "dependencies": {
    "@mantine/core": "^8.3.9",
    "@mantine/hooks": "^8.3.9",
    "@tabler/icons-react": "^3.35.0",
    "i18next": "^24.0.0",
    "i18next-browser-languagedetector": "^8.0.0",
    "i18next-http-backend": "^3.0.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "react-i18next": "^15.0.0",
    "react-router-dom": "^7.0.0"
  },
  "devDependencies": {
    "@tailwindcss/vite": "^4.1.0",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "@vitejs/plugin-react": "^4.3.0",
    "eslint": "^9.0.0",
    "eslint-plugin-react-hooks": "^5.0.0",
    "gh-pages": "^6.0.0",
    "tailwindcss": "^4.1.0",
    "typescript": "^5",
    "typescript-eslint": "^8.0.0",
    "vite": "^6.0.0"
  }
}
```

- [ ] **Step 2: Create `vite.config.ts`**

```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: './',
})
```

- [ ] **Step 3: Create `tsconfig.json`**

```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["DOM", "DOM.Iterable", "ESNext"],
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "ESNext",
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "jsx": "react-jsx"
  },
  "include": ["src"],
  "exclude": ["node_modules"]
}
```

- [ ] **Step 4: Create `eslint.config.js`**

```js
import js from "@eslint/js";
import tseslint from "typescript-eslint";
import reactHooks from "eslint-plugin-react-hooks";

export default tseslint.config(
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    plugins: {
      "react-hooks": reactHooks,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
    },
  },
  {
    ignores: ["dist/**", "node_modules/**"],
  },
);
```

- [ ] **Step 5: Create `.gitignore`**

```
node_modules
dist
.DS_Store
*.local
```

- [ ] **Step 6: Create `index.html`**

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>App</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

- [ ] **Step 7: Install dependencies**

Run from `gh_pages_template/`:
```bash
npm install
```
Expected: `node_modules/` created, no errors.

- [ ] **Step 8: Verify typecheck passes on empty project**

```bash
npm run typecheck
```
Expected: exits 0 (no source files yet, that's fine).

- [ ] **Step 9: Commit**

```bash
git add package.json vite.config.ts tsconfig.json eslint.config.js .gitignore index.html package-lock.json
git commit -m "feat: project scaffold"
```

---

## Task 2: Translation files

**Files:**
- Create: `public/locales/en/common.json`
- Create: `public/locales/ru/common.json`
- Create: `public/locales/sr/common.json`

- [ ] **Step 1: Create English translations**

`public/locales/en/common.json`:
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

- [ ] **Step 2: Create Russian translations**

`public/locales/ru/common.json`:
```json
{
  "nav": {
    "home": "Главная",
    "about": "О проекте"
  },
  "home": {
    "title": "Привет",
    "subtitle": "Добро пожаловать в мой проект"
  },
  "about": {
    "title": "О проекте",
    "body": "Это страница «О проекте»."
  }
}
```

- [ ] **Step 3: Create Serbian translations**

`public/locales/sr/common.json`:
```json
{
  "nav": {
    "home": "Почетна",
    "about": "О пројекту"
  },
  "home": {
    "title": "Здраво",
    "subtitle": "Добродошли у мој пројекат"
  },
  "about": {
    "title": "О пројекту",
    "body": "Ово је страница „О пројекту"."
  }
}
```

- [ ] **Step 4: Commit**

```bash
git add public/
git commit -m "feat: add en/ru/sr translation files"
```

---

## Task 3: Theme + CSS

**Files:**
- Create: `src/theme.ts`
- Create: `src/main.css`

- [ ] **Step 1: Create `src/theme.ts`**

```ts
import { createTheme, MantineColorsTuple } from '@mantine/core'

const mainColor: MantineColorsTuple = [
  '#f9f5eb',
  '#eae8e2',
  '#d0cec9',
  '#bdbbb6',
  '#9f9c96',
  '#918e87',
  '#8a877e',
  '#78746b',
  '#6b675c',
  '#5e584a',
]

const theme = createTheme({
  colors: { mainColor },
  primaryColor: 'mainColor',
  primaryShade: 9,
  fontFamily: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  defaultRadius: 'md',
})

export default theme
```

- [ ] **Step 2: Create `src/main.css`**

```css
@import "tailwindcss";

@layer base {
  html,
  body {
    @apply bg-white text-slate-900 antialiased;
  }
}
```

- [ ] **Step 3: Commit**

```bash
git add src/theme.ts src/main.css
git commit -m "feat: add Mantine theme and global CSS"
```

---

## Task 4: i18n config

**Files:**
- Create: `src/i18n/config.ts`

- [ ] **Step 1: Create `src/i18n/config.ts`**

```ts
import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import HttpBackend from 'i18next-http-backend'
import LanguageDetector from 'i18next-browser-languagedetector'

i18n
  .use(HttpBackend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'en',
    supportedLngs: ['en', 'ru', 'sr'],
    defaultNS: 'common',
    ns: ['common'],
    backend: {
      loadPath: './locales/{{lng}}/{{ns}}.json',
    },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
    },
    interpolation: {
      escapeValue: false,
    },
  })

export default i18n
```

- [ ] **Step 2: Commit**

```bash
git add src/i18n/
git commit -m "feat: add i18next config with en/ru/sr and localStorage detection"
```

---

## Task 5: Navigation component

**Files:**
- Create: `src/components/Navigation.tsx`

- [ ] **Step 1: Create `src/components/Navigation.tsx`**

```tsx
import { Burger, Drawer, Group, SegmentedControl, Stack, Text } from '@mantine/core'
import { useDisclosure } from '@mantine/hooks'
import { useTranslation } from 'react-i18next'
import { NavLink, useLocation } from 'react-router-dom'
import i18n from '../i18n/config'

const navLinks = [
  { key: 'nav.home', to: '/' },
  { key: 'nav.about', to: '/about' },
]

const Navigation = () => {
  const { t } = useTranslation()
  const location = useLocation()
  const [opened, { toggle, close }] = useDisclosure(false)

  const isActive = (to: string) =>
    to === '/' ? location.pathname === '/' : location.pathname.startsWith(to)

  const handleLangChange = (lang: string) => {
    i18n.changeLanguage(lang.toLowerCase())
  }

  const currentLang = i18n.language?.slice(0, 2).toUpperCase() ?? 'EN'
  const validLang = ['EN', 'RU', 'SR'].includes(currentLang) ? currentLang : 'EN'

  const Links = ({ onClick }: { onClick?: () => void }) => (
    <>
      {navLinks.map(({ key, to }) => (
        <Text
          key={to}
          component={NavLink}
          to={to}
          fw={isActive(to) ? 700 : 400}
          style={{ textDecoration: 'none' }}
          onClick={onClick}
        >
          {t(key)}
        </Text>
      ))}
    </>
  )

  return (
    <>
      {/* Desktop header */}
      <Group h="100%" px="md" justify="space-between">
        <Group gap="xl" visibleFrom="sm">
          <Links />
        </Group>

        <SegmentedControl
          value={validLang}
          onChange={handleLangChange}
          data={['EN', 'RU', 'SR']}
          size="xs"
        />

        <Burger
          opened={opened}
          onClick={toggle}
          hiddenFrom="sm"
          size="sm"
          aria-label="Toggle navigation"
        />
      </Group>

      {/* Mobile drawer */}
      <Drawer
        opened={opened}
        onClose={close}
        size="100%"
        padding="md"
        hiddenFrom="sm"
      >
        <Stack gap="md" mt="lg">
          <Links onClick={close} />
        </Stack>
      </Drawer>
    </>
  )
}

export default Navigation
```

- [ ] **Step 2: Commit**

```bash
git add src/components/
git commit -m "feat: add Navigation with i18n language switcher and mobile drawer"
```

---

## Task 6: Pages

**Files:**
- Create: `src/pages/Home.tsx`
- Create: `src/pages/About.tsx`

- [ ] **Step 1: Create `src/pages/Home.tsx`**

```tsx
import { Stack, Text, Title } from '@mantine/core'
import { useTranslation } from 'react-i18next'

const Home = () => {
  const { t } = useTranslation()

  return (
    <Stack gap="md" className="max-w-2xl mx-auto py-12 px-4">
      <Title order={1}>{t('home.title')}</Title>
      <Text>{t('home.subtitle')}</Text>
    </Stack>
  )
}

export default Home
```

- [ ] **Step 2: Create `src/pages/About.tsx`**

```tsx
import { Stack, Text, Title } from '@mantine/core'
import { useTranslation } from 'react-i18next'

const About = () => {
  const { t } = useTranslation()

  return (
    <Stack gap="md" className="max-w-2xl mx-auto py-12 px-4">
      <Title order={1}>{t('about.title')}</Title>
      <Text>{t('about.body')}</Text>
    </Stack>
  )
}

export default About
```

- [ ] **Step 3: Commit**

```bash
git add src/pages/
git commit -m "feat: add Home and About demo pages"
```

---

## Task 7: App wiring (App.tsx + main.tsx)

**Files:**
- Create: `src/App.tsx`
- Create: `src/main.tsx`

- [ ] **Step 1: Create `src/App.tsx`**

```tsx
import { AppShell } from '@mantine/core'
import { HashRouter, Route, Routes } from 'react-router-dom'
import Navigation from './components/Navigation'
import About from './pages/About'
import Home from './pages/Home'

const App = () => (
  <HashRouter>
    <AppShell header={{ height: 60 }} padding="md">
      <AppShell.Header>
        <Navigation />
      </AppShell.Header>

      <AppShell.Main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </AppShell.Main>
    </AppShell>
  </HashRouter>
)

export default App
```

- [ ] **Step 2: Create `src/main.tsx`**

```tsx
import '@mantine/core/styles.css'
import './main.css'
import './i18n/config'

import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { MantineProvider } from '@mantine/core'
import App from './App'
import theme from './theme'

const rootElement = document.getElementById('root')
if (!rootElement) throw new Error('Root element not found')

createRoot(rootElement).render(
  <StrictMode>
    <MantineProvider theme={theme}>
      <Suspense fallback={null}>
        <App />
      </Suspense>
    </MantineProvider>
  </StrictMode>
)
```

Note: `<Suspense>` wraps `<App>` because `i18next-http-backend` loads translations asynchronously. Without it React will throw during the initial render before translations are ready. `fallback={null}` renders nothing while loading — acceptable for a fast static host.

- [ ] **Step 3: Verify typecheck**

```bash
npm run typecheck
```
Expected: exits 0, no errors.

- [ ] **Step 4: Verify lint**

```bash
npm run lint
```
Expected: exits 0, no errors.

- [ ] **Step 5: Smoke test in dev server**

```bash
npm run dev
```
Open `http://localhost:5173`. Verify:
- Home page renders with English text
- Navigation links to `/about` work
- Language switcher changes text to Russian / Serbian
- On narrow viewport (< 768px) Burger appears; clicking opens the mobile drawer

- [ ] **Step 6: Commit**

```bash
git add src/App.tsx src/main.tsx
git commit -m "feat: wire up App with AppShell, HashRouter, MantineProvider, and i18n"
```

---

## Task 8: Build verification + deploy script smoke test

- [ ] **Step 1: Run production build**

```bash
npm run build
```
Expected: `dist/` created, no errors.

- [ ] **Step 2: Preview the build**

```bash
npm run preview
```
Open the printed URL (e.g. `http://localhost:4173`). Verify the same checks as Task 7 Step 5.

- [ ] **Step 3: Verify `dist/locales/` exists**

```bash
ls dist/locales/en/
```
Expected: `common.json` present. (Vite copies `public/` contents to `dist/` automatically.)

- [ ] **Step 4: Confirm clean working tree**

`dist/` is in `.gitignore` so nothing to stage. Just verify everything is committed:
```bash
git status
```
Expected: `nothing to commit, working tree clean`.
