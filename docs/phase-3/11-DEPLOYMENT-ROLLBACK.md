# Release and rollback procedure

Production baseline: `6d50d5223fb4f68f6327fb63c32f8c23f5ff2481`. Phase 3 application source `1db660d4696d5f487c0e2c3d278b3ee7bf6727c1` is now on GitHub main and deployed under the owner's explicit instruction to continue through deployment. Active build `0SuTied9SEViN_8FnVs6O` passed origin/public gates. Task branch: `codex/phase-3-commercial-proof`. Earlier `035d9f9` and `a5e6035` were implementation/staging checkpoints, not the final application release.

## Observed infrastructure

Ubuntu 24.04; active checkout `/var/www/youssefyouyou.com`; PM2 `youssef-frontend`, cwd `frontend`, `npm start -- -p 3000`; Nginx API listener 8008, Laravel backend/PHP-FPM 8.3; Cloudflare public ingress. PHP CLI 8.3.35, Node 22.23.3. These were inspected rather than guessed. No global upgrade, reboot, firewall, DNS or unrelated-service change was performed.

The initial isolated Ubuntu preview is `/var/www/youssefyouyou-releases/phase3-035d9f9`, with separate MySQL schema `portfolio_phase3_035d9f9` and a dedicated schema-restricted account. Server PHP has no SQLite PDO driver; the attempted SQLite setup failed before any migration write. A production DB account correctly lacked permission to create another schema; the isolated schema/user was then created via authorized infrastructure access. Production tables were not migrated or copied. All migrations and seven-case import succeeded on the isolated MySQL database, and a subsequent pretend run found nothing pending. Preview backend/frontend bind only `127.0.0.1:8141`/`:3199` and are accessed over SSH forwarding. Mail is an array sink with notifications disabled. Preview assets are not a public release.

## Before a permitted switch

1. Record final source SHA and clean tree. Fetch the reviewed branch using the configured GitHub access; merge/fast-forward main only after release authorization.
2. Create a fresh restricted backup directory. Save a Git bundle, exact previous SHA, active `.next`, environment-file copies and a database dump; verify dump decompression and record permissions. Preserve the prior `/home/youssef/.portfolio-phase2-deploy-backup` recovery pointer. Do not print secrets.
3. Dry-run the additive replay migration against production schema without applying it; verify DB/APP_KEY/environment and expected row counts through metadata only. Confirm no destructive migration or seed reset.
4. Apply the reviewed backend change, additive migration and `portfolio:sync-case-studies --apply --approved-release --no-interaction`. The import preserves owner edits, existing fields and soft-deleted records. Do not use `--replace-reviewed` on production without an explicit reviewed content decision. Confirm API catalog version 3 and approved case visibility.
5. Build the frontend with the real public API URL. Staging builds intentionally point to the isolated loopback API and must not be copied blindly as the production artifact. Never leave `COMMERCIAL_CATALOG_SOURCE=reviewed` in production runtime: that mode is only an explicit isolated preview aid. Rebuild only the target portfolio process.
6. Verify the new build before the PM2 reload; reload only `youssef-frontend`. Retain the previous build directory. Do not globally clear application data, flush all Redis/CDN entries or restart unrelated services.
7. Check origin and CDN in a clean browser: home, library, seven cases, services, pricing, review, FR/AR, themes, optimized image responses, canonicals and asset hashes. Check admin access read-only; send no production mail/form test unless separately authorized with a designated recipient.

## Rollback

Before traffic changes, verify both active and previous build paths and the database backup. Rehearse file/build restoration in a disposable release directory; never test rollback by damaging production. If health checks fail, stop the rollout, restore the exact previous frontend build and previous source revision, then reload only the portfolio PM2 process. The additive nullable replay columns can remain during a code rollback; do not drop them or restore an old database over newly received leads. Preserve new inquiries. If a DB restore is ever necessary, first capture current data and obtain a separate reviewed recovery decision. Content import is additive and must be reversed record-by-record from its backup, preserving later owner edits.

The production switch has been executed and verified. Real mail receipt and Invoix provider rotation remain separate operational actions. Production was not restored during testing.

## Backup rehearsal completed

A new restricted backup was created before release approval; its location is recorded by `/home/youssef/.portfolio-phase3-backup` (owner-only). It contains the baseline Git bundle/SHA, frontend build archive, backend storage archive, environment copies and compressed database dump. Git-bundle verification, gzip integrity and both tar listings passed. A disposable extraction at `/var/www/youssefyouyou-releases/phase3-rollback-rehearsal` matched the active `BUILD_ID` and `server/app-paths-manifest.json` byte-for-byte. Production was not restored or switched during the rehearsal. The production working tree remained clean at the baseline SHA.

## Executed rollout

The database dump was refreshed and validated immediately before the main fast-forward. Additive migration dry run/application and seven-case import passed. The first frontend build failed because restrictive backup-shell permissions prevented FPM from reading changed PHP files; the temporary API 500s were corrected with normal public-code read permissions, and deployment preparation now explicitly uses a code-appropriate umask. Environment/credential permissions remain restricted. A fresh build against the actual production API passed before the frontend switch.

The ready build was copied separately, old immutable static chunks retained, and `.next` swapped with an error trap retaining the previous artifact. Only PM2 `youssef-frontend` reloaded; it remains online in the original cwd/port. The old build was moved outside the checkout to `/var/www/youssefyouyou-releases/phase3-before-1db660d.next`; the owner-only previous-build pointer records it. Origin and public `/projects` passed, followed by 36 live localized browser routes, six live axe scans, all asset hashes and actual durable inquiry/admin checks. Runtime fixture mode is unset. See `release-evidence.json` and the final report for the incident, verification and remaining limits.
