---
description: Guide new or existing web projects through scoped discovery, specification, design, full-stack implementation, testing and release planning with explicit approvals.
---

# /risalyze

Use the user's chat language and configured document language. Read AGENTS.md and the four rules first. Select the smallest relevant skill from [catalog.json](./catalog.json). Load only its SKILL.md and references needed by the active task.

## Start or resume

- Identify the requested outcome. A review can finish after a read-only report. Never initialize a populated project just to answer a question.
- When state exists, run `node .agents/workflows/state.mjs status` at the target root. Compare the first unresolved dependency, current file contents, recorded decisions and checkpoint. Recover missing files before proceeding. For legacy state explain migration and obtain permission before running `migrate`.
- Use `node .agents/workflows/state.mjs context 4B` with the desired phase to inspect candidate file sizes in bytes. Load one vertical slice, one active methodology and only relevant sections. If token balance is unavailable say so. Before running out of room record `node .agents/workflows/state.mjs checkpoint 3A "Next SRS 8–16, REQ-001, pending conflict decision"`. Keep references and decisions, not transcripts.
- Stop at the requested deliverable. Never cross a phase gate without the user's explicit confirmation. At each gate show scope, changes, checks actually run, blockers and one next step. Checkpoints are not approvals.

## Shared transition contract

Run from the target. Use `node .agents/workflows/state.mjs` followed by the arguments below. For each brief, prd, srs, architecture or design change, finish writing before recording `draft DOCUMENT`. This versions the draft and invalidates dependent work. Use `node .agents/skills/risalyze-spec-auditor/scripts/audit-specs.mjs --mode draft --stage DOCUMENT` between parts. After assembly run `--mode approval --stage DOCUMENT --strict`. Review content and all findings, then show version and wait. Only after explicit user approval run `approve DOCUMENT VERSION "actual user decision"`. Changes to approved inputs require fresh review in dependency order. Never invent decisions.

## 0 · Entry and scope

- New project → risalyze-onboarding. Choose methodology, languages and runtime, verify paths and complete the brief. Confirm the brief via the shared contract. Leave stack undecided when uncertain.
- Existing project → risalyze-project-analyzer first. Modes brownfield, feature, optimization, redesign and migration start with current behavior, existing stack and evidence. Audit mode ends at the report. For an approved change, preview installation only if needed. Preserve existing decisions. Reconstruct missing specifications from verified facts and obtain approvals in order.
- For a project with current approvals, resume only the affected phase. Do not regenerate the entire project.

## 1 · Discovery

Use risalyze-discovery. Resolve critical gaps in short rounds. For migration also use risalyze-migration-architect to compare keeping, improving and replacing the stack. Confirm the product scope, selected planning stack and assumptions. If the brief needs updates, review the revised brief first. Record the actual discovery decision with `confirm "user decision"`. Reconfirm after changes to stack, methodology or discovery records.

## 2 · Product

Use risalyze-prd-generator. Work in sections 1–7, 8–14 and 15–20. Check scope, release assignments and acceptance criteria. Stop for PRD approval.

## 3A · Behavior and contracts

Use risalyze-srs-architect in SRS mode. Work in sections 1–7, 8–16 and 17–22. Maintain the traceability matrix as definitions are added. Stop for SRS approval.

## 3B · Architecture

Use risalyze-srs-architect in architecture mode. Work in sections 1–7, 8–12 and 13–16. Include data, service, rendering and deployment decisions. For migration record the target, pilot and rollback boundaries. Stop for architecture approval.

## 4A · Design

Choose workflow.ui_source as direct, existing or stitch with the user. Use risalyze-ui-design-system for the canonical design. Invoke risalyze-ui-stitch-pipeline for visual reference analysis, prompts or export mapping only when applicable. For skipped motion record documents.motion_breakdown.status as skipped and a reason. Do not require a new Stitch export for direct or existing UI. Review one representative screen, then complete the design and stop for approval.

## 4B · Implementation

Verify all approvals with `node .agents/skills/risalyze-spec-auditor/scripts/audit-specs.mjs --mode implementation --strict` and status before production code. Implement one approved REQ slice at a time. Use risalyze-database-engineering for persistence changes, risalyze-backend-implementation for domain and API behavior and risalyze-frontend-implementation for UI. Skip unaffected layers. Start with shared contracts, integrate real data and stop for review of the diff and test plan.

## 4C · Verification

Use risalyze-flow-qa for contract, integration, browser and manual accessibility checks. Use risalyze-web-performance for server budgets, Lighthouse and field data. Return failures to the responsible layer, recheck changed builds and present remaining gaps. Get confirmation before the next slice or phase 5.

## 5 · Acceptance

Use risalyze-spec-auditor for each document and the final release evidence inventory. Review reports against the exact build. Stop if the release audit fails. Update living docs under Rule 03. Ask for final sign-off.

## 6 · Delivery

Use risalyze-devops-delivery for environment readiness, staging, rollout and recovery planning. Record the reviewed build, destination and approval. Publishing, production changes and deployment each require applicable explicit authorization. Stop at the plan otherwise.
