# Verification record

Baseline main `6d50d52`: 17 backend tests / 56 assertions, 16 browser tests, lint and production build passed before changes.

Phase 3 backend: 25 tests / 109 assertions passed in isolated in-memory SQLite. Added catalog tests cover dry run/no writes, owner-edit preservation, soft deletes, public visibility/featured/order, approved gallery filtering, translated-schema validation, unsafe paths, active SVG uploads and upload-directory traversal. Inquiry tests cover durable lead/history storage, optional replay keys, duplicate replay, payload conflict, malformed key/market, specific mobile/maintenance/agency interests, notification failure, sequential accepted-recipient retries, authorization, pipeline changes and safe CSV export. Queue overlap middleware serializes per-lead notification jobs; SMTP crash-boundary exactly-once delivery is not claimed.

Final combined browser regression: all 25 tests passed (1.7 minutes), recorded in `browser-results.json`. Coverage includes the original 16 tests, all 21 selected case routes, a 216-combination critical-page layout matrix (six routes × six widths × three locales × two themes), actual admin translated-copy/gallery edits against an isolated fixture, consent/deduplication/PII masking, reduced-motion/effective-zoom reflow, new service preselection and review replay after a lost response. Browser submissions are intercepted or directed only to isolated runtime databases, never the public lead API.

Discovered issues were retained and corrected: first library-filter test expected the old taxonomy; it now asserts the actual infrastructure category. Tablet pricing overflow was a real UI issue and was fixed. Supplemental admin test initially used an unsuitable scoped locator and was corrected to the actual accessible textbox. A CSS zoom experiment was not treated as native browser zoom evidence. No failed run is described as passing.

Local release builds compile all 174 current routes; frontend lint passes after the implementation fixes. Production dependency audits report zero known production advisories in both ecosystems. The final checks are rerun for the final source checkpoint; timing and production state are separate from test success.

Supplemental final HTTP/SEO check: 57 core/localized routes all returned 200; selected case titles were unique and every selected case canonical appeared in the sitemap. Asset verification matched all 22 hashes and 1,171,246 aggregate bytes. Evidence: `route-seo-results.json`, `asset-manifest.json`.

## Ubuntu staging

The release builds successfully under Node 22.23.3 on Ubuntu. A new schema and dedicated restricted account were created without copying production data. All migrations and seven-case import passed under PHP 8.3/MySQL. The staging API returned catalog version 3 and seven cases; frontend loopback preview returned 200.

Actual isolated API test: first review request 201, identical-key retry 201, changed payload 409, exactly one saved lead, French locale/EUR market preserved, authenticated admin read 200. Mail was an array sink with notifications disabled. No external delivery or production lead was created. This MySQL persistence check complements the SQLite test suite.

Production baseline checks returned matching origin/CDN titles and H1s, HTTP 200 and Cloudflare DYNAMIC on home, FR/AR home, ERPlus, pricing and review. Production SHA remained `6d50d52`; these checks do not imply Phase 3 deployment.

After the explicitly authorized switch to application source `1db660d`, live verification passed 36 localized routes, six axe scans and all 22 project/three brand hashes, with no observed JavaScript errors. An actual production review request and same-key replay returned 201, created one lead/activity, preserved Arabic/EUR, and were readable by the authenticated administrator. The fictional record was archived then soft-deleted and the test token revoked. Notifications were confirmed disabled with a log mailer before testing; no external email was attempted. This does not establish real mail receipt. Evidence: `production-browser-results.json`, `release-evidence.json` and public performance results.
