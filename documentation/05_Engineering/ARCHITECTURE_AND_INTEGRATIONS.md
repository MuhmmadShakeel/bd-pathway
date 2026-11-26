# Reference architecture | developer decision record

## Technology decision
Recommended implementation: modern server-rendered/static-generated framework (e.g., Next.js App Router or Astro for primarily content-led public site); developer may choose equivalent if it meets every functional and performance acceptance test. This is a reference architecture, not a requirement to adopt a specific cloud stack. 46 service pages are content-led and should be prerendered. Plan/dashboard wizard can hydrate on demand.

**Architecture:** CDN/edge cached HTML + static assets, origin SSR for content that truly needs it, trusted CMS/content store, API routes for lead forms, optional queue/webhook to CRM, verified booking provider, privacy-aware analytics. No client secret in front-end bundles. Landing and service pages work even with JS disabled where feasible.

## Folder/repo structure recommendation
```
src/app/(site)/page.tsx
src/app/(site)/businesses/page.tsx
src/app/(site)/individuals/page.tsx
src/app/(site)/solutions/[pillar]/page.tsx
src/app/(site)/services/[slug]/page.tsx
src/app/(site)/packages/[tier]/page.tsx
src/app/(tools)/growth-plan/page.tsx
src/app/(tools)/ai-workflow-demo/page.tsx
src/app/api/inquiries/route.ts
src/lib/content/schema.ts
src/lib/planner/rules.ts
src/lib/integrations/crm.ts
src/components/ui/*
src/components/solutions/*
src/components/planner/*
src/components/ai-demo/*
content/pages.json         # generated during implementation from 03_Website_Content/ALL_89_PAGE_RECORDS.json
content/packages.json      # generated during implementation from 02_Services/46_SPECIALIST_SERVICE_PACKAGES.json
public/brand/official-logo.png  # copy of 01_Brand/BD_Pathway_Original_Logo.png
tests/e2e/*
```
Equivalent structures acceptable if traceable content/data, routes, code splitting and tests preserved.

## CMS: roles and workflow
Content types: Page, Solution Pillar, Service Package, Engagement Tier, Industry, Insight Article, FAQ, Case Study, Approved Tool, Leadership Profile, Legal Document, Form Copy, Growth Planner Rules. Fields: slug, SEO data, status draft/review/published, last reviewer, scheduled publish, claim/proof link, canonical URL, open graph image, locale if added later.
**Proof gate:** Case Study, Team, Testimonial and Logo types cannot publish without source evidence and owner approval. Preview by signed link, staging noindex.

## Data consistency
Use `03_Website_Content/ALL_89_PAGE_RECORDS.json` as main page source; `02_Services/46_SPECIALIST_SERVICE_PACKAGES.json` for services; Growth planner rules JSON for deterministic matching. Validate with schema (Zod or JSON Schema) at build/deploy time. Page rendering must fail lint if the H1/meta is blank or duplicates unexpectedly.

## Resilience and hosting
CDN cache static assets fingerprinted long-term immutable; pages revalidate on publication. HTTP compression, modern TLS, secure headers. Monitoring for API failures and page regressions. DNS, environment secrets and account ownership must remain with BD Pathway. Staging separated from production. Deployment must support rollback to last working version.

## Security and API
Use server-side validation, optional CSRF defenses where session/cookie auth applies, rate limiting, anti-spam controls, token/storage encryption, role-based CMS, secret rotation, request IDs, data minimization and non-PII logs. Prevent uncontrolled AI prompts from receiving unapproved prospect lists or private client info. Any connected AI outputs are untrusted suggestions until validated.

## Integration handoff checklist
- Domain and DNS: confirm actual site domain, redirects, certificates, mail records.
- Booking: verified owner-managed Calendly/Cal.com or compatible URL and webhook confirmation semantics.
- CRM: owner-chosen system (GoHighLevel, HubSpot, Salesforce etc only if actually contracted); map custom fields and permissions with human-approved workflow.
- Email: sender domain and transactional provider configured, verified SPF/DKIM/DMARC as required.
- Analytics: GA4 or privacy-approved alternative and Search Console ownership verified.
- Spam: silent challenge/honeypot + rate limit; accessibility and data minimization.
- CMS: roles admin/editor/reviewer, audit logs and backup/restore testing.

## Environments
Local → preview branch → staging noindex (blocked from search) → production. Separate secrets, analytics and emails; test forms must not pollute actual CRM. CI gates: formatting, type checking, security scans, unit/integration/e2e, Lighthouse CI, broken-link checks, sitemap/canonical validation, deploy health check.
