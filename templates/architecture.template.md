# System Architecture Specification — {{PROJECT_NAME}}

> **Stack Profile:** {{STACK_PRESET}} | **Lighthouse Target:** 100 / 100 / 100 / 100

## 1. Executive Technical Summary
## 2. System Goals and Quality Attributes
## 3. Architectural Constraints and Decisions (ADRs)
## 4. System Context Diagram (C4 Level 1 - Mermaid)
```mermaid
flowchart LR
    User["Web User"] --> WebApp["Web Application"]
    WebApp --> DB[("Database")]
```
## 5. Container Architecture Diagram (C4 Level 2 - Mermaid)
```mermaid
flowchart TB
    Browser["Browser Client"] --> App["Web Server / SSR / API"]
    App --> DB[("Primary Database")]
```
## 6. Component Topology and Module Boundaries (C4 Level 3)
## 7. Technology Stack and Framework Justifications
## 8. Data Architecture, Storage Models and Partitioning
## 9. Data Pipeline, Event Streaming and Concurrency
## 10. API Interface Contracts (REST, gRPC, and GraphQL Specifications)
## 11. Security Architecture and Threat Modeling (STRIDE)
## 12. Authentication, Authorization and Identity Management
## 13. Scalability, Caching and Rate-Limiting Strategy
## 14. High Availability, Fault Tolerance and Disaster Recovery
## 15. Observability, Telemetry, Metrics and Structured Logging
## 16. Deployment Topology, Infrastructure as Code and CI/CD
