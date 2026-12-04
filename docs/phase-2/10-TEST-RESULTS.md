# Test results

## Backend

17 tests passed, 56 assertions, using the repository test configuration with in-memory SQLite and non-delivering mail transport. Includes legacy inquiry compatibility, minimal website review persistence, consent/honeypot validation, protected admin access, currency rules, notification failure resilience, blocked log-mailer retries and sequential recipient acceptance handling. No production DB or external mailbox was used.

## Frontend

TypeScript checks and the Next.js production build passed. The production build generates 158 routes. Sixteen Playwright tests passed against the local production listener, including existing regression coverage plus the new minimal review, gallery/dialog/filter and multilingual screenshot matrix. See `browser-results.json`.

Coverage includes 320–1920px homepage widths; both themes; EN/FR/AR; inquiry validation/success/failure; menu keyboard behavior; canonical/alternate/sitemap/noindex metadata; public-host HTTPS redirects; market persistence; protected admin UI fixtures; axe WCAG checks; actual image loading; and full-page case-study/library/review captures at 390/1440px.

## Failures found and fixed

- Arabic form overflow: the negative-left honeypot extended the RTL scroll area. Replaced with clipped in-place positioning.
- Local production preview redirected to the live host: narrowed loopback handling and verified the public Host still redirects.
- First Host exception used Next’s normalized URL hostname: changed to the actual Host header and reran the suite; 16/16 passed.
- Initial concurrent Lighthouse run fell below the performance target; retained and repeated while idle. Both results are documented.

## Limits

Browser contact and admin writes use explicit intercepted fixtures. They prove interface behavior, not production delivery. Backend feature tests independently prove persistence. TeleNador public demo routes were actually run and captured, but editorial publishing/import/MFA were not exercised end to end. No independent penetration test, field INP measurement or real SMTP inbox-delivery test is claimed.

## Production after the approved switch

Seven public content checks, two image hash comparisons, two anonymous protected-API checks and a public HTTP redirect check passed. Actual admin login and lead-read verification passed with a temporary token that was revoked. Eighteen production browser page checks passed across three locales and two widths, with zero page errors and zero sampled axe violations. No real inquiry or external email was submitted. Raw records and screenshots are under `production/`.
