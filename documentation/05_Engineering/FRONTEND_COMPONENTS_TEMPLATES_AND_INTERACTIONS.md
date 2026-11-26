# The BD Pathway — Binding UI/UX Composition and Interaction Specification

## 1. Main design idea
A premium business growth partner, not a dark cyberpunk AI company, stock-photo agency or generic SaaS dashboard. White backgrounds, clear blue/grey brand, trustworthy dark typography. Client objectives and human expertise come first; AI assistance appears as a practical differentiator. No misleading live agent graphs, fabricated metrics or forced animations.

## 2. Primary navigation
Desktop: original logo and brand lockup at left; primary links `Solutions`, `For Businesses`, `For Individuals`, `Packages`, `How We Work`, `AI-Assisted Approach`, `Resources`, `About`, `Contact`. Prominent action: `Build Your Growth Plan`; secondary `Book a Discovery Call`. Avoid showing all 46 specialist pages in top navigation. Solutions mega menu groups exactly seven canonical pillars and includes the Services directory. On mobile use a keyboard-operable drawer with genuine open/close state, Escape dismissal, proper focus return and scroll-lock behavior.

Use proper `<a>` anchors for navigation, real buttons for state changes, and actual labels; no inert CTAs. Keep the sticky header stable and avoid enormous motion. When booking provider is unconfigured show a callback request form rather than pretend a booking occurred.

## 3. Exact homepage composition
1. Header/navigation and accessible skip-to-content.
2. Hero: left H1 `Build a Stronger Pipeline. Grow With a Clearer Plan.`, short AI-assisted/human-led subtitle; primary Growth Plan CTA and secondary Discovery CTA; right original lightweight SVG graphic showing `Offer → Audience → Conversation → Pipeline`, not fake pipeline numbers.
3. Distinct business and individual pathways with separate cards and destinations.
4. Buyer problems: offer positioning, ICP, inconsistent outreach, follow-ups and visibility. Text from canonical record; no guessed success rates.
5. Seven solution pillars in cards or bento, each mapped to actual `/solutions/...` route, not one gigantic list.
6. Three engagement tiers with concise comparison and custom quotation note; do not imply any package includes all 46 services.
7. `AI-Assisted. Human-Led.` process with six stages, plus full workflow demo link and visible simulation disclosure.
8. `Build Your Growth Plan` 2-step teaser that links into full planner; no instant imaginary price.
9. `How We Work`: Audit → Strategy → Setup → Execution → Improve.
10. Proof section: approved evidence only; if none, show operational transparency/commitments instead of testimonials/results.
11. FAQs and final CTA to planner and discovery/requirements enquiry.
12. Footer with real approved links and conditional legal/social contacts.

## 4. Reusable page templates and critical components
| Template | Routes | Required sections/components | CTA |
|---|---|---|---|
| Marketing home | `/` | Hero, audience split, problem/process, 7 pillars, 3 levels, AI method, planner, trust, FAQs | Growth Plan → Discovery |
| Audience | `/businesses`, `/individuals` | Relevant pains, services, channels, workflow, boundaries and qualifying path; individual path never forces a B2B three-month retainer | Business: proposal/planner; Individual: profile review |
| Hub/directory | `/solutions`, `/services`, `/solutions/*` | Search, seven filter categories, 46 service cards, semantic links, clear categories, scoped summaries, pagination/filter state | Scoped enquiry |
| Specialist service | `/services/*` (46) | Unique H1/intro, suitable buyer, actual scope, output format, inputs, exclusions, KPIs, AI assistance, human controls, unique FAQs, crosslinks | Custom scope request with `service_id` |
| Tier | `/packages`, `/packages/*` | Launch/Growth/Enterprise features, exclusions, role ownership, custom quote, 3-month B2B proposed term | Proposal request with `tier` |
| Industry | `/industries/*` | Business-specific challenge, readiness check, related services, commercial ownership and no invented case study | Discovery |
| Editorial | `/resources`, `/resources/*`, `/faq` | Searchable article listing, substantive original content, author only when verified, article date when known | Relevant service/planner |
| AI/workflow | `/ai-assisted-business-development`, `/ai-workflow-demo` | Six function cards, simulation controls, actual tool usage language subject to approval, human approval points | Demo → Planner |
| Interactive planner | `/growth-plan` | Conditional input wizard, progress, Back/Edit, stable recommendations, readable output, PDF print/save, optional consented lead capture | Request scoped quote |
| Assessment | `/growth-readiness-assessment` | Exact 10 questions and scoring rules in provided JSON; explanation and human gate handling | Service recommendation |
| Contact/booking | `/contact`, `/book-call`, `/submit-requirements`, `/profile-review` | Client type routing; server-backed forms; verified booking or callback fallback; field errors and true confirmation | Saved inquiry or confirmed appointment |
| Gated | `/team`, `/case-studies`, `/privacy`, `/terms` | Ready components only; do not publish evidence/legal content until approved; no empty fake trust cards | N/A until approved |

## 5. Component design requirements
- `SiteHeader`, `SolutionsMenu`, `MobileNav`, `SectionHeading`, `HeroVisual`, `AudienceSplit`, `ProblemCard`, `SolutionCard`, `SpecialistServiceCard`, `PackageComparison`, `ProcessSteps`, `HumanReviewBadge`, `VerifiedProof`, `ArticleCard`, `FAQAccordion`, `FormField`, `FieldError`, `ConfirmationState`, `PlanningWizard`, `ReadinessAssessment`, `WorkflowDemo`, `Footer`, `CookieConsent`, `AdminPublishBadge`.
- Each interactive component has defined empty/loading/error/success states. No artificial three-second loaders on static pages.
- Components must use readable text and hit targets, visible focus ring, minimum comfortable mobile tap areas, escape-key modal behavior, responsive menus and text alternatives for icon-only elements.
- Avoid fake progress animations. For planner progress use actual step index. For workflow demo mark synthetic content on all stages.
- Interactive widgets must be code-split and load only when visible or user-initiated; default marketing content must SSR/SSG render on first response.

## 6. Visual hierarchy and original art direction
- Main logo: `01_Brand/BD_Pathway_Original_Logo.png`; tight crop only if preserving appearance. Use blue `#1791C8`, grey `#666666`, ink `#172633`, functional button blue `#0B628B` and white/pale cool greys.
- Build custom original SVG infographics that explain targeting, prospect conversations, funnel ownership and AI/human checkpoints. No competitor screenshot/layout copy. Avoid excessive stock business portraits, animated particle fields and spinning robots.
- At 360px width, content becomes one column; at 768px, two-column cards where readable; desktop max text width ~68–75 characters, content container ~1200px. No important text inside tiny images.
- Use system font fallback or properly subset approved web font; reserve logo/image dimensions and do not block FCP on font loading.
- Animations are functional and subtle (e.g. <=200ms typical state transitions) and skipped under `prefers-reduced-motion`.

## 7. Content navigation and future growth
- Retain seven pillars and all 46 canonical specialist services. Some draft services should be approved in batches; do not mass-index repetitive or unfinished pages merely to hit 89 route count.
- `Service directory` must be a real page with search/filter, not a redirect. `Industries` should show specific buyer use cases, not fake geographic credentials.
- Related service cards use exact `crosslinks` from package JSON; never invent new URLs.
- Preview/staging cannot be indexed. Published public site uses owner-approved production domain and correct real contacts.

## 8. High-confidence acceptance snapshots
For every one of the 12 page templates: desktop 1440, tablet 768, mobile 390, keyboard-only and reduced motion. Provide evidence: screenshots, focus traversal/video where necessary and Lighthouse/axe details. Validate all CTA flows and no visual jumps on first content. The design must be reviewed against this spec before mass-generation of all service pages.
