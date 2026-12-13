# Methodology: Spec-Driven / EARS + IEEE 830

Designed for deterministic, high-reliability, or compliance-critical web applications.

## EARS Sentence Patterns (Mandatory for Functional Rules)
- **Ubiquitous**: `THE SYSTEM SHALL <system response>.`
- **Event-Driven**: `WHEN <trigger>, THE SYSTEM SHALL <system response>.`
- **State-Driven**: `WHILE <in a specific state>, THE SYSTEM SHALL <system response>.`
- **Unwanted Behavior**: `IF <unwanted condition/error>, THEN THE SYSTEM SHALL <mitigation response>.`
- **Optional Feature**: `WHERE <feature/tier/role is enabled>, THE SYSTEM SHALL <system response>.`

## Prohibitions
- Ban vague terms (`fast`, `easy`, `seamless`, `optimal`, `scalable`, `user-friendly`, `cepat`, `mudah`, `fleksibel`) unless paired with measurable thresholds (e.g., `LCP <= 1.8s`, `p95 API <= 200ms`, `Lighthouse 100`).
- Every `REQ-xxx` must have a deterministic verification method (Automated Test, Lighthouse CI, Contract Test).
