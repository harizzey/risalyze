# Web App PRD Structure (20 Sections — Specra Standard)

Every `docs/specs/PRD.md` MUST use these exact 20 numbered H2 headings (`## 1. Executive Summary`, ..., `## 20. Open Questions`), tailored to the active `methodology` and `stack_profile`:

1. `## 1. Executive Summary` — Product thesis, target stack summary, and Lighthouse 100 quality commitment.
2. `## 2. Product Vision` — Long-term direction and differentiating value.
3. `## 3. Product Objectives` — Concrete release goals mapped to MVP vs post-MVP.
4. `## 4. Problem Statement` — Current pain points, root causes, and cost of inaction.
5. `## 5. Target Audience` — Primary/secondary web user segments and device/network contexts.
6. `## 6. User Personas` — Roles, permissions, technical literacy, and accessibility needs.
7. `## 7. Business Goals and KPIs` — Quantifiable metrics (activation, conversion, retention, Core Web Vitals / Lighthouse 4x100).
8. `## 8. Product Scope` — Explicit In-Scope (MVP) and Out-of-Scope boundaries.
9. `## 9. Features and Capabilities` — Structured `REQ-xxx` catalog covering public pages, authenticated workspace, and admin/ops.
10. `## 10. User Stories` — Stories + acceptance criteria formatted per active methodology (`hybrid`/`agile`/`ears`).
11. `## 11. User Journey` — End-to-end journey stages from discovery/onboarding through daily active usage.
12. `## 12. User Flows` — Mermaid `flowchart` / `stateDiagram-v2` covering primary flows, auth redirects, and error/recovery branches.
13. `## 13. Requirement Prioritization` — MoSCoW prioritization table (`Must Have`, `Should Have`, `Could Have`, `Won't Have`).
14. `## 14. Business Rules` — Domain invariants, validation rules, RBAC matrix, and edge-case policies (`loading`, `empty`, `error`, `offline`, `rate-limit`).
15. `## 15. Assumptions` — Confirmed and unconfirmed assumptions linked to `discovery.assumptions`.
16. `## 16. Constraints` — Technical (`stack_profile`), legal/privacy, budget, browser support, and **Google Lighthouse 100** constraints.
17. `## 17. Dependencies` — Third-party APIs, auth providers, storage, CDN, and Google Stitch / asset pipelines.
18. `## 18. Risks` — Product, security, performance (CLS/LCP/JS bloat), and delivery risks with mitigations.
19. `## 19. Product Acceptance Criteria` — Release readiness checklist including RTM coverage and Lighthouse 4x100 verification.
20. `## 20. Open Questions` — Remaining non-blocking questions or explicit confirmation of zero open blockers.
