---
name: risalyze-discovery
description: >-
  Use this skill during Stage 1 (Product Analyst) to analyze a web app brief,
  run the Discovery vs Execution clarification loop, record assumptions, and
  extract structured MoSCoW requirements in compact TOON format.
---

# Risalyze Discovery & Clarification Loop

Use this skill after `risalyze-onboarding` has created `.risalyze/state.json` and `docs/specs/brief.md`.

## Procedure

1. **Load Project State**:
   - Read `.risalyze/state.json` (`interaction_mode`, `chat_language`, `stack_profile`, `discovery.requirements`, `discovery.clarifications`, `discovery.assumptions`) and `docs/specs/brief.md`.
2. **Respect Interaction Mode**:
   - **Discovery Mode (Default)**: Identify missing web scope (user roles, auth/RBAC, core workflows, data ownership, state/offline expectations, SEO/public vs authenticated routes, motion/UI references). Formulate **1–3 focused clarification questions** and record unconfirmed assumptions explicitly. See [clarification-loop.md](./references/clarification-loop.md).
   - **Execution Mode**: Do not ask open-ended questions; synthesize existing facts and confirmed assumptions directly into structured requirements.
3. **Extract & Persist Structured Backlog**:
   - Assign incremental keys (`REQ-001`, `REQ-002`, ...) with categories (`functional`, `non-functional`, `business-rule`, `ui-ux`) and MoSCoW priorities (`Must Have`, `Should Have`, `Could Have`, `Won't Have`).
   - Use compact **TOON** notation ([toon-format.md](./references/toon-format.md)) when storing or transferring requirement matrices across pipeline stages to reduce token overhead.
4. **Handoff Gate**:
   - Once all `Must Have` clarifications are answered and core assumptions are confirmed by the user, mark `discovery` ready and proceed to `risalyze-prd-generator`.
