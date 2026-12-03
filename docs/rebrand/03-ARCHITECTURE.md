# Implementation architecture

The existing Next.js/Laravel/Sanctum architecture is retained. New server components provide the commercial homepage and shared pages. Client code is limited to theme, navigation, forms, pricing selector, estimator and consent. Existing project/blog APIs and fallbacks remain the content source. Public data requests time out rather than blocking a build indefinitely.

## Frontend
- `lib/consultancy.ts`: EN/FR/AR copy and six business service categories.
- `components/consultancy/`: shared frame, commercial pages, homepage, pricing and scope planner.
- `lib/price-books.ts`: central preserved MAD offers; independent USD/EUR quotation books.
- `components/contact-form.tsx`: three steps, browser validation, retained in-memory values, explicit acknowledgement and API validation handling. No personal-data draft in local storage.
- Locale routes preserve the pre-existing French/Arabic SEO pages. English remains `/`; new translated journeys use `/fr` and `/ar`.
- Theme preference uses existing next-themes storage. Optional analytics require a choice. Free-form content, addresses and query strings are excluded from custom events.

## API and data
`POST /api/contact` remains compatible with legacy clients. New `inquiry_kind` clients require privacy acknowledgement. Service and budget values use the existing backend enums. Additive migration `2026_12_03_000000_extend_contact_messages_for_consultancy.php` extends the existing contact entity, adding attribution, language, scope, status, follow-up, notes and value/currency. Activities are transactional and admin-only. No existing record is deleted or rewritten.

Protected `/api/admin/leads` supports pagination/search/status filtering, detail, updates, activity history, reports and CSV export. Values aggregate by currency. CSV cells guard against spreadsheet formula injection. Existing read/archive inbox remains; the new pipeline is at `/admin/leads`. Use the same Sanctum admin login.

Mail is opt-in through `CONSULTANCY_MAIL_ENABLED` and `CONSULTANCY_NOTIFICATION_EMAIL`, using existing Laravel mail/queue configuration. New inquiries commit before notification dispatch. Retries do not undo storage. Notifications contain a reference rather than the inquiry body. Queue failure logs omit contact contents. Use a sandbox before enabling. No external test mail was sent.

## Administration
Use existing Settings JSON editing for `consultancy_price_books`. Mark the setting public only if it contains public price data. Shape:

```json
{"MAD":[{"id":"business","amount":4500,"approved":true}],"USD":[{"id":"business","amount":null,"approved":true}],"EUR":[]}
```

Only known offer IDs, approved flags and valid nonnegative numbers override published defaults. Unapproved/malformed data falls back. Existing service CMS price labels remain separate legacy fields; do not imply every legacy page automatically reads the new books.

For homepage/navigation/FAQ text, create a public JSON setting `consultancy_copy` with top-level `en`, `fr`, `ar` objects. Known keys follow `lib/consultancy.ts`; string values and arrays must retain the default shape. Unknown/malformed values fall back. Text is escaped by React. For service copy, use public `consultancy_service_catalog`, keyed by the six known service slugs, with `title`, `problem`, `deliverables` arrays ordered EN/FR/AR and optional `visible:false`. Visibility controls commercial listings; detail URLs remain accessible to preserve route equity. Contact identity, long-form legal/editorial copy and CTA destinations still require code/owner review; this is not a general page-builder.

Documented project fallbacks supplement API collections on commercial pages. When retiring an item, update its source fallback as well as the CMS to avoid unintentionally restoring it. Case-study status and public links must remain accurate. The official ERPlus URL is `https://erplus.ma`; a screenshot of its public marketing page was captured for this release, not of authenticated business operations.

Dependencies were updated within the existing framework majors to address audits: Next.js 16.5.0 and Laravel 12.75.0. Composer platform is pinned to PHP 8.2.0 for dependency resolution, preserving the repository's minimum PHP compatibility rather than selecting PHP-8.4-only Symfony components on the development host.

## Release constraints
After the initial local implementation, the owner authorized production deployment. The additive migration was validated on a restored MySQL database and then applied live, with original record counts preserved. A separately approved admin credential rotation was verified through actual authenticated API access. No seeding, DNS change or external email was performed. Legal data, proposed pricing changes and retention policies still require owner verification. See the production release report for the latest operational evidence.

Production discovery found an existing Filament 3 panel absent from the original Git checkout. Its provider, compatible dependencies and generated-asset publication hook were preserved in the repository. `User::canAccessPanel()` now requires `is_admin`, so the panel remains correctly authorized when Laravel runs in production mode.
