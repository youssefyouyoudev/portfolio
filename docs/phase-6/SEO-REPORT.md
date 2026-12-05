# Phase 6 SEO release — 5 December 2026

## External score

Seobility baseline **63/100**, supplied by the owner (metadata 92, page quality 48, structure 58, links 0, server 91, external factors 3). New score: **AWAITING VERIFICATION**. The exact Standard checker displayed its daily free-query limit. The owner authorized continuing without it, with no purchases or circumvention. Lighthouse is a separate test and does not establish a Seobility score.

## Reproduced cause and correction

The public root loading boundary streamed the real homepage into a hidden React segment, revealed by JavaScript. A JavaScript-disabled Chromium session measured **14 visible words and zero visible links**, despite an H1 being present in hidden raw HTML. With JavaScript, the same page exposed **799 words and 51 links**.

The loading UI now belongs only to admin routes. The candidate's JavaScript-disabled homepage exposes **799 words, one visible H1 and 51 visible links**. French and Arabic expose 829 and 682 words respectively, with 51 links each. No bot-specific alternate copy was introduced. Metadata waits for all clients, rather than selectively hiding content from crawlers.

Separate static root layouts set genuine HTML language/direction for English, French and Arabic, preserving static rendering and existing public URLs. Assets, brand identity, photograph, animations and project evidence remain unchanged.

## Implemented corrections

- Deduplicated sitemap: 149 entries / 146 paths becomes 146 unique entries. Corrected stale content dates without fabricating current modification dates for unchanged CMS records.
- Normalized locale home links and canonical/hreflang URLs. Added reciprocal references for published legacy translated services and the blog index; sitemap references use the actual translated paths.
- Shortened case-study and long technical metadata titles while retaining the full visible article headings. Added missing localized social preview images and route-specific social URLs.
- Replaced deprecated ProfessionalService organization markup with truthful Organization markup; no invented registration, address, rating or testimonial.
- Disabled the unnecessary X-Powered-By header. Retained functional caching, router Vary and security headers.
- Cloudflare portfolio-zone email_obfuscation changed from on to off; public mailto links no longer require JavaScript. Rollback: PATCH the same zone setting to on. No mail credentials, routing or ERPlus settings changed.
- JavaScript-disabled forms display a direct email fallback and hide their controls, preventing accidental native GET submission of personal information.

## Candidate verification

- Production build and TypeScript pass: 174 generated pages; static/ISR rendering retained.
- Full sitemap crawl: **146 HTTP-200 pages**, one H1 and one canonical each, no hidden H1, zero incorrect document languages.
- Browser regression: **12 passed**, including seven localized case studies, responsive layouts 320–1920 px, automated WCAG AA checks, modal keyboard focus, retry idempotency, consent and redirect behavior.
- Added two repeatable Phase 6 tests: JavaScript-disabled content/contact fallback and raw HTML/metadata/header checks; **2 passed**.
- Private captures: ignored `docs/phase-6/private/` contains baseline browser HTML/JSON, checker quota capture, full crawl and validation evidence. They are deliberately excluded from the public repository.

## Release gates and remaining verification

Production commit, deployment and public after-checks are recorded below when completed. Google Rich Results, Schema.org external validation, Search Console indexing and fresh Lighthouse mobile/desktop results remain unverified at this entry. Build emits a metadataBase fallback warning for framework-generated metadata routes; tested public page social metadata uses the correct production host. Do not treat a clean local audit as proof of external indexing or a 9.5/10 rating.

## Production evidence — initial release

`30d10153155f0488c5f3fbe762522cb879e2bf60` pushed to main and deployed from a verified Git bundle. Server candidate build passed separately on port 3137; old static chunks and the complete prior `.next` artifact were retained. Only portfolio PM2 application reloaded; API returned 200. Public no-JS measurements match the candidate. Production full crawl: 146 HTTP-200 pages; 119 internal destinations pass with the identified audit user agent. Default Python user-agent requests were rejected by edge filtering; these were not broken website links.

Fresh production Lighthouse: mobile **96/100/100/100**, desktop **100/100/100/100** (performance/accessibility/best practices/SEO). Schema.org validator reports **0 errors, 0 warnings**. Google Rich Results Test requires login and did not complete. Search Console remains unverified. See MEASUREMENT-AND-INDEXING.md.

Follow-up host validation found eight canonical references to the redirecting apex, despite correct paths. Shared canonical base normalization now enforces www for this domain, and expanded browser tests cover dynamic inquiries and legacy cases. This follow-up requires its own rebuilt production artifact; it must not be described as deployed until verified below.

## Verified follow-up release

**`f2c5382369bcd16c172b702f52c0abaeda563121`** pushed to main and deployed from a verified bundle after an isolated server build and canonical checks on port 3137. Public after-crawl: **146 HTTP-200 pages, 146 www canonicals, correct languages, one visible H1 per page**. All **119 internal destinations** pass; reciprocal hreflang validation has zero findings. Expanded Phase 6 production browser suite: **2 passed**. Frontend/API origin checks both 200. No approved public image asset changed (`git diff 77b23ad..HEAD -- frontend/public` empty).

Retained rollback artifacts: `/var/www/youssefyouyou-releases/phase6-before-30d1015.next` (pre-Phase6) and `/var/www/youssefyouyou-releases/phase6-before-f2c5382.next` (initial SEO release), with corresponding source commits. Preserve old chunks across activation for already-open browsers. No database migration or email credential change in these releases.

Narrow monitoring follow-up: an untouched future-scheduled DMARC report was incorrectly classified by age alone. The fix exempts only system reports awaiting their first future attempt; customer messages, failed retries and overdue reports still alert. **13 Python tests pass locally and on the server**, prepared R2 unit templates pass `systemd-analyze verify`, monitor returns healthy with zero Laravel jobs/failed jobs. R2 templates remain uninstalled/disabled; no transfer occurred.

Final-release Lighthouse repeat: mobile **95/100/100/100**, desktop **100/100/100/100**. Initial mobile sample was 96; no perfect performance/overall rating is claimed. Full before-and-after external Seobility score remains **63 owner-reported → AWAITING VERIFICATION**, as explicitly authorized during quota exhaustion.
