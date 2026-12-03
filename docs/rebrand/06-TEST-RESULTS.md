# Validation — 3 December 2026

## Backend
`php artisan test`: 13 passed, 39 assertions, using the configured in-memory SQLite database and array mailer. Covers inquiry storage/activity, explicit acknowledgement, honeypot, URL scheme rejection, protected fields, attribution allowlist, legacy contact compatibility, queue failure durability, dispatch after storage, admin authorization, status/history, currency reporting and CSV formula escaping. No production database or external mailbox used.

`composer update --with-all-dependencies`: Laravel retained on major 12; PHP 8.2 compatibility preserved via Composer platform. `composer audit --format=summary`: no advisories found after updating. `php vendor/bin/pint --dirty` applied the project PHP formatting conventions.

## Frontend
Next.js production build passes on 16.5.0 with 156 generated pages and dynamic inquiry paths. ESLint passes. `npm audit` after compatible updates reported zero known vulnerabilities; production-only audit also reports zero. `git diff --check` passes (existing CRLF normalization warnings are not test failures).

Playwright final run: 12 passed, including the actual admin interface against explicitly labeled synthetic QA data and persistent currency selection across pricing and scope planning. The final run and screenshots are recorded in `browser-results.json`. Coverage includes 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920 widths; EN/FR/AR; theme switching/storage; image decoding; mobile menu Escape/focus; successful and failed inquiry submissions; retained step values; route preservation; canonical/hreflang/private noindex; and automated WCAG checks on both homepage themes and the inquiry page.

Browser inquiries and admin fixture calls are intercepted locally; they cannot send messages to production. Screenshot files named `*-qa-fixture` show actual implemented UI with synthetic records, not real prospects. The ordinary admin screenshot shows the unauthenticated gate. The paired supplied design mockup is never counted as a test screenshot.

## Failures found and fixed
- Initial SSR build: consent banner read `window` on the server. Replaced with route state.
- Initial type check: stale empty `.next/dev` generated types interfered with a production build. Excluded dev output from the production check.
- Contact regression test: conditional acknowledgement rule still rejected legacy clients. Corrected and passing.
- Browser setup: installed Playwright needed its matching Chromium binary. Installed it, then reran.
- First browser pass: only two featured projects from API; added documented fallback handling. Corrected test locators for changing menu labels and Next's extra route-announcer alert. Theme test no longer defeats persistence by resetting storage before every reload.
- Image responses failed while replacing dependencies underneath an older running server. Clean matching build/restart fixed this; browser now explicitly checks image decoding.
- First Lighthouse: eager chatbot fetched the public API from localhost and loaded unnecessary animation code. Assistant now loads on request. Improved hero priority and descriptive offer links, and removed a redundant accessible name.

## Unverified release conditions
Production MySQL migration/dry run, SMTP deliverability, actual queue worker/retries, owner admin credentials, deployed media/storage/CORS configuration, live lead-to-proposal workflow, full assistive-technology audit and field Core Web Vitals remain staging/production checks. No Lighthouse score proves all WCAG requirements. Native-language review remains advisable. Existing English articles and some secondary case studies remain explicitly labeled English, rather than silently presented as translated originals.
