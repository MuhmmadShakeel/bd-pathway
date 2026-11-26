# CTA routing and form prefill rules

The canonical `03_Website_Content/CTA_DESTINATION_MAP.csv` maps every page-level primary/secondary CTA label to a **real canonical route**. The developer must implement actual links, not buttons without handlers.

- Contextual `/submit-requirements` links should pass allowlisted `service_id`, `tier` and `source_page` as query params, without exposing private data in URLs.
- `/growth-plan` links may preselect goal/service type from a trusted fixed table. Back/edit is always possible.
- `/book-call` uses verified owner scheduler; absent scheduler must show a real call-time request form, never a fake booking confirmation.
- `/profile-review` uses the individual enquiry path, not B2B 3-month retainer assumption.
- `/thank-you` must only display after a real server-accepted submission; it remains `noindex` and cannot contain sensitive query parameter values.
- External destinations such as approved social profiles should be separate verified links and are not invented by this table.
