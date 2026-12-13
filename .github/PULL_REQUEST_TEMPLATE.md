## Summary
Describe the changes made to Risalyze rules, skills, templates, or scripts.

## Checklist
- [ ] Follows Single Source of Truth (`AGENTS.md` + `.agents/`); no duplicated rules in `CLAUDE.md` / `GEMINI.md`.
- [ ] Preserves Framework-First neutrality (`stack_profile` adaptive across ecosystems).
- [ ] Preserves Google Lighthouse 100 hard constraints.
- [ ] Updated `docs/ARCHITECTURE.md` / `docs/CHANGELOG.md` if core behavior changed.
- [ ] Passed `node .agents/skills/risalyze-spec-auditor/scripts/audit-specs.mjs --self-test --strict`.
