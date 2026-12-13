---
description: Hard constraint enforcing Google Lighthouse 100 across Performance, Accessibility, Best Practices, and SEO in all web specifications and UI code.
---

# Rule 02: Hard Constraint — Google Lighthouse 100

Every web architecture, motion breakdown, Google Stitch prompt, Design System (`design.md`), and production UI implementation MUST satisfy **Google Lighthouse 100/100/100/100**:

1. **Performance (Target: 100)**:
   - **GPU-Composited Motion Only**: Animate exclusively `transform` and `opacity` (and GPU-friendly `clip-path` where needed). Strictly prohibit animating layout/paint triggers (`width`, `height`, `top`, `left`, `margin`, `padding`, `box-shadow` spread on large surfaces). Target steady **60fps** (or native refresh rate).
   - **Zero Layout Shift (`CLS = 0`)**: Reserve explicit `width`/`height` or `aspect-ratio` on all images, videos, embeds, and skeleton loaders. Never inject banners or dynamic blocks above existing viewport content after paint.
   - **Font & Asset Optimization**: Use `font-display: swap` (or `optional` for non-critical faces), preload critical WOFF2 fonts, self-host/subset fonts, serve responsive `AVIF`/`WebP` images (`srcset`, `sizes`, `loading="lazy"` below the fold, `fetchpriority="high"` on LCP image), and code-split heavy client bundles/charts/motion libraries.
   - **Main-Thread Budget**: Minimize hydration JavaScript on initial load; prefer server rendering / progressive enhancement per the active `stack_profile`.

2. **Accessibility (Target: 100)**:
   - **Reduced Motion**: Wrap all non-essential motion in `@media (prefers-reduced-motion: reduce)` (and motion-library equivalents) to disable or simplify animations cleanly.
   - **Semantic Landmarks**: Use native HTML5 elements (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<button>`, `<a href>`) before reaching for `role` attributes.
   - **Contrast & Focus**: Enforce WCAG 2.2 AA contrast (`>= 4.5:1` body text, `>= 3:1` large text/UI components), visible keyboard focus rings (`:focus-visible`), logical tab order, and descriptive `aria-label` / `<label for>` bindings.

3. **Best Practices (Target: 100)**:
   - Zero console errors, zero unhandled promise rejections, no deprecated browser APIs, HTTPS-safe assets, CSP/security header readiness, and correct image aspect ratios without distortion.

4. **SEO (Target: 100)**:
   - Single `<h1>` per page with logical `<h2>`–`<h6>` hierarchy, unique `<title>` and `<meta name="description">`, canonical URLs, OpenGraph/Twitter tags, crawlable `<a href>` links (no `div onClick` navigation), `robots.txt`, `sitemap.xml`, and SSR/prerendering for public indexable routes.
