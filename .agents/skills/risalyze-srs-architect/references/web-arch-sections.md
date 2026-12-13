# Web Architecture Structure (16 Sections — C4 + Stack-Idiomatic + Lighthouse 100)

Every `docs/specs/architecture.md` MUST use these exact 16 numbered H2 headings (`## 1. Executive Technical Summary` ... `## 16. Deployment Topology, Infrastructure as Code and CI/CD`), grounded in `stack_profile` from `.risalyze/state.json`:

1. `## 1. Executive Technical Summary` — Architectural style (e.g., modular monolith, SSR full-stack, hypermedia server, or decoupled API+SPA) justified by `stack_profile`.
2. `## 2. System Goals and Quality Attributes` — Performance budgets (LCP, INP, `CLS = 0`, 60fps), **Lighthouse 100** targets, reliability, and maintainability goals.
3. `## 3. Architectural Constraints and Decisions (ADRs)` — Numbered ADRs explaining why built-in framework primitives were chosen over extra abstractions (Rule 04).
4. `## 4. System Context Diagram (C4 Level 1 - Mermaid)` — Mermaid diagram showing users, web app, auth/storage/external services.
5. `## 5. Container Architecture Diagram (C4 Level 2 - Mermaid)` — Mermaid diagram showing Web Frontend/SSR/Edge, Backend/API, Database, Cache/Queue (only if justified).
6. `## 6. Component Topology and Module Boundaries (C4 Level 3)` — Clean separation of Concerns (Routes/Controllers → Domain/Services → Repositories/Adapters → UI Components) idiomatic to `stack_profile`.
7. `## 7. Technology Stack and Framework Justifications` — Per-layer breakdown matching `stack_profile`, plus Rendering Strategy table per route (`SSR` vs `SSG/Prerender` vs `ISR` vs `CSR` vs `HTMX partials`) and SEO impact.
8. `## 8. Data Architecture, Storage Models and Partitioning` — Indexing, query optimization, transactions, and backup strategy.
9. `## 9. Data Pipeline, Event Streaming and Concurrency` — Background jobs, webhooks, race-condition locks, or explicit justification if synchronous-only for MVP.
10. `## 10. API Interface Contracts (REST, gRPC, and GraphQL Specifications)` — Exact route/action/RPC contracts, typed schemas, versioning, and error envelope format.
11. `## 11. Security Architecture and Threat Modeling (STRIDE)` — Threat table (Spoofing, Tampering, Repudiation, Info Disclosure, DoS, Elevation of Privilege) with concrete mitigations.
12. `## 12. Authentication, Authorization and Identity Management` — Token/cookie lifecycle, CSRF/CORS, RBAC/Policy enforcement points.
13. `## 13. Scalability, Caching and Rate-Limiting Strategy` — HTTP cache headers (`Cache-Control`, `ETag`), CDN static asset caching, framework data revalidation, and rate limits.
14. `## 14. High Availability, Fault Tolerance and Disaster Recovery` — Timeouts, graceful degradation, error boundaries, and RTO/RPO targets.
15. `## 15. Observability, Telemetry, Metrics and Structured Logging` — Real User Monitoring (Core Web Vitals), structured server logs, and alerting.
16. `## 16. Deployment Topology, Infrastructure as Code and CI/CD` — Build pipeline, environment variables contract (`.env.example`), automated tests, and **Lighthouse CI gate** before production release.
