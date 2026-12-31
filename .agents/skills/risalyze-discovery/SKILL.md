---
name: risalyze-discovery
description: >-
  Use this skill during Stage 1 (Product Analyst) to analyze a web app brief,
  run the Discovery vs Execution clarification loop, recommend the best-fit
  framework when stack_profile is undecided, record assumptions, and extract
  structured MoSCoW requirements in compact TOON format.
---

# Risalyze Discovery, Clarification & Stack Recommendation

Use this skill after `risalyze-onboarding` has created `.risalyze/state.json` and `docs/specs/brief.md`.

## Procedure

1. **Load Project State**:
   - Read `.risalyze/state.json` (`interaction_mode`, `chat_language`, `stack_profile`, `discovery.requirements`, `discovery.clarifications`, `discovery.assumptions`) and `docs/specs/brief.md`.
2. **Respect Interaction Mode**:
   - **Discovery Mode (Default)**: Identify missing web scope (user roles, auth/RBAC, core workflows, data ownership, state/offline expectations, SEO/public vs authenticated routes, motion/UI references). Formulate **1–3 focused clarification questions** and record unconfirmed assumptions explicitly. See [clarification-loop.md](./references/clarification-loop.md).
   - **Execution Mode**: Resolve only blocking decisions. When `stack_profile.preset === "undecided"`, present a concise framework recommendation for confirmation before locking state.
3. **Needs-Based Framework Recommendation (When `stack_profile.preset === "undecided"`)**:
   - Before recommending any stack, ensure you have gathered:
     1. **Product Requirements & Domain Complexity** (content/marketing vs interactive SaaS/dashboard vs complex workflows)
     2. **Traffic & Concurrency Scale** (low/internal MVP vs spiky public traffic vs real-time/high-throughput)
     3. **SEO vs Interactivity Balance** (public indexable SSR/SSG vs authenticated app shell vs hypermedia partials)
     4. **User / Team Technical Background** (preferred languages: JS/TS, PHP, Python, Go, or solo/small-team ops budget)
   - Recommend **2–3 best-fit stack options** from `risalyze-onboarding/references/stack-presets.md` (or `custom`) with clear trade-offs (velocity, maintainability, hosting cost, Lighthouse 100 readiness) and a single primary recommendation.
   - Wait for user confirmation, then write the finalized `stack_profile` into `.risalyze/state.json` and `docs/specs/brief.md`.
4. **Extract & Persist Structured Backlog**:
   - Assign incremental keys (`REQ-001`, `REQ-002`, ...) with categories (`functional`, `non-functional`, `business-rule`, `ui-ux`) and MoSCoW priorities (`Must Have`, `Should Have`, `Could Have`, `Won't Have`).
   - Keep JSON as the authoritative record. Use compact **TOON** notation ([toon-format.md](./references/toon-format.md)) when transferring requirement matrices across pipeline stages to reduce token overhead.
   - Persist key, priority, source and acceptance criteria per requirement. Questions have id, question, blocking, answer and affected REQ IDs. Record assumption status and blocking explicitly. Reuse decisions on resume.
5. **Handoff Gate**:
   - Once all `Must Have` clarifications are answered, `stack_profile.preset` is no longer `undecided`, and core assumptions are confirmed by the user, record brief changes first, then follow the [workflow](../../workflows/risalyze.md) confirmation step. Do not advance on a preset alone.
