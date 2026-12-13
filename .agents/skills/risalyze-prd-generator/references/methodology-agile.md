# Methodology: Agile (User Story Mapping + MoSCoW)

Designed for fast-iterating product teams shipping vertical web slices.

## Core Conventions
- Group capabilities by **User Activity → Epics → User Stories** (`US-xxx`) mapped to `REQ-xxx`.
- Use the canonical format: *As a `<persona>`, I want `<capability>`, so that `<measurable outcome>`.*
- Every User Story MUST include:
  - **MoSCoW Priority** (`Must Have`, `Should Have`, `Could Have`, `Won't Have`)
  - **Acceptance Criteria** in Gherkin (`Given ... When ... Then ...`) covering happy path, validation failure, and empty/loading/error UI states.
- Emphasize iterative release milestones (Sprint 1 Core Loop, Sprint 2 Hardening & Lighthouse 100, Sprint 3 Growth).
