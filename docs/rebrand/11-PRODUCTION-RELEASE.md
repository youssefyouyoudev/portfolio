# Production release — 3 December 2026

The owner explicitly authorized pushing to GitHub `main` and deployment over the existing Tailscale/SSH connection. Credentials are not stored in this repository.

## Preflight findings
The server checkout is based on the same original commit but contains uncommitted Filament 3 installation/configuration and a prior Next.js update. Those production changes were preserved in a restricted server backup. The existing Filament panel provider, dependency and asset-publication hook were reconciled into source control rather than discarded. PHP-FPM uses PHP 8.3; Composer resolution retains PHP 8.2 compatibility. The existing frontend process, proxy and filesystem paths were verified directly. Other hosted applications are outside this release.

The code/archive and compressed database backup were created and integrity-checked before modification. Database contents, credentials and private backup locations are not included in this report. Next.js build workers are limited to two to reduce memory pressure on the shared server.

## Completed release
- Implementation pushed to GitHub `main`: `754dae5`, followed by the production admin authorization correction `e43aed4` and HTTPS hardening `4196bc6`.
- Locked dependencies installed and platform requirements checked on the actual PHP 8.3 runtime. The frontend was built in a separate worktree with two build workers before switching production.
- Database backup restored into an isolated MySQL database. The migration dry run, actual migration, record counts and inquiry storage passed there. The temporary database was removed after validation.
- The first switch aborted before the production migration because a generated Filament asset directory was absent. Rollback restored the old site, and both origin frontend/API health checks passed. Directory setup was corrected before retrying.
- The production migration completed successfully. Original project, article, user and inquiry counts were preserved. No seeder, destructive migration or database restore was run against production.
- A synthetic live inquiry was saved through PHP-FPM, verified with its activity record, marked as deployment QA and archived. It is not a real prospect. No external email was sent.
- Laravel now reports production mode with debug disabled. Runtime storage/cache permissions allow the web service and deployment user to operate without world-readable cached credentials. The `.env` file is not exposed.
- The existing Filament login responds successfully with secure assets and no browser errors. Its access policy explicitly requires an administrator. Private lead requests without authentication return 401; authorized lead access was verified through the live API.
- The owner separately approved rotation of the affected admin credential. A generated replacement was stored in an owner-only server file with mode 0600. Old tokens, sessions and remember-me access were invalidated; login and authorized lead access were verified, then the verification token was revoked. No credential is included in Git or this report.
- Website HTTP requests now redirect to canonical HTTPS with status 308 while preserving paths and queries. API HTTP requests redirect to HTTPS. HSTS is enabled for these hosts without an `includeSubDomains` or preload policy affecting other applications.
- CORS preflight for the public frontend succeeds. Sensitive environment-file probes return 403 on the API and 404 on the frontend. Production dependency audits report no known vulnerabilities.
- The existing frontend process was restarted and saved; its existing startup unit is present and enabled. Nginx configuration validation passed. Unrelated applications were not restarted. No DNS, SSH password, application key or database credential change was performed.
- Temporary build worktrees and the loopback preview were removed. Restricted code/database backups and previous build/dependency artifacts remain available for rollback. Database rollback is deliberately separate so new inquiries and the rotated admin credential are retained during a code rollback.

## Verification evidence
Public HTTPS browser results and screenshots are in `browser-results.json` and `screenshots/`. Backend tests: 14 passed, 41 assertions. The public performance audit and its exact scope are documented in `08-PERFORMANCE-REPORT.md`. Browser tests intercept inquiry/admin-fixture writes, while the separate live inquiry verification above exercised actual PHP-FPM storage without external mail.

## Operational limit
The existing production mail transport is log-only. Outbound inquiry notifications remain disabled until a real SMTP/provider configuration is supplied and verified. Lead storage and the admin inbox/pipeline are operational. Business/legal details, unapproved international price amounts and complete historical editorial translations remain owner/content work as described in the final report.
