# Google Lighthouse 100 Verification Checklist (Hard Constraint)

Target score across all 4 categories: **Performance 100 | Accessibility 100 | Best Practices 100 | SEO 100**.

## 1. Performance (100)
- [ ] **GPU-Composited Animations Only**: Animations touch ONLY `transform` and `opacity` (never `width`, `height`, `top`, `left`, `margin`, `padding`, `border-width`, or large `box-shadow` animations).
- [ ] **60fps / Main-Thread Budget**: Heavy scroll handlers avoided (use CSS scroll-driven / IntersectionObserver / passive listeners); third-party scripts deferred or removed.
- [ ] **CLS = 0 (Zero Cumulative Layout Shift)**: Every `<img>`, `<video>`, `<svg>`, ad/embed slot, and loading skeleton declares explicit `width`/`height` or CSS `aspect-ratio`. Webfonts use `font-display: swap` with metric-compatible fallback.
- [ ] **LCP Optimization**: Hero/LCP image is NOT `loading="lazy"`, uses `fetchpriority="high"`, modern format (`AVIF`/`WebP`), and accurate `srcset`/`sizes`.
- [ ] **Bundle & Render Efficiency**: Route-level code splitting enabled; non-critical modals/charts/motion chunks lazy-loaded; public pages use SSR/prerender/static HTML per `stack_profile`.

## 2. Accessibility (100)
- [ ] **`prefers-reduced-motion`**: `@media (prefers-reduced-motion: reduce)` disables or simplifies transforms, parallax, and auto-playing motion.
- [ ] **Semantic HTML5**: Proper `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`, `<button type="button|submit">`, `<a href>`. No clickable `<div>` pretending to be buttons/links.
- [ ] **Color Contrast**: Normal text `>= 4.5:1`, large text & UI borders/icons `>= 3:1` in both Light and Dark modes.
- [ ] **Forms & Focus**: Every `<input>`/`<select>`/`<textarea>` has a programmatic `<label>` or `aria-label`; `:focus-visible` ring clearly visible; modal focus trap & `Esc` close implemented.

## 3. Best Practices (100)
- [ ] Zero console errors or uncaught runtime exceptions.
- [ ] HTTPS enforced; no mixed content; CSP / `X-Content-Type-Options` / `Referrer-Policy` headers configured in `architecture.md`.
- [ ] Images rendered at correct natural aspect ratios; no deprecated browser APIs.

## 4. SEO (100)
- [ ] Exactly one `<h1>` per page with unbroken `<h2>`–`<h6>` hierarchy.
- [ ] Unique `<title>` and `<meta name="description">`, `<link rel="canonical">`, OpenGraph/Twitter meta tags.
- [ ] Crawlable `<a href>` navigation, valid `robots.txt` and `sitemap.xml`, and indexable SSR/prerendered HTML on public routes.
