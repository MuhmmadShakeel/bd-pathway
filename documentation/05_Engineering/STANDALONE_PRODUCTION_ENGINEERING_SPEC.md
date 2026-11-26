# THE BD PATHWAY — STANDALONE PRODUCTION ENGINEERING SPECIFICATION

## A. Goal, scope and omissions
Develop a production-capable, fast, professional, conversion-focused site for The BD Pathway. This specification is the **binding contract for a brand-new website**. No new website URL, repository, screenshots or prior application are required. Use the complete route content, service records, design tokens and technical requirements supplied in this archive. No screenshot-only handoff. No invented copy, fake metrics, or legal/contact details.

## B. Greenfield project setup (NO new website dependency)
Create a new client-owned repository and production application from the deliverables in this ZIP. Do not ask for access to an new website or copy an earlier site. Do not use old routes, screenshots or competitor interfaces as requirements. Generate all approved pages directly from `03_Website_Content/ALL_89_PAGE_RECORDS.json` and 46 catalog records. Treat any unverified client proof, leadership identity, prices, addresses, awards and contact details as publication-gated.

Deliver an early sitemap + wireframes + shared design system, then working components, content templates, secure forms and integrations. If there is a genuine ambiguity, use documented fallback rather than fake information. A verified brand mark, text, scope and page copy are already supplied in this ZIP.

## C. Navigation / information architecture
Header: Solutions (7 hub mega menu); For Businesses; For Individuals; Packages; How We Work / AI; Insights; About; Contact. Primary CTA Build Your Growth Plan; secondary Book a Discovery Call. Footer: service directory, seven hubs, selected services, business and individual forms, verified socials and legal/contacts only after approval. No 46 links in the top-level menu.

Pages: 89 canonical records, 46 service routes; exact paths in JSON. Render data-driven route templates plus editorial custom components. Every route gets distinct H1, title, meta description and substantive content; status-specific publish controls.

## D. Visual design system
Use supplied owner BLUE/GRAY logo only, without AI green replacement. Brand tokens in `01_Brand/BRAND_DESIGN_TOKENS.json`. Layout desktop max width ~1200px; fluid typography and 8px space grid. High-contrast accessible blue for buttons; original brighter cyan may remain in logo. Modern UI with restrained motion, no obligatory 3D, autoplay video or blocking animations. Header usable on mobile, keyboard, reduced motion. Avoid misleading simulated live telemetry.

## E. Critical page content
Home: clear buyer problem → outcomes/services → two audience paths → 7 pillars → 3 tiers → AI-assisted human-reviewed process → interactive plan teaser → real proof only → FAQ → conversion paths. Businesses page supports multi-channel and international service fit. Individuals page preserves Upwork/Fiverr, profiles/proposals, mentorship and remote professional support. No client-specific stories unless approved. Internal package statuses do not appear as customer-visible labels.

## F. Service architecture and quoting
`46_SPECIALIST_SERVICE_PACKAGES.json` is canonical. One may purchase a selected specialist scope, managed engagement tier, consulting/training or combined contracted workstream. Launch=focused channel/market, Growth=managed multi-touch and weekly reporting, Enterprise=multi-market/multi-workstream only when scoped. No unlimited staff, campaigns, committed deliverables or all 46 included. Quote after needs assessment and cost/resourcing. Proposed 3-month managed B2B term; 50/50 monthly payment details in SOW, not an auto-consented online purchase. Commissions separate only if agreed. Upwork/individual one-time/training may have other terms.

## G. AI-assisted delivery & simulation
Dedicated AI page and workflow demo, six functions Research, ICP/Account Understanding, Messaging, Sales Enablement, CRM/Follow-ups, Reporting. Human validation of business identity, source, claims, regulatory conditions, email sends and negotiations. Interactive demo MUST show visible label “Illustrative workflow simulation. No live autonomous agents are running.” Keyboard operable play/pause/restart; optional scenarios (IT agency, US video editing, international multi-division, freelancer); text equivalent; reduced motion. Do not imply ChatGPT/Claude or other vendors officially endorse BD Pathway; public tools list only approved/actually used tools.

## H. Growth Plan Builder
Rules-based questions: audience, business type, goal, readiness, target markets, channels, support level, timeline, optional investment range, compliance flags. Anonymous non-price recommendation visible before email; matching uses only 46 approved IDs; explain reasoning and requirements. Individual routes to individuals. Not-sale-ready/compliance-gated leads get diagnosis before outreach. Enterprise recommendation is not an approved contract. Generate optional accessible printable PDF marked “Indicative plan, not a quotation”; collect lead only with explicit consent. Back/forward editing recomputes. Server validates all inbound fields, never trust front-end result alone.

## I. Forms, booking and CRM
Use `05_Engineering/FORM_AND_CRM_DATA_CONTRACT.json` and the planner reference data for the complete form and CRM contract. Separate business, individual and planner forms, with minimum data and privacy acknowledgement separate from optional newsletter consent. POST `/api/inquiries` server validation, rate limiting, honeypot/bot defense, length/file limits, idempotency, persistence and notification queue. Never show a green success state until record has actually persisted (and operational acknowledgement required by architecture completed). CRM adapter chosen only after actual credentials exist, error/retry/dead-letter queue, lead-source and campaign attribution; no raw private data in analytics. Booking CTA uses verified provider URL and callback; without it a working call request form, not the generic Calendly homepage or fake “booked” confirmation.

## J. Architecture / deployment
Build a new fast, maintainable static-first Next.js/React TypeScript application (or an equivalent that meets every acceptance requirement), with typed route content, server API and CMS. Static or SSR meaningful HTML for indexable pages; dynamic interactive features separately loaded, with full initial fallback. Code quality, typed data schemas, lint, automated route tests and deploy pipeline. Dev/staging noindex, production only after owner permission. Valid TLS, DNS, sender SPF/DKIM/DMARC as needed. Secure secrets server-only, RBAC CMS, OWASP review, backups and rollback.

## K. Performance contract
Optimize perceived speed, not a fictional zero-loading-time promise. For CWV good, target LCP <=2.5s, INP <=200ms, CLS <=0.1 at p75 of field users where data is available. Lab proposed: mobile Lighthouse performance >=90 stretch target, accessibility >=95 stretch, JS <=120KB compressed on marketing pages, CSS <=25KB compressed, mobile hero image <=150KB if used. These are budgets requiring repeatable tests, not pre-verified scores. Semantic HTML at first response; preload only essential assets; use responsive AVIF/WebP, system font fallback, lazy secondary modules; avoid heavy autoplay animation/trackers. Respect 360/390/768/1024/1440 widths. No horizontal overflow.

## L. SEO / AI search
Use the canonical 89-route SEO matrix, complete readable page titles/descriptions, correct sitemap, robots, and verified canonical domain from configuration. No legacy redirect requirements are part of this fresh website. Add redirects only if the owner later supplies an authentic prior public domain and approved redirects. Avoid duplicate thin pages. Useful originals for resources; meaningful cross-links between pillar, detailed service, package, FAQ, and how-we-work. Organization and Service schema only where true, Breadcrumb only with actual navigation. No fake review/FAQ rich-result promises. Track Search Console after ownership confirmed. AI search discoverability supported by helpful source-grounded content, not guaranteed rankings/citations.

## M. Content CMS and lifecycle
Core fields Page, Package, Article, Case Study, Testimonial, Team, LegalPolicy. Workflow draft → editorial check → owner/fact proof → publish → archive. Require proof and permission for results, client names, team biographies, logos, quotes. Case studies and legal policy are gated. Localized Chinese or other translations ONLY when approved and reviewed; do not quietly clone low-quality machine translations.

## N. Instrumentation and QA
Events: page/view, planner_started, planner_step_completed, planner_completed, recommended_service_selected, plan_exported, business_form_submitted, individual_form_submitted, proposal_requested, booking_cta_clicked, booking_confirmed (real confirmation only), AI_demo_started/completed, package_viewed. No name/email/phone/company PII into web analytics. QA gate covers all 89 routes, 46 service IDs, correct forms + error/retry, CRM test record and notification, actual booking, mobile accessibility, technical SEO, performance lab/field if available, security, links and redirects, consent, legal proof, owner approval. Provide tests/evidence, not just checkbox claims.

## O. Deliverables and acceptance artifacts
Repository/code ownership; infrastructure and deployment documentation; approved source/asset manifest; CMS editor guide; SEO route/redirect data; successful form and CRM/booking test evidence; analytics confirmation without PII; automated validation, browser tests, Lighthouse/axe outputs, security scans, rollback plan, staging/production links and owner sign-off. If dependencies not available, report blocked status and do not call completed production release.


## CTA actions and deep links
- Never implement a primary CTA as a no-op/self-page navigation. Specific entries are in `03_Website_Content/CTA_DESTINATION_MAP.csv`.
- `/book-call#callback-form`: visible fallback callback form with that exact anchor and focus management if live scheduler is unavailable. Do not claim booking confirmed on link click.
- `/submit-requirements#requirements-form`: submit through the actual validated form handler, not `window.location` navigation; show success only after persistence.
- `/growth-plan#planner-start`: begin planner wizard when activated, with focus moved to first question.
- `/contact?audience=individual&intent=profile-review`: preselect individual/profile-review choices only if the public query parameters match an allowlist; until the gated `/profile-review` page receives editorial approval, this is the public fallback.
- `/individuals` primary CTA uses `/services?pillar=freelancer-growth` and must render a prefiltered directory using an allowlisted `pillar` parameter. `/services` is its own canonical directory, not an alias redirect to `/solutions`.
- Page-level metadata and matching fields within `46_SPECIALIST_SERVICE_PACKAGES.json` must be identical; an earlier file had divergent truncated package descriptions and has now been synchronized.
