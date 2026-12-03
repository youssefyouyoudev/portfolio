# Security review

## Implemented
- Existing Sanctum and admin middleware protect every new lead endpoint, including export and reports.
- Form Request validation, bounded fields, strict service/budget enums, audit URL scheme checks, honeypot, existing contact throttling and explicit acknowledgement for new clients.
- Public callers cannot assign status, internal notes, estimated values or activities.
- Submitted review URLs are stored only; no requests or scanning, so no new SSRF fetch surface.
- New contacts omit redundant IP/user-agent fingerprint storage. Attribution is a bounded allowlist.
- Lead updates/history use transactions and a row lock. Value entries require currency. Reports do not sum currencies.
- CSV formula-prefix escaping; admin-only downloads.
- Optional mail failure logs omit messages, addresses and transport errors. Leads persist independently.
- Seeder no longer overwrites an existing admin password with a published default. New accounts require owner-supplied initial secrets or get an unknown random fallback.
- Next.js adds nosniff, same-origin framing, strict referrer policy and restrictive device permissions.
- Custom analytics omit free-form link text, query strings and mailto addresses; optional vendors load after acceptance.

## Release checks still required

Dependency audit remediation: upgraded Next.js within major 16 to 16.5.0, Laravel within major 12 to 12.75.0 and compatible locked dependencies. Composer uses a PHP 8.2 platform target to avoid raising the repository's minimum runtime unintentionally. After remediation, `npm audit` and `composer audit` reported no known vulnerabilities. This is a snapshot of advisory databases, not proof that the applications have no vulnerabilities.
Production verification and an owner-approved credential rotation were completed during this release. Old admin tokens/sessions were invalidated and new authenticated access verified. Production mode, disabled debug output, secure cookies, runtime permissions, CORS, environment-file denial and protected backup permissions were checked. Do not run the content seeder during release because its existing upserts can overwrite CMS content. SMTP delivery and notification worker retries still require a real provider configuration and sandbox verification. Do not print environment values or credentials.

Existing SVG media uploads and generic CMS field handling predate this work and need a dedicated upload sanitization/authorization review. Existing token storage remains in local storage; consider a future cookie-based session architecture with careful CSRF/CORS design. Do not claim a complete penetration test. CSP needs an inventory of actual media, analytics and admin endpoints before enforcement; it is not blindly added.

Legal review sources: [CNDP website guidance](https://www.cndp.ma/conformite-des-sites-web/) and [CNIL cookie rules](https://www.cnil.fr/fr/cookies-et-autres-traceurs/regles), checked 2026-12-03. Confirm applicable declarations, controller identity, retention, processors and international transfers. No regulatory-compliance claim is published.
