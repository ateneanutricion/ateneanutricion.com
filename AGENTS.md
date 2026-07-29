# AGENTS.md — ateneanutricion.com

## Stack

Nuxt 4 + Vue 3 + Nuxt UI 4 + TailwindCSS 4 + TypeScript 6.  
Package manager: **pnpm** (v11.17). Node: 24.  
Deployment: Cloudflare (Nitro preset via `nuxt.config.ts`).

## Commands

| Command                       | Purpose                                                                |
| ----------------------------- | ---------------------------------------------------------------------- |
| `pnpm dev`                    | Dev server on `localhost:3000`                                         |
| `pnpm build`                  | CI-aware: builds production on `main` branch, preview otherwise        |
| `pnpm build:production`       | `NODE_OPTIONS=--max-old-space-size=4096 nuxt build`                    |
| `pnpm build:preview`          | `NODE_OPTIONS=--max-old-space-size=4096 nuxt build --envName preview`  |
| `pnpm generate`               | Static generation                                                      |
| `pnpm preview`                | Preview production build                                               |
| `pnpm fmt` / `pnpm fmt:check` | Format with oxfmt                                                      |
| `pnpm lint` / `pnpm lint:fix` | Lint with oxlint                                                       |
| `pnpm postinstall`            | Runs `nuxt prepare` (generates `.nuxt/` types) – run after any install |

CI runs `pnpm fmt:check && pnpm lint` on every push.

## Code style

- **No semicolons**, single quotes, trailing comma in objects/arrays (oxfmt enforced)
- **oxlint rules** (type-aware): `no-console` = warn, `consistent-type-imports` = error
- **TypeScript 6** — use `import type` for type-only imports
- **Vue**: `<script setup lang="ts">`, Composition API, `<i18n lang="yaml">` blocks for translations
- Components use `interface Props` / `defineProps<Props>()`

## Architecture

```
app/
├── app.vue              ← Root: UApp + NuxtLayout + NuxtPage
├── app.config.ts        ← UI theme colors: primary=teal, neutral=olive
├── error.vue
├── layouts/
│   └── default.vue      ← UHeader + UMain + UFooter (all pages default)
├── pages/
│   ├── index.vue        ← Landing
│   ├── nutricion.vue    ← default layout
│   ├── epigenetica.vue  ← default layout
│   └── nosotros.vue     ← default layout
├── components/
│   ├── AppLogo.vue
│   ├── *Card.vue etc.
│   └── landing/         ← 9 section components for index.vue
│   └── nutricion/       ← 9 section components for nutricion.vue
│   └── epigenetica/     ← 9 section components for epigenetica.vue
│   └── nosotros/        ← 9 section components for nosotros.vue
├── assets/
│   ├── css/main.css     ← Tailwind + @nuxt/ui + custom fonts
│   └── images/          ← Per-page image dirs
└── public/
    ├── robots.txt
    ├── sitemap.txt
    └── og-images/       ← OG images per page
```

## i18n

- Module `@nuxtjs/i18n` with `strategy: 'no_prefix'` — no locale in URL path
- Default locale: `es`, also `en`. Browser language detection disabled.
- Translations live in `<i18n lang="yaml">` blocks inside each `.vue` file (local scope)
- `useLocaleHead()` in `app.vue` for html attrs

## Noteworthy

- **TypeScript 6** — Nuxt 4 generates tsconfig into `.nuxt/`. After `pnpm install`, run `pnpm postinstall` (or `nuxt prepare`) for types to resolve.
- **CSS**: TailwindCSS 4 with `@theme` at-rules (no `tailwind.config.js`). Styling via Nuxt UI `ui` prop overrides.
- **Icons**: Lucide, Simple Icons via `@iconify-json/*` — use `i-{collection}:{name}` classes.
- **Animations**: `motion-v` (not `framer-motion` or Vue Motion).
- **Color mode**: `useColorMode()` toggles dark/light.
- **WhatsApp CTA**: Multiple pages link to `wa.me/5214443159190`.
- **Custom fonts**: `Cabinet Grotesk` (display) and `JetBrains Mono` (mono) — loaded externally (no `@fontsource`).
- **Build artifacts**: `.output/`, `.nuxt/`, `.cache/` are gitignored.
