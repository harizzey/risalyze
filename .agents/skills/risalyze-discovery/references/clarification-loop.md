# Clarification, Assumption & Framework Recommendation Loop

## 1. Anti-Duplication & Zero-Leakage Rules
- Never re-ask questions already answered under `discovery.clarifications` in `.risalyze/state.json`.
- Keep all questions, personas, and assumptions 100% inside the target web application domain.

## 2. Web App Discovery Checklist (Ask Only Missing Gaps)
1. **Users & Access**: Who are the primary roles? Public anonymous visitors vs authenticated users? Multi-tenant or single-tenant?
2. **Core End-to-End Flows**: What is the critical user journey from landing/entry to primary value completion?
3. **Data & State Expectations**: Real-time updates, optimistic UI, offline tolerance, or standard request/response?
4. **SEO & Public Surface**: Which routes must be publicly indexable (SSR/prerendered for Lighthouse 100 SEO) vs behind login?
5. **UI & Motion References**: Are there motion sites (`_ref_ui/` or URLs) or Google Stitch constraints to incorporate?

## 3. Needs-Based Framework Discovery (Required if `stack_profile.preset === "undecided"`)
Gather these 4 signals before recommending a framework:
1. **Product Shape**: Content/marketing site, CRUD/admin SaaS, real-time collaborative app, or AI/data-heavy API backend?
2. **Expected Traffic & Latency**: Internal tool (<1k DAU), public SEO-driven growth, or high-concurrency API?
3. **SEO vs Interactivity**: Heavy public SEO + motion landing, or mostly authenticated workspace?
4. **Team / Maintainer Background**: Language familiarity (TypeScript/JS, PHP, Python, Go) and hosting preference (serverless/edge vs single VPS/Docker).

### Recommendation Output Format
Present **2–3 options** (1 primary recommendation + 1–2 alternatives) with:
- **Recommended Preset** (e.g., `laravel-inertia`, `nextjs-react`, `go-htmx`, `fastapi-spa`, `sveltekit`, `nuxt-vue`, `astro`, or `custom`)
- **Why It Fits** (aligned with the 4 signals + Rule 04 sustainability)
- **Trade-offs & Hosting Footprint**
- **Lighthouse 100 Fit** (SSR/islands/static/image/font readiness)

Do NOT lock `.risalyze/state.json` until the user explicitly confirms one option.

## 4. Clarification Card Output Format (Chat)
Present open questions clearly in `chat_language` with numbered items and explicit default assumptions so the user can confirm or override quickly:
- **Open Clarifications**: `Q1`, `Q2`, `Q3`
- **Recorded Assumptions** (status: `unconfirmed` until user replies): `A1`, `A2`
