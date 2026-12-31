---
name: risalyze-frontend-implementation
description: Implement one approved UI journey in the target stack, from existing components, direct design or reviewed Stitch output. Use for production frontend changes in 4B.
---

# Frontend Implementation

Require approved and current design, architecture, SRS and PRD. Select one REQ, linked FR/NFR, route, API contract, design states and test IDs. Check existing routing, component conventions and test scripts before changing files.

- Define boundaries first. Keep navigation and shareable filters in URL state, authoritative data on the server and transient interaction state local. Follow the framework's loaders, actions and rendering defaults. Preserve public metadata, deep links and browser navigation.
- Reuse semantic controls and tokens. For exported markup follow the [alignment checklist](../risalyze-ui-stitch-pipeline/references/stitch-to-prod-alignment.md). Discard sample handlers, unrelated widgets and duplicate libraries.
- Wire typed responses and user-facing errors. Avoid duplicate writes, ignore stale responses, keep valid form input and restore focus on errors. Handle pending, empty, denied, conflict, offline, retry and success where applicable. Reserve layout space and respect reduced motion.
- Run the project's build and relevant interaction tests. Verify the result after reload against a real test service. If only a fixture exists, label integration pending.

Return changed files, FR → component → API → test links, measurements and open gaps to flow QA. Do not silently change a contract to accommodate UI output.
