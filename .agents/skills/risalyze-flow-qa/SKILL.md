---
name: risalyze-flow-qa
description: Verify a full-stack user journey against its traceability matrix with unit, integration, API contract, browser, accessibility and regression tests. Use in phase 4C.
---

# Flow Qa

Read the active RTM rows, acceptance criteria and build identifier. Map each test ID to an observable outcome. Prefer the existing runner and isolated fixtures. Do not mutate live accounts or real orders.

1. Cover the rule at the smallest useful layer. Verify API status and payload, resulting records, conflict handling and rollback. For concurrent writes assert the final data invariant.
2. Exercise the user path on narrow and wide screens with real test services. Include refresh, retry, double submit, empty, failure and recovery where applicable. Use accessible role/name locators and wait for observable state. Mark simulated failures separately.
3. Check keyboard-only completion, focus after errors and dialogs, announcements with assistive technology, zoom, long translations, contrast and reduced motion. Record browser and device. Review visual differences before updating snapshots.
4. Record test ID, REQ, revision, fixture, steps, expected and actual results, evidence path and pass/fail/blocked. A retry does not erase the first failure. Report uncovered Must Have paths.

Return behavior failures to the responsible layer and render/performance regressions to web performance. Never infer a manual pass from an automated score.
