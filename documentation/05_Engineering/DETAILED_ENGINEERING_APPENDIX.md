# DETAILED ENGINEERING CHECKLIST — STANDALONE APPENDIX

This appendix supplements `05_Engineering/STANDALONE_PRODUCTION_ENGINEERING_SPEC.md`. The supplied 89-page JSON, 46-service JSON, CTA map and SEO matrix are authoritative. Build a fresh site with no old application or URL dependency. Where this checklist describes optional functionality, the binding specification and actual approved scope control.

## 04 / Navigation & UX rules
Desktop primary navigation: Home · For Businesses · Solutions · Packages · For Individuals · Resources · About · Contact. CTA 1 Book a Discovery Call. Secondary CTA Submit Requirements. Mobile: accessible collapsible menu, visible primary CTA, focus trap and Escape close.
- Hero above fold must say what BD Pathway actually does, and give two audiences clear paths.
- Services mega-menu groups all 7 pillars; avoid 46 items at top level.
- Catalog filters: Audience, pillar, business goal, engagement type, searchable text. Persist filters in URL query if practical; provide a reset button and no-results state.
- Detail page should include H1, specific problem, process, deliverables, exclusions, metrics, FAQs, related work and enquiry CTA. Every service URL must render its own data.
- Breadcrumbs appear on details, resources and deep pages; mobile horizontal overflow avoided.
- Pricing is always “Custom Quote / Request Scope” on public service pages.

## 05 / Brand & design system
- Original PNG source supplied by owner, navy/green concept visuals are NOT the official logo. Brand based on supplied grey `#666666` + blue `#1791C8` with high-contrast dark ink `#172633`, light surface `#F3F7FA` and border `#DDE7EC`.
- Use a contrast-safe button blue, e.g. `#0B628B` after WCAG checking, rather than assuming bright logo cyan meets text contrast.
- Typography: Inter or Manrope (web-legal supply), system fallback. Mobile 16px+ body; fluid H1, clearly distinguished H2; consistent 8-point spacing scale.
- 12-column desktop grid; content max width ~1200px; tablet and mobile grid transforms; 24px and 16px gutter variants.
- Components must include hover, focus-visible, disabled, loading, empty, success and error states.
- Logo PNG has white margin; supply safe crop for white header, use vector when brand provides. Do not recolor marks, warp lettering or imply the previous generated green logo is approved.
- Distinct external links use accessible accessible labels; avoid decorative vague stock images.

## 06 / Content structure & editorial CMS
```
Page { slug, status, title, metaDescription, h1, eyebrow, hero,
        sections[], faqs[], primaryCta, canonical, author?, lastReviewed }
Package { id, name, slug, pillar, buyer, scope[], deliverables[],
           exclusions[], kpis[], quoteBasis, status, related[], owner }
Article { slug, title, excerpt, body, status, reviewedAt, editor, seo }
CaseStudy { title, permissionProof, actualClientOrApprovedAnonymization,
             challenge, work, sourceOfResults, approvedAt, status }
```
- CMS roles: Admin, Editor, Reviewer, Publisher. No direct unaudited edits to evidence/proof by non-approvers.
- States: draft → review → approved → published → archived. Never publish fake examples as results.
- Edit content and metadata without code redeploy if CMS configured; otherwise provide documented JSON editing and deploy workflow.
- Media registry should store file source, owner approval, alt text and compression versions.

## 07 / Business enquiry form (functional specification)
**Fields:** full name (required), business email (required), role, company name (required), company website, country, business type, selected services (multi), chosen package/tier optional, target countries, current sales channels, biggest challenge / detailed brief (required), estimated monthly budget (optional dropdown / prefer not to say), expected start date optional, links/documents optional secure upload, privacy acknowledgement (required where applicable), optional consent for marketing (separate unchecked toggle).
**Validation:** required non-empty, email format, max lengths, URL protocol check, optional field sanitation, file types and scan where uploads exist; server-side validation again, not just client validation.
**Outcomes:** POST only over HTTPS; unique enquiry ID, server timestamp, source_url and UTM params, automated acknowledgement only after persistence succeeds, team notification with request ID, admin/CRM record creation, visible confirmation page and error/retry path.
**Spam:** honeypot + rate limiting + optional CAPTCHA risk gate + abuse monitoring; no sensitive client documents in email notifications.
**No false success:** Do not show “submitted” until server returns real acceptance. If backend is not connected, disable form or use a clearly labelled alternative contact workflow.

## 08 / Individual enquiry form
Full name, email, primary platform (Upwork, Fiverr, Freelancer, LinkedIn, other), career level, portfolio/profile URL, interest (audit, proposal review, mentorship, coaching, ongoing support), target service/role, biggest challenge, notes, separate privacy/marketing choices. Routing to individual services owner; never combine submission fields with B2B lead score by accident.

## 09 / Scheduling
- Must use verified BD Pathway-owned scheduling link or company calendar integration. Do not point “Book a Call” to Calendly homepage.
- Capture lead reference/source/UTM when supported; handle timezone conversion correctly and avoid revealing staff calendar secrets.
- Successful booking event fires only on provider confirmation/webhook, not on the first CTA click.
- If not configured, display “Request a time” linking to the actual business enquiry flow rather than simulating availability.

## 10 / CRM & operational handoff
Lead stages: New → Qualification Needed → Discovery Scheduled → Discovery Held → Scope/Proposal → Commercial Review → Won → Closed/Lost or Hold. Each stage has owner + required fields + next action.
Mapping to CRM needs explicit integration owner and API permission review; support webhook retries, idempotency, secure secrets and status logs. Do not assume GoHighLevel or any other platform is necessarily connected to BD Pathway.
Lead record: uuid, timestamp, audience, name, email, company, source URL, UTM, requested services, markets, expected timing, notes/description, consent flags + timestamps, status, owner and next action. Sensitive data minimized and access restricted.
Notifications to internal team must omit sensitive attachments; use secure record links. Maintain suppression/opt-out records for outbound campaigns where applicable.

## 11 / Marketing attribution and analytics event contract
| Event | Trigger | Attributes |
|---|---|---|
| `hero_business_cta_click` | Business route chosen | source_page |
| `hero_individual_cta_click` | Individual route chosen | source_page |
| `package_card_click` | User opens package | package_slug, tier |
| `requirements_form_started` | User focuses valid form first time | source_page |
| `business_form_submitted` | Backend success only | service_ids, source_page, id |
| `individual_form_submitted` | Backend success only | source_page, id |
| `book_call_clicked` | Calendar CTA clicked | source_page |
| `book_call_confirmed` | Provider confirms booking | booking_reference (not PII) |
| `resource_viewed` | Article read | article_slug |
- Do not send raw PII in analytics.
- Obtain consent and configure analytics according to applicable jurisdictions.
- Segment reporting by business vs individual, service requested, acquisition channel and funnel stage.

## 12 / Accessibility and responsive acceptance
- WCAG 2.2 AA-oriented implementation; test keyboard tab order, visible focus, native buttons/anchors, input errors, aria-live alerts, alt text, zoom 200%, reduced motion, menu focus and semantic heading hierarchy.
- Target viewports 360, 390, 768, 1024 and 1440px; no horizontal scroll except purposeful data tables.
- Service lists show accessible filters, clear selected state, keyboard-operable cards and logical reading order.

## 13 / Security, privacy, technical operations
- Use HTTPS, keep secrets server-side, input validation, rate limiting, CSRF protections where cookies/session apply, restrictive CORS, security headers, routine dependency patching and secure authentication for CMS.
- Media upload if enabled: approved file types, size limits, malware scanning, private object storage, signed access URLs, retention policy.
- Logs must mask email, phone and input text, and have a controlled retention policy.
- Passwords/tokens never included in ZIP or committed; env.example contains variable NAMES only.
- Site must have approved privacy notice and terms before production release. This pack does not assert a lawful basis for any jurisdiction; competent counsel reviews.
- For outbound email in US, validate CAN-SPAM and related channel rules; for other regions obtain suitable legal guidance.

## 14 / SEO & canonical routing
Read `06_SEO/ENTERPRISE_SEO_AND_DISCOVERABILITY.md` and `06_SEO/SEO_PAGE_MATRIX.csv`. Use structural route metadata, sitemap, canonical production domain, Open Graph, schema only for verified facts, and internal links. No fake reviews/ratings. Generate each high-value page from canonical data. No legacy redirects are required.

## 15 / Suggested app state and QA fixtures
- Visitor from Businesses → select “Managed Acquisition” → Requirements form preselects appropriate service → submit → actual server record → team notified → thank-you.
- Individual → Upwork service page → profile review form → successful routing to correct owner.
- Company on mobile → menu → GTM service → correct detail route, breadcrumbs and CTA.
- Search “CRM” in package filter → returns relevant packages; filter reset works.
- No case studies available → page hidden or clearly states no published case studies; no false metrics.

## 16 / Required production handoff artifacts
1. Git repository, CI steps and deploy instructions.
2. Approved sitemap/routes + redirect tests.
3. Components library and design tokens.
4. Content/asset manifest and editor guide.
5. Functional forms, CRM/notification setup evidence and consent flows.
6. Analytics events with proof of correct firing (no PII).
7. Technical SEO, accessibility, responsiveness and page performance evidence.
8. All credentials transferred through secure authorized channels, never plain files.
9. Backup/rollback plan, domain DNS checklist, ownership matrix and first-30-day monitoring plan.
10. Issue register signed by owner showing outstanding requests; no hidden blocker.

## 17 / Acceptance gate
Developer may call project ready only when:
- 100% indexable live URLs have correct title/H1/canonical and genuine contents.
- 100% primary CTAs lead to a tested destination, and form submissions create real records.
- No placeholder WhatsApp, fake pipeline counters, fictional testimonials, unapproved biographies or unsupported numbers.
- Critical accessibility errors and security vulnerabilities resolved; desktop/mobile QA passed.
- Brand design visually matches supplied blue/grey logo.
- All packages published have a verified delivery owner, process, included/excluded work and custom pricing CTA.
- Owner receives repo access, production configuration, training and rollback details.

## 18 / Explicit non-deliverables in THIS package
This documentation bundle and preview are not a deployed website. A developer/AI builder must implement real backend integrations, register the actual production domain, add approved contact/calendars, review legal copy and deploy/test. No one should claim these are done without evidence.
