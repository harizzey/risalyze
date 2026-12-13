---
name: risalyze-spec-auditor
description: >-
  Use this skill to audit PRD, SRS, Architecture, Design System, and UI code for
  section completeness, bilingual ambiguity, EARS syntax, Requirement Traceability
  Matrix (RTM), outdated propagation, and Google Lighthouse 100 compliance.
---

# Risalyze Specification & Lighthouse 100 Auditor

Run this skill after drafting or editing any specification document, before approval gates, and after aligning Google Stitch UI code to production.

## Audit Steps

1. **Run Automated Spec Audit**:
   ```bash
   node .agents/skills/risalyze-spec-auditor/scripts/audit-specs.mjs --project .
   ```
   To validate the Risalyze repository structure itself:
   ```bash
   node .agents/skills/risalyze-spec-auditor/scripts/audit-specs.mjs --self-test
   ```
2. **Review Findings & Traceability**:
   - Resolve missing numbered sections (PRD 20, SRS 22, Architecture 16, Design 16).
   - Replace bilingual ambiguous terms flagged by [ambiguity-and-ears-rules.md](./references/ambiguity-and-ears-rules.md) with measurable thresholds or EARS syntax.
   - Eliminate orphan `REQ-xxx` items not mapped in `SRS.md` Section 21 (Traceability Matrix).
   - Heal any `outdated` downstream status in `.risalyze/state.json` via targeted section regeneration.
3. **Verify Hard Constraint — Google Lighthouse 100**:
   - Walk through [lighthouse-100-checklist.md](./references/lighthouse-100-checklist.md) for `design.md`, `architecture.md`, and aligned UI code.
   - Confirm zero layout-thrashing animations, `CLS = 0`, `prefers-reduced-motion`, font/image optimization, semantic HTML, and SEO metadata.
4. **Section-Level Edits**:
   - When fixing specific defects, regenerate or edit ONLY the affected `## N. <Section>` heading rather than rewriting intact approved sections, then re-run `audit-specs.mjs`.
