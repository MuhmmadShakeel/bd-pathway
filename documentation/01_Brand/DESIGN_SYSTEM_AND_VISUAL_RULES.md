# Premium enterprise UI design direction

## Official visual anchors
Use exactly `01_Brand/BD_Pathway_Original_Logo.png` (grey-blue BD emblem). Do not trace, recolor or invent a replacement mark. If a vector SVG is needed, obtain a clean owner-approved original/vector export, rather than unapproved automated redraw. Preserve clear space and readability, prepare light/dark variants only after approval.

## Visual style
Clear, quiet enterprise polish: white/off-white base, deep charcoal text, bright brand blue accents, muted grey, subtle tints. Avoid prior green-themed identity. No oversized AI robot graphics, unverified team photos, generic busy gradients, stock business handshake photos as the primary proof.

Tokens: primary-blue #1791C8 (from logo approximation; confirm master brand values with approved assets), grey #666666; deeper contrast blue #0B628B for text/CTA; ink #172633; background #FFFFFF; muted #F3F7FA; border #DDE7EC. Ensure contrast by actual checks.

Typography: self-host licensed WOFF2 (e.g., Inter or suitable alternative) or system-ui fallback; weight budget limited; 16px body mobile minimum; H1 ~clamp(2.15rem,4.5vw,4.4rem); comfortable line height. Never deliver font files to end users outside compiled web asset licensing.

Spacing 8px scale. Max content 1200-1280px. Cards 12-18px corner radius, not uniformly huge; modest borders/shadows. Mobile sticky simple CTA can be used but must not obscure forms. CTA hierarchy: primary blue filled / secondary outline. Motion 150–250ms UI micro-interactions; prefers-reduced-motion respected; demos pause/restart and are user-activated.

Components: Header/mega-menu, footer, breadcrumbs, hero, service cards, engagement comparison, feature sections, FAQ accordion, accessible tabs, multi-step wizard, progress indicator, input validation/error summary, lead form, booking fallback, demo stage timeline, case study proof card, trust disclosure, newsletter only if opt-in backed by service.

Hero visual: original abstract system map: market → targeting → conversations → pipeline (not fake metrics). Static accessible SVG/CSS first, subtle opt-in animation second. Provide alternative plain text.

Mobile first: 360/390/768/1024/1440px tested; at 320px if supported. No horizontal overflow, oversized menus, auto-playing video or huge layout shifts. Images modern AVIF/WebP with dimensions/responsive sizes.

Difference from competitor: represent core **business outcomes** and workflow, not copy competitor palette, typography, hero, layout, quotes or synthetic authority figures.
