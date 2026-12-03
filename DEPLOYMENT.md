# Production deployment

The consultancy rebrand was deployed with owner authorization on 3 December 2026. See [release evidence](docs/rebrand/11-PRODUCTION-RELEASE.md), [validation](docs/rebrand/06-TEST-RESULTS.md) and [rollback procedure](docs/rebrand/09-PRODUCTION-DEPLOYMENT.md).

## Existing system

- Next.js frontend and Laravel API remain in this repository.
- Production uses the existing Cloudflare ingress and frontend process manager. The API uses its existing Nginx/PHP-FPM configuration.
- The production-only Filament panel has been preserved in source control. Composer publishes its generated assets; they are ignored in Git.
- Verify actual process names, filesystem paths and ingress rules on the host. The files under `deploy/` are templates, not an instruction to overwrite live configuration.

## Before updating

1. Confirm the intended Git commit and inspect both local and server changes. Preserve server drift rather than resetting it blindly.
2. Back up code, configuration, previous frontend artifacts and the database into a restricted location. Verify the archive and restore the database into an isolated test database.
3. Preserve the existing `.env`, `APP_KEY`, database credentials, media/storage and user records. Do not copy `.env.example` over a configured deployment, regenerate keys, run seeders or use `migrate:fresh`.
4. Build from the locked dependencies in a separate worktree. The existing Next.js configuration limits build workers to reduce pressure on the shared host.

Backend verification in an isolated checkout:

```bash
composer install --no-interaction --prefer-dist
php artisan test
composer audit
```

Production dependencies use `composer install --no-dev --optimize-autoloader`. Verify the same PHP runtime/extensions as the live PHP-FPM service. Composer targets PHP 8.2 compatibility; the verified service runtime for this release is PHP 8.3.

Frontend verification:

```bash
npm ci
npm run lint
npm run build
npm audit
```

Run the production build locally or on a loopback-only staging port, then run `npx playwright test` against it. Public-site browser checks can use `PLAYWRIGHT_BASE_URL`. The test suite intercepts inquiry submissions and synthetic admin writes.

## Production switch

Use the verified existing deployment process. Preserve old static chunks while switching frontend builds so cached HTML can still load its assets. Keep rollback artifacts. Apply only the reviewed additive migration, without seeding. Publish Filament assets and rebuild Laravel configuration/routes/views. Restart only the portfolio frontend process and save its process-manager state.

Verify production mode, disabled debug output, secure session cookies, writable runtime directories, HTTP-to-HTTPS redirects, HSTS, media, both admin login pages, CORS, private API authorization, localized routes, inquiry storage and original SEO routes. Test Nginx configuration before reloading a changed site configuration. Do not change DNS or unrelated services.

## Mail and credentials

Production mail is currently log-only. Inquiry storage does not depend on email delivery. Configure and sandbox-test a real provider before enabling `CONSULTANCY_MAIL_ENABLED`; do not send unsolicited external test emails. Credentials belong outside Git with restricted permissions. The owner-approved admin rotation was verified separately; a code rollback must not restore an older database or revert the new credential accidentally.

## Rollback

Restore the recorded previous code/build/dependency artifacts using the restricted server rollback procedure. Keep additive database columns and newly received inquiries. Database restoration is a separate recovery action that requires reconciling newer records and current credentials. Never run a destructive down migration simply to revert a visual release.
