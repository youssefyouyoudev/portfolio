# Release and rollback

The owner authorized reversible portfolio deployment after successful checks. No new DNS, mail credential, unrelated application or global service change is part of this release.

Baseline checkout: `4e3a8bf26e823ba029d179b3be935ed3dcea945e`; active prior application build `0SuTied9SEViN_8FnVs6O`. Ubuntu checkout `/var/www/youssefyouyou.com`, frontend PM2 process `youssef-frontend`, port 3000; Laravel API through Nginx 8008 / PHP-FPM 8.3. Cloudflare tunnel account listing succeeded. Direct zone/rules API permissions have not been established; no cache/DNS rule change is claimed.

A fresh owner-only backup was completed before rollout, pointed to by `/home/youssef/.portfolio-phase4-backup`. It includes source bundle/SHA, active Next artifact, environment copies, backend storage and a transaction-consistent compressed database dump. Bundle verification and gzip integrity passed. A disposable restore into `/var/www/youssefyouyou-releases/phase4-rollback-rehearsal` matched the previous BUILD_ID and app-path manifest. Production was not restored during rehearsal.

Keep private backup operations inside a `umask 077` subshell. Deploy readable code under `umask 0022`; do not alter restricted environment-file permissions. Build in a separate release directory using the production API and existing private frontend environment. Never overwrite the active `.next` during compilation. Retain old immutable chunks during handover, then swap the prepared artifact and reload only `youssef-frontend`. Preserve the previous artifact and source revision.

The only content write is `portfolio:extend-case-evidence --apply --approved-release`: row-locked append of three reviewed images, only for published/approved records whose gallery IDs still match the baseline. It does not overwrite owner copy, existing captions, project order, visibility or deleted records. Already-appended or owner-modified galleries are skipped. No migration or seed reset is needed.

Rollback: restore the recorded previous Next artifact and source revision, reload only the portfolio process, and run origin/public smoke checks. Do not restore an old database over newly received leads. If content needs reversal, remove only the exact newly added image IDs after checking for subsequent owner edits; retain all other fields. Any database recovery requires a separately reviewed current-data backup.

Final application SHA, build ID, rollout result and public gates will be recorded in `release-evidence.json` after execution. Do not infer deployment completion from this procedure.
