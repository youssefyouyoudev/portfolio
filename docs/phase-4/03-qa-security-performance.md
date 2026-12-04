# QA, security and performance

4 December 2026 local release checks: frontend lint passed; optimized Next build generated 174 routes; 28 browser tests passed; backend 26 tests / 121 assertions passed. New cases cover HTTPS apex canonical redirect, query/locale preservation, private/sensitive URL analytics exclusion, sanitized GA configuration and evidence append preservation. Existing coverage includes localized inquiry contracts, lost-response retry/idempotence, admin authorization, active SVG/path traversal rejection, SSRF-safe review URL validation, CSV export, modal keyboard behavior, mobile layouts, themes and automated axe checks. Provider requests are intercepted in analytics QA so no fake analytics conversions are sent.

Production dependency audits returned zero known advisories: Composer locked production dependencies and npm `--omit=dev`. This is advisory coverage, not a penetration-test certificate. No broad prospect scans were performed.

The apex HTTPS duplicate was reproduced before the fix. HTTP already redirected correctly. The proxy now fixes the canonical destination to `www.youssefyouyou.com` for apex HTTPS and public HTTP, preserving path/query and loopback image reads.

Analytics now checks affirmative consent, rejects private admin/API and potentially sensitive URLs, sets sanitized origin/path and referrer origin, suppresses advertising personalization signals, and safely handles unavailable local storage. Tested custom events exclude form contents and contact destinations. GA property-level enhanced-measurement/history settings have not been independently inspected; no comprehensive provider-side privacy certification is claimed.

Previous Phase 3 public Lighthouse measurements remain historical evidence, not fresh Phase 4 scores: route medians 93–99 performance, 100 accessibility/best-practices/SEO; individual slower samples are retained. Fresh public smoke/accessibility/performance results must be added after rollout. Field INP, assistive-technology testing and a real production inbox receipt remain unverified.

Production notifications remain disabled with a log transport until the owner supplies a designated test inbox/service reference. The owner explicitly deferred this on 4 December. Do not silently enable mail or describe notifications as delivered. Existing CRM storage/admin is available; use manual lead monitoring meanwhile. No new production test inquiry or mail was submitted in Phase 4.

Email DNS read-only check: Titan MX and SPF found; `_dmarc` returned no record. DKIM selector/provider setup remains unverified; no DNS change was authorized or made. [Titan DNS documentation](https://apidocs.titan.email/domain-dns-records.html) requires provider-specific DKIM information.

Separate Invoix provider revocation/rotation and access-history review remain outstanding after earlier containment. No credential was printed, rotated or changed in this phase. Existing portfolio admin password rotation remains in effect.

Public post-deploy checks exposed a pre-existing anonymous API error: requests without a JSON Accept header tried to resolve an absent web login route and returned 500. The follow-up fix explicitly renders JSON errors for API paths and avoids the guest redirect on those paths, retaining the web admin login path. The expanded backend suite passes 27 tests / 140 assertions, including missing/HTML Accept headers, protected leads/me endpoints and invalid inquiry validation with no stored lead. This backend-only patch does not require rebuilding the verified frontend artifact.
