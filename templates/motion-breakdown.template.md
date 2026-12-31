# Motion Site Breakdown — {{PROJECT_NAME}}

> **Source Reference(s):** `_ref_ui/` or URL (Domain-isolated — visual & kinetic grammar only)  
> **Hard Constraint:** GPU-composited `transform`/`opacity` only, `CLS = 0`, `prefers-reduced-motion` required.

## 1. Spatial Grid & Viewport Rhythm
- Container widths, breakpoints, sticky sections, and collapse behavior.

## 2. Typography & Optical Hierarchy
- Font pairing, fluid `clamp()` scale, line heights, contrast verification (`>= 4.5:1`).

## 3. Surface, Color & Elevation Grammar
- Light/dark surface tokens, hairline borders, and depth layers.

## 4. Kinetic Choreography Inventory
| Element / Trigger | Observed Effect | GPU-Safe Implementation (`transform` / `opacity`) | Duration & Easing | CLS Protection | Reduced-Motion Fallback |
|---|---|---|---|---|---|
| Hero Entry | Stagger reveal | `translate3d(0, 16px, 0)` + `opacity` | `420ms cubic-bezier(0.22, 1, 0.36, 1)` | Fixed min-height | Instant opacity `1` |

## 5. Google Stitch Translation Notes
- Constraints and motion rules to pass directly into phase 4A when creating Google Stitch prompts.
