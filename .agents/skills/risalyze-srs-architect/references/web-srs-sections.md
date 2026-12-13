# Web SRS Structure (22 Sections — IEEE 830 + EARS + State & Edge Cases)

Every `docs/specs/SRS.md` MUST use these exact 22 numbered H2 headings (`## 1. Introduction` ... `## 22. Constraints and Assumptions`) and adapt terminology/data models to `stack_profile` in `.risalyze/state.json`:

1. `## 1. Introduction` — Purpose, conventions, definitions, and reference to Approved PRD baseline.
2. `## 2. System Overview` — High-level web system capabilities and user roles.
3. `## 3. System Context` — External actors, third-party services, identity providers, and CDN/edge boundaries.
4. `## 4. Architecture` — Idiomatic module layout aligned with `stack_profile` (controllers/handlers, services/domain, repositories, UI views/components).
5. `## 5. Technology Stack` — Exact `stack_profile` summary + rationale (Rule 04: avoid over-engineering).
6. `## 6. Functional Requirements` — Formal `FR-xxx` specs written in **EARS** (`WHEN <trigger> IF <condition> THE SYSTEM SHALL <response>`) linked to `REQ-xxx`.
7. `## 7. Non-Functional Requirements` — Measurable SLAs (`NFR-xxx`: p95 API latency, availability, and mandatory **Google Lighthouse 4x100** budgets: LCP, INP, CLS = 0, a11y, SEO).
8. `## 8. Data Model` — Domain entities, relationships, invariants, and validation schemas.
9. `## 9. Database Design` — Tables/collections, indexes, foreign keys, migrations, and query patterns idiomatic to `stack_profile.database`.
10. `## 10. API Specifications` — Endpoints/actions/load functions/hypermedia routes (aligned to `stack_profile`), request/response schemas, status codes, pagination, and idempotency.
11. `## 11. Application Workflows` — End-to-end web sequence flows (auth, CRUD mutations, file uploads, async jobs) with Mermaid `sequenceDiagram`.
12. `## 12. Business Logic` — State Management Matrix (Server State vs Client UI State vs URL/Query State per `stack_profile`) + state transition tables.
13. `## 13. Authentication and Authorization` — Session/token lifecycle, RBAC/Policy matrix, CSRF protection, and route guards.
14. `## 14. Security` — Input sanitization, rate limiting, CSP, secure cookies, OWASP Top 10 controls.
15. `## 15. Privacy` — PII handling, consent, data retention, audit logging, and export/deletion flows.
16. `## 16. Integration Specifications` — Webhooks, email/storage/payment providers, retry & dead-letter handling.
17. `## 17. Error Handling` — Complete **Web Edge-Case Matrix**: `loading`, `empty`, `validation error`, `401/403`, `404`, `409 conflict`, `429 rate-limit`, `5xx`, `network offline`, and optimistic rollback.
18. `## 18. Logging and Diagnostics` — Structured logs, correlation IDs, client error boundaries, and health checks.
19. `## 19. Testing Strategy` — Unit, integration, API contract, E2E browser flows, and **Lighthouse CI** assertions.
20. `## 20. Acceptance Criteria` — Verifiable exit criteria mapped per `FR-xxx` and `NFR-xxx`.
21. `## 21. Traceability Matrix` — Table mapping every `REQ-xxx` → `FR-xxx`/`NFR-xxx` → Route/API → UI Screen/Test.
22. `## 22. Constraints and Assumptions` — Confirmed constraints, `stack_profile` boundaries, and open technical assumptions.
