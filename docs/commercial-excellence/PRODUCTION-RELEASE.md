# Commercial release • 27 December 2026

Application d41deda481be7944620ed0cea8b28383c532a718, public IndexNow file 11c79ca, build FsLLKMib8w6NFBCdsXp0p. Branch codex/commercial-excellence-2027. Production promotion at 19:54:37 UTC. The evidence commit only synchronizes documentation.

Preflight verified old source ca76595, environment hashes, Git bundle, archive integrity and extracted old build. The catalog script compared each targeted field against the previous reviewed version and rejected existing pilot records before applying the three changes in a transaction. CMS updates preceded frontend promotion, creating a short interval when the previous frontend could read the new catalog. The isolated candidate used production settings. Git merged by fast-forward. Build, vendor and node_modules were exchanged with the staged copies. PHP-FPM reloaded, the inquiry worker and portfolio frontend restarted. The public IndexNow file required one further frontend restart. No schema migration. API profile and admin login returned 200, worker active, failed queue empty and configuration hashes unchanged. The new production dependency audit passed.

| Live homepage | Performance | Median | Median LCP | Accessibility, best practices, SEO | CLS |
|---|---|---:|---:|---|---:|
| Mobile | 99 / 98 / 98 | 98 | 1.780 s | 100 throughout | 0 |
| Desktop | 100 / 100 / 100 | 100 | 0.680 s | 100 throughout | 0 |

[Six live samples](production/lighthouse.json) · [Local samples](local/lighthouse.json) · [Live crawl](production.json) · [Before](before/en-light1440.webp) · [After](production/en-light1440.webp) · [Arabic mobile](production/ar-dark390.webp)

Chromium was installed. Firefox and WebKit binaries were unavailable. No field INP, physical device or actual customer outcome is inferred.

## Recovery

Retain /home/youssef/.portfolio-backups/commercial-ca76595 and /var/www/youssefyouyou-releases/commercial-ca76595. Check current HEAD, catalog drift, environment hashes and old build ID xM3f_pAGPY9CHM6yS9-YH first. Acquire the existing deployment lock and run bash /home/youssef/.portfolio-backups/commercial-ca76595/rollback.sh only for this release. It detaches prior source, exchanges old artifacts and dependencies, reloads PHP, restarts the worker, reverts reviewed media fields and hides the pilot before restarting the frontend. If owner edits have intervened, reconcile manually before proceeding. Verify all entry points and queue status afterward. Do not overwrite new inquiries with an old SQL dump. This specific production rollback and a fresh SQL restoration were not exercised.
