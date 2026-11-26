# P0 / P1 enterprise launch acceptance matrix

| ID | Test | Severity | Evidence required |
|---|---|---|---|
| R01 | 89 route manifests unique, 46 service URLs valid and mapped | P0 | Automated route/schema check + deployed route crawl |
| R02 | Original blue/grey logo, accessible header and 2 audiences | P0 | Desktop/mobile screenshots + manual review |
| R03 | No fake clients, numbers, testimonials, placeholder legal/contact | P0 | Search/crawl + owner sign-off |
| R04 | Case studies/team/legal pages gated without actual proof/approval | P0 | CMS permission tests + noindex/sitemap check |
| R05 | Growth planner shows anonymous non-price recommendation with 46 exact IDs | P0 | E2E tests incl individual, regulated/early stage, back/edit |
| R06 | AI demo labelled simulation and reduced-motion/keyboard functioning | P0 | E2E accessibility test |
| R07 | Form POST validates and persists real test leads, queues notifications | P0 | Test record ID and provider delivery proof |
| R08 | Consent separate from marketing; no PII in analytics | P0 | Event inspection + policy review |
| R09 | Booking confirms only when authorized scheduler confirms | P0 | Real provider test / honest callback fallback |
| R10 | Correct complete SEO titles/descriptions, canonicals, XML sitemap, redirects | P0 | Crawl, metadata export, redirect test |
| R11 | Mobile 360/390/768/1024/1440 & keyboard/screen reader reviews | P0 | Screenshots + accessibility findings and fixes |
| R12 | Rate limits, spam, CMS RBAC, secrets, file upload/security review | P0 | Threat checklist + actual tests |
| R13 | Lighthouse, CWV where field data exists, JS/CSS/image budgets | P1 | Timestamped lab reports, field evidence if available |
| R14 | Resources editorially reviewed; no unfinished truncated SEO copy | P0 | Editorial approval + snapshot crawl |
| R15 | Production/repo/DNS ownership, backup/rollback, error monitoring | P0 | Owner checklist, tested rollback process |
| R16 | Contact and company brand proof verified before publication | P0 | Owner evidence / verified working destinations |
| R17 | Page transitions feel responsive without loading overlay/animations blocking clicks | P1 | Browser interaction/slow-network testing |
| R18 | All published canonical URLs work and have correct SEO status | P0 | Route/sitemap/canonical checks |

**Gate policy:** FAIL/BLOCKED P0 means no approved production launch. PDF/doc is not evidence that backend or live performance passed. Once owner supplies credentials, developer is responsible for actual integration and tests.
