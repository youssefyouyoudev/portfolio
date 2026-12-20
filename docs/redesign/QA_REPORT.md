# Renaissance 3D release review
## Production release · 20 December 2026 at 22:46:22 UTC

[Live homepage](https://www.youssefyouyou.com/) · [Live captures](live/index.html) · [Production measurements](live/lighthouse.json)

Deployed 25e68ca21e89fdda97c3c7216e507adcf640d637, comprising approved f26068b and the localized Télé Nador link, status and historical prototype captions. Inquiry checkpoint 242c2ef is preserved. No redesign or database migration at release.

- Verified the restricted backup and restored MySQL to a separate schema twice, including a refresh before promotion. Row counts matched across all 38 tables. Removed the temporary schema. Retained rollback revision 08c33d1, old dependencies, frontend build, route cache, configuration and storage backups. No production credentials or database contents in Git.
- Built with the locked dependencies and existing production environment in an isolated release directory. Three staging browser tests passed, covering all seven case studies in three languages, ERPlus capture selection and fallback behavior. Checked all six localized Télé Nador list and detail routes.
- Swapped frontend artifacts with previous chunks preserved, restarted only the portfolio PM2 process and rebuilt the Laravel route cache. Environment and cached configuration checksums matched. PM2 stayed online without unstable restarts. Nginx, PHP-FPM and the existing inquiry worker remained active. No new Laravel errors or failed jobs. Next emitted a metadataBase warning. All sitemap checks below passed.
- All 148 public sitemap URLs returned 200 with H1, title, description, HTTPS canonical, HTTPS OG image and JSON-LD. Robots, sitemap and OG image responded. The admin pipeline was noindex. The apex redirected to www.
- Chromium with software WebGL at 1440 × 940 and 390 × 844 verified pointer and emulated touch, both themes, gallery changes, context loss, reduced motion, disabled WebGL, English, French and Arabic RTL. Verified the public newsroom link and historical December captures in all three languages. Physical devices and field performance remain unverified.
- Production API preflight accepted the origin, method and idempotency header. Unauthenticated CRM access returned 401. The Filament guest redirect used an HTTP login URL with HSTS and an HTTP 308 upgrade to HTTPS, ending at the secure login page. No administrator sign-in. The mobile automation form blocked missing consent. Chromium intercepted its valid submission before network delivery, verified the API URL, EUR, service and replay header, then simulated 503 and checked retained input. Inquiry counts stayed unchanged. No live CRM write, email test or mail configuration change.

### Live Lighthouse 13.8.0

Cold Playwright Chromium 159 processes against the public host. Default mobile simulation and desktop preset. Homepage mobile median 93. These are lab samples. Earlier local measurements follow separately.

| Path | Profile | Performance | Accessibility | SEO | LCP s | TBT ms |
|---|---|---:|---:|---:|---:|---:|
| / | mobile | 90 | 100 | 100 | 2.42 | 335 |
| / | mobile | 97 | 100 | 100 | 1.74 | 190 |
| / | mobile | 93 | 100 | 100 | 2.37 | 240 |
| / | desktop | 99 | 100 | 100 | 0.71 | 35 |
| /projects | mobile | 96 | 100 | 100 | 2.38 | 141 |
| /start-project | mobile | 95 | 100 | 100 | 1.13 | 270 |

## Earlier local review


## Visual candidate after the inquiry checkpoint

Open [the visual review](review/index.html) or play [the Chromium recording](review/interaction.mp4). The 30 browser captures include the resting and live scenes in both themes at 1440 × 940 and 390 × 844. Full-length captures force below-fold sections to render for the screenshot. The viewport captures and recording use the ordinary page.

- Compared both supplied compositions side by side with the browser results. The hero preserves the Moroccan arch, water, stone shelf, fine orbit and serif headline. The traced owner mark has five separately shaped extrusions. Mirrored triangle winding, bevel shading, depth and theme-specific environment rotation were adjusted. The real dashboard retains ERPlus branding and colors. The Atlas closing scene is an original illustration.
- Playwright Chromium 159 with software WebGL rendered the live mesh. Moving the pointer changed 57,923 of 181,306 pixels in two canvas captures using a difference greater than eight in the red channel. Emulated touch changed the render at 390 px. Forced context loss and switching to reduced motion restored the still to full opacity. These checks verify input response, not phone frame rates.
- The refreshed desktop uses scroll-linked camera, orbit and laptop movement. Phone rendering keeps the responsive mesh, camera motion and screen changes with fewer secondary animations. The model remains deferred until interaction. Both fallback frames were captured from the mesh. No portrait in the hero.
- Build, TypeScript, ESLint and 31 selected Playwright regressions passed. These include keyboard, accessibility scans, gallery selection, localization and client inquiry compatibility. No backend change or repeat of the Laravel tests.
- Checked English, French and Arabic RTL in Chromium, including real image loads at 390 and 1440 px on selected pages. The site-wide 390 px structural check uses the HTML, CSS and fonts with scripts and images disabled. Eight articles initially overflowed. Setting the grid item's minimum width to zero kept the long lines in their code scroller.
- After the fix all 148 paths returned 200, fit the layout viewport and included a title, heading, canonical link and Open Graph image. Physical devices and individual CMS variations remain unverified.

### Homepage performance on the review build

Lighthouse 13.8.0, three fresh Playwright Chromium 159 processes per profile using the settings below. Medians are computed independently.

| Profile | Runs | Performance | LCP (s) | Blocking time (ms) |
|---|---|---:|---:|---:|
| mobile | 94, 98, 98 | 98 | 1.75 | 170 |
| desktop | 95, 100, 99 | 99 | 0.64 | 78 |

All six runs scored 100 in accessibility and SEO with zero layout shift. The earlier batch before the isolated article fix scored 92, 89, 95 mobile and 100, 100, 82 desktop. Both sets are retained in lighthouse.json. Cold startup varies, particularly the unattributed graphics work and framework bootstrap. The review is local only.

## Acceptance register
| # | Requirement | Status | Evidence or limitation |
|---|---|---|---|
|1|Redesigned frontend|PASS|Shared Frame, commercial templates, editorial routes and homepage compiled.|
|2|Interactive ribbon|PASS|Five SVG paths, bent and beveled meshes, environmental reflections and on-demand camera. Pointer changed rendered pixels in Chromium. Forced context loss restored the still.|
|3|Evening environment|PASS|Dark Chromium capture.|
|4|Daylight environment|PASS|Independent light plate, shadows and lighting.|
|5|Mobile layout|PASS|Chromium viewport checks. Physical phones NOT VERIFIED.|
|6|Brand assets|PASS|Traced SVGs, live wordmark variants, application icons and WebP rest pose.|
|7|Portrait|PASS|Original PNG in About and founder only, framed by CSS.|
|8|Project showcases|PASS|Approved ERPlus screenshots in a CSS perspective laptop. Feature selection checked. Other projects use approved catalog images.|
|9|Engineering Lab|PASS|Six local transitions, reset and no POST requests in browser test.|
|10|Every public page|NOT VERIFIED|Templates covered. Individual visual inspection of every dynamic URL and CMS variant remains open.|
|11|English, French, Arabic|PASS|Localized home, inquiry and case samples, Arabic RTL and alternate navigation checked.|
|12|Accessible interaction|NOT VERIFIED|Keyboard, axe and Lighthouse evidence below. Full manual WCAG 2.2 AA and assistive technology review pending.|
|13|Inquiry and CRM|PASS locally|Mobile submission, Laravel persistence, read-only Filament access, CRM edits and SMTP delivery verified together. See the Filament follow-up.|
|14|SEO architecture|PASS|All 200 generated public HTML files outside admin and internal error pages included H1, title, description, absolute HTTPS canonical and OG image, and JSON-LD. Sample alternates, robots directives and redirects tested. Next emitted a metadataBase warning. No localhost OG URLs in that scan.|
|15|Homepage performance target|PASS by median|See review build results above. Field INP unverified.|
|16|Build, lint and tests|PASS|Production build, lint and 31 selected browser tests. The entire historical suite was not run.|
|17|Screenshots|PASS|See screenshots directory.|
|18|Asset inventory|PASS|ASSET_INVENTORY.md|
|19|Deployment and rollback|PASS|RELEASE.md. No merge or deployment.|
|20|Continuation checkpoint|PASS|REDESIGN_CHECKPOINT.md|

## Checks
Run in frontend with COMMERCIAL_CATALOG_SOURCE=reviewed and NEXT_PUBLIC_API_URL=http://127.0.0.1:3199 for build and server. Use PLAYWRIGHT_BASE_URL=http://127.0.0.1:3144 and PLAYWRIGHT_SCREENSHOT_DIR=../tmp/rc-screens for tests. Use --reporter=list to avoid overwriting earlier release evidence.

- PASS npm run build including TypeScript, 208 static generation tasks. PASS npm run lint. The TypeScript require rule is scoped out for CommonJS asset scripts only.
- Browser samples at 360, 390, 430, 768, 1024, 1440 and 1920 pixels included both themes and all three languages across the sample. Additional 320 px footer regression corrected. Inspection of the selected work, inquiry and About informed layout adjustments. Full-length captures force below-fold content to render for capture.
- Decorative 3D starts on hero interaction or scroll. The hero environment is pre-rendered scenery and the model is live WebGL. SSR copy, still, buttons and links remain usable without WebGL. No animation frame rate guarantee on physical devices.

- PASS 27 Playwright tests in consultancy, phase-4, phase-6, phase-6-1 and renaissance specs. Four additional phase-3 tests passed with the filter "all seven|reduced motion|case studies, library|case-study modal". Coverage includes all seven localized project galleries, modal focus restoration, axe, consent, private admin fixtures, alternate routes, no-JS rendering, inquiry retries and demo isolation.
- PASS all 148 unique paths from local sitemap.xml returned 200 without redirects. robots.txt and opengraph-image returned 200. This verifies preview availability only.
- Fixed observed regressions in narrow footer wrapping, light theme fallback transparency, hero entrance contrast and duplicate inquiry copy. The form now appears ahead of contact links on narrow screens.
- At 390 px, the new automation inquiry test checked that missing privacy acknowledgement blocked submission. A mocked 503 followed by 201 preserved the full payload and idempotency key, including the brief, tools, service, EUR market and attribution.
- The earlier frontend suite used an offline API and fixtures. The subsequent local integration check below used Laravel and a dedicated test database.

- Optimized inquiry pages now pre-render in all three languages, with service slugs selected on the server. Legacy service query values use the client-side allowlist after hydration, like the existing package selector. The no-script email option remains. Home links no longer prefetch the homepage artwork on other routes.
- Reviewed 1440 px light and 390 px dark screenshots against the checked-in references. Mean absolute RGB differences were 1.69 and 3.21 on a 255-point scale, including WebP compression. Pointer movement changed the 1440 px WebGL canvas and forced context loss returned the still to full opacity.

## Filament inquiry follow-up

**PASS locally.** Filament administrators can browse `/admin/inquiries` and open `/admin/inquiries/{record}`. The read-only resource uses the same ContactMessage records as the frontend CRM. The Open CRM pipeline link uses the configured frontend origin and the existing `/admin/leads` destination. The CRM retains its own sign-in, edits, follow-ups and notification retries.

### Integrated browser run

1. Ran the reviewed Next.js build on loopback port 3144, Laravel on 3199 and an SMTP sink on 10258. Used a newly migrated SQLite file, temporary key and synthetic administrator. Playwright allowed only the local web origins.
2. Submitted the automation form at 390 × 864 with EUR and localqa attribution. No lead appeared before consent. The API returned 201 and the success screen appeared. An identical replay returned 201 and a changed brief with the same key returned 409. One record and one mail job existed.
3. Ran the database queue worker. The sink captured one owner alert and one requester confirmation for YY-000001. Verified recipients, Reply-To and both HTML and plain text. Only the owner received the brief and CRM link. The requester received the privacy link and inline PNG.
4. Opened the protected inquiry list as a guest. Filament redirected to login and returned the administrator to the list after sign-in. Opened YY-000001 and verified the brief and notification history.
5. Verified the resource's CRM link and used its destination after frontend admin login. Changed New to Qualified, saved a private note and activity, and received HTTP 200. Reloaded the Filament detail and verified all three changes. Independent SQLite checks confirmed the saved values. Four activity rows, two captured messages and zero pending or failed jobs remained.

### Regression tests

- PASS Laravel Pest suite, 47 tests and 353 assertions on in-memory SQLite. New tests cover guest and non-admin restrictions, escaped content, hidden replay hash, disabled mutations, unchanged database and queue on view, search, status filtering and soft deletion.
- PASS Laravel Pint on the resource, pages and new feature tests.
- PASS all 31 selected Playwright regressions listed above against the existing local production build.
- External inbox delivery and production infrastructure were outside scope. No migration, dependency or frontend change was required.

## Earlier Laravel inquiry verification · 16 December 2026

**The mobile inquiry, CRM and local SMTP delivery passed. Filament sign-in passed. The inquiry resource was missing in that revision and has since been verified above.**

Playwright Chromium 159 opened the production frontend on 127.0.0.1:3144. Laravel ran on 127.0.0.1:3199 with a temporary app key, a migrated SQLite database copied into a separate file for each scenario, a synthetic administrator, database queue and local SMTP listener on 127.0.0.1:10258. The browser allowed only these local web origins. No API mocks or mail fakes were used in the two end-to-end scenarios. The SMTP sink captured messages for example.test recipients and did not relay them.

| Check | Result | Evidence |
|---|---|---|
| Mobile submission | PASS | At 390 × 864, completed all three steps at `/start-project/automation?market=EUR&utm_source=localqa`. No lead before consent. After consent, POST `/api/contact` returned 201 and the success state appeared. |
| Persistence and replay | PASS | Identical replay returned 201. Changed brief under the same key returned 409. SQLite held one new lead and one mail job. Verified message, email, Automation, tools, EUR, source, consent timestamp and both hashes. IP and user agent were empty. |
| CRM administration | PASS | Signed in through the frontend admin form, opened `/admin/leads`, selected the lead and saved a private note, activity and status change. PATCH returned 200. Reload and independent SQLite inspection confirmed the note and qualified status. Activity history attributed the change from new to qualified to the test admin. |
| Filament access | PASS | The backend `/admin` redirected the guest to login. Administrator credentials opened the Filament 3.3.60 dashboard. |
| Filament inquiry view | Superseded | Registered panel routes were `/admin`, `/admin/login` and `/admin/logout`. No inquiry list, record view or lead widget was present. The owner email points to the separate frontend CRM. |
| Mail delivery | PASS locally | The Laravel mail worker delivered exactly one owner alert and one requester confirmation for YY-000001. Parsed both HTML and plain text. Verified recipients, Reply-To headers and reference. The alert included the brief and CRM link. The confirmation included the privacy link and inline PNG, with no brief or admin link. Both SMTP acceptance events persisted. No jobs remained pending or failed. |
| Partial delivery recovery | PASS locally | The sink accepted the owner message and returned SMTP 451 for the requester. The lead remained saved. The CRM retry delivered only the missing confirmation. The original queued retry ran after backoff without duplicates. Final totals were one lead, two accepted messages and zero pending or failed jobs. |

The separate Laravel feature suites `ConsultancyInquiryTest.php` and `InquiryMailTest.php` passed 34 tests with 245 assertions on in-memory SQLite. They include localized templates, authorization, validation, dispatch failures and replay coverage.

This check establishes delivery to a local SMTP sink. External inbox placement, production provider configuration and production data were outside scope. No deployment or external mail.

## Earlier Lighthouse 13.8.0 measurements

### Earlier results by route

Lighthouse performance scores from local production builds with the same Chromium 159 binary used in the original review. Each cell represents one navigation unless multiple measurements are listed. Accessibility and SEO scored 100 and CLS was zero in every reported final run.

| Page | Mobile | Desktop | Mobile LCP | Desktop LCP |
|---|---:|---:|---:|---:|
| Homepage | 98 | 99 | 1.76 s | 0.65 s |
| Projects | 97 | 100 | 1.23 s | 0.33 s |
| Start project | 97 median (97, 97, 96) | 100 | 0.93 s median | 0.27 s |

### Mobile inquiry follow-up

PASS for /start-project in Playwright Chromium 159.0.8154.6. Three consecutive fresh processes on the local production build used the default mobile simulation. The desktop check used the desktop preset. Accessibility and SEO scored 100 throughout, with zero layout shift. The homepage and gallery rows retain their earlier measurements.

| Mobile run | Performance | LCP | Total blocking time |
|---|---:|---:|---:|
| 1 | 97 | 947 ms | 190 ms |
| 2 | 97 | 928 ms | 189 ms |
| 3 | 96 | 930 ms | 241 ms |

The previous mobile median was 90 (90, 89, 94) with 422 ms blocking time. The new median is 97 with 190 ms blocking time. See the mobile inquiry optimization entries in lighthouse.json. Installed Chrome results are excluded.

The English inquiry routes now import a dedicated server component shared with the localized routes. The gallery and pricing chunk left the initial request list. Transfer fell from 303,099 bytes in the previous review to 291,569 bytes. An intermediate test with separate React boundaries hid links without JavaScript. Those boundaries were removed. On phones, offscreen contact and footer content can defer layout and paint. The form, navigation, contact links and footer remain server-rendered. The 390 × 864 light capture matched the reference layout, with mean absolute RGB difference 2.44 out of 255 including WebP compression.

### Earlier homepage and gallery review

The earlier pass disabled speculative homepage prefetch from the logo, pre-rendered the three localized inquiry pages, and kept menu and theme interactions from starting WebGL. A live canvas check verified theme switching without WebGL initialization, pointer activation inside the hero, and fallback on context loss. A prior run had a transient Chrome screenshot error and a timeout during theme switching. All 30 selected tests passed together on that build.

### Repeated homepage checks after optimizing the scene

All six consecutive cold homepage navigations exceeded 95. Same Playwright Chromium 159 executable, local production Next server, default mobile simulation and desktop preset as the prior review. Each run launched a fresh headless process. No test-specific rendering, script blocking, reduced motion or throttling changes. Scores below use the median for each metric.

| Profile | Prior performance | Three new runs | Median | Accessibility | SEO | LCP | CLS | Total blocking time |
|---|---:|---|---:|---:|---:|---:|---:|---:|
| Mobile | 72 | 99, 96, 97 | 97 | 100 | 100 | 1.75 s | 0 | 173 ms |
| Desktop | 72 | 100, 100, 100 | 100 | 100 | 100 | 0.65 s | 0 | 26 ms |

The previous single runs recorded 1,663 ms mobile and 781 ms desktop blocking. Chromium traces showed long compositor and GPU work overlapping the first frame. The new version uses precomputed color ramps for the scene edges, contact shadow and studio lighting, a vector orbit and box shadows for the laptop. The default dark homepage fetches daylight scenery only after a theme change. The navbar receives only its navigation labels. Transferred bytes fell from 550,481 to about 509,665 mobile and 795,145 to about 618,220 desktop.

The six runs above preceded the final navigation and inquiry adjustments. Temporary CSS isolation experiments are excluded. See lighthouse.json for the individual scene and final-build measurements. These are local lab results. Public CDN, field INP and physical devices remain NOT VERIFIED.

To reproduce, use the preview variables above with npm run build and npm run start -- -H 127.0.0.1 -p 3144. Set CHROME_PATH to the installed Playwright Chromium binary. For the inquiry check use /start-project in the command below. Run three mobile navigations and one desktop navigation, saving each JSON separately. Add --preset=desktop for the desktop profile.

```sh
lighthouse http://127.0.0.1:3144/ --only-categories=performance,accessibility,seo --chrome-flags="--headless --disable-extensions" --output=json --output-path=./report.json
```

## Homepage mobile performance · 2026-12-20

Production https://www.youssefyouyou.com/ received cd583bb at 23:17:34 UTC. Maintenance only. Three consecutive fresh Playwright Chromium runs with Lighthouse 13.8.0, default simulated mobile throttling and performance, accessibility and SEO categories. [Production measurements](live/home-mobile.json) include every revision tested.

| Revision | Performance | Median | Outcome |
|---|---|---:|---|
| 25e68ca | 90 / 97 / 93 | 93 | Baseline |
| 23ae75f | 91 / 97 / 92 | 92 | Rolled back standalone |
| 3f3b7b3 | 97 / 94 / 91 | 94 | Combined paint and payload changes |
| 07fc3d0 | 93 / 89 / 99 | 93 | Rolled back and reverted response preload |
| cd583bb | 95 / 92 / 95 | 95 | Live |

Final median LCP 2.37 s and total blocking time 238 ms. Accessibility and SEO 100 throughout the final batch, CLS 0. Individual scores varied. These are lab measurements, not field data.

The scenery was the LCP element. Next.js startup blocked the main thread while WebGL already waited for interaction. Inlined the tiny mobile fade, skipped the initial theme transition, trimmed localized gallery data and split below-fold hydration across four React Suspense boundaries. No image quality or font changes.

Staged production build and lint passed. Staging scored 99 / 97 / 99. Reduced-motion captures matched 3f3b7b3 at 390 and 1440 pixels in both themes. All 15 English, French and Arabic gallery selections passed. Staging and production Chromium emulation verified touch activation, dark to light switching and fallback after forced context loss.

Owner checks pending on physical iPhone Safari and midrange Android Chrome. Cold-load on cellular, drag the sculpture, scroll through ERPlus, switch themes, background and resume, then repeat with reduced motion. Check smoothness, heat and memory pressure.

Rollback from the clean release checkout under the deployment lock using the restricted renaissance-f26068b backup's home4-rollback.sh to restore 3f3b7b3. If needed, home2-rollback.sh then restores the original 25e68ca app at documentation revision 750c3e7. Verify the live homepage after each step. Only the frontend process restarts.
