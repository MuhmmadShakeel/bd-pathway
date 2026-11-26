# Canonical SEO and publishing rules — standalone

- The canonical 89-page index is `03_Website_Content/ALL_89_PAGE_RECORDS.json`. The `03_Website_Content/ALL_89_PAGE_CONTENT.md` file is a readable, generated mirror; avoid maintaining a competing page index.
- The repaired metadata matrix is `06_SEO/SEO_PAGE_MATRIX.csv` (titles fixed on 25 routes; descriptions fixed on 43 routes). Automated truncation in older files is superseded.
- Do not publish pages in `editorial_review_required` or `evidence_required_do_not_publish` state without actual owner/editor approval; exclude from XML sitemap. `owner_content_approval_required` still requires QA and owner approval.
- `index,follow` only for real public substantive approved pages. Noindex staging, thank-you, CRM/internal, and gated proof/legal drafts.
- Canonical domain must be read from a verified `SITE_URL` configuration. Do not insert any third-party demo domain or invented company domain as canonical by default.
- This is a greenfield website; no previous-domain redirects are required. Add a redirect only when an owner-approved original URL is supplied in the future.
- Use one H1 per page, unique title and metadata, self canonical, working breadcrumb navigation, meaningful descriptive anchors, responsive images with alt text and appropriate dimensions.
- Structured data only for displayed genuine details; no reviews/ratings/prices/person biographies by invention. Do not mark drafts as Article publication until reviewed.
- Google Search Console, analytics and actual PageSpeed/CWV checks require deployed domain and authorized access; marked as production acceptance gates, not accomplished by this document.
- SEO is not a guarantee of ranking, indexing or AI citation.

- Final QA 17 Nov: `/services` is an indexable directory only after content approval, never redirect to `/solutions`; every page and its service-record metadata must match.
