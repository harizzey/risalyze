# Methodology: Hybrid (Default for Web Apps)

Combines **Lean + Agile (MoSCoW)** for product clarity in the upper PRD sections with **EARS + DDD** precision for functional rules, state transitions, and web edge cases.

## How Hybrid Maps to the 20 PRD Sections
1. **Product & Strategy (Sections 1–7 — Lean Lens)**:
   - Focus on sharp Problem Statement, Value Proposition, Riskiest Assumptions, and measurable Web KPIs (activation, retention, conversion, Core Web Vitals / Lighthouse 4x100).
2. **Scope & Prioritization (Sections 8–13 — Agile + MoSCoW Lens)**:
   - Define Release Slices (`Must Have` = MVP, `Should Have` = v1.1, `Could Have` = v1.2, `Won't Have` = explicitly excluded).
   - Write Epics & User Stories paired with **Given-When-Then** or **EARS** acceptance criteria.
   - Include Mermaid User Journey and User Flow diagrams covering happy path + error/recovery branches.
3. **Precision & Technical Readiness (Sections 14–20 — EARS + DDD Lens)**:
   - Express critical Business Rules (`BR-xxx`) and Core Capabilities using **EARS** (`WHEN <trigger> IF <condition> THE SYSTEM SHALL <response>`).
   - Explicitly list Bounded Contexts / Core Domain Entities and Web App Edge Cases (empty states, permission denied, session expiry, network failure, optimistic rollback) to hand off cleanly to `risalyze-srs-architect`.
