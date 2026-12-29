# Production release · Commercial Closure 2027

**DEPLOYED AND VERIFIED** · 28–29 December 2026 UTC

[Live website](https://www.youssefyouyou.com/) · [Application commit](https://github.com/youssefyouyoudev/portfolio/commit/2c5397105f1e8a433401cf78c9b5d16829ea7f8e) · [GitHub main](https://github.com/youssefyouyoudev/portfolio/tree/main) · [Evidence and owner decisions](MASTER-CHECKPOINT.md)

The deployed Next.js build is `zDJVjk7mjMOLFUy_B68sP`. The final documentation-only commit is identifiable using `git log -1 --format=%H -- docs/commercial-closure/PRODUCTION-RELEASE.md`. The source and public build have separate identifiers. A report cannot reliably embed the hash of its own commit. The branch for the application is `codex/commercial-closure-2027`.

## What changed

1. **Initial state.** Local main, the GitHub main ref and production all resolved to 9bc3e97. The previous application release was d41deda, build FsLLKMib8w6NFBCdsXp0p. The three locales, package prices, ERPlus application screens, Talib evidence, public route structure and existing Laravel deployment were retained.
2. **Staging.** The existing Git bundle workflow verified the base, transferred the scoped commits and assembled a private release outside the served root. Composer installation, PHP 8.3 platform checks, production dependency audits, npm install, lint, type checking and production build passed. The first dependency gate stopped on Ubuntu-only advisory results. Only patched dependencies were promoted. The temporary server bound to 127.0.0.1 and was reached over an SSH tunnel.
3. **Application rollout.** A second transactional database snapshot preceded the additive consent migration, which ran as batch 4. The Filament routes were recached. The earlier reviewed project seed matched the deployed eight-case catalog. The publication transaction updated only RiFiTV and RiFiMedia commercial locales and gallery arrays. Each rollback checks for later edits before undoing anything. The existing worker, PHP-FPM and PM2 application were checked. No blanket database restore, credential change, public analytics activation, price change, email campaign or payment took place.
4. **Follow-up corrections.** 7ad1e44 removed shared navbar prefetch races under WebKit. 161dcec corrected dynamic Filament module URLs behind TLS termination. e6696bf retained the earlier form contract for disabled attribution. 8f7f144 stopped remote avatar and font loading in the panel. 2c53971 put the assistant into the guide actions to avoid obscuring narrow paragraphs. All updates were fast-forwards. The final Next build read the deployed CMS.
5. **Operational boundaries.** The edge beacon was switched off only for the portfolio zone. Live Google Analytics and optional CRM campaign linkage are disabled. Consent controls were tested with optional measurement enabled in isolation. See [privacy](PRIVACY-CONSENT.md). Restrictive CSP remains report-only. See [header ownership and observations](SECURITY-HEADERS-CSP.md). No mail or DNS records were edited. Temporary stage settings copies were removed after comparison with the live file. The private listener and local tunnel were closed.

## Evidence

- [Laravel](evidence/laravel-panel.txt) passed 69 tests and 579 assertions, including administrator authorization, consent transitions, withdrawal, upload safety, retries, legacy forms, filters and cohorts. These used an in-memory database. [Filament production](evidence/filament-smoke.json) verified a real authenticated sign-in and logout, private editor opening and the period comparison without saving a draft or milestone. Dashboard inquiry totals matched independent read-only database counts for both periods. No private lead records were exported.
- [43 public probes](evidence/release-check.json) validate build identity, header multiplicity, anonymous admin routing, session flags, reference CORS, project copies, cover metadata and redirects. [Production crawl](production.json) covers 181 sitemap documents and 38 additional linked paths. The [search report](INDEXING-REPORT.md) distinguishes Google observations from our crawl and IndexNow.
- [Browser report](CROSS-BROWSER-REPORT.md) includes the responsive matrix, localized controls, keyboard checks, JavaScript-disabled coverage and changes made after live inspection. [Independent commercial gaps](FINAL-SCORECARD.md) remain separate from engineering acceptance.

## Rollback runbook

The local rollback branch is `codex/rollback-closure-9bc3e97`. The Ubuntu checkpoint is `/home/youssef/.portfolio-backups/closure-9bc3e97`. It contains private bundles, a checked SQL dump, the build archive and original settings and storage archive. The deployment scripts verify the expected source or application diff and build before swapping trees. The initial build was extracted in isolation. A production data restore was neither needed nor rehearsed on live data.

For an approved rollback, connect to the portfolio server, verify the clean tree, hashes and services, then run **only the next applicable script** under the release lock. Each stage must be assessed before going further. Record the unmodified current main ref for a later forward fix. These scripts intentionally detach the running checkout and never force-push a branch.

```bash
cd /var/www/youssefyouyou.com
b=/home/youssef/.portfolio-backups/closure-9bc3e97
git status --short --branch
git rev-parse HEAD
cat frontend/.next/BUILD_ID
sha256sum -c "$b/environment.sha256"
sha256sum -c "$b/db-current.sha256"
(cd "$b" && sha256sum -c archive.sha256)
```

| Current application | Next script in the private checkpoint | Expected predecessor |
|---|---|---|
| 2c53971 | closure-reading-rollback.sh | 8f7f144, frontend _wonDy_JkvsWzpzrm0GOg |
| 8f7f144 | rollback-panel.sh | e6696bf, former remote panel assets |
| e6696bf | rollback-admin.sh | 7ad1e44, previous URL and request handling |
| 7ad1e44 | closure-nav-rollback.sh | 3fe0f8f, frontend JJXMDv5aSeo2plu_810ix |
| 3fe0f8f | closure-rollback.sh | 9bc3e97, frontend FsLLKMib8w6NFBCdsXp0p |

Example for the current release only, after the prerequisite checks, run `bash "$b/closure-reading-rollback.sh"`. Stop if source, hash, catalog or build checks fail. Do not roll back past privacy or security corrections without assessing their consequences. A full code rollback retains the additive schema. Never replace the current CRM database, new uploads or consent files with historical snapshots. Preserve withdrawal decisions. Reconfirm route caches, administrator access, the catalog, settings hashes, PM2 and systemd service health, and repeat public probes with the applicable build. Resume through a reviewed forward fix from GitHub.

## Final public Lighthouse measurements

29 December 2026, 07:59–08:01 UTC. Lighthouse 13.9.1 ran in headless Chrome against the [canonical homepage](https://www.youssefyouyou.com/). All three runs of each preset are retained in the [measurement summary](evidence/lighthouse-production.json). The standard mobile and desktop presets are simulated lab measurements. They do not establish field INP, real-user speed or physical phone behavior.

| Preset | Run | Performance | Accessibility | Best Practices | SEO | LCP seconds | CLS | TBT ms |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Mobile | 1 | 100 | 100 | 96 | 100 | 1.527 | 0 | 66 |
| Mobile | 2 | 99 | 100 | 96 | 100 | 2.073 | 0 | 66.5 |
| Mobile | 3 | 100 | 100 | 96 | 100 | 1.534 | 0 | 65.5 |
| Desktop | 1 | 100 | 100 | 96 | 100 | 0.658 | 0 | 13 |
| Desktop | 2 | 100 | 100 | 96 | 100 | 0.432 | 0 | 9 |
| Desktop | 3 | 100 | 100 | 96 | 100 | 0.531 | 0 | 12 |

Both performance medians were **100**. Median mobile LCP was 1.534 s and desktop LCP was 0.531 s. All six runs met the LCP and CLS targets. Earlier results are available for [initial staging](evidence/lighthouse-stage.json), [first production release](evidence/lighthouse-before-navigation.json) and [navigation correction](evidence/lighthouse-after-navigation.json). Loopback access to the reference feed was restricted by the production CORS allowlist. Public feed access was independently checked.

**Best Practices target missed by four points.** The sole scored [failing audit](evidence/lighthouse-issues.json) was Chrome inspector issues, classified as Content Security Policy in all six runs. CSP is report-only. Independent browser captures found 23 inline script reports during the monitored public navigation, and the signed-in panel also uses evaluated code. Retain observation and test a framework-compatible migration separately before tightening the script policy. Neither an enforcement claim nor a 100 Best Practices score is warranted.

**Final acceptance.** [Production browser suite](evidence/published.txt) passed 135 of 135, 45 per engine. [The owner checklist](OWNER-ACTIONS.md) records the legal, transfer, device and activation dependencies. Google recrawl, independent search visibility, field metrics, customer references and actual business results are outstanding. The release did not create evidence of any of those outcomes.
