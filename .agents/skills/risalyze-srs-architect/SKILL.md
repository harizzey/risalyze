---
name: risalyze-srs-architect
description: >-
  Use this skill during Stages 3 and 4 (System Analyst & Software Architect) to
  generate the 22-section IEEE 830 Web SRS (docs/specs/SRS.md) and 16-section
  Web Architecture (docs/specs/architecture.md), adapted to stack_profile.
---

# Risalyze Web SRS & Architecture Generator

Use this skill ONLY after upstream approval gates in `.risalyze/state.json` are satisfied.

## Approval Gating & Order

1. **Stage 3 — System Analyst (`docs/specs/SRS.md`)**:
   - **Gate**: Requires `documents.prd.status === "approved"`. If not approved, stop and request PRD approval first.
   - Read `docs/specs/PRD.md`, `.risalyze/state.json` (`stack_profile`, `methodology`, `doc_language`, `discovery.requirements`), and [web-srs-sections.md](./references/web-srs-sections.md).
   - Express functional requirements (`FR-001`, `FR-002`, ...) using **EARS** syntax (`WHEN ... IF ... THE SYSTEM SHALL ...`), map state management (server/client/URL), enumerate web edge cases, and build a 1-to-1 Traceability Matrix back to `REQ-xxx`.
   - Set `documents.srs.status = "draft"` and wait for user approval before Stage 4.

2. **Stage 4 — Software Architect (`docs/specs/architecture.md`)**:
   - **Gate**: Requires `documents.srs.status === "approved"` (and `prd` still `approved`, not `outdated`).
   - Read `PRD.md`, `SRS.md`, `.risalyze/state.json` (`stack_profile`, `lighthouse_target`), and [web-arch-sections.md](./references/web-arch-sections.md).
   - Design an **idiomatic, sustainable architecture** strictly following the chosen `stack_profile` (Rule 04)—no over-engineering, no cross-ecosystem pattern mismatch.
   - Include Mermaid C4 Level 1/2/3 diagrams, rendering strategy (`SSR`/`SSG`/`ISR`/`CSR`), API contracts, STRIDE threat modeling, caching, and **Lighthouse 100** performance/SEO architecture.
   - Set `documents.architecture.status = "draft"`, run `risalyze-spec-auditor`, and wait for user approval before unlocking `risalyze-ui-stitch-pipeline`.
