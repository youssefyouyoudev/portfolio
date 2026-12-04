# Security and privacy

Production dependency audits on 4 December 2026 returned no known advisories: `npm audit --omit=dev --json` and `composer audit --no-dev --format=json`. This is dependency-advisory evidence, not a penetration-test certification.

Existing Sanctum/admin authorization remains in place. Tests reject anonymous/non-admin lead access, public pipeline-field forgery, missing consent, honeypot submissions, invalid review URLs and replay conflicts. CSV export neutralizes spreadsheet-formula prefixes. Public inquiry storage is transactional and precedes notification dispatch; submitted URLs are validated but never fetched, avoiding an automated SSRF fetch surface. Existing rate limits remain enabled. No auth bypass or default public demo login was added.

Phase 3 rejects active SVG uploads and upload-directory traversal. Commercial galleries accept only reviewed project image paths, bounded dimensions, provenance, explicit approval flags and three-language captions/alternative text. Withheld images/commercial payloads are removed from public resources. Publication switches, soft deletes, title, featured status and order are honored; no fallback resurrects hidden selected cases.

Inquiry idempotency keys are stored as application-keyed hashes. Payload conflicts return 409 without overwriting saved leads. Per-lead notification overlap protection serializes queued retries. Transport acceptance is recorded per recipient; a worker crash after SMTP acceptance but before recording it still requires provider reconciliation. Production notifications currently remain disabled with a log mailer. No real delivery or inbox receipt is claimed; manual admin monitoring is essential until a designated authorized mail test succeeds.

Analytics require affirmative existing consent. View events are deduplicated for repeated consent notifications, and contact link events mask email/WhatsApp/external destinations. Form contents, query strings, phone numbers and email addresses are excluded from the tested analytics events. Original project captures and runtime credentials remain ignored/private. Public screenshots use fictional local records or reviewed public pages. The Student Transportation source remains unavailable and is not reconstructed.

## Separately authorized Invoix containment

A service-account exposure was verified by metadata/HTTP status. One config excerpt inadvertently exposed the embedded key in tool output; it must be treated as compromised. Under explicit authorization, the exact public URL was blocked in Nginx, the file moved outside the web root with restricted permissions, embedded credential values removed from configuration and existing application field mapping preserved. `nginx -t`, configuration cache and public 404/home 200 checks passed. The local targeted fix is committed separately as `0f764fb5111eb756e52f3485383842a61be48686`.

Provider-side revocation/rotation and access-history review remain outstanding. No provider IAM connection was available. The secret also existed in source history; removing the public file does not revoke it. The owner must rotate/revoke in the provider account and update the restricted server file through a secure channel. Do not paste the credential into chat or repository docs. No secret value or exact former public filename is included here. This incident is not described as a complete security remediation or an Invoix security certification.

The previously authorized portfolio-admin password rotation was already completed in the prior phase; its restricted owner-only server file remains private. No production password, DNS or unrelated service credential was changed in Phase 3.
