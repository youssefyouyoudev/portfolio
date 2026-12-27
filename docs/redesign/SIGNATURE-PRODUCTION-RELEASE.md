# Renaissance Signature — production acceptance

Accepted design baseline: `af189b1`. Final application revision: `3cb99077ac478538e376555132d9d8707757527d`. This release adds bounded metadata, endpoint verification and desktop layout-stability fixes to the accepted visual implementation. No redesign, dependency addition, backend migration or mail/payment change.

## Acceptance evidence

- Reviewed the implementation report and the 18 language/theme/viewport previews in a contact sheet, with the larger desktop, French light and Arabic mobile captures inspected separately. The established founder photo, ribbon/logo and genuine project captures are preserved.
- Entire public sitemap: **148 URLs × two themes × three widths = 888 checks**, all passing. Includes English, French and Arabic paths; **198 Arabic checks, zero RTL failures**. Verified responses, H1, canonical, theme application, overflow and absence of local social-image origins. These automated checks are not a manual inspection of every scroll position on every page.
- Final local build/TypeScript: 208 generated pages, no metadataBase warning. ESLint passed. Final isolated production build and lint passed with the established production environment.
- Final functional suite: **8/8 locally, 8/8 isolated production candidate, 8/8 public production**. Includes exact social PNG endpoint/dimensions, Lab isolation, real approved gallery selection, reduced motion/no WebGL, locale alternatives, scene loading/theme changes, localized inquiry payloads and retry identity. All form POSTs were intercepted; no fake production inquiries or emails were created.
- Touch-emulated pointer activation starts 3D; low-memory, low-CPU, save-data and reduced-motion contexts retain the still image without GPU activation. Existing context-loss fallback and render cleanup remain in place. These are Chromium emulations, not physical-phone tests.
- Previous six mobile language/theme axe scans had zero WCAG A/AA violations. Final Lighthouse results are recorded separately below. Firefox and WebKit executables are unavailable; their testing and physical Safari/Android checks remain pending.

## Metadata correction and regression handling

The original generated Open Graph file sat outside the localized root layouts. Moving it into the English group removed the warning but generated a suffixed image URL. The first live smoke test caught `/opengraph-image` returning 404. The prior release was restored immediately; its image returned 200 and environment checksums matched. That candidate is **not** the final accepted deployment.

The unchanged ImageResponse implementation is now `components/seo/SocialImage.tsx`, called through a static GET handler at the established **`/opengraph-image`** URL. Canonical absolute social URLs are explicit in shared metadata. A regression test verifies HTTP 200, PNG signature, 1200×630 dimensions and the canonical metadata origin. The final build has no metadataBase warning and the live endpoint passes.

An early desktop audit exposed a footer layout shift of 0.233. Five ordinary-load observer traces were clean, so no universal reproduction or field incidence is claimed. Desktop deferred sections no longer replace estimated heights during traversal; mobile deferred layout remains. The subsequent local desktop batch scored 100/100/100 with CLS 0. All earlier samples remain in the protected local diagnostic folder.

The first public Lab test also saw Cloudflare's injected `/cdn-cgi/rum` POST. The test now excludes this edge telemetry from its application-write count **while still aborting the request**. CRM/form POST interception remains mandatory; no production privacy/Cloudflare setting was changed.

## Rollout and preservation

Prior production source: `ebcd7b5`; prior build: `gWPTBbX-gfaFeYszV5Aqf`. Final production build: **`zu9MMOBveNSx2g1gYUisH`**. Only the existing `youssef-frontend` PM2 process was restarted. The build was created in `/var/www/youssefyouyou-releases/signature-final/frontend`, not copied from the PC. Old immutable chunks were retained during exchange.

Backend source, content data, public/uploaded assets and dependency lockfiles have no diff from the prior production baseline. Both frontend and backend environment checksums match the pre-release values. Existing file modes, incoming records, APP_KEY, database configuration, storage and mail settings were preserved. No seed, migration, queue reset, database restore, credential rotation, DNS change or unrelated service restart occurred.

API profile and Filament login return 200. Inquiry worker, Nginx and Cloudflare Tunnel remain active. The professional-contact renderer passes all three languages without sending mail. Production CRM/quotation transport was preserved, not represented as a new payment or legally binding transaction test.

## Rollback checkpoint

Restricted server folder: `/home/youssef/.portfolio-backups/signature-af189b1/`.

Contains prior source bundle/SHA, prior build ID, frontend build archive, environment checksums, configuration/storage archive, fresh single-transaction SQL dump, archive checksums, candidate/build/install/lint logs and `rollback.sh`. Gzip and Git bundle verification passed; the frontend archive was extracted separately and its build ID matched. The fresh SQL archive was integrity-checked, but a new SQL restore was not performed for this frontend-only release. Previous database restoration exercises are not claimed as a fresh restore of this dump.

Rollback command, after reviewing current changes and taking the existing deployment lock:

```sh
bash /home/youssef/.portfolio-backups/signature-af189b1/rollback.sh
```

It checks for a clean checkout and the matching previous artifact, restores prior source/build, restarts only the portfolio frontend and verifies origin/environment checksums. **Do not restore old SQL or storage over new customer records** for a visual rollback. The first rollback was exercised successfully during this release after the social-image regression.

## Public verification

Final public crawl: **154 checks, zero failures**, including all 148 sitemap URLs, robots, social image, admin entry point and localized/inquiry entry points. Every sitemap page carried the final expected build marker. Actual production screenshots are saved in `production-signature/`; they are public-site captures, not local mockups. Public functional suite passed 8/8.

## Performance and limitations

Full Lighthouse samples and final medians are saved in [production performance evidence](signature-production-performance.json). Lighthouse 13.9.1, default simulated mobile/desktop settings, three fresh runs each on the final live build:

| Production device | Performance samples | Median | Accessibility / best practices / SEO | Median LCP | CLS |
|---|---|---:|---|---|---|
| Mobile | 95 / 97 / 94 | **95** | **100 / 100 / 100** in every run | **2.366 s** | **0** in every run |
| Desktop | 100 / 100 / 100 | **100** | **100 / 100 / 100** in every run | **0.696 s** | **0** in every run |

The production medians meet the 95+/98+ targets, but one mobile run scored 94; a minimum score of 95 on every visit is not established. Production is slower than the localhost result and is not advertised as 99 mobile. Local stable-build batch: mobile **99 / 99 / 92**, median **99**; desktop **100 / 100 / 100**, median **100**. All other categories 100 and CLS 0 in that batch. Every measured sample, including earlier rejected-candidate outliers, is retained in `docs/redesign/private/signature/`.

Final rollout completed **27 December 2026 at 13:42:37 UTC**. The rollback checkpoint retains the original build in the exchanged artifact directory. `main` contains the accepted design and acceptance fixes; the report/evidence follow-up is documentation only and requires no application rebuild or restart.

Lighthouse is lab evidence. Field INP below 200 ms is **unverified**; TBT is not INP. No physical iPhone/Android, Firefox or WebKit execution is claimed. Assistive-technology/manual keyboard coverage does not become comprehensive from automated scans. No all-device performance or production traffic/conversion outcome is promised.
