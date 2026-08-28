# HTIN LINN HTET — Portfolio + CMS

Production-grade full-stack **personal portfolio + private admin CMS**: a premium bilingual (EN / မြန်မာ), dual-theme (Midnight / Clean Light) public site, fully content-driven, managed privately from a protected dashboard.

Positioning: *Computer Science Student → Software Developer*. Projects and technical credibility come first.

## Stack (confirmed)

- **Next.js 15 (App Router)**
- **TypeScript**
- **Tailwind CSS** + **shadcn/ui**
- **Prisma** + **MySQL** (TiDB Cloud Serverless for MVP; managed MySQL — Aiven/DigitalOcean/RDS — as hardening path)
- **Auth.js v5** (Credentials + bcrypt)
- **Zod** (validation)
- **react-hook-form** (forms)
- **next-intl** (i18n)
- **Cloudinary** (images)
- **Vercel** (deployment)
- **Vitest + React Testing Library + Playwright** (testing)

> **Compatibility gate (Phase 1):** before writing any code, produce a verified dependency matrix for Next.js 15 and pin exact versions in `package.json` (React 19 peer set, Tailwind, shadcn/ui CLI, Prisma, Auth.js v5, next-intl, Cloudinary SDK). If any package requires a newer Next major, flag it — do not silently upgrade Next.js.

## Key Decisions (confirmed)

1. **i18n** — Cookie-based locale via `next-intl`; single canonical URL; UI strings in `messages/{en,my}.json`; database content in translation tables. Technical terms stay English in both languages. Design allows adding languages later without schema changes.
2. **Theme** — `localStorage` + inline `<head>` no-flash script + Tailwind `class` strategy; system-preference fallback; CSS-variable tokens.
3. **Images** — Cloudinary (CDN, auto-optimization, signed uploads); only URLs / `publicId` stored in MySQL; size ≤ 5 MB, MIME whitelist + magic-byte check.
4. **Database host** — TiDB Cloud serverless at launch (free, MySQL-compatible); architecture stays compatible with managed MySQL — no provider-locked queries.

## Database Model (MVP)

Base entities + normalized translation tables (scales to N languages):

`AdminUser` · `SiteSetting` · `SiteSettingTranslation` · `Project` · `ProjectTranslation` · `ProjectImage` · `Technology` · `ProjectTechnology` · `Skill` · `SkillTranslation` · `SocialLink` · `ContactMessage`

Phase 2: `Experience` (+tr) · `Education` (+tr) · `Resume` (if file management grows beyond a single URL) · `ActivityLog`

- `Project` = slug, category, date, URLs, featured, published, displayOrder.
- `ProjectTranslation` = per-locale title, shortDescription, description, problem, solution, features (JSON), lessons; unique `(projectId, locale)`.

### Site Settings (MVP)

**`SiteSetting`** — `id` · `key` (unique) · `value` (nullable) · `isLocalized` (bool) · `group` (identity/hero/social/resume) · `updatedAt`
- **Non-localized keys:** `siteName`, `email`, `githubUrl`, `linkedinUrl`, `profileImage` (Cloudinary publicId), `resumeUrl` (Cloudinary publicId)

**`SiteSettingTranslation`** — `id` · `siteSettingId` (FK) · `locale` (EN/MY) · `value` · unique `(siteSettingId, locale)`
- **Localized keys:** `heroTitle`, `heroSubtitle`, `shortBio`, `aboutShort`

**`SocialLink`** (MVP) — `label`, `platform`, `url`, `sortOrder` for other social profiles (Twitter/X, Facebook, etc.).

**Public rendering:** Hero / About / Footer read settings via Prisma (revalidated on save) — no hardcoded identity strings in components. Replacing the placeholder photo later = updating the `profileImage` setting, not touching code.

## Public Site (static / ISR)

- Hero (name, positioning line, CTAs, profile image — from Site Settings)
- About (bio from settings)
- Skills
- Selected Projects grid
- Project detail `/projects/[slug]` (overview / problem / solution / features / tech / screenshots / links / lessons / related)
- Experience & Education (Phase 2)
- Contact form → `ContactMessage`
- Footer (social links from DB)

Content revalidates after admin saves.

## Admin (dynamic, `/admin`)

**Navigation:** Dashboard · Projects · Settings · Skills (Phase 2) · Messages (Phase 2)

- Protected layout (sidebar + navbar)
- Dashboard stats (total / published / drafts / featured / messages)
- Project CMS: search / filter / sort / paginated list + **tabbed editor** (Basic · Content · Features · Tech · Media · Links/Settings) with Save Draft / Preview / Publish
- **Settings page (MVP):** grouped form — Identity (site name, profile image upload), Hero (EN/MY title + subtitle), Bio (EN/MY), Contact & Social (email, GitHub, LinkedIn, other social links), Resume (upload/replace) — `SiteSettingsForm` + `SocialLinksManager`
- Image uploader (thumbnail, screenshots, profile image, resume)
- Messages (Phase 2)

## Architecture Patterns

- **Mutations only via Server Actions** — Zod-validated, session-checked (auth + authorization), same-origin (CSRF-safe); `revalidateTag`/`revalidatePath` after every mutation. Reads via typed Prisma data functions in Server Components. No REST CRUD layer.
- **Auth** — Auth.js v5 Credentials + bcrypt(12) + JWT; middleware guard on `/admin` *and* server-side re-checks on every action.
- **Security** — rate-limited login/contact, XSS-safe (React escaping), SQL-injection-free (Prisma), secrets never client-side, upload validation, protected mutations.
- **Performance** — SSG + ISR for public pages, `next/image`, minimal client JS, indexed queries.
- **SEO** — metadata API, dynamic project metadata, OG/Twitter cards, sitemap / robots, canonical URLs, JSON-LD, `lang` sync. hreflang deferred.

## Folder Structure (root)

```
app/
  page.tsx                     # public home (settings-driven)
  projects/[slug]/page.tsx
  admin/                       # login, layout, dashboard
    settings/page.tsx
    projects/                  # list, new, [id]/edit
actions/
  settings.ts                  # server actions for Site Settings + SocialLink
  projects.ts · auth.ts · messages.ts
components/
  ui/                          # shadcn primitives
  public/                      # navbar, hero, project-card, footer…
  admin/
    SiteSettingsForm.tsx       # grouped settings editor (per-locale fields)
    SocialLinksManager.tsx     # add/edit/reorder/delete social links
    ProfileImageUploader.tsx   # profile + resume upload (reuses ImageUploader)
data/
  settings.ts                  # typed settings reads (cached)
  projects.ts
features/                      # feature slices (projects, skills, auth, messages)
hooks/                         # useTheme, useLocale, ...
i18n/messages/                 # en.json, my.json
lib/                           # prisma, auth, validations, i18n, uploads, seo, utils
types/                         # zod-inferred + domain types
public/                        # static assets (og image, favicon)
prisma/                        # schema.prisma, seed.ts, migrations/
```

`lib/validations/settings.ts` — Zod schemas for settings/social updates.

## Design System

- **Midnight**: bg `#050607` · card `#12151a` · text `#f4f6f9` · muted `#98a2b3` · accent `#3b82f6` · border `rgba(255,255,255,.08)`
- **Light**: bg `#f8fafc` · card `#fff` · text `#0f172a` · muted `#64748b` · accent `#2563eb` · border `#e2e8f0`
- **Fonts**: Inter + JetBrains Mono
- **Spacing**: 4px scale
- **Status**: success `#10b981` · warning `#f59e0b` · error `#ef4444`
- **Responsive**: mobile-first; breakpoints 640 / 768 / 1024 / 1280 / 1536

## Responsive Strategy (admin included)

| Surface | Mobile | Tablet | Desktop |
|---|---|---|---|
| Public nav | hamburger drawer | compact nav | full nav |
| Hero / grids / detail | stacked single-col | 2-col | full layout |
| Admin sidebar | slide-in drawer | collapsed rail | full sidebar |
| Admin tables | horizontal scroll, key cols only | readable | full density |
| Admin forms | single column | 2-col where sensible | 2-col + sticky action bar |
| Project editor | single-column tabs, sticky save bar | tabs fit | tabbed grid |
| Dashboard cards | 1-col | 2-col | 5-col |
| Image uploader | full-width drop zone | grid reflow | grid |

## Roadmap

0. Plan (this document)
1. **Setup + compatibility gate** — verify/pin Next.js 15 + all dependencies; scaffold Next/TS/Tailwind/shadcn/Prisma; CI skeleton
2. Design system (tokens, both themes, primitives)
3. Theme system (no-flash, switcher, persistence)
4. Internationalization (next-intl, message files, switcher)
5. Public portfolio (static sections, hero, project detail, contact form)
6. Database (Prisma schema incl. SiteSetting/SiteSettingTranslation, seed, migration)
7. Authentication (Auth.js, login, middleware, action guards)
8. Admin dashboard (protected layout, sidebar, stats)
9. **Site Settings CMS** — settings form + social links + profile/resume upload
10. Project CMS (list + tabbed editor, publish/draft/feature/order, preview)
11. Image management (Cloudinary uploads, validation)
12. Security hardening (rate limiting, headers, edge cases)
13. Testing (unit / integration / E2E)
14. Deployment (production DB, envs, domain, CI/CD)

Dependencies: 6 before 7–10; 9 uses 7–8; 11 hardens 9–10.

## MVP Scope

**Public:** responsive portfolio · both themes + switcher (no flash) · EN + မြန်မာ + switcher · hero, about, skills, selected projects, project detail, social links, download resume, contact form — identity content from Site Settings, not hardcoded.

**Admin:** login + protected dashboard · stats · **Site Settings** (site name, hero EN/MY, bio EN/MY, profile image, email, GitHub/LinkedIn + other social links, resume) · project CRUD (bilingual, tabbed editor) · draft/publish · featured · ordering · image upload (thumbnail + screenshots).

**Backend:** MySQL + Prisma, typed server actions, Zod validation, secure server-only operations.

## Deployment

```
GitHub → Vercel (CI: lint · typecheck · test · build; preview deploys per PR)
Production MySQL (TiDB Cloud free → managed Aiven/RDS)
Vercel Next.js app + Cloudinary (images/CDN) + custom domain
```

Server-only env vars: `DATABASE_URL`, `AUTH_SECRET`, `AUTH_TRUST_HOST`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, `NEXT_PUBLIC_SITE_URL`.