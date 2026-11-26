# Accessibility, privacy, operational and security controls

## Accessibility target
WCAG 2.2 AA for public experience (developer testing evidence mandatory). Semantic landmarks, H1 once per page, logical heading depth, visible keyboard focus, keyboard-operable mega-menu/wizard, descriptive labels, correct aria-live only for step changes/results, inline validation plus summary, properly sized touch targets, motion reduction, accessible error/success states, captions/transcripts if videos, meaningful alt text, avoid color-only messages, tab order and skip link, screen-reader testing for multi-step forms. Reference: https://www.w3.org/TR/WCAG22/

## Security
HTTPS, HSTS where suitable, CSP and other tested headers, CSRF when needed, server-side forms and content validation, sanitization/escaping, no secrets in client, rate limiting and abuse signals; appropriate CAPTCHA only when necessary and accessible. Audit logs, RBAC, backups and tested restore. OWASP ref: https://cheatsheetseries.owasp.org/cheatsheets/Bot_Management_and_Anti-Automation_Cheat_Sheet.html

## Privacy and consent
Differentiate site contact inquiry from marketing opt-in. Protect received company and contact data; do not embed secrets in AI prompts, analytics events or generated case-study demos. Retention and user rights process needs legal/owner approval based on target jurisdictions. Only collect needed fields. Do not generate 'legally compliant' policy from general text without counsel.

## Outreach compliance
Client-acquisition work potentially involves unsolicited business email, calling and LinkedIn; rules vary by country, data source and tool. E.g., FTC CAN-SPAM applies to commercial email including B2B; require opt-out and accurate sender information. See https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business . Others may require additional review (ePrivacy/GDPR, TCPA, local rules). Avoid blanket `fully compliant worldwide` claims.

## AI claims and consent
Human review for any publicly important statement. No claim that vendor tools are formal partners unless documented. Use separate disclosure for simulations, no false live logs. Any automation deployed in CRM with external AI tools needs access scope, audit, fail-safe/opt-out, monitoring and written client permission.
