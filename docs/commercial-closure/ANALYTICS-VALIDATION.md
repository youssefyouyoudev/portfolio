# Commercial analytics validation

## Release controls

Public measurement is **off by default**. Next.js embeds `NEXT_PUBLIC_OPTIONAL_MEASUREMENT=enabled` only at build time. The absence of that exact setting keeps both Google Analytics and campaign capture off, including for previously consenting browsers. Laravel also drops submitted attribution unless `INQUIRY_ATTRIBUTION=enabled` is explicitly configured. These commands do not authorize live activation. Confirm the legal prerequisites, retention controls, data linkage, provider account settings and owner authorization in [Privacy and consent](PRIVACY-CONSENT.md) first.

No provider credentials were added. If `NEXT_PUBLIC_GA_MEASUREMENT_ID` is missing, the optional local event hook remains testable in an enabled build. No vendor receives these events automatically. The application loads no additional Plausible script. The existing hook is available for controlled testing. Do not install a second automatic tracker.

## How to read the numbers

Open the existing Filament panel at `/admin/commercial-analytics`. Access requires an authenticated administrator. The default window covers today and the previous 27 days in the application's configured time zone. Both boundary dates are inclusive. A comparison uses the immediately preceding interval of the same length. Maximum interval is 366 days.

* Each cohort includes non-deleted inquiries **received** in that period. Recorded outcomes through today follow the original inquiry. This means recent cohorts have had less time to convert.
* Qualification requires the current qualified state or a recorded transition into or out of it. Skipping a stage does not manufacture that stage. Qualified counts may therefore differ from the number of proposals or sales.
* The existing database has inquiry history, without a source of finalized quotations. After checking the original quotation, log `quote_created` using its non-personal reference and inquiry number. After checking the customer's acceptance, log `quote_accepted` using that reference. These actions do not issue a quotation or collect payment.
* Only for a **new** customer, confirm the signed or accepted project and verified payment independently, mark the lead won and log `client_converted` for the accepted reference. The application verifies history, administrator attestation and stage order. It has no bank feed or global customer registry. The administrator must check against earlier customers to avoid counting repeat business across different inquiries.
* The transaction locks the inquiry row. Each reference is counted once per inquiry and each customer milestone at most once per inquiry. Activity records retain actor, reference, time and verification attestation in the existing CRM. No monetary result is inferred. Quotation document counts and counts of inquiries reaching the quotation stages are separate.
* Source, language, service and inquiry month show inquiry counts, verified acquisitions and conversion rates. Attribution reflects submitted inquiries only. Historical flat fields contribute latest source only. Missing, declined and unavailable data remain unattributed. No estimator value or testimonial is counted as a sale.

## Event contract

| Interaction | Browser event or CRM evidence | Control |
| --- | --- | --- |
| Route entered | `page_view`, `service_view`, `pricing_view`, `case_study_view` | Public pathname only, duplicate hydration and repeated consent signals ignored. GA automatic page view disabled. |
| Primary CTA | `project_cta_click` or existing `hire_cta_click` | A single delegated link handler gives explicit event names priority. |
| Contact link | `email_clicked`, `telephone_clicked`, `whatsapp_clicked`, `linkedin_clicked`, `github_clicked`, `instagram_clicked`, `tiktok_clicked` | Categorical destinations only for contact or external links. |
| Inquiry | `inquiry_started`, `inquiry_error`, `generate_lead` | Once on first input, errors by category and step, success only on a 201 response from the inquiry API. |
| Lead progression | CRM status history, `quote_created`, `quote_accepted`, `client_converted` | Dashboard only. No CRM contact, quotation or payment details go to Google. |

Retries with unchanged form data use the same idempotency key. The submit guard prevents concurrent submissions and stays closed after success. Laravel separately deduplicates durable writes and notification dispatch. The CRM remains authoritative when consent is absent, browser events are blocked, or the client disconnects.

Campaign data is kept for the current tab session only after opt-in on an enabled build. The first eligible entry is preserved. Later campaigns or external entries can update last touch. Internal navigation does not overwrite the source. The browser sends five bounded UTM labels, clean landing path and external origin with the inquiry, never the raw search string, fragment or referrer path. The API independently rejects extra keys, nested contact details, credential-like labels and private paths. Campaign naming must still exclude personal identifiers. Language and service come from the inquiry itself.

## Evidence and reproduction

From `backend` run `php artisan test tests/Feature/CommercialAnalyticsTest.php tests/Feature/ConsultancyInquiryTest.php tests/Feature/FilamentInquiryTest.php`. Local SQLite in memory completed **34 tests and 190 assertions**, including access control, duplicate milestones, status prerequisites, distinct quotation counts, comparison intervals, soft deletion, legacy CV downloads without visitor storage, enabled and disabled attribution, validation, replay and notification dispatch.

From `frontend` point `PLAYWRIGHT_BASE_URL` to an isolated local production build. Run `node node_modules/@playwright/test/cli.js test tests/closure-analytics.spec.ts --config playwright.closure.config.ts --output test-results-analytics --reporter=list`. Exercise the disabled build separately from the explicitly enabled one. The suite checks the state presented by the build, expiration, EN/FR/AR keyboard controls, withdrawal, consent persistence, contact and CTA clicks, navigation, validation errors and a 503 followed by a successful replay.

The isolated enabled build passed **18 of 18 browser checks** across Chromium, Firefox and WebKit, including expired consent and language-specific behavior. The [production baseline](evidence/header-baseline.json) included Cloudflare Insights before consent. The release operator disabled RUM for the zone separately via Cloudflare. Verify browser behavior after propagation independently from the local tests.

The test intercepts requests before they reach Google or the real inquiry endpoint. When configured, the browser requests the Google script inside an isolated frame. A Playwright replacement forwards its command queue to an intercepted same-origin test URL. Without a configured provider the test uses the application's existing hook and the same intercepted URL. Sanitized command captures are attached to the tests. These network observations establish client behavior only. They do not establish Google ingestion, real conversions, commercial revenue or field attribution. No synthetic production CRM records or analytics events are needed.


**DEPLOYED AND VERIFIED** for the dashboard and the disabled collection state. On 29 December an authenticated browser opened [Commercial analytics](https://api.youssefyouyou.com/admin/commercial-analytics) and ran the comparison through Livewire. Independent read-only counts excluding deleted inquiries matched the 28-day current and prior cohorts. Neither count is published here. Milestones and retry writes were tested in isolation. The server drops known legacy campaign payloads before validation when disabled, preserving old forms without retaining campaign data. Unknown keys, privacy acknowledgement, spam checks and enabled attribution validation remain covered. See [panel trace](evidence/filament-smoke.json) and [Laravel verification](evidence/laravel-panel.txt). Provider activation remains **PENDING OWNER APPROVAL**.

The compatibility check added on 29 December confirms the disabled path discards recognized flat campaign input from a prior form even if a campaign has spaces. It still requires privacy acknowledgement and refuses unsupported fields. With measurement enabled the same unsanitized values fail strict validation. No customer messages were sent by browser tests.
