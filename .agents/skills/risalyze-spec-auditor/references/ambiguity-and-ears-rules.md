# Bilingual Ambiguity & EARS Validation Rules

## 1. Prohibited Ambiguous Terms (Unless Paired With Measurable Metrics)

### English (Adopted & Extended from Specra)
`fast`, `user-friendly`, `as soon as possible`, `asap`, `seamless`, `robust`, `flexible`, `easy to use`, `optimal`, `efficient`, `scalable`, `intuitive`, `lightweight`, `modern`, `etc`, `and so on`

### Indonesian
`cepat`, `mudah digunakan`, `ramah pengguna`, `mulus`, `fleksibel`, `optimal`, `efisien`, `skalabel`, `intuitif`, `ringan`, `secepatnya`, `responsif` *(tanpa breakpoint/ms)*, `dll`, `dan lain-lain`, `dsb`

**Rule**: If a requirement or `FR-xxx` uses any term above, require a measurable companion target (e.g., `p95 <= 200ms`, `LCP <= 1.8s`, `CLS = 0`, `Lighthouse 100`, `WCAG 2.2 AA`, `390px–1440px`).

## 2. EARS Syntax Check (For `spec-driven-ears` and `hybrid` SRS)
Every `FR-xxx` specification SHOULD follow one of the 5 EARS patterns:
- `THE SYSTEM SHALL ...`
- `WHEN <trigger>, THE SYSTEM SHALL ...`
- `WHILE <state>, THE SYSTEM SHALL ...`
- `IF <condition>, THEN THE SYSTEM SHALL ...`
- `WHERE <feature>, THE SYSTEM SHALL ...`
*(In Indonesian `doc_language: "id"`: `KETIKA <pemicu>, SISTEM HARUS <respons>` / `JIKA <kondisi>, MAKA SISTEM HARUS <respons>`).*
