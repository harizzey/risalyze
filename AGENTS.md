# AGENTS.md — Authoritative Guidelines for Risalyze AI Agents & Developers

This document is the **Single Source of Truth (SSOT)** for all AI coding agents (**Codex**, **Antigravity**, **Claude Code**, **Gemini CLI**) and developers using or contributing to **Risalyze**. Every agent MUST read and enforce these rules before and during any specification, design, or scaffolding task.

---

## 1. Mission & Identity

- **Project Name**: Risalyze (Full-Stack Software Engineering Workflow)
- **Foundation**: Built on the core engineering DNA of **Specra** (4 Specialist Personas, Discovery-vs-Execution loop, Approval Gating, Change Impact Healing, TOON compact backlog, Zero-Leakage Isolation, and 3-Tier Living Docs), specialized end-to-end for **modern Web Applications**.
- **Primary Objective**: Transform vague web app ideas, motion site references, and briefs into verified, implementation-ready specifications:
  1. **Brief & Stack Profile** (`brief.md`, `.risalyze/state.json`)
  2. **PRD** (`PRD.md` — 20 sections, multi-methodology with `hybrid` default)
  3. **SRS / Domain Spec** (`SRS.md` — 22 IEEE 830 sections + EARS + State/Edge Cases + RTM)
  4. **Web Architecture** (`architecture.md` — 16 sections + C4 Mermaid + Rendering/API/STRIDE/SEO)
  5. **Design System & UI Pipeline** (`motion-breakdown.md`, `design.md` — 16 sections + Google Stitch prompt + Stitch-to-Production Alignment)

---

## 2. Specialist Personas & Cascading Pipeline

Risalyze organizes specification engineering into **4 Specialist Personas** operating in a strict upstream-to-downstream inheritance chain:

1. **Product Analyst (`product-analyst`)**:
   - Leads Discovery (`risalyze-discovery`) and PRD generation (`risalyze-prd-generator`).
   - Supports 4 PRD methodologies (`spec-driven-ears`, `agile`, `lean`, `technical-ddd`) with **`hybrid`** as default.
   - Outputs `PRD.md` (20 sections) and structured backlog (`REQ-xxx` with MoSCoW priorities).
2. **System Analyst (`system-analyst`)**:
   - Inherits the **Approved PRD** and `stack_profile` from `.risalyze/state.json`.
   - Outputs `SRS.md` (22 sections) using EARS (`WHEN ... IF ... THE SYSTEM SHALL ...`), complete web edge-case matrices, state management specs, and Requirement Traceability Matrix (RTM).
3. **Software Architect (`software-architect`)**:
   - Inherits **Approved PRD** + **Approved SRS** + `stack_profile`.
   - Outputs `architecture.md` (16 sections) with C4 Level 1/2/3 Mermaid diagrams, idiomatic framework topology, rendering strategy (SSR/SSG/ISR/CSR), API contracts, STRIDE threat modeling, and deployment topology.
4. **UI/UX Agent (`ui-ux-agent`)**:
   - Inherits **Approved PRD** + **Approved SRS** + **Approved Architecture** + `stack_profile`.
   - Runs `risalyze-ui-design-system` with optional `risalyze-ui-stitch-pipeline`: deconstructs motion-site references (`_ref_ui/` → `motion-breakdown.md`), synthesizes Google Stitch design prompts/specs, produces `design.md` (16 sections), and aligns Stitch-generated UI back to production code with 100% PRD compliance.

### Full Cascading Approval Gating Rules
- **Strict Upstream Lock**: Downstream artifacts (`SRS.md`, `architecture.md`, `design.md`, and production code) MUST NOT be finalized or marked approved until every upstream dependency is `approved` in `.risalyze/state.json`.
- **Outdated Propagation & Healing**: Any substantive edit to an approved upstream document automatically marks downstream artifacts as `outdated` until regenerated/re-aligned.
- **Section-Level Revisions**: Prefer targeted section updates over full rewrites when revising approved drafts, and run `risalyze-spec-auditor` after every edit.

---

## 3. Interaction & Quality Mandates

1. **Discovery-First & Clarification Loop**:
   - In **Discovery Mode** (default when requirements are ambiguous), identify gaps, record unconfirmed assumptions explicitly, and ask 1–3 targeted clarification questions before drafting.
   - Never silently invent critical business rules, auth models, or stack choices.
   - Switch to **Execution Mode** only when the user explicitly requests direct drafting or all critical clarifications are resolved.
2. **Framework-First & Sustainable Architecture**:
   - Respect the user's chosen `stack_profile` in `.risalyze/state.json` (see `.agents/rules/04-framework-sustainability.md`).
   - Write idiomatic specifications and architectures for the target framework—do not force React/Next.js patterns onto Laravel, Go/HTMX, SvelteKit, Nuxt, or FastAPI/Django projects, and avoid over-engineering.
3. **Hard Constraint — Google Lighthouse 100**:
   - Every UI, motion, asset, and architecture decision MUST satisfy **Lighthouse 100** across Performance, Accessibility, Best Practices, and SEO (see `.agents/rules/02-lighthouse-100.md`).
   - Animations MUST be GPU-composited (`transform`, `opacity` only), achieve `CLS = 0`, and honor `prefers-reduced-motion`.
4. **Domain Isolation & Zero-Leakage**:
   - Specifications belong 100% to the target web application domain.
   - NEVER leak Risalyze, Specra, or internal agent tooling terminology into generated `PRD.md`, `SRS.md`, `architecture.md`, or `design.md` files (unless the target project itself is a dev tool).
5. **Dual-Track Language Preference**:
   - **Chat Language** (`chat_language`, default `"id"`): Language used for discovery dialogue and clarification questions.
   - **Document Language** (`doc_language`, default `"en"`): Formal engineering language used in generated specification documents (`en` international standard or `id` formal Indonesian).
6. **Zero-Mock Policy**:
   - Never fabricate audit passes, Lighthouse scores, or verification results. Report actual tool outputs, gaps, and errors transparently.

---

## 4. Mandatory 3-Tier Living Documentation Protocol

1. **`docs/ARCHITECTURE.md`**: Living Single Source of Truth for the current system state. Read before modifying core repository files.
2. **`docs/ACTIVE_RFC.md`**: Keep at most ONE active planning document while executing complex changes.
3. **`docs/CHANGELOG.md`**: Record completed milestones concisely (3–5 bullets) and reset `docs/ACTIVE_RFC.md`.
4. **Git Hygiene**: Never commit `_ref_ui/` raw captures, `.jsonl` conversation logs, or `.env` secrets.

---

## 5. Full-stack routing and decisions

Follow [the workflow](./.agents/workflows/risalyze.md) and [phase catalog](./.agents/workflows/catalog.json). Read only the active skill and the references needed for that task. Keep the four specialist personas for specification work. Use the following 15 skills on demand.

| Phase | Skills |
|---|---|
| 0 | risalyze-project-analyzer for read-only existing project review, risalyze-onboarding for setup |
| 1 | risalyze-discovery, risalyze-migration-architect for framework decisions |
| 2 | risalyze-prd-generator |
| 3A / 3B | risalyze-srs-architect for SRS then architecture, risalyze-migration-architect for migration ADRs |
| 4A | risalyze-ui-design-system, optional risalyze-ui-stitch-pipeline |
| 4B | risalyze-database-engineering, risalyze-backend-implementation, risalyze-frontend-implementation |
| 4C | risalyze-flow-qa, risalyze-web-performance |
| 5 and each review | risalyze-spec-auditor |
| 6 | risalyze-devops-delivery |

Use `node .agents/workflows/state.mjs status` in initialized targets. Use the shared draft, confirm, checkpoint and approve operations. Record approval only for the version the user actually reviewed. Existing project assessment can stop without initialization. Keep publication, deployment and live migrations separate from document acceptance. Never mark an unmeasured Lighthouse target as achieved.
