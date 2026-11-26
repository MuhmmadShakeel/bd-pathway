# Testable launch acceptance specification

## Gate A — content integrity
[ ] Site uses the owner-supplied ORIGINAL grey-blue logo on every relevant page; mobile/favicons approved.
[ ] Homepage and navigation reflect Businesses AND Individuals, core BD/sales/GTM/marketing unchanged.
[ ] 46 unique service records imported without slugs missing; duplicate/blank pages rejected by CI.
[ ] New AI positioning is accurate and visibly differentiates AI suggestions from human approval.
[ ] No fake pipeline numbers, placeholder testimonials, client logos or stock image presented as client proof.
[ ] No fictional prices, contact numbers, calendar URLs, offices or business registration data.
[ ] Case studies/team pages show approved records only; no dead empty shells.

## Gate B — user journeys & interactive tools
[ ] Home primary/secondary CTA navigate to valid planner/call/requirements flows.
[ ] Mobile nav works keyboard and touch, closes when appropriate, focus management correct.
[ ] Planner works anonymously, all steps back/forward, conditional questions, recommendation reasoning and no invented quote.
[ ] Individual flow does NOT force business retainer.
[ ] Incomplete offering or regulated industry triggers explicit qualification gate.
[ ] AI workflow simulation clearly labeled at all times, play/pause/reset/keyboard reduced motion functional.
[ ] Service pages have contextual planner prefill, actual outputs and relevant CTA.
[ ] Results printable/downloadable only as informational report, not binding commercial proposal.

## Gate C — backend/CRM
[ ] Request forms validate on server; submissions actually persist and notify, no fake 'success' on frontend only.
[ ] CRM mapping preserves source, UTM, answers and consent, handles duplicate idempotently.
[ ] Test enquiries do not pollute live CRM; safe failure / resubmit / 429 behaviors.
[ ] Booking uses verified owner calendar or honest request-call fallback.
[ ] Admin protected, secrets never bundled, backups/restore tested, spam rate limiting active.

## Gate D — technical SEO
[ ] Unique titles/H1/meta/canonical and SEO content per indexable URL.
[ ] Owner-approved domain, 301 redirect map, sitemap, robots, noindex staging, no 404 internal links.
[ ] Organization/Service schema matches known facts; valid markup tested.
[ ] Analytics and Search Console access verified, conversion events tested without leaking PII.

## Gate E — performance / design
[ ] LCP <=2.5s, INP <=200ms, CLS <=0.1 are tracked as field goals where data exists. Record methodology and results; no fake pass.
[ ] Mobile Lighthouse >=90 performance aspirational QA gate in repeatable lab tests or documented agreed exceptions.
[ ] No auto-loading heavy hero video/canvas, fonts/subsets optimized, image dimensions reserved, service routes static/SSR.
[ ] WCAG 2.2 AA manual + automated testing; focus, labels, contrast, errors, reduced motion.
[ ] Screen width 360/390/768/1024/1440, real midrange phone test when available, no overflow, no long loading skeleton for text.
[ ] Chrome, Safari, Firefox/Edge tested for forms and demos. Content/CTA works with low bandwidth.

## Gate F — operations
[ ] Source repo with version tag, deployment instructions, rollback plan and admin/editor guide.
[ ] Owner controls domains, analytics, hosting, integrations; credentials never exposed in shared ZIP.
[ ] Legal privacy/terms and approved public facts signed off by responsible owner.
[ ] Release screenshots, lighthouse logs, crawl report, link-check results, form API evidence and issue log delivered.

## Test evidence naming
`evidence/<date>/<environment>/<route>/<test-id>_{screenshot|har|json|txt}`. Mark each as PASS / FAIL / BLOCKED with actual evidence; never claim successful tests by writing checklist text.
