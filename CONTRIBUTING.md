# Contributing to Risalyze

Thank you for contributing to **Risalyze**! Risalyze is an open-source, Specra-inspired AI requirements engineering and UI specification system built natively for Antigravity, Claude Code, and Gemini CLI.

---

## 1. Repository Principles

1. **Single Source of Truth (`AGENTS.md` & `.agents/`)**: Never duplicate rules or skill instructions across `CLAUDE.md` or `GEMINI.md`. Keep those files as thin adapters pointing to `AGENTS.md` and `.agents/`.
2. **Progressive Disclosure**: Keep `SKILL.md` files concise and move deep templates, checklists, or methodology specs into `references/` or `scripts/`.
3. **Framework-First Neutrality**: All core workflows and audit scripts must adapt cleanly to any stack recorded in `.risalyze/state.json` (`stack_profile`) without hardcoding Next.js/React-only assumptions.
4. **Lighthouse 100 & Zero-Mock**: Never relax Lighthouse 100 constraints or fabricate audit outputs.
5. **3-Tier Living Docs & Git Hygiene**: Update `docs/ARCHITECTURE.md` and `docs/CHANGELOG.md` when changing core workflows, and never commit `_ref_ui/` or `.jsonl` session transcripts.

---

## 2. Fork & Pull Request Workflow

1. Fork the repository and clone locally.
2. Create a feature branch (`feat/...`, `fix/...`, `docs/...`).
3. Make your changes and run the local validation checks:
   ```bash
   node .agents/skills/risalyze-spec-auditor/scripts/audit-specs.mjs --self-test
   ```
4. Commit using [Conventional Commits](https://www.conventionalcommits.org/):
   - `feat(skills): add sveltekit idiomatic preset`
   - `fix(auditor): detect indonesian ambiguous terms in SRS`
   - `docs(architecture): document stitch-to-prod alignment loop`
5. Open a Pull Request targeting `main` using `.github/PULL_REQUEST_TEMPLATE.md`.
