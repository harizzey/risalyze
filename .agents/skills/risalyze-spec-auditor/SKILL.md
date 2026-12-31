---
name: risalyze-spec-auditor
description: Check project state, document structure, PRD and SRS traceability, approval dependencies and release evidence. Use after specification edits and before acceptance.
---

# Auditing

Run `node .agents/skills/risalyze-spec-auditor/scripts/audit-specs.mjs` from the target root with the applicable options.

- `--mode setup` checks onboarding readiness. `--self-test --strict` is for the source repo only.
- `--mode draft --stage srs` permits incomplete active sections. `--mode approval --stage srs` requires complete sections and prior approvals. Replace srs with brief, prd, architecture or design as needed. Old downstream work cannot veto an upstream revision.
- `--project . --strict` checks present documents together. Use --mode implementation to require all approved versions before coding. `--json` returns findings for automation. Check [ambiguity and EARS](./references/ambiguity-and-ears-rules.md) manually for semantics. Review section titles, diagrams, actual scope and accuracy of acceptance tests. The CLI only approximates these checks.
- `--mode release --revision BUILD_ID` requires current approvals and a matching state.evidence object with revision, design_version and checks. Keys are build, accessibility, lighthouse and each active T-ID in SRS 21. Values require status pass and path to an existing report. Inspect the reports themselves and match build, scope and results before sign-off. A file path alone does not prove a score.
- Use the [checklist](./references/lighthouse-100-checklist.md) for planning. Obtain runtime observations through [web performance](../risalyze-web-performance/SKILL.md) and [QA](../risalyze-flow-qa/SKILL.md). Record untested tasks explicitly.

Return the smallest affected sections and blocking codes. Never auto-approve or rewrite state during an audit.
