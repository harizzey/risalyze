# TOON (Token-Oriented Object Notation) Backlog Format

Adopted from Specra (`internal/ai/toon.go`) to minimize LLM context overhead (30%–60% fewer tokens than repeated-key JSON) when passing extracted requirements, clarifications, and assumptions between stages.

## Format Syntax

```toon
requirements[3]{key,category,title,description,priority,confidence}:
  REQ-001,functional,User Sign-In,Users authenticate via email magic link or OAuth2,Must Have,high
  REQ-002,non-functional,Lighthouse Score,Public and app shell routes score 100 on Lighthouse,Must Have,high
  REQ-003,ui-ux,Reduced Motion,Disable non-essential transforms when prefers-reduced-motion is set,Must Have,high

clarifications[1]{question}:
  Should workspace members support role-based permissions beyond Owner and Member?

assumptions[1]{description}:
  Initial MVP targets desktop and mobile viewports with English document output.
```

## Rules
- Keep scalar fields (`reply`, `role`) single-line and sanitized.
- Quote CSV row cells containing commas using standard RFC 4180 double quotes.
- Persist finalized discovery records back into `.risalyze/state.json` under `discovery`.
