# Release and rollback procedure

## Current boundary
Originally prepared on `codex/yy-2027-consultancy`. The owner subsequently authorized the production release and separately approved the admin credential rotation. Deployment evidence is recorded in `11-PRODUCTION-RELEASE.md`. The procedure below remains the reference for future releases; verify paths, processes and environment on the actual host before executing commands.

## Before approval
1. Review diff and owner decisions: legal identity/notice, retention, contact channels, international pricing, real project screenshot permissions, full editorial translations and notification configuration.
2. Capture current release SHA and process manager configuration. Create a repository/release backup. Obtain a database backup through the verified production process, verify restore in an isolated environment, restrict access to both backups.
3. Verify PHP/Node versions, existing environment names, DB connection, API URL, CORS, media URL, queue driver, mail sandbox and admin account. Never print secrets.
4. Install locked dependencies; run backend tests with SQLite in memory and frontend checks. `npm ci` includes browser test tools in QA; production frontend builds need normal build dependencies.
5. In staging only, run migration status and `php artisan migrate --pretend`. The new migration is additive, but inspect generated SQL and database compatibility. Run normal migrations against a staging backup, without seeding or truncation.
6. Build frontend, serve the production output and repeat smoke tests. Use a sandbox mailbox and approval before any real recipient. Lead storage must still succeed with broken mail delivery.
7. Test existing and new routes, media, CV, admin auth, EN/FR/AR inquiry paths, queue retries, exports, sitemap/robots and consent choices. Verify that actual web/API process configuration matches the repository deployment files.

## Production switch — explicit approval required
Deploy to a new release directory using the verified existing deployment method. Back up first, apply only reviewed additive migrations, refresh Laravel caches using existing deployment commands and switch the application release using known process names. Do not run `db:seed`, `migrate:fresh`, reset commands or DNS changes. Enable mail only after sandbox verification and recipient approval. Smoke-test the frontend, API, admin, media and original SEO paths, then monitor errors and failed jobs.

## Rollback
Switch code/processes back to the recorded prior release. The baseline for this work is `a12ff3eb7f7a4469ef1f2ef4fd3adb4d6a0328f8`; the actual production prior SHA must be recorded at release. Leave additive lead columns/tables in place when reverting code so new leads are retained. Do not run the down migration against live data merely to revert the UI. Database restore is a separate owner-approved recovery step and can discard newer records; reconcile leads before restoring. Keep backup handling confidential and verify mail/queues after rollback.
