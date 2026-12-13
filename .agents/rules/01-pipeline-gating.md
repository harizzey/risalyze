---
description: Pipeline gating, discovery-first loop, change impact healing, zero-leakage domain isolation, and dual-track language rules.
---

# Rule 01: Pipeline Gating & Spec Integrity

1. **Discovery-First (Anti-Hallucination)**:
   - When a web app brief has missing scope, user roles, auth model, or `stack_profile`, stay in **Discovery Mode**: surface 1–3 targeted clarification questions and record assumptions explicitly before drafting `PRD.md`.
   - Never repeat questions already answered in `.risalyze/state.json`.
   - Switch to **Execution Mode** only when the user explicitly requests direct generation or critical ambiguities are resolved.
2. **Full Cascading Approval Gating**:
   - Enforce sequential upstream approval in `.risalyze/state.json`:
     - `brief` + `stack_profile` confirmed → unlock `PRD.md`
     - `PRD.md` (`approved`) → unlock `SRS.md`
     - `SRS.md` (`approved`) → unlock `architecture.md`
     - `architecture.md` (`approved`) → unlock `design.md` & Google Stitch prompt synthesis
     - `design.md` (`approved`) → unlock production UI integration & code scaffolding
   - Never generate or finalize downstream specs if an upstream dependency is still `draft` or `outdated`, unless the user explicitly invokes an override.
3. **Change Impact Healing (`outdated` Propagation)**:
   - Whenever an approved upstream artifact (`PRD.md`, `SRS.md`, `architecture.md`) is revised materially, mark all dependent downstream artifacts as `outdated` in `.risalyze/state.json` and notify the user to resynchronize.
   - Prefer section-level regeneration when only specific sections change.
4. **Strict Domain Isolation (Zero-Leakage)**:
   - Generated specifications (`PRD.md`, `SRS.md`, `architecture.md`, `design.md`) must describe 100% the user's target web application domain.
   - Never mention Risalyze, Specra, Antigravity, Claude Code, Gemini CLI, or internal skills inside user specification documents unless the user's product explicitly targets them.
5. **Dual-Track Language**:
   - Respect `chat_language` (default `"id"`) for conversational discovery and Q&A, and `doc_language` (default `"en"`) for formal specification deliverables.
