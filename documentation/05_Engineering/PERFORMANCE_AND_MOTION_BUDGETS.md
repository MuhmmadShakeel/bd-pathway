# Performance architecture | measurable definition of 'smooth and fast'

Zero loading time is not physically guaranteeable across devices/networks. The goal is instant-feeling interaction, excellent real-world metrics and progressive enhancement. No assertion of measured scores until running tests.

## Official real-world CWV GOOD thresholds (75th percentile)
- LCP <= 2.5 seconds
- INP <= 200 milliseconds
- CLS <= 0.1
Source: https://developers.google.com/search/docs/appearance/core-web-vitals

## Project-specific launch budgets (target, not guaranteed measurement)
- Home and primary service pages: mobile Lighthouse Performance >= 90 in controlled repeatable lab tests as stretch acceptance target, with audit context recorded. Accessibility >= 95 lab target (does not replace manual WCAG testing).
- Initial main-thread JS per typical marketing page <= 120KB compressed as *proposed budget*, with documented exceptions for interactive planner. Client planner bundle route-isolated; do not put JS for the planner/animation on every page.
- Initial critical CSS <= 25KB compressed target; minimize web font weights and track layout shifts.
- Illustrative animations <= 20KB stage data; do not autoplay video/canvas/large animation on the homepage; dynamically load on user interaction.
- Homepage hero total image budget <= 150KB mobile if raster image actually required; use optimized SVG/CSS where possible. Assets generally use responsive AVIF/WebP and explicit dimensions/aspect ratios.
- Third-party scripts: none at first paint unless essential; analytics deferred/consent aware; no heavy live-chat widget preloaded.
- Homepage HTML fully meaningful and key CTA clickable before JS hydration where feasible.

## Tactics
Static generation / SSR for all content, shared CDN cache, prefetch *judiciously* (not 46 service routes), code-split below-fold, inline only critical CSS, avoid blocking third-party scripts, fetchpriority high only for single LCP hero asset, lazy load below fold, optimized image `srcset`, limit fonts, CSS animations instead of JS loops, avoid layout shifting carousels, store dimensions, reduce network waterfalls and long main-thread tasks. Preconnect only when measured beneficial. Avoid artificially inflating scores by removing substantive content.

## Testing matrix
Mobile emulation and real devices where available; throttle representative mid-range Android, 4G and slow devices; Chrome/Edge/Firefox/Safari; 360/390/768/1024/1440; keyboard only; reduced-motion mode; with JS disabled key links and content remain readable; page navigation history; slow/offline failures; form double submit; assistant demo repeated toggles. Run WebPageTest/PageSpeed Insights or Lighthouse; capture URL/date/device/network/run count and variance. Field data in CrUX/Search Console when traffic is sufficient; no fabricated field metric claims.

## Visual fluidity
Interaction feedback <=100ms subjective target for buttons (visual state on click) while network responses show loading/progress; no frozen buttons. Wizard state local with debounced transition; avoid re-running complex formulas on each keystroke. Respect reduced motion, use requestAnimationFrame only when necessary, pause hidden content. Route transition must preserve input values and browser back behavior.

## Release rollback trigger
Unexpected 5xx on lead capture; form conversions fail; spam overwhelms backend; broken canonical or robots indexing; critical CWV regression; key CTA fails; content exposes false proof. Rollback and re-test quickly.
