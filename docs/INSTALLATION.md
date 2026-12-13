# Risalyze — Installation & Multi-Agent Usage Guide

Risalyze uses **`AGENTS.md` + `.agents/` as the Single Source of Truth** and supports **Google Antigravity**, **Claude Code**, and **Gemini CLI** without duplicating rules or skills.

> 🇮🇩 **Bahasa Indonesia:** Lihat panduan lengkap langkah-demi-langkah di [`docs/PANDUAN_PENGGUNAAN.md`](./PANDUAN_PENGGUNAAN.md).

---

## Method 1: Scaffold into Any New or Existing Web App Project (Recommended)

Run the onboarding script from your local Risalyze clone, choosing `--runtime <all|antigravity|claude|gemini>` (default: `all`) and your target `--stack`:

### Windows (PowerShell)
```powershell
# All 3 agent runtimes (Antigravity + Claude Code + Gemini CLI)
.\.agents\skills\risalyze-onboarding\scripts\init-project.ps1 `
  -TargetPath "D:\Projects\my-webapp" `
  --runtime all `
  --stack nextjs-react `
  --methodology hybrid

# Example: Laravel + Inertia targeting Claude Code only
.\.agents\skills\risalyze-onboarding\scripts\init-project.ps1 `
  -TargetPath "D:\Projects\my-laravel-app" `
  --runtime claude `
  --stack laravel-inertia
```

### macOS / Linux (Bash)
```bash
# All 3 agent runtimes
./.agents/skills/risalyze-onboarding/scripts/init-project.sh \
  /path/to/my-webapp --runtime all --stack sveltekit --methodology hybrid

# Example: Go + HTMX targeting Gemini CLI only
./.agents/skills/risalyze-onboarding/scripts/init-project.sh \
  /path/to/my-go-app --runtime gemini --stack go-htmx
```

### What `--runtime` Installs in the Target Project
- **Always**: `AGENTS.md`, `.agents/` (rules & skills SSOT), `.risalyze/state.json` (with `stack_profile`), `docs/specs/brief.md`, `_ref_ui/` (git-ignored).
- **`antigravity`** (included in `all`): Uses `AGENTS.md` and `.agents/` natively.
- **`claude`** (included in `all`): Adds `CLAUDE.md` thin adapter + links `.claude/skills` → `.agents/skills` (via directory junction/symlink, or copy fallback if symlinks are restricted).
- **`gemini`** (included in `all`): Adds `GEMINI.md` thin adapter + links `.gemini/skills` → `.agents/skills`.

---

## Method 2: Use Risalyze as a GitHub Repository Template

1. Clone or click **Use this template** on GitHub.
2. Open the cloned folder in **Antigravity**, **Claude Code**, or **Gemini CLI**.
3. Ask the agent to run `risalyze-onboarding` for your target web app name and `stack_profile`.

---

## Method 3: Global Antigravity Inheritance (`~/.gemini/config/skills.json`)

To make Risalyze skills available across all Antigravity workspaces on your machine without copying `.agents/skills/` into every folder, add Risalyze to `~/.gemini/config/skills.json`:

```json
{
  "inherits": [
    {
      "path": "D:/Projects/risalyze/.agents/skills.json"
    }
  ]
}
```
*(Workspace-local `.agents/` rules still override global skills when present.)*

---

## Running Each Agent Platform

1. **Google Antigravity**: Open your project folder as the active workspace. Antigravity automatically reads `AGENTS.md`, `.agents/rules/`, and discovers `.agents/skills/` via Progressive Disclosure. Start with: *"Jalankan onboarding Risalyze untuk web app ini..."*
2. **Claude Code**: Launch `claude` inside the project root. Claude Code reads `CLAUDE.md` (which points to `AGENTS.md` and `.agents/`) and discovers skills via `.claude/skills`.
3. **Gemini CLI**: Launch `gemini` inside the project root. Gemini CLI reads `GEMINI.md` (which points to `AGENTS.md` and `.agents/`) and loads the appropriate `SKILL.md` for each pipeline stage.

---

## Verification Command

```bash
# Audit target project specs
node .agents/skills/risalyze-spec-auditor/scripts/audit-specs.mjs --project .

# Self-test Risalyze repository integrity
node .agents/skills/risalyze-spec-auditor/scripts/audit-specs.mjs --self-test --strict
```
