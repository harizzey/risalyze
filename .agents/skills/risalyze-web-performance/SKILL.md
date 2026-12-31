---
name: risalyze-web-performance
description: Plan budgets or measure production-like web builds using Lighthouse, Core Web Vitals and backend timing. Use for runtime performance, including phase 4C.
---

# Web Performance

When only specifications exist, produce a measurement plan. For actual results require a reproducible build, representative routes, known data and an agreed environment.

- Record revision, final URL, device, browser, Lighthouse version, cache and throttling. Check that the intended page loaded. Test public and private routes separately. Never change indexing policy to improve a score.
- Use the project's runner or Lighthouse CI. Collect repeated mobile and desktop measurements under identical conditions. Keep every result and report median and range per category. Preserve the project target of four 100s and CLS 0. Explain every miss or unavailable run. A static checklist cannot produce a score.
- Diagnose LCP via server response, asset discovery and render delay. Attribute CLS to shifting elements. Inspect long tasks and interaction traces. Compare JS transferred, hydration and image/font delivery. For server-heavy paths measure p95/p99, query time, error rate and workload on an authorized test environment.
- Report field p75 LCP, INP and CLS by device only when available. Keep lab findings separate. Do not substitute TBT for real INP. Accessibility still needs task-based review.
- Change one supported cause at a time where requested, repeat measurements and run regression checks. Return raw report paths, before/after, unresolved issues and affected NFR IDs.
