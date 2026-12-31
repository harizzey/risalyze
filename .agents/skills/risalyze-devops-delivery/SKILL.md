---
name: risalyze-devops-delivery
description: Prepare release evidence, CI/CD, deployment and rollback for an approved build. Use for phase 6 delivery planning or explicitly authorized rollout.
---

# Devops Delivery

Start with the release audit, approved scope, revision, environments, existing CI, service dependencies and migration plan. Block rollout when required evidence is missing, stale or failed.

1. Identify the immutable build, test commands, required configuration names, readiness probes, deployment order and version compatibility. Keep credentials and private logs out of artifacts.
2. Prepare staging verification for critical paths, schema compatibility, error reporting, latency and health signals. Define acceptance and rollback thresholds, observation window and decision owner before changing traffic.
3. Describe rollback to a known working revision, including how to handle incompatible writes and whether data restoration was tested. Prefer reversible changes. Flag irreversible operations independently.
4. Present the exact target, release plan, evidence and risks. Stop at the plan unless the user explicitly authorizes that deployment. A document approval or passing CI does not authorize deployment, publishing, or production migrations.
5. For an authorized rollout, follow the project's release process, verify checks and record actual version, time and outcomes. Pause on unexpected failures. Report unperformed steps honestly.
