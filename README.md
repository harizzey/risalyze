<div align="center">

# Risalyze

**Framework-First AI Requirements Engineering & UI Specification System for Web Applications**

A full-stack workflow for new and existing web applications, from product discovery and architecture to implementation, verification and delivery planning.

[![Foundation](https://img.shields.io/badge/Foundation-Specra_DNA-6366F1?style=flat)](https://github.com/luftinur/Specra)
[![Runtimes](https://img.shields.io/badge/Agents-Codex_%7C_Antigravity_%7C_Claude_Code_%7C_Gemini_CLI-10B981?style=flat)](#multi-agent-support-ssot)
[![Lighthouse](https://img.shields.io/badge/Hard_Constraint-Lighthouse_4x100-F59E0B?style=flat)](#hard-constraint--google-lighthouse-100)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat)](./LICENSE)

[Pipeline](#-specification--ui-pipeline) • [Multi-Methodology PRD](#-multi-methodology-prd-web-focused) • [Framework-First](#-framework-first--sustainable-architecture) • [UI & Google Stitch](#-ui-pipeline-motion-sites--google-stitch--prd-alignment) • [Multi-Agent Support](#-multi-agent-support-ssot) • [Quickstart](#-quickstart) • [Panduan (ID)](./docs/PANDUAN_PENGGUNAAN.md)

</div>

---

## 💡 What is Risalyze?

**Risalyze** adopts the proven engineering DNA of **Specra**—4 Specialist Personas, Discovery-vs-Execution mode, interactive Clarification & Assumption Loops, strict Approval Gating, Change Impact Healing, TOON compact backlogs, Zero-Leakage Isolation, and 3-Tier Living Documentation—and translates it into a **native, zero-app, Git-ready AI agent/skill repository** specialized for **modern Web Applications**.

Instead of shipping a separate desktop binary, Risalyze runs directly inside **Codex**, **Google Antigravity**, **Claude Code**, or **Gemini CLI** using `AGENTS.md` and `.agents/` as the **Single Source of Truth**.

---

## 🚀 Specification & UI Pipeline

```mermaid
flowchart LR
    X["Existing project assessment"] --> A
    A["💡 Brief & Stack Choice<br/>(stack_profile)"] --> B["💬 Discovery & Q&A Loop<br/>(REQ-xxx + TOON)"]
    B --> C["📋 Product Analyst<br/>PRD (20 Sections, Hybrid)"]
    C --> D{"🔒 Approval Gate"}
    D -- "Approved" --> E["⚙️ System Analyst<br/>Web SRS (22 Sections, EARS + RTM)"]
    E --> F["🏗️ Software Architect<br/>Web Architecture (16 Sections, C4 + STRIDE)"]
    F --> G["Design system and optional Stitch"]
    G --> H["Database, backend and frontend"]
    H --> I["Flow QA and web performance"]
    I --> J["Acceptance and release plan"]
```

### Key Specra DNA Retained & Enhanced for Web Apps
- **Full Cascading Approval Gating**: Downstream specifications (`SRS.md`, `architecture.md`, `design.md`) and production implementation are locked until upstream artifacts are explicitly `approved` in `.risalyze/state.json`.
- **Change Impact Healing (`outdated` Propagation)**: Modifying an approved upstream document flags downstream specs as `outdated` and supports targeted section-level regeneration.
- **Dual-Track Language**: Converse naturally in Indonesian (`chat_language: "id"`) or English while generating formal technical specifications (`doc_language: "en"` or `"id"`).
- **Zero-Leakage Domain Isolation**: Generated specifications belong 100% to the target web application domain—never leaking internal tooling terminology.

---

## 🧩 Multi-Methodology PRD (Web-Focused)

Risalyze supports **4 modular PRD methodologies** with **`hybrid` as default**:

| Methodology | Best Used For | Core Mechanics |
|---|---|---|
| **`hybrid` (Default)** | End-to-end Web Apps & SaaS | **Lean + Agile (MoSCoW)** in Product/Business sections → **EARS + DDD** in functional, state, and technical specs. |
| `spec-driven-ears` | High-compliance & deterministic systems | Formal **EARS** syntax (`WHEN <trigger> IF <condition> THE SYSTEM SHALL <response>`) + IEEE 830 testability. |
| `agile` | Fast-iterating product teams | Epic → User Story Mapping → **Gherkin** (`Given/When/Then`) Acceptance Criteria → MoSCoW release slices. |
| `lean` | Early MVPs & validation experiments | Problem-Solution Fit, Value Proposition, Riskiest Assumptions, Experiment Plan, North Star & Activation metrics. |
| `technical-ddd` | Complex domain-heavy web apps | Bounded Contexts, Aggregates, Domain Events, State Machines, API Contracts, and RBAC matrices. |

Every web specification explicitly covers **User Flows**, **Frontend/Backend Architecture**, **State Management (server, client, URL)**, and **Edge Cases (`loading`, `empty`, `error`, `offline`, `concurrency`)**.

---

## 🧭 Framework-First & Sustainable Architecture

Risalyze refuses one-size-fits-all stack bias. By default (`--stack undecided`), onboarding starts without forcing a framework—during Discovery (`risalyze-discovery`), the agent gathers product goals, expected traffic, SEO vs interactivity needs, and your team's background before recommending 2–3 best-fit stacks and locking the user's confirmed choice into `.risalyze/state.json` (`stack_profile`). All downstream stages automatically adapt to **idiomatic conventions** of that ecosystem:
- **Next.js / React + TypeScript** (App Router, Server Actions/API Routes, RSC boundaries)
- **Laravel + Inertia.js / Blade + Livewire**
- **FastAPI / Django + SPA (React/Vue/Svelte)**
- **Go (`net/http`, Echo/Chi/Fiber) + Web / HTMX / Templ**
- **SvelteKit**
- **Nuxt / Vue 3**
- **Astro** (Content-first / Islands Architecture)
- **Custom Stack** (user-defined frontend, backend, database, auth, styling, deployment)

See [`.agents/rules/04-framework-sustainability.md`](./.agents/rules/04-framework-sustainability.md) and [`.agents/skills/risalyze-onboarding/references/stack-presets.md`](./.agents/skills/risalyze-onboarding/references/stack-presets.md).

---

## 🎨 UI Pipeline: Motion Sites → Google Stitch → PRD Alignment

This is an optional path. Direct design and existing components can go straight to `risalyze-ui-design-system`. The frontend skill owns integration after design approval.

Implemented in `.agents/skills/risalyze-ui-stitch-pipeline/`:
1. **Motion Site Deconstruction**: Dissects motion-site references (stored locally in git-ignored `_ref_ui/` or URLs) into layout grids, typography scales, color tokens, scroll/hover choreography, and GPU-safe animation specs (`motion-breakdown.md`).
2. **Google Stitch Prompt Synthesis**: Combines the motion breakdown + approved PRD/SRS (`FR-xxx`, user flows, edge cases, and `stack_profile`) into structured prompts and screen specs ready for **Google Stitch** (with Lighthouse 100 constraints baked in).
3. **Stitch-to-Production PRD Alignment**: Audits Stitch-exported UI code and aligns it back to production code—wiring real state management, API contracts, form validation, accessibility, and missing PRD edge cases with zero placeholders.

---

## ⚡ Hard Constraint — Google Lighthouse 100

All web design specs, motion specifications, and production UI integrations MUST target **100 / 100 / 100 / 100**:
- **Performance (100)**: GPU-composited animations (`transform`, `opacity` only—never animate layout properties), `CLS = 0` (explicit dimensions & aspect ratios), `font-display: swap` + preloaded critical fonts, lazy/split non-critical bundles, AVIF/WebP responsive images.
- **Accessibility (100)**: Mandatory `prefers-reduced-motion` fallbacks, semantic HTML5 landmarks, WCAG 2.2 AA contrast (`>= 4.5:1`), complete keyboard navigation & visible focus states, valid ARIA.
- **Best Practices (100)**: Zero console errors, HTTPS/CSP readiness, no deprecated APIs, valid media aspect ratios.
- **SEO (100)**: Single `<h1>` hierarchy, canonical/OpenGraph meta tags, `robots.txt` & `sitemap.xml`, crawlable links, and SSR/prerendered public routes.

---

## 🤖 Multi-Agent Support (SSOT)

Risalyze uses **`AGENTS.md` and `.agents/` as the Single Source of Truth**—with zero rule duplication:

| Runtime | Entrypoint / Adapter | How It Works |
|---|---|---|
| **OpenAI Codex** | `AGENTS.md` + `.agents/skills/` | Open the target folder and ask Codex to follow `.agents/workflows/risalyze.md`. |
| **Google Antigravity** | `AGENTS.md` + `.agents/rules/` + `.agents/skills/` | Native hierarchical discovery & Progressive Disclosure. |
| **Claude Code** | `CLAUDE.md` + `.claude/skills` (linked/mapped to `.agents/skills`) | Thin adapter pointing directly to `AGENTS.md` and `.agents/`. |
| **Gemini CLI** | `GEMINI.md` + `.gemini/` (linked/mapped to `.agents/`) | Thin adapter pointing directly to `AGENTS.md` and `.agents/`. |

---

## 🛠️ Quickstart

**Node.js 20+ required.** See the [15-skill workflow](./.agents/workflows/risalyze.md) and [Indonesian guide](./docs/PANDUAN_PENGGUNAAN.md). For an existing application start with a read-only review by `risalyze-project-analyzer`. Run the installer from a separate source directory with `--dry-run` first. Review KEEP conflicts. Use `--upgrade` for tracked files. Destructive force resets are disabled.

### Option 1: Scaffold into a Target Web App Project (Recommended)
Run the onboarding script from Risalyze targeting your web app folder, specifying `--runtime <all|antigravity|claude|gemini|codex>` (default: `all`) and optional `--stack <preset>` (default: `undecided` for needs-based recommendation during Discovery):

**Windows (PowerShell):**
```powershell
.\.agents\skills\risalyze-onboarding\scripts\init-project.ps1 -TargetPath "D:\Projects\my-webapp" --runtime all
```

**macOS / Linux (Bash):**
```bash
bash ./.agents/skills/risalyze-onboarding/scripts/init-project.sh /path/to/my-webapp --runtime all
```

### Interactive `/risalyze` Workflow (Antigravity & Multi-Agent)
Once initialized (`.agents/workflows/risalyze.md` is copied automatically), type **`/risalyze`** in **Antigravity** (or reference `.agents/workflows/risalyze.md` in **Codex** / **Claude Code** / **Gemini CLI**) to step interactively through Phases 0–6—pausing for your confirmation at the end of every phase. You can also copy the core rules from `AGENTS.md` into a **Gemini Gem** if you want to brainstorm Phase 1 Discovery in Gemini web before bringing `brief.md` into your repo.

### Option 2: Use a separate source template or global skills
See [`docs/INSTALLATION.md`](./docs/INSTALLATION.md) for all 3 installation modes (repo template, project injection via `--runtime`, and global `~/.gemini/config/skills.json` inheritance).

### Verify Specifications & Audit Compliance
```bash
node .agents/skills/risalyze-spec-auditor/scripts/audit-specs.mjs --project .
```

---

## 📚 Documentation Index

- [`AGENTS.md`](./AGENTS.md) — Authoritative Agent Guidelines & Pipeline Rules (SSOT)
- [`docs/PANDUAN_PENGGUNAAN.md`](./docs/PANDUAN_PENGGUNAAN.md) — Panduan Penggunaan Lengkap (Bahasa Indonesia)
- [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md) — Living System Architecture of Risalyze
- [`docs/INSTALLATION.md`](./docs/INSTALLATION.md) — Setup Guide for Codex, Antigravity, Claude Code & Gemini CLI
- [`docs/CHANGELOG.md`](./docs/CHANGELOG.md) — Release & Milestone History
- [`CONTRIBUTING.md`](./CONTRIBUTING.md) — Contributor Workflow & Conventions

---

## 🙏 Credits & Acknowledgments

Risalyze's multi-persona pipeline and specification workflow are inspired by and adapted from [Specra](https://github.com/luftinur/Specra) by [Lufti Nur Fahmi](https://github.com/luftinur) (MIT License).
