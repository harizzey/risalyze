# Web Design System Structure (16 Sections — Specra Standard + Lighthouse 100 + Google Stitch)

Every `docs/specs/design.md` MUST use these exact 16 numbered H2 headings (`## 1. Design Philosophy and Visual Language` ... `## 16. Asset Delivery and Export Specifications`):

1. `## 1. Design Philosophy and Visual Language` — Aesthetic direction synthesized from `PRD.md`, existing components and optional `motion-breakdown.md` (zero internal tooling leakage).
2. `## 2. Brand Identity and Theme Guidelines` — Light/Dark/System theme rules and surface hierarchy.
3. `## 3. Color Palette and Semantic Design Tokens` — Hex & CSS custom properties table (`--c-bg`, `--c-surface`, `--c-fg`, `--c-primary`, semantic states) with verified WCAG 2.2 AA contrast (`>= 4.5:1`).
4. `## 4. Typography Hierarchy and Scale` — Font families, `font-display: swap`, preload plan, `clamp()` scale, weights, line heights (minimum `12px`, `14px–16px` body).
5. `## 5. Spacing, Elevation and Grid Layout` — 4px/8px grid, responsive containers, shadow scale, and zero-CLS reservation rules.
6. `## 6. Component Architecture and Atomic Elements` — Atoms, Molecules, Organisms mapped to `stack_profile` component boundaries.
7. `## 7. Navigation and User Screen Flows` — Mermaid `flowchart` / `stateDiagram-v2` covering public, auth, workspace, and error flows.
8. `## 8. Wireframe Schemas and Layout Hierarchy` — Screen regions + annotated layouts per core screen. Include a Google Stitch Prompt Pack only when selected.
9. `## 9. Form and Input Interaction Patterns` — Label associations, client/server validation feedback, disabled/pending submit states, keyboard ergonomics.
10. `## 10. Responsive Breakpoints and Adaptation` — Mobile (`390px`), Tablet (`768px`), Desktop (`1280px+`), ultra-wide containment without horizontal overflow.
11. `## 11. Motion, Transitions and Animations` — GPU-composited (`transform`/`opacity`) motion tokens, durations, easing curves, `60fps` budget, and mandatory `prefers-reduced-motion` fallbacks.
12. `## 12. Iconography and Visual Assets` — SVG icon conventions, stroke widths, explicit `width`/`height` bounding boxes.
13. `## 13. Accessibility (WCAG 2.2 AA & Lighthouse 100 Compliance)` — Landmarks, focus management, ARIA patterns, screen reader announcements, contrast audit.
14. `## 14. Feedback, Empty States and Error Handling` — Toasts, zero-CLS skeletons, empty-state CTAs, 404/500/offline views.
15. `## 15. Design-to-Code Mapping` — Mapping semantic tokens & Stitch outputs to `stack_profile.styling` (CSS custom properties / Tailwind config / framework components).
16. `## 16. Asset Delivery and Export Specifications` — `AVIF`/`WebP` image pipeline, font subsetting, favicon/OG assets, and Lighthouse 100 pre-merge verification checklist.
