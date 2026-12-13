---
name: risalyze-ui-stitch-pipeline
description: >-
  Use this skill during Stage 5 (UI/UX Agent) to deconstruct motion-site UI
  references, generate Google Stitch prompts & a 16-section Design System
  (docs/specs/design.md), and align Stitch UI code to production with 100% PRD
  and Lighthouse 100 compliance.
---

# Risalyze UI Pipeline: Motion Sites → Google Stitch → PRD Alignment

Use this skill ONLY after `PRD.md`, `SRS.md`, and `architecture.md` are `approved` in `.risalyze/state.json` (unless the user is doing early visual exploration explicitly marked as exploratory).

## 3-Stage UI Pipeline

### Stage 5A: Motion Site Deconstruction (`docs/specs/motion-breakdown.md`)
- Inspect user-provided motion-site URLs, screenshots, or reference code placed in `_ref_ui/` (git-ignored).
- Follow [motion-deconstruction.md](./references/motion-deconstruction.md) to extract:
  - Visual hierarchy, layout grid, spacing rhythm, and typography scale
  - Color palette & elevation language (light/dark/system)
  - Motion choreography (entry reveals, scroll-linked motion, hover/active micro-interactions, page/modal transitions)
  - **Lighthouse 100 Motion Audit**: Rewrite any layout-thrashing animations (`top/left/width/height`) into **GPU-composited** equivalents (`transform`, `opacity`) with `CLS = 0` and mandatory `prefers-reduced-motion` fallbacks.

### Stage 5B: Google Stitch Synthesis & Design System (`docs/specs/design.md`)
- Combine `motion-breakdown.md` + `PRD.md` (`REQ-xxx`, user flows) + `SRS.md` (`FR-xxx`, edge cases) + `stack_profile`.
- Follow [google-stitch-prompting.md](./references/google-stitch-prompting.md) to generate ready-to-use **Google Stitch Prompts** per key screen/flow (with all PRD states and Lighthouse 100 constraints embedded).
- Author the full 16-section `docs/specs/design.md` per [web-design-system.md](./references/web-design-system.md).
- Update `documents.design.status = "draft"` in `.risalyze/state.json`, run `risalyze-spec-auditor`, and wait for user approval.

### Stage 5C: Stitch-to-Production PRD Alignment
- When the user brings generated UI HTML/CSS/components back from **Google Stitch**, do NOT paste it blindly into production.
- Follow [stitch-to-prod-alignment.md](./references/stitch-to-prod-alignment.md) to:
  1. Refactor UI code into **idiomatic components** of `stack_profile` (Rule 04).
  2. Wire 100% of PRD `FR-xxx`, state management, form validation, and API contracts.
  3. Add missing web edge cases (`loading`, `empty`, `error`, `unauthorized`, `offline`).
  4. Verify **Google Lighthouse 100** compliance (GPU-composited motion, `CLS = 0`, `prefers-reduced-motion`, semantic HTML, font/image optimization, SEO metadata).
