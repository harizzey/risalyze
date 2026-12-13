---
name: risalyze-prd-generator
description: >-
  Use this skill during Stage 2 (Product Analyst) to generate or revise a 20-section
  Web App PRD in docs/specs/PRD.md using the project's selected methodology
  (hybrid default, spec-driven-ears, agile, lean, or technical-ddd).
---

# Risalyze Web PRD Generator

Use this skill after Discovery clarifications and `stack_profile` in `.risalyze/state.json` are confirmed.

## Supported Methodologies

Read `.risalyze/state.json` → `methodology` (default: **`hybrid`**) and load ONLY the matching reference file:
- `hybrid` *(Default)* → [methodology-hybrid.md](./references/methodology-hybrid.md)
- `spec-driven-ears` → [methodology-ears.md](./references/methodology-ears.md)
- `agile` → [methodology-agile.md](./references/methodology-agile.md)
- `lean` → [methodology-lean.md](./references/methodology-lean.md)
- `technical-ddd` → [methodology-ddd.md](./references/methodology-ddd.md)

Always follow the 20-section Web App PRD backbone in [web-prd-sections.md](./references/web-prd-sections.md).

## Execution Steps

1. **Read Upstream Context**: Load `docs/specs/brief.md`, `.risalyze/state.json` (`stack_profile`, `doc_language`, `discovery.*`), and any files in `docs/specs/attachments/`.
2. **Draft `docs/specs/PRD.md`**:
   - Output valid CommonMark Markdown in `doc_language`.
   - Enforce **Zero-Leakage** (never mention Risalyze/Specra/internal tools) and **Lighthouse 100** NFR targets.
   - Include end-to-end web flows, state expectations, and critical edge cases (`loading`, `empty`, `error`, `unauthorized`, `offline`).
3. **Update State & Run Quality Gate**:
   - Update `documents.prd` in `.risalyze/state.json` (`status: "draft"`, increment `version`, set `updated_at`).
   - Run `risalyze-spec-auditor` (`audit-specs.mjs`) before asking the user to approve.
4. **Approval Gating**:
   - Wait for explicit user approval before setting `documents.prd.status = "approved"` and unlocking `risalyze-srs-architect`.
   - If an already-approved PRD is later modified, mark `srs`, `architecture`, and `design` as `outdated` in `.risalyze/state.json`.
