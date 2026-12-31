# Changelog — Risalyze

All notable changes to **Risalyze** are documented in this file following [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [0.2.0] — 2026-12-31

- Expand the workflow to 15 on-demand skills across new and existing projects, framework evaluation, optional Stitch, implementation, QA and delivery.
- Share ten presets and one Node.js installer between Bash and PowerShell. Add previews and tracked upgrades, preserve project files and reject destructive force resets.
- Add state 1.1.0 migration, checkpoints, context sizing, versioned decisions and downstream invalidation.
- Separate setup, partial drafts, approval, implementation and release audits. Check exact RTM links and the build evidence index.
- Support Codex alongside the existing runtimes. Cover colored terminal output and Windows PowerShell fallback in the cross-platform regression suite.

## [0.1.0] — 2026-12-13

### Added
- **Specra-Grounded SSOT Core**: Established `AGENTS.md`, `.agents/rules/01..04`, and 3-Tier Living Documentation (`docs/ARCHITECTURE.md`, `docs/ACTIVE_RFC.md`, `docs/CHANGELOG.md`).
- **Multi-Agent Support Without Duplication**: Added thin adapters `CLAUDE.md` and `GEMINI.md` referencing `AGENTS.md` and `.agents/`, plus `--runtime <all|antigravity|claude|gemini>` in `init-project.ps1` and `init-project.sh`.
- **Framework-First & Sustainable Architecture**: Added `.agents/rules/04-framework-sustainability.md`, cross-ecosystem `stack-presets.md` (`nextjs-react`, `laravel-inertia`, `fastapi-spa`, `django-spa`, `go-htmx`, `sveltekit`, `nuxt-vue`, `astro`, `custom`), and `stack_profile` persistence in `.risalyze/state.json`.
- **Multi-Methodology Web PRD & Spec Skills**: Added `risalyze-onboarding`, `risalyze-discovery` (Q&A loop + TOON), `risalyze-prd-generator` (`hybrid` default, `spec-driven-ears`, `agile`, `lean`, `technical-ddd`), and `risalyze-srs-architect` (Web SRS 22 sections + Web Architecture 16 sections).
- **UI Pipeline (`Motion Sites → Google Stitch → PRD Alignment`)**: Added `risalyze-ui-stitch-pipeline` and `templates/motion-breakdown.template.md` + `templates/design.template.md`.
- **Hard Constraint — Google Lighthouse 100**: Enforced 4x100 Lighthouse rules (`transform`/`opacity` GPU motion, `CLS = 0`, `prefers-reduced-motion`, asset/font optimization, semantic HTML, SEO) across rules, design specs, and `risalyze-spec-auditor`.
- **Zero-Dependency Automated Auditor & CI**: Added `.agents/skills/risalyze-spec-auditor/scripts/audit-specs.mjs` and `.github/workflows/ci.yml`.
- **Indonesian Usage Guide**: Added comprehensive step-by-step Indonesian user documentation at `docs/PANDUAN_PENGGUNAAN.md` linked from `README.md`, `docs/README.md`, and `docs/INSTALLATION.md`.
- **Needs-Based Framework Discovery (`undecided` Default)**: Changed default `--stack` to `undecided` in `init-project.ps1`/`.sh` and `state.template.json`, requiring `risalyze-discovery` and Rule 04 to analyze product needs, traffic, SEO/interactivity, and team background before recommending and locking `stack_profile`.
- **Interactive `/risalyze` Slash Workflow**: Added `.agents/workflows/risalyze.md` for phase-by-phase execution with explicit user approval stops (copied to target workspaces automatically), plus Gemini Gem Discovery guidance in docs.
