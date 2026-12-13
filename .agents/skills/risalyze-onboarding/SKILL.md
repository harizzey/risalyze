---
name: risalyze-onboarding
description: >-
  Use this skill to initialize, configure, or scaffold a new or existing web application
  project with Risalyze specification workspaces, stack_profile selection, and
  multi-agent adapters (Antigravity, Claude Code, Gemini CLI).
---

# Risalyze Onboarding & Web App Scaffolding

Use this skill at **Stage 0** before starting requirement discovery or generating any PRD/specification document.

## Workflow Steps

1. **Inspect Existing Workspace**:
   - Check if `.risalyze/state.json` and `docs/specs/brief.md` already exist in the target project.
   - If present, read `.risalyze/state.json` to load the active `stack_profile`, `methodology`, language settings, and document approval states.
2. **Capture Initial Web App Brief & Stack Profile**:
   - If the project is not yet configured, ask the user (respecting `chat_language`) to confirm:
     - **Project Name & Core Goal**
     - **PRD Methodology**: `hybrid` *(Default)*, `spec-driven-ears`, `agile`, `lean`, or `technical-ddd`
     - **Languages**: `chat_language` (`id` / `en` / `auto`) and `doc_language` (`en` / `id` / `auto`)
     - **Target Stack (`stack_profile`)**: Consult [stack-presets.md](./references/stack-presets.md) to pick a preset or define a `custom` stack.
     - **Agent Runtime(s)**: `all` *(Default)*, `antigravity`, `claude`, or `gemini`.
3. **Run Onboarding Scaffold Script**:
   - Execute the appropriate initializer script for the OS:
     - Windows PowerShell: [init-project.ps1](./scripts/init-project.ps1)
     - macOS / Linux: [init-project.sh](./scripts/init-project.sh)
   - Example (Windows):
     ```powershell
     .\.agents\skills\risalyze-onboarding\scripts\init-project.ps1 -TargetPath "<project-path>" --runtime all --stack nextjs-react --methodology hybrid
     ```
   - Example (macOS / Linux):
     ```bash
     ./.agents/skills/risalyze-onboarding/scripts/init-project.sh "<project-path>" --runtime all --stack laravel-inertia --methodology hybrid
     ```
4. **Verify Scaffold Output**:
   - Confirm `.risalyze/state.json` contains accurate `stack_profile` and `lighthouse_target: 100`.
   - Confirm `docs/specs/brief.md` is populated and `_ref_ui/` is ignored by `.gitignore`.
   - Transition to `risalyze-discovery` for Stage 1 requirement elicitation.
