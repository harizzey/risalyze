# Risalyze — Installation & Multi-Agent Usage Guide

Risalyze uses **`AGENTS.md` + `.agents/` as the Single Source of Truth** and supports **Codex**, **Google Antigravity**, **Claude Code**, and **Gemini CLI** without duplicating rules or skills.

> 🇮🇩 **Bahasa Indonesia:** Lihat panduan lengkap langkah-demi-langkah di [`docs/PANDUAN_PENGGUNAAN.md`](./PANDUAN_PENGGUNAAN.md).

---

Node.js 20+ is required by both launchers, state transitions and audits. Run from a separate source checkout. Start with `--dry-run`. Use `--mode brownfield` for an existing application after a read-only review. Options include greenfield, brownfield, feature, redesign, migration, optimization and audit.

For updates combine `--upgrade --dry-run`, review KEEP notices and repeat without --dry-run. Only unmodified managed files are replaced. Legacy changes without a recorded baseline must be merged manually. State and brief are preserved. The destructive --force option is rejected. For state 1.0.0 review the state and run `node .agents/workflows/state.mjs migrate` in the target after merging the new tooling. The backup is .risalyze/state.json.v1.bak. Reconfirm legacy approvals in order.

## Method 1: Scaffold into Any New or Existing Web App Project (Recommended)

Run the onboarding script from your local Risalyze clone, choosing `--runtime <all|antigravity|claude|gemini|codex>` (default: `all`) and optional `--stack` (default: **`undecided`**, so the agent recommends a framework based on your real needs during Discovery):

### Windows (PowerShell)
```powershell
# All 4 agent runtimes with default needs-based stack discovery (undecided)
.\.agents\skills\risalyze-onboarding\scripts\init-project.ps1 `
  -TargetPath "D:\Projects\my-webapp" `
  --runtime all `
  --methodology hybrid

# Example: Pre-selecting Laravel + Inertia targeting Claude Code only
.\.agents\skills\risalyze-onboarding\scripts\init-project.ps1 `
  -TargetPath "D:\Projects\my-laravel-app" `
  --runtime claude `
  --stack laravel-inertia
```

### macOS / Linux (Bash)
```bash
# All 4 agent runtimes (stack defaults to undecided)
bash ./.agents/skills/risalyze-onboarding/scripts/init-project.sh \
  /path/to/my-webapp --runtime all --methodology hybrid

# Example: Pre-selecting Go + HTMX targeting Gemini CLI only
bash ./.agents/skills/risalyze-onboarding/scripts/init-project.sh \
  /path/to/my-go-app --runtime gemini --stack go-htmx
```

### What `--runtime` Installs in the Target Project
- **Always**: `AGENTS.md`, `.agents/` (including `rules/`, `skills/`, and `workflows/risalyze.md`), `.risalyze/state.json` (with `stack_profile`), `docs/specs/brief.md`, `_ref_ui/` (git-ignored).
- **`codex`** (included in `all`) uses [AGENTS.md](https://learn.chatgpt.com/docs/agent-configuration/agents-md) and [repository skills](https://learn.chatgpt.com/docs/build-skills) directly. No global installation is required.
- **`antigravity`** (included in `all`): Uses `AGENTS.md` and `.agents/` natively.
- **`claude`** (included in `all`): Adds `CLAUDE.md` thin adapter + links `.claude/skills` → `.agents/skills` (via directory junction/symlink, or copy fallback if symlinks are restricted).
- **`gemini`** (included in `all`): Adds `GEMINI.md` thin adapter + links `.gemini/skills` → `.agents/skills`.

---

## Method 2: Use Risalyze as a GitHub Repository Template

1. Clone or click **Use this template** on GitHub.
2. Use Method 1 to initialize a separate project. Open that target in **Codex**, **Antigravity**, **Claude Code**, or **Gemini CLI**.
3. Review the target brief and select a stack during discovery.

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

## Running Each Agent Platform (Including `/risalyze`)

1. **Google Antigravity (Recommended Phase-by-Phase Mode via `/risalyze`)**:
   - Open your project folder as the active workspace. Antigravity automatically discovers `AGENTS.md`, `.agents/rules/`, `.agents/skills/`, and `.agents/workflows/risalyze.md`.
   - Type **`/risalyze`** in the chat input to run the interactive phase-by-phase orchestrator:
     - **Fase 0**: Check `.risalyze/state.json` & brief → pause for confirmation
     - **Fase 1**: Discovery Q&A + needs-based framework recommendation (if `undecided`) → pause to lock `stack_profile`
     - **Fase 2**: Draft `PRD.md` (20 sections) → pause for explicit approval
     - **Fase 3**: Draft `SRS.md` (22 sections) → approval → `architecture.md` (16 sections) → pause for approval
     - **4A–4C** Design with optional Stitch, full-stack implementation and QA
     - **5–6** Acceptance evidence and separately authorized delivery
2. **Claude Code**: Launch `claude` inside the project root. Claude Code reads `CLAUDE.md`, discovers skills via `.claude/skills`, and can follow `.agents/workflows/risalyze.md` phase-by-phase.
3. **Gemini CLI**: Launch `gemini` inside the project root. Gemini CLI reads `GEMINI.md` and loads `.agents/workflows/risalyze.md` or individual `.agents/skills/*/SKILL.md` files on demand.
4. **Codex**. Open the initialized target folder and ask “Follow .agents/workflows/risalyze.md and check the current phase.” For a read-only assessment, select `$risalyze-project-analyzer`.
5. **Gemini Web (Optional Initial Discovery via Gemini Gem)**:
   - If you prefer doing early product brainstorming in Gemini on the web before coding, create a **Gemini Gem** and paste the core instructions from [`AGENTS.md`](../AGENTS.md) (specifically Sections 1–3: Personas, Discovery-First Clarification Loop, Needs-Based Framework Recommendation, Zero-Leakage, and Lighthouse 100 constraints).
   - Export the finalized brief, `REQ-xxx` backlog, and confirmed `stack_profile` into `docs/specs/brief.md` and `.risalyze/state.json`, then continue phases 2–6 inside Antigravity using `/risalyze`.

---

## Verification Command

```bash
# Audit target project specs
node .agents/skills/risalyze-spec-auditor/scripts/audit-specs.mjs --project .

# Self-test Risalyze repository integrity
node .agents/skills/risalyze-spec-auditor/scripts/audit-specs.mjs --self-test --strict
```
