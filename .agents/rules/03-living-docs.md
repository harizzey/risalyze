---
description: Mandatory 3-Tier Living Documentation Protocol and Git hygiene adapted from Specra.
---

# Rule 03: 3-Tier Living Documentation & Git Hygiene

1. **Living Source of Truth (`docs/ARCHITECTURE.md`)**:
   - Read `docs/ARCHITECTURE.md` before modifying core architecture or workflows.
   - Keep it updated whenever modules, schemas, or contracts change. Do not search historical archives unless asked.
2. **Single Active Plan (`docs/ACTIVE_RFC.md`)**:
   - Maintain at most **one active RFC/plan** in `docs/ACTIVE_RFC.md` during complex multi-step work; avoid creating scattered micro-plan files.
3. **Milestone Ledger (`docs/CHANGELOG.md`)**:
   - Upon verifying a milestone, update `docs/ARCHITECTURE.md` (if structural), append 3–5 concise bullets to `docs/CHANGELOG.md`, and reset `docs/ACTIVE_RFC.md`.
4. **Git & Workspace Hygiene**:
   - Never commit `_ref_ui/` raw motion captures, `.jsonl` agent transcripts, `.env` secrets, or `node_modules/`.
   - Keep generated project specifications inside `docs/specs/` (or project-configured spec root) and runtime state inside `.risalyze/state.json`.
