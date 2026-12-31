---
name: risalyze-onboarding
description: >-
  Use this skill to initialize, configure, or scaffold a new or existing web application
  project with Risalyze specification workspaces, stack_profile initialization
  (defaulting to undecided), .agents/workflows, and multi-agent adapters.
---

# Risalyze Onboarding & Web App Scaffolding

Use this skill at **Stage 0** before starting requirement discovery or generating any PRD/specification document.

## Installation

Use Node.js 20+ from a separate Risalyze source checkout. First classify new vs existing. For existing applications run the [read-only analysis](../risalyze-project-analyzer/SKILL.md) before any initializer. A missing state beside a saved brief is a recovery case.

1. Confirm project name, goal, language, runtime, workflow mode, methodology and known stack. Keep undecided until the user confirms a preset. Read [presets](./references/stack-presets.md) only when choosing one.
2. Preview via `node .agents/skills/risalyze-onboarding/scripts/init-project.mjs "<target>" --mode greenfield --dry-run` or the [PowerShell](./scripts/init-project.ps1) or [Bash](./scripts/init-project.sh) wrapper. Inspect KEEP messages and conflicts. Run without --dry-run for an authorized install. Use --upgrade for previously tracked unchanged files. Never reset state during upgrades.
3. For --runtime codex or all, Codex uses AGENTS.md and .agents/skills directly. Verify the selected adapters, .agents/templates, workflow, brief, state, language and ignored references. Resolve KEEP conflicts explicitly. Existing state takes precedence over init choices.
4. Fill the brief with real answers and follow the [workflow](../../workflows/risalyze.md) for draft and approval. A successful setup check is not product approval.
