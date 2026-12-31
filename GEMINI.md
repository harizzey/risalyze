# GEMINI.md — Gemini CLI Thin Adapter for Risalyze

> **Single Source of Truth**: All authoritative rules, workflows, skills, and templates live in [`AGENTS.md`](./AGENTS.md) and [`.agents/`](./.agents/). Do not duplicate rules here.

## Instructions for Gemini CLI

1. **Mandatory Baseline**: Follow [`AGENTS.md`](./AGENTS.md) and all workspace rules in `.agents/rules/`:
   - [`.agents/rules/01-pipeline-gating.md`](./.agents/rules/01-pipeline-gating.md)
   - [`.agents/rules/02-lighthouse-100.md`](./.agents/rules/02-lighthouse-100.md)
   - [`.agents/rules/03-living-docs.md`](./.agents/rules/03-living-docs.md)
   - [`.agents/rules/04-framework-sustainability.md`](./.agents/rules/04-framework-sustainability.md)
2. **Interactive Orchestrator**: For guided phase-by-phase execution stopping at every gate for approval, follow [`.agents/workflows/risalyze.md`](./.agents/workflows/risalyze.md).
3. **Choose one task** using the [15-skill catalog](./.agents/workflows/catalog.json). Resolve each ID to `.agents/skills/risalyze-<id>/SKILL.md`. Read only applicable references. Review an existing project with risalyze-project-analyzer before scaffolding. Stitch is optional.
4. **Resume** via `node .agents/workflows/state.mjs status` if the project is initialized. Observe each approval checkpoint through phase 6. Use the workflow for state transitions, and distinguish a release plan from permission to deploy.
