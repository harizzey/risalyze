# Clarification & Assumption Loop (Specra DNA)

## 1. Anti-Duplication & Zero-Leakage Rules
- Never re-ask questions already answered under `discovery.clarifications` in `.risalyze/state.json`.
- Keep all questions, personas, and assumptions 100% inside the target web application domain.

## 2. Web App Discovery Checklist (Ask Only Missing Gaps)
1. **Users & Access**: Who are the primary roles? Public anonymous visitors vs authenticated users? Multi-tenant or single-tenant?
2. **Core End-to-End Flows**: What is the critical user journey from landing/entry to primary value completion?
3. **Data & State Expectations**: Real-time updates, optimistic UI, offline tolerance, or standard request/response?
4. **SEO & Public Surface**: Which routes must be publicly indexable (SSR/prerendered for Lighthouse 100 SEO) vs behind login?
5. **UI & Motion References**: Are there motion sites (`_ref_ui/` or URLs) or Google Stitch constraints to incorporate?

## 3. Clarification Card Output Format (Chat)
Present open questions clearly in `chat_language` with numbered items and explicit default assumptions so the user can confirm or override quickly:
- **Open Clarifications**: `Q1`, `Q2`, `Q3`
- **Recorded Assumptions** (status: `unconfirmed` until user replies): `A1`, `A2`
