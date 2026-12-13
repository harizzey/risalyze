# CLAUDE.md — Claude Code Thin Adapter for Risalyze

> **Single Source of Truth**: All authoritative rules, workflows, skills, and templates live in [`AGENTS.md`](./AGENTS.md) and [`.agents/`](./.agents/). Do not duplicate rules here.

## Instructions for Claude Code

1. **Read Mandatory Baseline**: Before performing any specification, design, audit, or scaffolding task, read [`AGENTS.md`](./AGENTS.md) and the modular rules in:
   - [`.agents/rules/01-pipeline-gating.md`](./.agents/rules/01-pipeline-gating.md)
   - [`.agents/rules/02-lighthouse-100.md`](./.agents/rules/02-lighthouse-100.md)
   - [`.agents/rules/03-living-docs.md`](./.agents/rules/03-living-docs.md)
   - [`.agents/rules/04-framework-sustainability.md`](./.agents/rules/04-framework-sustainability.md)
2. **Interactive Orchestrator**: For phase-by-phase execution with explicit approval stops after every phase, follow [`.agents/workflows/risalyze.md`](./.agents/workflows/risalyze.md).
3. **Use Progressive Skill Loading**: Load only the `SKILL.md` (and relevant files under `references/` or `scripts/`) from `.agents/skills/<skill-name>/` corresponding to the user's current stage:
   - Project setup / scaffolding → [`.agents/skills/risalyze-onboarding/SKILL.md`](./.agents/skills/risalyze-onboarding/SKILL.md)
   - Idea discovery / Q&A / framework recommendation (`undecided` stack) → [`.agents/skills/risalyze-discovery/SKILL.md`](./.agents/skills/risalyze-discovery/SKILL.md)
   - PRD drafting (Hybrid / EARS / Agile / Lean / DDD) → [`.agents/skills/risalyze-prd-generator/SKILL.md`](./.agents/skills/risalyze-prd-generator/SKILL.md)
   - SRS & Web Architecture → [`.agents/skills/risalyze-srs-architect/SKILL.md`](./.agents/skills/risalyze-srs-architect/SKILL.md)
   - Motion Sites → Google Stitch → Design System → Production Alignment → [`.agents/skills/risalyze-ui-stitch-pipeline/SKILL.md`](./.agents/skills/risalyze-ui-stitch-pipeline/SKILL.md)
   - Quality, RTM & Lighthouse Audit → [`.agents/skills/risalyze-spec-auditor/SKILL.md`](./.agents/skills/risalyze-spec-auditor/SKILL.md)
4. **Preserve Stack & State**: Always read `.risalyze/state.json` in the target project before generating downstream artifacts so `stack_profile`, `methodology`, language preferences, and approval gates are respected.
