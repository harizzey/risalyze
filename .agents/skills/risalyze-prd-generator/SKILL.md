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

1. **Read Upstream Context**: Load `docs/specs/brief.md`, `.risalyze/state.json` (`stack_profile`, `doc_language`, `discovery.*`), and only the relevant indexed excerpts in `docs/specs/attachments/`.
2. **Draft `docs/specs/PRD.md`**:
   - Output valid CommonMark Markdown in `doc_language`.
   - Enforce **Zero-Leakage** (never mention Risalyze/Specra/internal tools) and **Lighthouse 100** NFR targets.
   - Include end-to-end web flows, state expectations, and critical edge cases (`loading`, `empty`, `error`, `unauthorized`, `offline`).
   - Keep numbered headings stable across languages. Use Section 9 as the canonical REQ catalog including deferred work. Link release scope, priority, source and acceptance tests. Explicitly record deferred_reason in discovery for deferred non-Must items.
3. **Review**: Use the [workflow](../../workflows/risalyze.md) draft and approval commands. Review affected sections only when revising. Revalidate assumptions, flows and acceptance criteria connected to changed IDs.
