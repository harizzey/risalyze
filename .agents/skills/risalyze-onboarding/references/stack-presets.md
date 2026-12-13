# Stack Presets (`stack_profile`) — Cross-Ecosystem Reference

Risalyze adapts **SRS**, **Web Architecture**, **UI/Google Stitch Alignment**, and **Lighthouse 100 Verification** to the user's chosen `stack_profile` saved in `.risalyze/state.json`. Never force patterns from one ecosystem onto another.

---

## 0. `undecided` (Default) — Needs-Based Recommendation
- **Behavior**: Default state set by `init-project.ps1` / `init-project.sh` when `--stack` is omitted.
- **Requirement**: During `risalyze-discovery`, the agent MUST gather product requirements, traffic scale, SEO vs interactivity needs, and team background, then recommend 2–3 best-fit stacks below before locking `stack_profile` in `.risalyze/state.json`.

## 1. `nextjs-react` — Next.js (App Router) + React + TypeScript
- **Frontend**: Next.js App Router, React 19, TypeScript Strict
- **Backend**: Next.js Route Handlers / Server Actions (or dedicated API service if specified)
- **Database / ORM**: PostgreSQL / SQLite + Drizzle ORM or Prisma
- **Auth**: Auth.js / Better Auth / Clerk / Session Cookies
- **Styling**: Tailwind CSS + CSS Custom Properties
- **State Management**: URL `searchParams` + Server Components/TanStack Query + minimal local state
- **Idiomatic Conventions**: Keep Server Components default; push `'use client'` boundaries to interactive leaves; use `next/image` and `next/font` for automatic Lighthouse 100 asset/font optimization.

## 2. `laravel-inertia` — Laravel + Inertia.js (React/Vue) or Blade/Livewire
- **Frontend**: Inertia.js (React/Vue) or Blade + Livewire + Alpine.js
- **Backend**: Laravel (PHP 8.3+), Controllers, Form Requests, Eloquent ORM, Policies
- **Database**: MySQL / PostgreSQL / SQLite
- **Auth**: Laravel Breeze / Fortify / Sanctum session auth
- **Styling**: Tailwind CSS via Vite (`laravel-vite-plugin`)
- **State Management**: Server-driven Inertia page props, `useForm`, shared middleware props
- **Idiomatic Conventions**: Use Form Requests for validation, Policies for RBAC, Eloquent scopes/resources, and Inertia partial reloads rather than duplicating a separate REST SPA layer unless an external API is required.

## 3. `fastapi-spa` — FastAPI (Python) + Modern SPA
- **Frontend**: React (Vite) / Vue / SvelteKit (Strict TypeScript)
- **Backend**: FastAPI (Python 3.12+), Pydantic v2 schemas, Async SQLAlchemy / SQLModel
- **Database**: PostgreSQL / SQLite
- **Auth**: OAuth2 / JWT + HttpOnly cookies or session middleware
- **Styling**: Tailwind CSS
- **State Management**: TanStack Query / framework-native async stores + URL state
- **Idiomatic Conventions**: Leverage Pydantic v2 for OpenAPI contract generation, FastAPI `Depends()` for auth/RBAC/DB sessions, and pre-rendered/static shell or SSR proxy when public SEO routes require Lighthouse 100.

## 4. `django-spa` — Django / DRF / Django Ninja + Templates or SPA
- **Frontend**: Django Templates + HTMX/Alpine or decoupled React/Vue SPA
- **Backend**: Django 5.x + Django Ninja / DRF
- **Database**: PostgreSQL / SQLite
- **Auth**: Django built-in Session Auth / Allauth
- **Styling**: Tailwind CSS
- **State Management**: Server-rendered state or typed API client
- **Idiomatic Conventions**: Reuse Django ORM, migrations, admin, built-in CSRF/auth middleware, and serializers; avoid reimplementing auth or permissions manually.

## 5. `go-htmx` — Go + Web / HTMX / Templ
- **Frontend**: `templ` or `html/template` + HTMX + minimal Alpine.js
- **Backend**: Go 1.24+ (`net/http` stdlib routing or `chi`/`echo`), `sqlc` or `database/sql`
- **Database**: PostgreSQL / SQLite (WAL mode)
- **Auth**: Secure HttpOnly session cookies + CSRF middleware
- **Styling**: Tailwind CSS CLI (zero runtime CSS overhead)
- **State Management**: Hypermedia/server state in HTML partials + URL query parameters
- **Idiomatic Conventions**: Favor server-rendered HTML fragments over JSON+client-hydration when building interactive web apps; exploit small binary footprint and ultra-fast TTFB for Lighthouse 100 Performance.

## 6. `sveltekit` — SvelteKit Full-Stack
- **Frontend & Backend**: SvelteKit (Svelte 5 Runes), `+page.server.ts` load functions & Form Actions
- **Database / ORM**: PostgreSQL / SQLite + Drizzle / Prisma
- **Auth**: Lucia / Arctic / server hooks (`hooks.server.ts`)
- **Styling**: Tailwind CSS
- **State Management**: SvelteKit `$app/state`, `$state`/`$derived` runes, progressive-enhancement `use:enhance` forms
- **Idiomatic Conventions**: Prefer server `load` + form actions with progressive enhancement before adding client API routes.

## 7. `nuxt-vue` — Nuxt 3/4 + Vue 3
- **Frontend & Backend**: Nuxt (Nitro server routes), Vue 3 Composition API, TypeScript
- **Database / ORM**: PostgreSQL / SQLite + Drizzle / Prisma
- **Auth**: `nuxt-auth-utils` / Better Auth
- **Styling**: Tailwind CSS / Nuxt UI
- **State Management**: `useFetch` / `useAsyncData`, `useState`, Pinia only for cross-route client state
- **Idiomatic Conventions**: Use Nitro server endpoints, Nuxt Image/Fonts modules, and hybrid route rules (`routeRules`) for SSR/ISR/prerender SEO optimization.

## 8. `astro` — Astro (Content-First / Islands Architecture)
- **Frontend & Backend**: Astro + selective framework islands (`client:visible` / `client:idle`) + Server Endpoints
- **Database**: Optional (Astro DB / Drizzle / headless CMS)
- **Styling**: Tailwind CSS
- **State Management**: Minimal client state inside hydrated islands; URL/server state elsewhere
- **Idiomatic Conventions**: Zero client JS shipped by default; ideal for marketing, documentation, editorial, and hybrid e-commerce shells targeting instant Lighthouse 100.

## 9. `custom` — User-Defined Custom Stack
Record exact user choices in `.risalyze/state.json`:
```json
"stack_profile": {
  "preset": "custom",
  "frontend": "<framework/version>",
  "backend": "<runtime/framework>",
  "database": "<engine/ORM>",
  "auth": "<mechanism/provider>",
  "styling": "<CSS/token system>",
  "state_management": "<server/client/URL strategy>",
  "deployment": "<platform/topology>",
  "conventions": [
    "<idiomatic rule 1>",
    "<idiomatic rule 2>"
  ]
}
```
