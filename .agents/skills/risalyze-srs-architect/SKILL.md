---
name: risalyze-srs-architect
description: >-
  Use this skill during phases 3A and 3B (System Analyst & Software Architect) to
  generate the 22-section IEEE 830 Web SRS (docs/specs/SRS.md) and 16-section
  Web Architecture (docs/specs/architecture.md), adapted to stack_profile.
---

# Risalyze Web SRS & Architecture Generator

Use this skill ONLY after upstream approval gates in `.risalyze/state.json` are satisfied.

## Approval Gating & Order

1. **3A — System Analyst (`docs/specs/SRS.md`)**:
   - **Gate**: Requires `documents.prd.status === "approved"`. If not approved, stop and request PRD approval first.
   - Read `docs/specs/PRD.md`, `.risalyze/state.json` (`stack_profile`, `methodology`, `doc_language`, `discovery.requirements`), and [web-srs-sections.md](./references/web-srs-sections.md).
   - Express functional requirements (`FR-001`, `FR-002`, ...) using **EARS** syntax (`WHEN ... IF ... THE SYSTEM SHALL ...`), map state management (server/client/URL), enumerate web edge cases, and build a many-to-many Traceability Matrix back to `REQ-xxx`.
   - Define each FR in Section 6 and each NFR in Section 7 once on its own line or row. Use THE SYSTEM SHALL or SISTEM HARUS for FR definitions across methodologies. In Section 21 use one row per link, e.g. `| REQ-001 | FR-001 | POST /bookings | T-01 confirmation |`.
   - Follow the [workflow](../../workflows/risalyze.md) for draft, audit and SRS approval before 3B.

2. **3B — Software Architect (`docs/specs/architecture.md`)**:
   - **Gate**: Requires `documents.srs.status === "approved"` (and `prd` still `approved`, not `outdated`).
   - Read `PRD.md`, `SRS.md`, `.risalyze/state.json` (`stack_profile`, `lighthouse_target`), and [web-arch-sections.md](./references/web-arch-sections.md).
   - Design an **idiomatic, sustainable architecture** strictly following the chosen `stack_profile` (Rule 04)—no over-engineering, no cross-ecosystem pattern mismatch.
   - Include Mermaid C4 Level 1/2/3 diagrams, rendering strategy (`SSR`/`SSG`/`ISR`/`CSR`), API contracts, STRIDE threat modeling, caching, and **Lighthouse 100** performance/SEO architecture.
   - Follow the same workflow for architecture approval before design.
