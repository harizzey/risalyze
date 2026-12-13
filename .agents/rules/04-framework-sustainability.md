---
description: Framework-First and Sustainable Architecture rule ensuring needs-based framework recommendation when undecided, idiomatic conventions, zero over-engineering, and clean separation of concerns.
---

# Rule 04: Framework-First & Sustainable Architecture

All specifications (`SRS.md`, `architecture.md`, `design.md`) and UI/code alignment decisions MUST adapt to the user's chosen `stack_profile` in `.risalyze/state.json`:

1. **Needs-Based Recommendation Before Locking (`undecided` Default)**:
   - When `stack_profile.preset` is `"undecided"`, NEVER assume or silently pick a framework.
   - During Discovery (`risalyze-discovery`), first gather product requirements, expected traffic/concurrency scale, SEO vs rich interactivity needs, and the user/team's technical background.
   - Present 2–3 best-fit stack options with concrete trade-offs (development velocity, hosting/ops cost, Lighthouse 100 fit, long-term maintainability) and lock the user's confirmed choice into `.risalyze/state.json` before finalizing `PRD.md` or unlocking `SRS.md`.

2. **Follow Idiomatic Framework Conventions**:
   - Design around the native primitives of the chosen stack—never force one ecosystem's patterns onto another:
     - **Next.js / React**: App Router conventions, Server vs Client Component boundaries, URL/searchParams + server-first data fetching before adding heavy global stores.
     - **Laravel / Inertia**: Eloquent, Form Requests, Policies, Controllers, Resource classes, and Inertia shared props/page components without reinventing custom REST wrappers unnecessarily.
     - **FastAPI / Django + SPA**: Pydantic/DRF schemas, dependency injection/serializers, clean API boundary with typed client DTOs.
     - **Go + Web / HTMX**: Standard library `net/http` (or idiomatic router), `html/template` / Templ, server-driven HTML partials & progressive enhancement over unnecessary SPA complexity.
     - **SvelteKit / Nuxt / Astro**: Native load functions/server routes/islands, built-in form actions or composables, zero-JS-by-default where appropriate.
     - **Custom Stack**: Follow the explicit conventions declared in `stack_profile.conventions`.

3. **Avoid Over-Engineering & Reinventing the Wheel**:
   - Prefer built-in framework capabilities (routing, validation, auth adapters, caching, form handling, asset pipelines) over third-party abstractions unless a concrete requirement (`FR-xxx` / `NFR-xxx`) justifies it.
   - Do not introduce microservices, message brokers, or distributed caches for an MVP when a modular monolith + relational database satisfies the stated KPIs and SLAs.

4. **Clean Separation of Concerns for Long-Term Maintainability**:
   - Keep **Domain/Business Rules**, **Transport/Controllers/Handlers**, **Data Persistence**, and **UI Presentation** cleanly separated in both `architecture.md` and production alignment.
   - Ensure every architectural decision has an explicit rationale (ADR) tied back to PRD scope and `stack_profile`.
