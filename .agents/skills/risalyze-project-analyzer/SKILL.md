---
name: risalyze-project-analyzer
description: Map an existing application before onboarding, an audit, feature work, redesign or migration. Use for read-only discovery of one user journey, even without Risalyze state.
---

# Project Analyzer

Start with the user's failing task and identify the deployed version, the local revision and gaps between them. Use the URL for observed behavior only. Without source, leave backend, dependencies and data ownership unknown.

1. Follow one entry point from route to component, handler, persistence, external API and tests. Inspect the relevant manifest, lockfile, CI and deployment configuration. Record file paths, observed behavior and uncertainty. Skip generated bundles and unrelated modules.
2. Map users, permissions, redirects, integrations, failure recovery and invariants that must survive changes. Reuse existing architecture notes and decision records. Identify components to keep before suggesting replacements.
3. Establish a reproducible baseline for the user's task with data source, viewport, build and conditions. Use existing measurements or note missing evidence. Separate user reports, measured facts and hypotheses.
4. Return a compact table of task, evidence, impact, smallest change, acceptance test and unknowns. Rank by impact and effort. State which files would conflict with onboarding. Stop here for audit-only requests.

Do not install files, change settings, contact external services or mutate production data during this pass. For approved changes, hand unresolved business decisions to discovery and framework questions to migration planning.
