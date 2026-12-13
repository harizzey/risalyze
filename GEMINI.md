# GEMINI.md — Gemini CLI Thin Adapter for Risalyze

> **Single Source of Truth**: All authoritative rules, workflows, skills, and templates live in [`AGENTS.md`](./AGENTS.md) and [`.agents/`](./.agents/). Do not duplicate rules here.

## Instructions for Gemini CLI

1. **Mandatory Baseline**: Follow [`AGENTS.md`](./AGENTS.md) and all workspace rules in `.agents/rules/`:
   - [`.agents/rules/01-pipeline-gating.md`](./.agents/rules/01-pipeline-gating.md)
   - [`.agents/rules/02-lighthouse-100.md`](./.agents/rules/02-lighthouse-100.md)
   - [`.agents/rules/03-living-docs.md`](./.agents/rules/03-living-docs.md)
   - [`.agents/rules/04-framework-sustainability.md`](./.agents/rules/04-framework-sustainability.md)
2. **Interactive Orchestrator**: For guided phase-by-phase execution stopping at every gate for approval, follow [`.agents/workflows/risalyze.md`](./.agents/workflows/risalyze.md).
3. **Skill Activation (On-Demand)**: Open and follow the relevant `SKILL.md` under `.agents/skills/` based on the active pipeline stage:
   - Onboarding & Scaffolding: [`.agents/skills/risalyze-onboarding/SKILL.md`](./.agents/skills/risalyze-onboarding/SKILL.md)
   - Discovery, Q&A & Stack Recommendation (`undecided` default): [`.agents/skills/risalyze-discovery/SKILL.md`](./.agents/skills/risalyze-discovery/SKILL.md)
   - PRD Generator (Multi-Methodology): [`.agents/skills/risalyze-prd-generator/SKILL.md`](./.agents/skills/risalyze-prd-generator/SKILL.md)
   - Web SRS & Architecture: [`.agents/skills/risalyze-srs-architect/SKILL.md`](./.agents/skills/risalyze-srs-architect/SKILL.md)
   - Motion Sites → Google Stitch → PRD Alignment: [`.agents/skills/risalyze-ui-stitch-pipeline/SKILL.md`](./.agents/skills/risalyze-ui-stitch-pipeline/SKILL.md)
   - Spec & Lighthouse Auditor: [`.agents/skills/risalyze-spec-auditor/SKILL.md`](./.agents/skills/risalyze-spec-auditor/SKILL.md)
4. **State & Framework Adaptation**: Always inspect `.risalyze/state.json` first to enforce approval gates, `outdated` healing, and `stack_profile` idiomatic conventions.
