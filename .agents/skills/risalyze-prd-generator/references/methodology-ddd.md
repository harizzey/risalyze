# Methodology: Technical / Domain-Driven Design (DDD)

Designed for complex domain-heavy web platforms (multi-tenant SaaS, fintech, marketplaces, workflow engines).

## Core Conventions
- Define a **Ubiquitous Language** glossary in Section 1/14 so product, backend, and UI share identical entity names.
- Partition features by **Bounded Contexts** (e.g., Identity & Access, Billing, Core Workspace, Reporting).
- Model **Aggregates, Entities, Value Objects, Domain Events**, and **State Machine Transitions** (using Mermaid `stateDiagram-v2` in Section 12).
- Specify strict **Invariant Rules** (what must never be violated regardless of UI/API entry point) and idempotency/concurrency expectations for web mutations.
