---
name: risalyze-ui-stitch-pipeline
description: Analyze motion references, prepare Google Stitch prompts or review exported screens in phase 4A. Use only for reference or Stitch work.
---

# Reference and Stitch handoff

Read approved screen requirements and the current design direction. Before approvals label outputs exploratory and keep them outside production.

- For supplied media, follow [motion analysis](./references/motion-deconstruction.md). Record only observable behavior. A screenshot cannot prove timing. Use docs/specs/motion-breakdown.md when relevant and record its source and limitations. Skip this branch when no references exist.
- For generation, apply [prompt guidance](./references/google-stitch-prompting.md) to the selected screen and its states. Have the user review the prompt. Do not send assets to external services without permission.
- For existing exports, inspect local HTML, CSS, assets and screenshots under _ref_ui/ without executing unknown code. Where an authorized Stitch integration is already available, request only the selected project and screen artifacts. A URL alone does not grant access. If unavailable request an export. Never claim a connected import without actual results.
- Compare the export with approved REQ and SRS FR IDs. Identify missing keyboard states, invented actions and mismatched tokens. Return a reuse/adapt/drop table and gaps to [design](../risalyze-ui-design-system/SKILL.md). Hand off the [alignment checklist](./references/stitch-to-prod-alignment.md) to [frontend](../risalyze-frontend-implementation/SKILL.md) after approval.
