---
name: risalyze-migration-architect
description: Compare keeping, optimizing or replacing an existing stack and plan a reversible migration. Use when user outcomes or maintenance constraints motivate a framework change.
---

# Migration Architect

Start with the current journey map and a measurable outcome. Keep the active stack intact during evaluation. Ask about team experience, delivery horizon, hosting and constraints only where unknown.

- Compare current stack, targeted improvement and one viable replacement on the same task. Include implementation effort, ongoing operations, compatibility, user impact and cost of abandoning the change. Record what would disprove the recommendation.
- Define an isolated pilot for one route. Preserve URLs, metadata, API and data contracts, role behavior, sessions, redirects and telemetry. Map old to new components and runtime boundaries. Keep the database stable unless the pilot needs an approved schema change.
- Specify baseline, equivalent fixtures, device/network, repeat count, success thresholds, stop conditions and fallback route before implementation. Include regression cases for reload, back navigation, partial failure and mixed-version clients.
- Return a decision record with chosen option, unresolved assumptions, excluded work, sequence, owner and rollback verification. If local optimization meets the goal, recommend stopping there.

In phase 1 keep the candidate in the brief separately from the deployed stack. In 3B document both stacks and cutover in the ADR. After explicit target approval, update the planning profile and revalidate affected specs. Record actual deployment separately. A decision does not authorize rollout.
