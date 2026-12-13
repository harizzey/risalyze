# Google Stitch Prompt & Spec Synthesis (Stage 5B)

Combine `docs/specs/motion-breakdown.md` + Approved `PRD.md` + `SRS.md` + `stack_profile` into structured prompts ready for **Google Stitch** (embed these inside Section 8 & Appendix/Prompt Pack of `docs/specs/design.md`).

## Synthesis Rules

1. **Screen Inventory Grounded in PRD**:
   - Generate prompts ONLY for screens traced to `REQ-xxx` / `FR-xxx` (Public Landing/Entry, Auth, Core Workspace, Detail/Editor, Settings, Error/404). Do not invent unapproved features.
2. **Every Stitch Prompt MUST Include**:
   - **Domain & Persona Context**: Target user, primary job-to-be-done, and tone.
   - **Layout & Component Hierarchy**: Exact regions (header, nav, hero/canvas, data display, forms, CTAs) mapped from `motion-breakdown.md`.
   - **Design Tokens**: Hex/CSS tokens, typography scale (`>= 12px` minimum readable label, `14px–16px` body), spacing grid (`4px`/`8px`), light/dark support.
   - **Required Interactive & Edge States**: Default populated state, empty state with actionable CTA, inline validation error state, and skeleton loading state (with fixed `aspect-ratio`/height for `CLS = 0`).
   - **Lighthouse 100 Constraints**: Semantic HTML landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`), single `<h1>`, `>= 4.5:1` contrast, explicit media dimensions, no layout-shifting animations, and visible focus rings.

## Prompt Template Block (Per Screen)
```markdown
### Stitch Prompt — [Screen Name] (Maps to: REQ-xxx, FR-xxx)
- **Viewport & Mode**: Desktop 1440px + Mobile 390px, [Light/Dark]
- **Visual & Motion Grammar**: [Summary from motion-breakdown.md — GPU transform/opacity only]
- **Prompt**:
  "Design a [responsive web screen] for [Target Product Domain] enabling [User Role] to [Core PRD Goal].
  Structure: [Header/Nav], [Primary Section], [Secondary Section], [Footer].
  Visual Style: [Semantic colors, font hierarchy, border radius, elevation].
  Include clear states for: [populated data, empty state, validation feedback].
  Ensure WCAG 2.2 AA contrast (>=4.5:1), semantic landmarks, single H1, and zero-CLS fixed container proportions."
```
