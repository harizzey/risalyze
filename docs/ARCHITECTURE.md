# Risalyze — Living System Architecture

> **Single Source of Truth** | *Unreleased · state 1.1.0*

---

## 1. Architectural Overview

**Risalyze** adapts **Specra's** requirements engineering architecture into a zero-binary, Git-native **agent/skill & specification system** for modern Web Applications. Instead of embedding prompts and state in a compiled desktop shell + SQLite, Risalyze stores:
- **Authoritative Rules & Skills (SSOT)** in `AGENTS.md`, `.agents/rules/`, and `.agents/skills/`
- **Thin Runtime Adapters** in `CLAUDE.md` (Claude Code) and `GEMINI.md` (Gemini CLI)
- **Per-Project Pipeline State** in `.risalyze/state.json` (versioning, approval gating, `stack_profile`, discovery backlog, Lighthouse target)
- **Generated Deliverables** in `docs/specs/` (`brief.md`, `PRD.md`, `SRS.md`, `architecture.md`, `motion-breakdown.md`, `design.md`)

---

## 2. Cascading Specification & UI Pipeline

```mermaid
flowchart TD
    Existing[Read-only assessment] --> Scope[0 Scope and brief]
    Scope --> Discovery[1 Discovery and migration options]
    Discovery --> PRD[2 PRD]
    PRD --> SRS[3A SRS]
    SRS --> Arch[3B Architecture]
    Arch --> UI[4A Design and optional Stitch]
    UI --> Slice[4B Database, backend and frontend]
    Slice --> QA[4C Flow QA and web performance]
    QA -->|Revise| Slice
    QA --> Acceptance[5 Release evidence]
    Acceptance --> Delivery[6 Delivery plan]
```

---

## 3. Core Subsystems

| Subsystem | Location | Responsibility |
|---|---|---|
| **SSOT Rules & Workflow** | `AGENTS.md`, `.agents/rules/01..04`, `.agents/workflows/risalyze.md` | Pipeline gating, `/risalyze` phase-by-phase orchestrator, Lighthouse 4x100 hard constraint, 3-Tier Living Docs, Framework-First sustainability. |
| **Runtime Adapters** | `CLAUDE.md`, `GEMINI.md`, `.claude/skills`, `.gemini/skills` | Zero-duplication entrypoints pointing Claude Code and Gemini CLI to `AGENTS.md` and `.agents/`. |
| **Onboarding & Presets** | `.agents/skills/risalyze-onboarding/` | Multi-ecosystem `stack_profile` presets (defaulting to `undecided`, plus `nextjs-react`, `laravel-inertia`, `fastapi-spa`, `django-spa`, `go-htmx`, `sveltekit`, `nuxt-vue`, `astro`, `custom`) + `init-project.ps1`/`.sh` (`--runtime`). |
| **Discovery & TOON** | `.agents/skills/risalyze-discovery/` | Clarification & assumption loop, needs-based framework recommendation when `undecided`, and token-compact TOON serialization. |
| **Multi-Approach PRD** | `.agents/skills/risalyze-prd-generator/` | Modular `hybrid` (default), `spec-driven-ears`, `agile`, `lean`, `technical-ddd` over 20 PRD sections. |
| **Web SRS & Arch** | `.agents/skills/risalyze-srs-architect/` | IEEE 830 + EARS + State/Edge-Case Matrix + C4 Mermaid + STRIDE + Rendering/SEO strategy. |
| **Design** | risalyze-ui-design-system and risalyze-ui-stitch-pipeline | Canonical design with optional reference analysis and Stitch input. |
| **Spec & Quality Auditor** | `.agents/skills/risalyze-spec-auditor/` | Zero-dependency Node.js verifier (`audit-specs.mjs`) for sections, bilingual ambiguity, EARS, RTM, zero-leakage, outdated drift, and Lighthouse signals. |


## 4. Execution boundaries

- The [catalog](../.agents/workflows/catalog.json) maps 15 on-demand skills. Project analysis runs before writes. Migration compares candidates without changing the deployed stack.
- Both launchers invoke init-project.mjs with a shared preset catalog. Project-owned state and brief are preserved on upgrade. .risalyze/installed.json identifies unmodified managed files.
- [State CLI](../.agents/workflows/state.mjs) records drafts, version-bound approvals, discovery inputs, checkpoints and legacy migration. Each revision invalidates descendants. A stage audit evaluates ancestors and the active stage so old downstream work can wait.
- Implementation is one approved vertical slice. Database, backend and frontend skills share SRS contracts. Flow QA and web performance produce build-specific evidence. The auditor checks the evidence index, while reviewers assess actual results. Delivery planning never authorizes a rollout.
- Run `node --test tests/workflow.test.mjs` from the source checkout. Temporary test targets live under .risalyze/cache and are removed by the suite.
