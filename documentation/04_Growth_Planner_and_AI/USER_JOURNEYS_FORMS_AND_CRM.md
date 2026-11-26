# Experience, forms, CRM and conversion acceptance

## Three conversion tracks
- B2B lead: Homepage/solution/service → planner or service CTA → business intake → routed to BD qualification → discovery → scope/quotation → signed contract.
- Multi-service enterprise: GTM/industries → due-diligence-first intake → management call → capability/legal checks → custom SOW.
- Individual: Individuals → Upwork/LinkedIn/mentorship program → individual enquiry → profile/skills review → suitable offer.

## Form schemas: BUSINESS
Required: name, work email, business name, primary business need/goal, privacy_acknowledged. Optional: company website, role, industry, target markets, channels, current team, offer summary, budget band, urgency, package interest, source/UTM. Validate server side. If collected, phone/WhatsApp international format with explicit optional label. Preserve locale, page source and submissions with consent boundary.

## Form schemas: INDIVIDUAL
Required: name, email, support goal, privacy_acknowledged. Optional: Upwork/Fiverr/LinkedIn URL, profession, country, experience level, work samples, preferred contact channel. No B2B retainer pressure.

## Form schemas: GROWTH PLAN SUBMISSION
Optional until result viewed. Submission includes anonymous planner results JSON (safe fields), selected tier, recommendation ID, name, work email, company, optional phone, privacy acknowledgement. The receiving team MUST see the answers, not just the selected package.

## API contract
`POST /api/inquiries` with JSON `{version, idempotency_key, type: business|individual|planner|callback, fields, privacy_acknowledged, marketing_opt_in:false, attribution}`; success `{ok:true, inquiry_id, message}` only after server-side validation, persistence and enqueue notification. Fail 400/422 with field errors, 429 for abuse, 5xx retry state. Never log form body or secrets to client-visible JS errors.

`POST /api/planner` optional; free local results should not require persistence. `GET /api/content` via approved CMS only, cache public content. Never expose admin CMS secrets to browser.

## CRM handoff
Statuses: new → needs_review → qualified / not_fit / more_info → discovery_scheduled → discovery_held → proposal_preparing → proposal_sent → won/lost. Every incoming record should include channel/source, consent timestamp (where required), original message, qualification responses, owner/assigned_at and next step. Do not auto-label qualified merely because user filled a form.

Notification: inbox or CRM, secure, deduplicated, permissioned; send a plain acknowledgement message once queued. No commitment to response times unless operations team agrees to SLA. When unavailable, provide honest error + alternative verified contact channel.

## Booking
Use official configured scheduling destination, embed only if accessible/mobile-safe and with proper privacy behavior. Provide native request-call fallback. Block unverified link / generic scheduling home.

## Analytics events
`cta_clicked`, `service_viewed`, `package_viewed`, `lead_form_started`, `lead_form_submitted`, `lead_form_error`, `booking_started`, `booking_confirmed` (only after actual provider confirmation), `planner_*`, `ai_demo_*`, `consultation_requested`.
No PII, full message bodies or prospect contact databases in client analytics.

## Consent/access/privacy
Distinct privacy notice and optional marketing consent; client must approve legal language. Rate limit, honeypot/bot protection, CSRF/session defenses appropriate to architecture, encryption in transit and at rest, RBAC for admin, data retention/deletion/DSAR procedure, audit logs of changes.
