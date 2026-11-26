# DETAILED SEO IMPLEMENTATION CHECKLIST

Fresh website; no prior domain or migration assumed. Read canonical route metadata first.


# The BD Pathway — SEO and AI-Search Implementation Specification


## Objectives and page taxonomy
- Two top-level audience routes: Businesses and Individuals; distinct copy, keyword intent and conversion flows.
- One hub per solution pillar, a canonical specialist page per distinct service, and topic-specific resources.
- 89 canonical route entries in `06_SEO/SEO_PAGE_MATRIX.csv`, of which some routes are held for proof/legal approvals. Do **not** bulk-publish thin pages; promote pages in controlled batches after editorial QA.
- SEO title, meta description, H1, intro, and service copy are provided in `03_Website_Content/ALL_89_PAGE_CONTENT.md` and `03_Website_Content/ALL_89_PAGE_RECORDS.json`.

## Technical build requirements
1. Use indexable HTML and server rendering or static prerendering for actual editorial and service content. Do not rely on JavaScript-only injected critical text.
2. Each indexable URL has a unique title, useful meta description, one visible H1, descriptive slug, self-canonical on approved production domain and sensible internal links.
3. Only published/approved routes go in XML sitemap. Generate sitemap automatically from CMS page state; exclude case studies without proof, test routes and unfinished legal pages.
4. `robots.txt` must allow public content and keep administrative endpoints private. Do not use robots to protect confidential information.
5. Set Open Graph and Twitter/X preview tags for real pages with approved share images, fallback to a branded generic social image.
6. Organization schema requires verified name, canonical website and approved company contact; do not invent address, founding date, staff, ratings or awards. Service schema should reflect exact available services without prices. Article schema for genuine editorial content. BreadcrumbList where visible.
7. Use a clear information architecture: Home → audience → pillar → specialist service → enquiry. Provide contextual crosslinks to related services and supporting articles.
8. Use descriptive alt text and responsive image dimensions. Crop the supplied PNG to its visible content without altering color; request true vector from owner if available.
9. Validate headings, mobile usability, keyboard interaction, color contrast and semantic labels.
10. At first production deployment, generate canonicals and sitemap from the owner-approved production domain. There are no pre-supplied legacy URLs or redirect dependencies.

## Geographic and multilingual approach
- Primary public content: international professional English. Do not claim physical offices in US, UK, UAE, China or elsewhere without verification.
- International market pages only where factual local service experience and language review are available. Avoid doorway city/country pages.
- Optional Simplified Chinese pages require native-quality translation, actual Chinese buyer relevance, proper `hreflang`, translated metadata and editorial QA. Do not auto-publish translations with inconsistent technical vocabulary.

## Content and AI-search quality
- State what service does, inputs, boundaries and delivery process in plain language.
- Explain important concepts with firsthand process definitions, not fabricated evidence or generic AI-promotional writing.
- Maintain original helpful resources and reviewed FAQs. Citation-friendly structured content helps readers but offers no guaranteed AI search citations.
- Date reviewed content internally; editorial owners can update or retire unsupported pages.

## Measurement and quality gates
- Google Search Console ownership verified; production domain indexed only after QA.
- GA4 or equivalent set up only with privacy/cookie approach appropriate to jurisdictions. Conversion events: `business_form_submit`, `individual_form_submit`, `book_call_click`, `book_call_confirmed` (only after actual confirmation), `package_view`, `service_enquiry_click`.
- Track rankings/queries, impressions, engagement and conversions; never use public vanity counters as verified performance without evidence.
- Targets (not measured scores): LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 measured in field data at the 75th percentile.

## Link references
- SEO Starter Guide: https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- Core Web Vitals: https://developers.google.com/search/docs/appearance/core-web-vitals
- Commercial B2B email requirements (US): https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business

