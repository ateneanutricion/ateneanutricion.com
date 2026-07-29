# Atenea Nutrición — AGENTS.md

## Quick start

```sh
pnpm install     # runs `nuxt prepare` via postinstall (generates .nuxt/ types)
pnpm dev         # nuxt dev
pnpm lint        # oxlint (replaces ESLint)
pnpm lint:fix    # oxlint --fix
pnpm fmt         # oxfmt (replaces Prettier) — formats CSS, TS, Vue, JSON, YAML
pnpm fmt:check   # oxfmt --check
pnpm build       # branch-aware: production or preview build
```

**No test framework installed — no test commands exist.**  
**No typecheck command (`vue-tsc` / `nuxt typecheck`) configured — CI only runs `fmt:check` + `lint`.**

## Framework & toolchain quirks

- **Nuxt 4** — source lives in `app/` (not root-level `pages/`). `nuxt.config.ts` has `compatibilityDate: '2026-06-16'`.
- **i18n** (`@nuxtjs/i18n` v10): strategy `no_prefix` (no URL locale prefix, detect by domain). Default: `es`. All translations are **inline `<i18n lang="yaml">` blocks** in SFCs — no separate locale files.
- **Color scheme**: `neutral: 'olive'`, `primary: 'fuchsia'` (set in `app/app.config.ts`). `--ui-radius: 0rem` (fully squared).
- **`AppLogo.vue`** is a placeholder using `i-simple-icons:vercel` — needs replacement with the real logo.
- **Node 24**, **TypeScript 6.0.3**, **pnpm 11.17.0** — bleeding-edge toolchain.
- **Deploy target**: Cloudflare Workers (nitro preset). Preview builds via `--envName preview`.

## Lint / format rules (oxlint + oxfmt)

These will fail CI if violated:

- No semicolons, single quotes, always arrow parens
- `oxfmt --sortImports` + `--sortTailwindcss` (imports and Tailwind classes auto-sorted)
- `singleAttributePerLine: true` (one attribute per line in templates)
- `no-console: warn`, `typescript/consistent-type-imports: error`
- Oxlint is type-aware (`"type": true` in `.oxlintrc.json`)

## Architecture notes

- **Design system**: `app/components/Lotus/` — deprecated `Button`, `Card`, `Content`, `Footer`, `Hero`, `Link`, `Navbar`, `Page`, `ProfileCard`. Prefer Nuxt UI over deprecated `Lotus` components.
- **Layouts**: `default` (UHeader + UMain + UFooter) vs `clear` (LotusNavbar + slot + LotusFooter). Pages using `clear`: `nutricion.vue`, `nosotros.vue`..
- **All components use** `<script setup lang="ts">` + typed `defineProps<Props>()`.
- **SEO**: `useSeoMeta()` / `useHead()` per page. OG images in `/public/og-images/`. JSON-LD on index page.
- **Icons**: `@iconify-json/lucide`, `@iconify-json/mdi`, `@iconify-json/ph` — use `i-` prefix classes.
- **Only page using `default` layout with footer nav**: `index.vue`, `epigenetica.vue`.

## CI pipeline

Runs on every push: `pnpm install → pnpm fmt:check → pnpm lint`. No build, no typecheck, no tests.
