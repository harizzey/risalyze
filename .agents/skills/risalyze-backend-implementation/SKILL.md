---
name: risalyze-backend-implementation
description: Implement approved server behavior, API endpoints, business rules, authorization and service integrations during 4B. Use the active framework and SRS contracts.
---

# Backend Implementation

Read current PRD rules, SRS sections 6–17 and relevant ADRs. Trace one mutation or query from caller to persistence. Confirm supported versions, existing service boundaries and error conventions.

1. Write a contract example for normal, invalid, unauthorized, conflicting and unavailable outcomes as applicable. Keep stable field types, status codes and pagination. Coordinate schema changes with database engineering.
2. Use framework validation, authentication and server-side authorization per operation and resource. Apply invariants in the domain or service layer across all entry points. Keep request parsing and response mapping separate.
3. Define transaction boundaries and enforce concurrency at the authoritative store. Specify idempotency for retried writes. Avoid duplicate external effects on retry. Bound remote calls, handle partial failure and record actionable diagnostics without sensitive payloads.
4. Run domain tests and integration tests against isolated data. Verify resulting records, permissions, duplicate requests and rollback on failure. Measure relevant latency against the agreed workload.

Hand off the implemented contract, test commands and results, migration ordering and known gaps. If behavior diverges from the approved specification, return the decision to its owner before changing the public contract.
