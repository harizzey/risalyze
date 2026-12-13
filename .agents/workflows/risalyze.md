---
description: Interactive phase-by-phase Risalyze orchestrator (/risalyze) from Onboarding and Framework Recommendation through PRD, SRS, Web Architecture, Motion-to-Stitch UI Pipeline, and Lighthouse 100 Audit.
---

# `/risalyze` — Interactive Phase-by-Phase Specification Orchestrator

When the user invokes `/risalyze`, orchestrate the full **Specra-for-Web** specification lifecycle one phase at a time.

> **Mandatory Golden Rule:** **NEVER auto-advance across phases without explicit user approval.** At the end of every phase, present a concise summary of what was produced, surface open questions or audit findings, and **STOP** to ask for the user's confirmation before starting the next phase.

---

## Resume & State Detection

Before starting:
1. Check if `.risalyze/state.json` exists in the workspace root.
2. Read `AGENTS.md` and `.agents/rules/01..04`.
3. If `.risalyze/state.json` exists, inspect `documents.*` and `stack_profile.preset` to determine the current phase and resume cleanly from the first incomplete or `outdated` phase (unless the user explicitly targets a specific phase).

---

## Fase 0 — Onboarding & Cek State (`risalyze-onboarding`)

1. If `.risalyze/state.json` or `docs/specs/brief.md` is missing:
   - Guide the user (in `chat_language`, default Indonesian) to initialize the workspace using `risalyze-onboarding` (`init-project.ps1` / `init-project.sh` with `--runtime all` and default `--stack undecided`, `--methodology hybrid`).
2. If already initialized:
   - Summarize active `project_name`, `methodology`, `chat_language`, `doc_language`, `stack_profile.preset`, and document statuses.
3. **Checkpoint Gate 0**:
   - Confirm the initial brief/goal and preferences are accurate. **STOP and wait for user confirmation** before entering Fase 1.

---

## Fase 1 — Discovery & Rekomendasi Framework (`risalyze-discovery`)

1. Load `risalyze-discovery` and analyze `docs/specs/brief.md` plus user chat input.
2. Run the **Clarification & Assumption Loop** (`1–3` focused questions on roles, auth/RBAC, core flows, SEO vs authenticated surfaces, state/offline needs, and motion references).
3. **Needs-Based Framework Recommendation** (mandatory whenever `stack_profile.preset === "undecided"`):
   - Gather and verify:
     - Product requirements & domain complexity
     - Expected traffic/concurrency scale
     - SEO vs rich interactivity balance
     - User / team technical background & hosting preference
   - Present **2–3 best-fit stack options** (1 primary recommendation + alternatives) with clear trade-offs and Lighthouse 100 fit.
4. Extract initial `REQ-xxx` backlog (MoSCoW) in compact **TOON** notation and record `clarifications` and `assumptions`.
5. **Checkpoint Gate 1**:
   - Present clarification answers, assumptions, `REQ-xxx` backlog, and the recommended `stack_profile`.
   - **STOP and wait for the user** to answer questions and explicitly confirm the chosen framework (`stack_profile`) to lock into `.risalyze/state.json`.

---

## Fase 2 — Penyusunan PRD (`risalyze-prd-generator`)

1. Verify `stack_profile.preset` is locked (not `undecided`) and critical Discovery clarifications are resolved.
2. Load `risalyze-prd-generator` and the active `methodology` reference (`hybrid` default, or `spec-driven-ears` / `agile` / `lean` / `technical-ddd`).
3. Generate `docs/specs/PRD.md` (20 numbered sections, Zero-Leakage, `doc_language`), update `.risalyze/state.json` (`documents.prd.status = "draft"`), and run `audit-specs.mjs`.
4. **Checkpoint Gate 2**:
   - Present PRD summary + audit results.
   - **STOP and wait for explicit user approval** (`"Approve PRD"`) to set `documents.prd.status = "approved"` before Fase 3.

---

## Fase 3 — SRS & Arsitektur Web (`risalyze-srs-architect`)

Execute in two gated sub-steps (stopping for approval after each):

1. **Fase 3A — Web SRS (`docs/specs/SRS.md`, 22 sections)**:
   - Requires `prd.status === "approved"`.
   - Generate `SRS.md` with EARS `FR-xxx`, measurable `NFR-xxx` (Lighthouse 4x100), idiomatic data/API models for `stack_profile`, State Management Matrix, Web Edge-Case Matrix, and RTM.
   - Run `audit-specs.mjs`. **STOP and ask for explicit SRS approval** before Fase 3B.
2. **Fase 3B — Web Architecture (`docs/specs/architecture.md`, 16 sections)**:
   - Requires `srs.status === "approved"`.
   - Generate `architecture.md` with C4 Level 1/2/3 Mermaid diagrams, idiomatic framework boundaries (Rule 04), rendering strategy (`SSR`/`SSG`/`ISR`/`CSR`), STRIDE threat modeling, caching, and SEO/CI setup.
   - Run `audit-specs.mjs`. **STOP and ask for explicit Architecture approval** before Fase 4.

---

## Fase 4 — Motion-to-Stitch UI Pipeline (`risalyze-ui-stitch-pipeline`)

1. **Fase 4A — Bedah Motion Sites & Sintesis Google Stitch**:
   - Requires `architecture.status === "approved"`.
   - Inspect `_ref_ui/` or motion-site URLs → produce `docs/specs/motion-breakdown.md` (GPU-composited `transform`/`opacity` only, `CLS = 0`, `prefers-reduced-motion`).
   - Synthesize **Google Stitch Prompt Pack** + 16-section `docs/specs/design.md`.
   - **Checkpoint Gate 4A**: **STOP and wait for user approval** of `design.md` and the Google Stitch prompts before UI code generation/alignment.
2. **Fase 4B — Stitch-to-Production PRD Alignment**:
   - Once the user provides Google Stitch UI output, refactor it into idiomatic `stack_profile` components, wire real PRD/SRS flows, state management, and all edge cases (`loading`, `empty`, `error`, `offline`).
   - **Checkpoint Gate 4B**: **STOP and present alignment diff summary** for user review before final audit.

---

## Fase 5 — Audit Akhir & Verifikasi Lighthouse 100 (`risalyze-spec-auditor`)

1. Run strict automated specification audit:
   ```bash
   node .agents/skills/risalyze-spec-auditor/scripts/audit-specs.mjs --project . --strict
   ```
2. Walk through `.agents/skills/risalyze-spec-auditor/references/lighthouse-100-checklist.md` covering **Performance 100**, **Accessibility 100**, **Best Practices 100**, and **SEO 100** (GPU-composited motion, `CLS = 0`, `prefers-reduced-motion`, font/image optimization, semantic HTML, SEO metadata).
3. Heal any `outdated` status or orphan requirements, and ensure 3-Tier Living Docs (`docs/ARCHITECTURE.md`, `docs/CHANGELOG.md`) reflect the finalized baseline.
4. **Final Checkpoint**: Present final verification report (only reporting checks actually executed and observed) and ask user for final sign-off.
