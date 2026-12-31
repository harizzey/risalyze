# Design System & UI Specification — {{PROJECT_NAME}}

> **Stack Profile:** {{STACK_PRESET}} | **Motion Reference:** {{MOTION_SOURCE_OR_SKIP_REASON}} | **Target:** Google Lighthouse 4x100

## 1. Design Philosophy and Visual Language
## 2. Brand Identity and Theme Guidelines
## 3. Color Palette and Semantic Design Tokens
## 4. Typography Hierarchy and Scale
## 5. Spacing, Elevation and Grid Layout
## 6. Component Architecture and Atomic Elements
## 7. Navigation and User Screen Flows
```mermaid
flowchart LR
    Landing["Public Entry"] --> Workspace["Main Workspace"]
```
## 8. Wireframe Schemas and Layout Hierarchy
## 9. Form and Input Interaction Patterns
## 10. Responsive Breakpoints and Adaptation
## 11. Motion, Transitions and Animations
- GPU-composited properties only (`transform`, `opacity`) targeting 60fps.
- Mandatory `@media (prefers-reduced-motion: reduce)` fallback.
- Explicit dimensions / `aspect-ratio` to maintain `CLS = 0`.
## 12. Iconography and Visual Assets
## 13. Accessibility (WCAG 2.2 AA & Lighthouse 100 Compliance)
## 14. Feedback, Empty States and Error Handling
## 15. Design-to-Code Mapping
## 16. Asset Delivery and Export Specifications
