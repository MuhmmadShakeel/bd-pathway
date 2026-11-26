# Build Your Growth Plan | product and functional specification

## Purpose
Not a fake 'exact quote' calculator. The user receives useful guidance before providing email and gets a relevant recommendation from a transparent rule engine. Captures the required signals for a human-quoted retainer and cross-sells services responsibly.

## Entry paths
- Primary: `/growth-plan`; UTM/source/referrer captured and only used for analytics per privacy policy.
- Prefilled contextual routes: query parameters like `?goal=gtm&industry=it-services`, validated against allowlist (never unsanitized text in HTML).
- Service pages preselect relevant goal/service ID; the user can change any selection.
- Mobile wizard, 5–6 steps, keyboard-accessible progress; back preserves answers, edits recompute recommendations.

## Exact steps and fields
1. **Who you are:** business vs individual, industry, offer type; conditional individual flow differs from B2B.
2. **Main goal:** qualified buyers, GTM/market entry, sales/CRM, partnerships, marketing/demand, freelancer/skills; optional second goal.
3. **Current readiness:** product in-market/under test; who closes; current acquisition channels; CRM exists; delivery capacity; prospect data availability; sales cycle optionally.
4. **Markets + operating context:** countries, priority region(s), languages, existing clients (optional), channels of interest, international permissions if relevant.
5. **Level of support:** scoped project vs monthly focused vs managed vs enterprise; timing, optional budget band (`this is your budget, not our price`).
6. **Result, before email:** top suggested track, service IDs, why, first 3-month roadmap (illustrative), inputs needed, exclusions, human review disclaimer. Optional next: Save/print/export plan, Book call, Request proposal with contact/consent.

## Recommendation rules: deterministic, transparent, explainable
- Individuals always route to individual services; never force 3-month B2B retainer.
- GTM goal prioritizes GTM service pillar; partnerships prioritizes partnerships; marketing prioritizes marketing; CRM prioritizes Sales/RevOps; leads prioritizes Business Development.
- Level focused -> Launch or scoped project; managed -> Growth; full-cycle, multi-market or regulated/complex -> Enterprise qualification (NOT automatic qualification or acceptance).
- If no saleable offer, no delivery capacity, unclear customer economics or required licensing unverified -> mark `Needs Discovery Before Outreach`; show preparatory research/positioning services. Do not start lead campaigns on unverified products.
- If healthcare/finance regulated services are selected: `Compliance verification required` message; never recommend direct promotions as ready-to-run.
- Return stable IDs from `02_Services/46_SPECIALIST_SERVICE_PACKAGES.json`, not fabricated packages.
- Conflict resolution: priority selection, scope fit, safety/verification gates then budget. Avoid made-up numeric fit scores unless rule definitions are explicit.

## Result screen content requirements
`Your Starting Growth Plan` / goal / why this pathway / recommended engagement level / 2-4 relevant services (IDs and links) / suggested markets as *visitor input* / phased plan / responsibilities / tools/expenses excluded by default / risks and questions / note: price after scoping / CTA.
Do not label a recommendation a binding proposal or promise numbers of clients, meetings or pipeline.

## Privacy and processing
No email required to see recommendation. For contact submission: separate required privacy acknowledgment; marketing opt-in optional and unchecked; server-side validation, rate limiting, secure storage, authorized CRM access and deletion/retention policy. Do not send a full commercial assessment containing confidential sales information to ad platforms.

## Data model and events
`planner_session_id` anonymous ephemeral; `business_type`, `industry`, `goal_primary`, `goal_secondary`, `offer_readiness`, `delivery_capacity`, `current_channels`, `markets`, `level_of_support`, `timeline`, `budget_band`, `recommendation_ids`, `recommendation_reason`, `gating_flags`, `client_report_pdf_requested`.
Events: `planner_started`, `planner_step_completed`, `planner_result_viewed`, `planner_downloaded`, `planner_contact_submitted`, `planner_call_clicked`. Event payload should not contain personal emails, phone numbers, free-text sensitive business content.

## Functional acceptance cases
- User can complete anonymously and see an accurate non-price recommendation.
- Changing an answer recomputes suggested services and disclaimer.
- Individual never sees retainer as mandatory.
- Finance-regulated selector generates compliance review gate.
- Missing or malformed input never crashes.
- Back/forward works with focus management; forms visible on mobile.
- Exports contain no fabricated values and are labelled `Indicative Plan, not a quotation`.
- Submission success only after verified server persistence/notification, and duplicate submits are idempotent.
