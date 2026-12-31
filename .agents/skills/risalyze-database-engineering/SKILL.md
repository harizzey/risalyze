---
name: risalyze-database-engineering
description: Design or implement a database change, migration, query optimization or integrity constraint for an approved feature using the project's existing store.
---

# Database Engineering

At 3B provide design input only. At 4B require the approved contract and inspect the current schema, migration history, ORM conventions, query patterns and data volumes. Avoid persistence changes when the feature can use the current model.

- Map each invariant to a key, constraint, transaction or documented consistency mechanism. Account for optional values, timezone, ownership and lifecycle. Review existing indexes before adding one. Compare representative query plans and write overhead.
- Plan an additive migration, compatible readers/writers, bounded resumable backfill, verification and later retirement of old fields. Keep destructive cleanup separate. Describe rollback for old and new code, data restoration requirements and irreversible steps.
- Use synthetic fixtures in an isolated store. Exercise clean install, upgrade from the last supported schema, duplicate submissions and concurrent writes. Verify row counts, invalid references, timeouts and forward recovery. Test rollback only where supported.

Return schema diff, migration order, verification queries, observed results and residual risks. Stop at reviewed scripts for real environments. Applying live migrations or changing production data needs separate authorization.
