# CODE.md — Phase 1: Setup + Compatibility Gate

Status: **COMPLETE** — all gates pass (lint, typecheck, tests, production build, prod-server smoke test).

## Environment found

- Node `v24.19.0`, npm `11.17.0`, Git `2.45.2` (Windows).
- Repo was an empty git repo (only README.md).

## Compatibility findings (the reason versions are pinned)

- **`next` latest is 16.3.1** — the plan targets Next.js 15, so scaffolding used `create-next-app@15.5.23` and pinned `next 15.5.23` (the last 15.x; do **not** upgrade Next.js).
- **TypeScript latest is 7.0.2** (new Go-based compiler), **ESLint latest is 10.8.1**, **@types/node latest is 26.2.0** — all three are brand-new majors incompatible with the Next 15.5 toolchain. Pinned to the newest stable within the verified majors instead: TS 5.9.3, ESLint 9.39.5, @types/node 24.13.3.
- **Prisma 7** (7.9.1) is confirmed compatible with Next.js 15 (Vercel's official `with-mysql` example uses the pair). Prisma 7 requires a **driver adapter** and generated client out of `node_modules`:
  - Adapter: `@prisma/adapter-mariadb 7.9.1` (works with MySQL, MariaDB, and MySQL-compatible TiDB Cloud — the TiDB native adapter is still on Prisma 6.x).
  - Generator: `prisma-client` with `output = "../lib/generated/prisma"`; imports come from that generated path.
  - Prisma 7 no longer auto-loads `.env` — `prisma.config.ts` loads `dotenv/config` explicitly.
  - `prisma generate` with zero models succeeds (empty schema is valid).
- **Tailwind v4** (4.3.3) + `@tailwindcss/postcss 4.3.3` scaffolded by the official Next 15.5 template — shadcn/ui (4.18.0) is compatible.
- **npm 11 `allow-scripts` policy** blocked 4 trusted install scripts; approved them explicitly: `prisma`, `@prisma/engines`, `sharp`, `unrs-resolver`.
- **`npm audit`** reports 6 high-severity items; all are **only fixable via breaking upgrades** (Prisma 6 downgrade or Next 16 upgrade) — documented as accepted risks.

## What changed

- Scaffolded Next.js 15.5.23 (pinned, via `create-next-app@15.5.23`) with TS + Tailwind v4 + ESLint flat config + Turbopack.
- Pinned **every** dependency to exact versions (no `^`).
- Added Prisma 7: `prisma.config.ts`, `prisma/schema.prisma` (generator + mysql datasource, **no final schema yet**), `lib/prisma.ts` singleton (PrismaMariaDb adapter, lazy connect).
- Added `lib/utils.ts` (`slugify`) + `lib/utils.test.ts` (Vitest smoke tests).
- Added `vitest.config.mts`, `vitest.config` rename fixed the ESM/CJS warning.
- Added CI skeleton `.github/workflows/ci.yml` (lint → typecheck → test → generate → build on push/PR, Node 24).
- Created scaffolded folders: `actions/`, `components/{ui,public,admin}`, `data/`, `features/`, `hooks/`, `i18n/messages/`, `types/`.
- `.env` + `.env.example` (placeholder `DATABASE_URL`); `.gitignore` extended for `lib/generated/` and `!.env.example`.
- Added scripts: `lint` (`eslint .`), `typecheck` (`tsc --noEmit`), `test` (`vitest run`), `db:generate`, `prebuild` (runs `prisma generate`).
- `README.md` updated with the revised plan summary.

## Final dependency versions (exact pins)

| Package | Version |
|---|---|
| next | 15.5.23 |
| react / react-dom | 19.2.8 |
| @prisma/client | 7.9.1 |
| @prisma/adapter-mariadb | 7.9.1 |
| typescript | 5.9.3 |
| tailwindcss / @tailwindcss/postcss | 4.3.3 |
| eslint / eslint-config-next | 9.39.5 / 15.5.23 |
| @types/node | 24.13.3 |
| @types/react / @types/react-dom | 19.2.18 / 19.2.4 |
| @eslint/eslintrc | 3.3.6 |
- prisma: 7.9.1
- vitest: 4.1.11

## Final folder structure (Phase 1)

```
my-portfolio/
├─ app/                  # layout.tsx, page.tsx, globals.css (scaffold default)
├─ actions/              # (scaffold) future server actions
├─ components/
│  ├─ ui/                # (scaffold) future shadcn primitives
│  ├─ public/            # (scaffold) future public-site components
│  └─ admin/             # (scaffold) future admin components
├─ data/                 # (scaffold) future typed Prisma reads
├─ features/             # (scaffold) future feature slices
├─ hooks/                # (scaffold) future hooks
├─ i18n/messages/        # (scaffold) future en.json / my.json
├─ lib/
│  ├─ generated/prisma/  # generated Prisma Client (gitignored)
│  ├─ prisma.ts          # PrismaClient singleton (PrismaMariaDb adapter)
│  ├─ utils.ts           # slugify
│  └─ utils.test.ts
├─ prisma/
│  └─ schema.prisma      # generator + mysql datasource only (no models yet)
├─ prisma.config.ts      # Prisma 7 config (dotenv + datasource url)
├─ types/                # (scaffold) future types
├─ public/               # scaffold static assets
├─ .github/workflows/ci.yml
├─ .env / .env.example
├─ eslint.config.mjs     # flat config, ignores lib/generated
├─ next.config.ts
├─ package.json / package-lock.json
├─ postcss.config.mjs
├─ tsconfig.json
├─ vitest.config.mts
└─ README.md
```

## Commands executed

```
npx create-next-app@15.5.23 . --typescript --tailwind --eslint --app --no-src-dir --import-alias "@/*" --use-npm --skip-install --yes
npm install
npm approve-scripts prisma @prisma/engines sharp unrs-resolver   # npm 11 allow-scripts
npm rebuild
npx prisma generate
npm run lint        # pass
npm run typecheck   # pass
npm run test        # 3/3 pass
npm run build       # pass (next build --turbopack, static pages)
next start -p 3100  # HTTP 200 smoke test
```

## Warnings / errors

- Prisma 7: "Cannot resolve environment variable DATABASE_URL" — fixed by loading `dotenv/config` in `prisma.config.ts`.
- Vite `configLoader: 'native'` ESM/CJS warning — fixed by renaming `vitest.config.ts` → `vitest.config.mts`.
- `npm audit`: 6 high advisories, all accepted (see table above); re-evaluate at deployment phase.

## Next phase (Phase 2: Design System)

shadcn/ui init (Tailwind v4), define CSS-variable tokens for both themes (Midnight + Clean Light), typography (Inter + JetBrains Mono), spacing scale, base UI primitives (button, card, input, badge, etc.), and the no-flash theme infrastructure is then built in Phase 3.

---

# CODE.md — Phase 2: Design System

Status: **COMPLETE** — lint, typecheck, tests, production build, and prod-server smoke tests all pass.

## Theme decision (refinement from Phase 1 plan)

The plan called for a hand-rolled theme system; `shadcn init` installed `next-themes`. Rather than maintain two theme systems, I standardized on **next-themes** (it implements exactly the plan's strategy — `localStorage` persistence + inline no-flash script + Tailwind `class` strategy + `system` preference) via a single `ThemeProvider` in the root layout. Removed the hand-rolled `hooks/use-theme.ts`.

## Design tokens (centralized in `app/globals.css`)

CSS variables under `:root` (Clean Light) and `.dark` (Midnight), mapped to Tailwind utilities through `@theme inline`. Components reference tokens only — no hard-coded theme colors.

**Clean Light**
| Token | Value |
|---|---|
| background / foreground | `#f8fafc` / `#0f172a` |
| card / card-foreground | `#ffffff` / `#0f172a` |
| primary / primary-foreground | `#2563eb` / `#ffffff` |
| secondary / secondary-foreground | `#eef2f7` / `#0f172a` |
| muted / muted-foreground | `#f1f5f9` / `#64748b` |
| accent / accent-foreground | `#eef2f7` / `#0f172a` |
| destructive / success / warning | `#ef4444` / `#10b981` / `#f59e0b` |
| border / input / ring | `#e2e8f0` / `#e2e8f0` / `#2563eb` |
| radius | `0.625rem` |

**Midnight Developer**
| Token | Value |
|---|---|
| background / foreground | `#050607` / `#f4f6f9` |
| card / card-foreground | `#12151a` / `#f4f6f9` |
| popover / popover-foreground | `#161a21` / `#f4f6f9` |
| primary / primary-foreground | `#3b82f6` / `#ffffff` |
| secondary / secondary-foreground | `#1a1f28` / `#f4f6f9` |
| muted / muted-foreground | `#151922` / `#98a2b3` |
| accent / accent-foreground | `#1a2130` / `#f4f6f9` |
| destructive / success / warning | `#ef4444` / `#10b981` / `#f59e0b` |
| border / input / ring | `rgba(255,255,255,.08)` / `rgba(255,255,255,.12)` / `#3b82f6` |
| radius | `0.625rem` |

Radius scale: `sm=×0.6 · md=×0.8 · lg=base · xl=×1.4 · 2xl=×1.8 · 3xl=×2.2 · 4xl=×2.6`. Fonts: Inter (sans, with Myanmar fallback), JetBrains Mono (mono). Spacing uses Tailwind's 4px scale.

## Typography

- `Inter` via `next/font/google` → `--font-sans` (UI/content), with `"Noto Sans Myanmar"` in the font stack for future Burmese glyph fallback.
- `JetBrains Mono` → `--font-mono` (code, technical accents, slugs, labels).

## Components created

**shadcn/ui primitives (14 + 1 manual):** `button`, `input`, `textarea`, `select`, `card`, `badge`, `dialog`, `dropdown-menu`, `tabs`, `table`, `label`, `sonner` (toast), `separator`, `skeleton`, and `form` (manual — the radix-nova registry doesn't ship it; classic shadcn API wired to react-hook-form + zod).

**Reusable public components:**
- `components/public/brand-icons.tsx` — hand-crafted brand SVG icons (GitHub, LinkedIn, Facebook, Instagram, Telegram), because **lucide-react 1.x removed brand icons**. Email uses lucide `Mail`.
- `lib/social-icons.tsx` — dynamic platform→icon map with `Globe` fallback + `isSupportedPlatform`.
- `components/public/social-link.tsx` / `social-links.tsx` — theme-aware, accessible (aria-label, title, target=_blank, focus-visible ring), responsive flex-wrap, `showLabel` + `className` props.
- `components/public/theme-toggle.tsx` — Sun/Moon animated toggle wired to next-themes.

**Demo:** `app/design-system/page.tsx` — verifies colors, typography, buttons, forms (incl. zod-validated contact form → toast), cards/badges, tabs/table, dialog/dropdown/toasts, social links, responsive grids, theme toggling. Statically rendered, 108 kB.

## Dependencies added (all pinned exact)

`@hookform/resolvers 5.9.1` · `react-hook-form 7.85.0` · `zod 3.25.76` · `class-variance-authority 0.7.1` · `clsx 2.1.1` · `lucide-react 1.33.0` · `next-themes 0.4.6` · `radix-ui 1.6.7` · `sonner 2.0.8` · `tailwind-merge 3.6.0` · `tw-animate-css 1.4.0` · `shadcn 4.18.0` (moved to devDependencies).

## Commands & results

```
npx shadcn@latest init -y -b radix -p nova --no-monorepo --css-variables
npx shadcn@latest add button input textarea select card badge dialog dropdown-menu tabs table form label sonner separator skeleton -y
npm install react-hook-form@7.85.0 @hookform/resolvers@5.9.1 zod@3.25.76
npm run lint        # pass
npm run typecheck   # pass
npm run test        # 3/3 pass
npm run build       # pass — /design-system static (108 kB), / static (5.4 kB)
next start -p 3101  # / and /design-system → HTTP 200
```

## Warnings / errors resolved

- **lucide-react 1.x removed brand icons** → replaced with hand-crafted brand SVG components.
- `react/no-unescaped-entities` on `"midnight"` sample code → wrapped in a JSX expression.
- `@typescript-eslint/no-unused-vars` on map index — removed unused param.
- `shadcn init` interactive preset prompt blocked non-TTY runs — resolved with `-p nova` flag.
- Pre-existing `npm audit` advisories unchanged (still only fixable via Next 16 / Prisma 6).

## Next phase (Phase 2: Design System)

shadcn/ui init (Tailwind v4), define CSS-variable tokens for both themes (Midnight + Clean Light), typography (Inter + JetBrains Mono), spacing scale, base UI primitives (button, card, input, badge, etc.), and the no-flash theme infrastructure is then built in Phase 3.

---

# CODE.md — Phase 2: Design System

Status: **COMPLETE** — lint, typecheck, tests, production build, and prod-server smoke tests all pass.

## Theme decision (refinement from Phase 1 plan)

The plan called for a hand-rolled theme system; `shadcn init` installed `next-themes`. Rather than maintain two theme systems, I standardized on **next-themes** (it implements exactly the plan's strategy — `localStorage` persistence + inline no-flash script + Tailwind `class` strategy + `system` preference) via a single `ThemeProvider` in the root layout. Removed the hand-rolled `hooks/use-theme.ts`.

## Design tokens (centralized in `app/globals.css`)

CSS variables under `:root` (Clean Light) and `.dark` (Midnight), mapped to Tailwind utilities through `@theme inline`. Components reference tokens only — no hard-coded theme colors.

**Clean Light**
| Token | Value |
|---|---|
| background / foreground | `#f8fafc` / `#0f172a` |
| card / card-foreground | `#ffffff` / `#0f172a` |
| primary / primary-foreground | `#2563eb` / `#ffffff` |
| secondary / secondary-foreground | `#eef2f7` / `#0f172a` |
| muted / muted-foreground | `#f1f5f9` / `#64748b` |
| accent / accent-foreground | `#eef2f7` / `#0f172a` |
| destructive / success / warning | `#ef4444` / `#10b981` / `#f59e0b` |
| border / input / ring | `#e2e8f0` / `#e2e8f0` / `#2563eb` |
| radius | `0.625rem` |

**Midnight Developer**
| Token | Value |
|---|---|
| background / foreground | `#050607` / `#f4f6f9` |
| card / card-foreground | `#12151a` / `#f4f6f9` |
| popover / popover-foreground | `#161a21` / `#f4f6f9` |
| primary / primary-foreground | `#3b82f6` / `#ffffff` |
| secondary / secondary-foreground | `#1a1f28` / `#f4f6f9` |
| muted / muted-foreground | `#151922` / `#98a2b3` |
| accent / accent-foreground | `#1a2130` / `#f4f6f9` |
| destructive / success / warning | `#ef4444` / `#10b981` / `#f59e0b` |
| border / input / ring | `rgba(255,255,255,.08)` / `rgba(255,255,255,.12)` / `#3b82f6` |
| radius | `0.625rem` |

Radius scale: `sm=×0.6 · md=×0.8 · lg=base · xl=×1.4 · 2xl=×1.8 · 3xl=×2.2 · 4xl=×2.6`. Fonts: Inter (sans, with Myanmar fallback), JetBrains Mono (mono). Spacing uses Tailwind's 4px scale.

## Typography

- `Inter` via `next/font/google` → `--font-sans` (UI/content), with `"Noto Sans Myanmar"` in the font stack for future Burmese glyph fallback.
- `JetBrains Mono` → `--font-mono` (code, technical accents, slugs, labels).

## Components created

**shadcn/ui primitives (14 + 1 manual):** `button`, `input`, `textarea`, `select`, `card`, `badge`, `dialog`, `dropdown-menu`, `tabs`, `table`, `label`, `sonner` (toast), `separator`, `skeleton`, and `form` (manual — the radix-nova registry doesn't ship it; classic shadcn API wired to react-hook-form + zod).

**Reusable public components:**
- `components/public/brand-icons.tsx` — hand-crafted brand SVG icons (GitHub, LinkedIn, Facebook, Instagram, Telegram), because **lucide-react 1.x removed brand icons**. Email uses lucide `Mail`.
- `lib/social-icons.tsx` — dynamic platform→icon map with `Globe` fallback + `isSupportedPlatform`.
- `components/public/social-link.tsx` / `social-links.tsx` — theme-aware, accessible (aria-label, title, target=_blank, focus-visible ring), responsive flex-wrap, `showLabel` + `className` props.
- `components/public/theme-toggle.tsx` — Sun/Moon animated toggle wired to next-themes.

**Demo:** `app/design-system/page.tsx` — verifies colors, typography, buttons, forms (incl. zod-validated contact form → toast), cards/badges, tabs/table, dialog/dropdown/toasts, social links, responsive grids, theme toggling. Statically rendered, 108 kB.

## Dependencies added (all pinned exact)

`@hookform/resolvers 5.9.1` · `react-hook-form 7.85.0` · `zod 3.25.76` · `class-variance-authority 0.7.1` · `clsx 2.1.1` · `lucide-react 1.33.0` · `next-themes 0.4.6` · `radix-ui 1.6.7` · `sonner 2.0.8` · `tailwind-merge 3.6.0` · `tw-animate-css 1.4.0` · `shadcn 4.18.0` (moved to devDependencies).

## Commands & results

```
npx shadcn@latest init -y -b radix -p nova --no-monorepo --css-variables
npx shadcn@latest add button input textarea select card badge dialog dropdown-menu tabs table form label sonner separator skeleton -y
npm install react-hook-form@7.85.0 @hookform/resolvers@5.9.1 zod@3.25.76
npm run lint        # pass
npm run typecheck   # pass
npm run test        # 3/3 pass
npm run build       # pass — /design-system static (108 kB), / static (5.4 kB)
next start -p 3101  # / and /design-system → HTTP 200
```

## Warnings / errors resolved

- **lucide-react 1.x removed brand icons** → replaced with hand-crafted SVG components.
- `react/no-unescaped-entities` on `"midnight"` sample code → wrapped in a JSX expression.
- `@typescript-eslint/no-unused-vars` on map index — removed unused param.
- `shadcn init` interactive preset prompt blocked non-TTY runs — resolved with `-p nova` flag.
- Pre-existing `npm audit` advisories unchanged (still only fixable via Next 16 / Prisma 6).

## Next phase (Phase 2: Design System)

shadcn/ui init (Tailwind v4), define CSS-variable tokens for both themes (Midnight + Clean Light), typography (Inter + JetBrains Mono), spacing scale, base UI primitives (button, card, input, badge, etc.), and the no-flash theme infrastructure is then built in Phase 3.

---

# CODE.md — Phase 3: Theme System

Status: **COMPLETE** — lint, typecheck, tests, production build, and prod-server smoke tests all pass.

## Theme decision (refinement from Phase 1 plan)

The plan called for a hand-rolled theme system; `shadcn init` installed `next-themes`. Rather than maintain two theme systems, I standardized on **next-themes** (it implements exactly the plan's strategy — `localStorage` persistence + inline no-flash script + Tailwind `class` strategy + `system` preference) via a single `ThemeProvider` in the root layout. Removed the hand-rolled `hooks/use-theme.ts`.

## Design tokens (centralized in `app/globals.css`)

CSS variables under `:root` (Clean Light) and `.dark` (Midnight), mapped to Tailwind utilities through `@theme inline`. Components reference tokens only — no hard-coded theme colors.

**Clean Light**
| Token | Value |
|---|---|
| background / foreground | `#f8fafc` / `#0f172a` |
| card / card-foreground | `#ffffff` / `#0f172a` |
| primary / primary-foreground | `#2563eb` / `#ffffff` |
| secondary / secondary-foreground | `#eef2f7` / `#0f172a` |
| muted / muted-foreground | `#f1f5f9` / `#64748b` |
| accent / accent-foreground | `#eef2f7` / `#0f172a` |
| destructive / success / warning | `#ef4444` / `#10b981` / `#f59e0b` |
| border / input / ring | `#e2e8f0` / `#e2e8f0` / `#2563eb` |
| radius | `0.625rem` |

**Midnight Developer**
| Token | Value |
|---|---|
| background / foreground | `#050607` / `#f4f6f9` |
| card / card-foreground | `#12151a` / `#f4f6f9` |
| popover / popover-foreground | `#161a21` / `#f4f6f9` |
| primary / primary-foreground | `#3b82f6` / `#ffffff` |
| secondary / secondary-foreground | `#1a1f28` / `#f4f6f9` |
| muted / muted-foreground | `#151922` / `#98a2b3` |
| accent / accent-foreground | `#1a2130` / `#f4f6f9` |
| destructive / success / warning | `#ef4444` / `#10b981` / `#f59e0b` |
| border / input / ring | `rgba(255,255,255,.08)` / `rgba(255,255,255,.12)` / `#3b82f6` |
| radius | `0.625rem` |

Radius scale: `sm=×0.6 · md=×0.8 · lg=base · xl=×1.4 · 2xl=×1.8 · 3xl=×2.2 · 4xl=×2.6`. Fonts: Inter (sans, with Myanmar fallback), JetBrains Mono (mono). Spacing uses Tailwind's 4px scale.

## Typography

- `Inter` via `next/font/google` → `--font-sans` (UI/content), with `"Noto Sans Myanmar"` in the font stack for future Burmese glyph fallback.
- `JetBrains Mono` → `--font-mono` (code, technical accents, slugs, labels).

## Components created

**shadcn/ui primitives (14 + 1 manual):** `button`, `input`, `textarea`, `select`, `card`, `badge`, `dialog`, `dropdown-menu`, `tabs`, `table`, `label`, `sonner` (toast), `separator`, `skeleton`, and `form` (manual — the radix-nova registry doesn't ship it; classic shadcn API wired to react-hook-form + zod).

**Reusable public components:**
- `components/public/brand-icons.tsx` — hand-crafted brand SVG icons (GitHub, LinkedIn, Facebook, Instagram, Telegram), because **lucide-react 1.x removed brand icons**. Email uses lucide `Mail`.
- `lib/social-icons.tsx` — dynamic platform→icon map with `Globe` fallback + `isSupportedPlatform`.
- `components/public/social-link.tsx` / `social-links.tsx` — theme-aware, accessible (aria-label, title, target=_blank, focus-visible ring), responsive flex-wrap, `showLabel` + `className` props.
- `components/public/theme-switcher.tsx` — Sun/Moon toggle with accessible labels, focus ring, reduced-motion safe.

**Demo:** `app/design-system/page.tsx` — verifies colors, typography, buttons, forms (incl. zod-validated contact form → toast), cards/badges, tabs/table, dialog/dropdown/toasts, social links, responsive grids, theme toggling. Statically rendered, 12.3 kB.

## Dependencies added (all pinned exact)

`@hookform/resolvers 5.9.1` · `react-hook-form 7.85.0` · `zod 3.25.76` · `class-variance-authority 0.7.1` · `clsx 2.1.1` · `lucide-react 1.33.0` · `next-themes 0.4.6` · `radix-ui 1.6.7` · `sonner 2.0.8` · `tailwind-merge 3.6.0` · `tw-animate-css 1.4.0` · `shadcn 4.18.0` (moved to devDependencies).

## Commands & results

```
npx shadcn@latest init -y -b radix -p nova --no-monorepo --css-variables
npx shadcn@latest add button input textarea select card badge dialog dropdown-menu tabs table form label sonner separator skeleton -y
npm install react-hook-form@7.85.0 @hookform/resolvers@5.9.1 zod@3.25.76
npm run lint        # pass
npm run typecheck   # pass
npm run test        # 3/3 pass
npm run build       # pass — /design-system static (12.3 kB), `/` static (5.4 kB)
next start -p 3102  # `/` and `/design-system` → **HTTP 200**
```

## Warnings / errors resolved

- **lucide-react 1.x removed brand icons** → replaced with hand-crafted SVG components
- `react/no-unescaped-entities` on `"midnight"` sample code → wrapped in JSX expression
- `@typescript-eslint/no-unused-vars` on map index — removed unused param
- `shadcn init` interactive preset prompt blocked non-TTY runs — resolved with `-p nova` flag
- Pre-existing `npm audit` advisories unchanged (still only fixable via Next 16 / Prisma 6)

- **Next phase (Phase 4: Internationalization)**

---

# CODE.md — Phase 4: Frontend-Only Portfolio + Real Personal Content

Status: **COMPLETE** — lint, typecheck, tests, production build, and prod-server smoke tests all pass.

## Direction change

The project is now a **100% frontend-only static portfolio**. Per the user's decision, everything database/backend-related was removed and must not be reintroduced:

- No database, no Prisma, no MySQL, no TiDB, no backend, no authentication, no admin dashboard, no CMS, no Cloudinary.
- No server actions, no `server-only`, no data fetching from an external store.

## What changed

**Removed (uninstalled / deleted):**
- Dependencies: `@prisma/adapter-mariadb`, `@prisma/client`, `prisma`, `server-only`, `tsx` (123 packages removed).
- Files/folders: `prisma/` (schema, seed, migrations), `prisma.config.ts`, `lib/prisma.ts`, `lib/prisma-connection.ts`, `lib/generated/`, `data/mock/`, `data/settings.ts`, `data/social.ts`.
- Package scripts: `prebuild` (ran `prisma generate`) and all `db:*` scripts; removed `prisma` from npm `allowScripts`.
- `.env` / `.env.example` reduced to a single `NEXT_PUBLIC_SITE_URL`; `.gitignore` no longer references `lib/generated/`.

**Added / rewired (typed static content architecture):**
- `types/portfolio.ts` — `Project` (flat), `SkillGroup` (id union `frontend | languages`), `SocialLinkData`, `SiteProfile` (`name`, `role`, `supportingLine`, `education`, `bio`, `philosophy`, `strengths`, contact URLs, `profileImage`, `location`), `Strength`.
- `data/site.ts` — central site profile; exports `initials`.
- `data/social-links.ts` — `socialLinks` array + `primarySocialLinks` getter.
- `data/skills.ts` — `skillGroups`: **frontend** (React, Next.js, TypeScript, Tailwind CSS) + **languages** (Python, PHP, Java).
- `data/projects.ts` — `projects: Project[]` is **empty** (no invented projects); getters kept: `getAllProjects`, `getFeaturedProjects`, `getProjectBySlug`, `getRelatedProjects`, `getAdjacentProjects`. Ready for future `public/projects/<slug>/` additions.

**i18n (English-only):**
- `i18n/config.ts` — `routing.locales = ["en"]`, `defaultLocale: "en"`, `localePrefix: "never"`. `my.json` is unused.
- `i18n/messages/en.json` — metadata, hero tagline (full stack), `about.lead`, new `strengths` namespace, `projects.empty` + `projects.emptyDescription`, skills groups (frontend/languages). Removed DB-era strings, `hero.studentRole`, `about.points`.

**Components:**
- `components/public/strengths.tsx` — **new** numbered developer-style cards consuming `site.strengths` (existing design tokens, hover state).
- `about.tsx` — `about.lead` + `site.bio` + philosophy rendered as a subtle bordered developer quote; removed bullet list.
- `profile-card.tsx` — supporting line from `site.supportingLine`; real `site.profileImage` via `next/image` with `priority`.
- `projects-section.tsx` — empty-state card when no projects (dashed panel + FolderGit2 icon).
- `skill-card.tsx` — added `code` icon (lucide `Code2`) for the languages group.
- `site-nav.tsx` — redesigned brand `~/htin-linn-htet` (JetBrains Mono, `~` in `text-primary`), nav items work/about/skills/contact, Resume button (desktop) + Resume link (mobile menu).
- `layout.tsx` — JSON-LD `Person.sameAs` filters out `mailto:` **and** `#` placeholders.

**Assets:**
- `public/images/profile.jpg` — real profile image (487×487), displayed via `next/image` at 320px (retina 2x); `public/images/` tracked.
- `public/projects/.gitkeep` — keeps the future-projects folder.

## Personal content applied (exact user copy)

- Name: **Htin Linn Htet** · Role: **Junior Software Developer** · Supporting line: **Still Learning. Still Building. Still Becoming.**
- Hero tagline: *"I build clean, maintainable web applications with React, Next.js, TypeScript, Python, PHP, Java, and Tailwind CSS."*
- About: two paragraphs (love-of-code origin + "keep building, keep exploring…").
- Philosophy highlight: *"I don't just want to build projects. I want to build things that are useful."*
- Strengths: Energy, Multilingual, Passion, Resourcefulness, Adaptability — with the user's one-line descriptions.
- Social links: GitHub `https://github.com/matt-says-htinology`, LinkedIn `https://www.linkedin.com/in/htin-linn-htet-22112003nov`. Facebook/Instagram/Telegram stay `#` placeholders; email `mailto:htinlinnhtet.dev@gmail.com`. Resume URL is `#` until a resume is provided.
- All personal content lives in the data modules — components consume data, nothing hard-coded.

## Design

Unchanged/approved: **Midnight Developer** + **Clean Light** themes, terminal/developer aesthetic, existing design tokens (no new colors), responsive layout, theme switcher, accessible components, profile image styling.

## Verification results

```
npm run lint        # pass
npm run typecheck   # pass
npm run test        # 3/3 pass
npm run build       # pass — 6 static routes
```

Runtime smoke test: **23/23 checks pass** — hero, about, philosophy, all 5 strengths, all 7 tech badges, GitHub/LinkedIn URLs, brand mark, empty-projects state, theme toggle, mobile menu, skip link. Profile image (raw + next/image 2x) → 200, design-system → 200, unknown route → 404. Only external links in the page are the two real GitHub/LinkedIn URLs (no invented or broken links).

## Warnings / notes

- `i18n/messages/my.json` is unused (en-only routing) and still holds old all-caps/DB-era strings — left untouched.
- `README.md` still says "Portfolio + CMS" from the original plan — docs not updated.
- Resume URL remains `#` placeholder until a resume file is provided.
- Repo has no commits yet (all files untracked).
- `npm audit` reports 3 high-severity advisories (pre-existing, reduced from 6 after the Prisma removal); not force-fixed.

## Next steps

Add real projects as they are finished (`data/projects.ts` entries + `public/projects/<slug>/` assets). Optionally provide a resume file and the remaining social URLs, then commit the repo.