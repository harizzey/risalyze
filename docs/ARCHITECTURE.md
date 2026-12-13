# Risalyze — Living System Architecture

> **Single Source of Truth** | *Last Updated: 2026-12-13 (v0.1.0)*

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
    S0["Stage 0: risalyze-onboarding<br/>brief.md + .risalyze/state.json (stack_profile)"] --> S1["Stage 1: risalyze-discovery<br/>Discovery/Execution + Q&A + TOON REQ-xxx"]
    S1 --> S2["Stage 2: risalyze-prd-generator<br/>PRD.md (20 Sections, Hybrid Default)"]
    S2 -->|"Approval Gate"| S3["Stage 3: risalyze-srs-architect<br/>SRS.md (22 Sections, EARS + Edge Cases + RTM)"]
    S3 -->|"Approval Gate"| S4["Stage 4: risalyze-srs-architect<br/>architecture.md (16 Sections, C4 + STRIDE + SEO)"]
    S4 -->|"Approval Gate"| S5A["Stage 5A: Motion Breakdown<br/>_ref_ui/ → motion-breakdown.md"]
    S5A --> S5B["Stage 5B: Google Stitch Prompts & design.md<br/>(16 Sections + WCAG 2.2 AA + Lighthouse 100)"]
    S5B -->|"Approval Gate"| S5C["Stage 5C: Stitch-to-Production Alignment<br/>Idiomatic Stack Code + 100% PRD + Lighthouse 4x100"]
    S2 -.->|"Revision"| OUT["Outdated Propagation & Section Regen"]
    OUT -.-> Audit["risalyze-spec-auditor (audit-specs.mjs)"]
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
| **UI & Stitch Pipeline** | `.agents/skills/risalyze-ui-stitch-pipeline/` | Motion-site deconstruction → Google Stitch prompting → 16-section Design System → Stitch-to-production PRD alignment. |
| **Spec & Quality Auditor** | `.agents/skills/risalyze-spec-auditor/` | Zero-dependency Node.js verifier (`audit-specs.mjs`) for sections, bilingual ambiguity, EARS, RTM, zero-leakage, outdated drift, and Lighthouse signals. |
