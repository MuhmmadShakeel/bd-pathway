# Owner-only final configuration (external account facts)

This file does not mean you must re-approve website content. The website copy, packages, structure and developer instructions are already authored. A developer cannot invent account credentials or legal facts.

| Integration/identity | Action | Safe interim behavior |
|---|---|---|
| Production domain | Owner connects DNS and hosting | Preview uses temporary domain; canonicals blocked until production |
| Email delivery | Owner verifies mailbox + API/SMTP provider | Form disabled or sends to secure staging, never fake success |
| Calendar | Owner supplies valid booking URL or connected provider | “Request a call time” form |
| CRM | Owner connects permitted system and chooses routing owner | Secure internal database + email task queue |
| WhatsApp | Owner supplies official approved number | Hide icon/number |
| Legal privacy & terms | Counsel/owner supplies genuine policy | Do not publish legal placeholders as final policies |
| Actual proof | Obtain client permission, facts and case records | Hide testimonials and case studies |
| Analytics and Search Console | Owner connects real accounts | Add tracking only after configuration and privacy review |

**Never include passwords or tokens in the handoff archive.**
