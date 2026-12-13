# Motion Site Deconstruction Guide (Stage 5A)

Output artifact: `docs/specs/motion-breakdown.md` (using `templates/motion-breakdown.template.md`).

## What to Extract from Motion References (`_ref_ui/` or URLs)

1. **Spatial & Grid Anatomy**:
   - Container max-widths, column tracks, asymmetric vs bento ratios, sticky/pinned regions, and responsive collapse behavior (mobile → tablet → desktop).
2. **Typography & Visual Rhythm**:
   - Display vs body font pairing, fluid `clamp()` sizing, line-height, letter-spacing, and optical contrast ratios (enforce WCAG 2.2 AA `>= 4.5:1`).
3. **Color & Surface Tokens**:
   - Background layers, surface elevations, borders, accent gradients, and semantic status colors (mapped to light & dark CSS custom properties).
4. **Motion Choreography Inventory**:
   For each interaction observed, document:
   - **Trigger**: On load / Scroll enter / Scroll scrub / Hover / Click / Route transition
   - **Target Property**: MUST be normalized to **`transform`** (`translate3d`, `scale`, `rotate`) and/or **`opacity`** (or GPU-safe `clip-path`). Reject `width`, `height`, `top`, `left`, `margin`, `padding`.
   - **Duration & Easing**: Exact ms + cubic-bezier / spring parameters.
   - **CLS Protection**: How space is pre-reserved (`min-height`, `aspect-ratio`, explicit dimensions) so `CLS = 0`.
   - **Reduced Motion Fallback**: Exact behavior when `@media (prefers-reduced-motion: reduce)` is active (e.g., instant opacity crossfade or static final state).
5. **Domain Adaptation (Zero-Leakage)**:
   - Strip all brand copy, imagery, and unrelated product concepts from the motion site; translate only the structural and kinetic grammar into the user's target web app domain.
