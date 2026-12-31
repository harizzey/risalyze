---
name: risalyze-ui-design-system
description: Design or adapt a web interface in phase 4A from approved requirements, existing components or visual references, with or without Google Stitch.
---

# Ui Design System

Read the approved route definitions, FR states, user goals and existing tokens. Exploratory work before approval stays explicitly exploratory. Own the canonical design document. Use the [16-section guide](../risalyze-ui-stitch-pipeline/references/web-design-system.md). Load Stitch-specific material only for that route.

1. Inventory screens by REQ and FR. Map each to reusable components, gaps and primary action. Choose one representative screen with realistic names, long content and realistic density.
2. Specify hierarchy, type scale, semantic color pairs with contrast, spacing, grid and component variants. Describe narrow and wide layouts and behavior between breakpoints. For an existing brand retain its primitives and list deliberate departures.
3. Map focus order, keyboard interactions, validation summaries, async announcements, loading, empty, permission failure, offline, retry and success per applicable action. Address text zoom and reduced motion. Reserve image and skeleton sizes.
4. For a direct design, use annotated layout descriptions instead of prompts. For Stitch, use the reviewed component mapping and prompts. Record motion as skipped with a reason when no references are needed. Never infer interaction timing from a static screenshot.
5. Write docs/specs/design.md, link tokens to the active stack, audit and present the representative screen, assumptions and acceptance matrix. Stop for explicit design approval before implementation.
