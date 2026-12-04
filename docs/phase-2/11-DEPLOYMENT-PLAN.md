# Reviewable production release plan

Production traffic has not been switched for Phase 2. The request requires final approval before that switch. Review branch, diff, tests and actual screenshots first.

1. Commit the verified candidate and record its SHA; compare to baseline `1695f31`. Push the review branch without force.
2. On the existing server, inspect repository/runtime state read-only, confirm the current PM2 process/cwd and API PHP version. Preserve current `.env`, APP_KEY, admin credentials and DB.
3. Create a restricted backup of the current code, build/runtime artifacts and database. Verify it is readable without publishing its contents. Record rollback commands for that exact current release.
4. Build the candidate in an isolated release directory with matching dependencies. Keep real credentials out of build logs. This release currently adds no database migration.
5. Serve on a loopback staging port, check key HTML, screenshots/assets, locale/RTL, forms against isolated fixtures and protected admin access. No synthetic production inquiries or external emails.
6. Present candidate SHA, checks and staging evidence for the final production-switch approval. GitHub main integration must use a normal reviewed merge/fast-forward; no force push.
7. After approval, deploy matching source/vendor/Next artifacts, preserve storage and `.env`, clear/rebuild the appropriate Laravel caches and restart only the portfolio frontend/API services as required. Recheck Nginx syntax before any relevant reload.
8. Verify HTTPS, canonical routes, actual ERPlus/TeleNador image bytes, review form contract, authentication and main/server SHAs. Confirm unrelated services remain untouched.
9. If health fails, restore the immediately preceding source/build/runtime artifacts and process configuration. Preserve lead records and current credentials; do not blindly restore historical environment files or reset the DB.

SMTP activation needs real provider configuration and a separately authorized test recipient. Until then, notifications stay disabled and the admin inbox remains the authoritative inquiry record.
