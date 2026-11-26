# AI-Assisted Growth Operations | interactive visualization specification

## Label / honesty
Visible caption on top and every detailed view: **`Illustrative workflow — not a live client campaign or autonomous agent run.`**
Do NOT present fake terminal logs, fake `RUN #001`, artificial productivity percentage, fabricated client datasets, or AI computation latency. No real user data is processed by the demo.

## Six to eight selectable stages
0 Client Brief — example one of 4 fictional, non-identifying scenarios.
1 Market & Offer Review — example source assessment; outputs draft market questions; approval owner strategy lead.
2 ICP & Account Research — sample segment criteria and redacted sample company data, explicitly synthetic.
3 Message & Campaign Preparation — draft outreach examples from approved offers, human editorial signoff needed.
4 Human Review Gate — clear reason for review: claims, relevancy, suppression, confidentiality, compliance.
5 Outbound & Conversation Support — illustrative sequence of contact/reply/qualification; no actual sending.
6 CRM / Follow-up — lead stages, handoff owner, next activity and no-show recovery concept.
7 Reporting & Optimization — example funnel definitions; metrics are mocked and prominently labelled SIMULATED.

## User interactions
User selects scenario, play/pause/reset, jump to stage, toggle `AI supports / Human owns / Client supplies`, click `See related services`. Animations only when user starts and reduced motion is respected. Plain-text fallback for screen readers and narrow viewports. No constant repainting or high-frequency timers.

## Contextual examples
- US video editing agency: position offer, find podcasters/coaches, human-approved LinkedIn/email drafts and meeting qualification.
- IT services company: ICP and project fit, research, SDR handoff to technical discovery.
- International multi-division group: priority business unit and commercial readiness BEFORE outreach; regulated financial services require review.
- Freelancer: profile/proposal preparation and interview practice; separately framed from B2B CRM.

## Integration
Demo can open Growth Planner prefilled with only selected non-sensitive scenario. Tracking: `ai_demo_started`, `ai_demo_step_viewed`, `ai_demo_completed`, `ai_demo_planner_clicked`. Do not transmit any private free text into analytics.

## Performance
Use SVG/CSS vector + text, <20KB stage JSON ideally. Prefer SSR default static fallback. Animation JS dynamically import after interaction, avoid three.js/video hero and heavy effects. Max 1 active animation; cancel on tab background or visibility change. Always preserve keyboard support.
