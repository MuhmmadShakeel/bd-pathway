# Delivery decisions and acceptable engineering discretion

**This is a design/engineering choice, NOT a claim that the website already uses these technologies.**

## Recommended implementation default
- **Application:** current stable Next.js App Router + TypeScript with statically generated or server-rendered marketing content. An equivalent framework is acceptable only if it meets all performance, SEO, accessibility and API contracts.
- **Styles:** CSS variables from `BRAND_DESIGN_TOKENS.json`, CSS Modules or minimal Tailwind setup; avoid multiple large component libraries and runtime styling frameworks on public pages.
- **Page data:** canonical JSON in this ZIP first. Generate typed schemas and content renderer. For future updates adopt a revision-controlled CMS with explicit draft/review/published workflow and roles.
- **Backend:** secure `/api/inquiries` endpoint; validated and idempotent submissions, encrypted persistent records and a durable notification queue. Owner-approved database/provider selection should be an infrastructure decision, not improvised credentials.
- **Integrations:** provider adapters for SMTP/email, CRM, scheduler and analytics. Ship honest disconnected states until authorized connections are configured. Don't silently substitute a generic calendar or a public contact service.
- **Hosting:** client-owned repository and production infrastructure; separate staging and production configurations, env-based `SITE_URL`, backups and rollback.
- **Quality tools:** TypeScript checks, schema checks, accessibility audits, route crawls, browser E2E tests, performance probes and dependency/security checks. Actual tool/provider versions chosen by developer and recorded in deployment manifest.

## Controlled decisions requiring developer documentation
1. CMS choice and data migration from canonical JSON (must preserve IDs, URLs, gates, metadata).
2. Database/queue architecture, transactional durability, retry/dead-letter behavior and monitoring.
3. Image processing, caching and invalidation strategy.
4. Privacy/consent approach for analytics and contact data based on target jurisdictions.
5. Error monitoring, access controls, backup/restore and disaster recovery.

These must be written in an Architecture Decision Record (ADR), approved before production, and never described as already implemented in the handoff.

## Required runtime model
- Build/public pages must not rely on an external prior website, competitor page, paid design feed or optional API.
- Only forms/booking/CRM APIs need valid production credentials. Their absence cannot stop building static pages or offline tools, but blocks claiming live conversion pipeline completed.
- No unapproved customer testimonials/metrics, vendor endorsement, pricing formula or legal disclosures.
- An anonymous planner and readiness assessment should operate without transmitting private details. PDF output is labelled indicative.

## Long-term operational ownership
Deliver source, deploy scripts, CMS editor guide, role matrix, analytics event contract, environment inventory without secret values, booking/CRM adapter documentation, domain access mapping, incident/rollback procedure and monthly maintenance recommendation.
