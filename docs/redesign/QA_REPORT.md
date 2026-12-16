# Renaissance 3D release review
Local Windows production build, Chromium via Playwright, 16 December 2026. This is an owner review candidate. Scores and tests describe the isolated configuration, not the production host.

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
|13|Inquiry and CRM|NOT VERIFIED|Client payload, privacy acknowledgement, server failure recovery and admin fixture exercised. Real persistence, Filament and email delivery intentionally untested.|
|14|SEO architecture|PASS|All 197 generated public HTML files outside admin and internal error pages included H1, title, description, absolute HTTPS canonical and OG image, and JSON-LD. Sample alternates, robots directives and redirects tested. Next emitted a metadataBase warning. No localhost OG URLs in that scan.|
|15|Performance target|FAIL|See measurements below. Field INP NOT VERIFIED.|
|16|Build, lint and tests|PASS|Production build, lint and 28 selected browser tests. The entire historical suite was not run.|
|17|Screenshots|PASS|See screenshots directory.|
|18|Asset inventory|PASS|ASSET_INVENTORY.md|
|19|Deployment and rollback|PASS|RELEASE.md. No merge or deployment.|
|20|Continuation checkpoint|PASS|REDESIGN_CHECKPOINT.md|

## Checks
Run in frontend with COMMERCIAL_CATALOG_SOURCE=reviewed and NEXT_PUBLIC_API_URL=http://127.0.0.1:3199 for build and server. Use PLAYWRIGHT_BASE_URL=http://127.0.0.1:3144 and PLAYWRIGHT_SCREENSHOT_DIR=../tmp/rc-screens for tests. Use --reporter=list to avoid overwriting earlier release evidence.

- PASS npm run build including TypeScript, 208 static generation tasks. PASS npm run lint. The TypeScript require rule is scoped out for CommonJS asset scripts only.
- Browser samples at 360, 390, 430, 768, 1024, 1440 and 1920 pixels included both themes and all three languages across the sample. Additional 320 px footer regression corrected. Inspection of the selected work, inquiry and About informed layout adjustments. Full-length captures force below-fold content to render for capture.
- Purely decorative 3D starts on user interaction. The hero environment is pre-rendered scenery and the model is live WebGL. SSR copy, still, buttons and links remain usable without WebGL. No animation frame rate guarantee on physical devices.

- PASS 24 Playwright tests in consultancy, phase-4, phase-6, phase-6-1 and renaissance specs. Four additional phase-3 tests passed with the filter "all seven|reduced motion|case studies, library|case-study modal". Coverage includes all seven localized project galleries, modal focus restoration, axe, consent, private admin fixtures, alternate routes, no-JS rendering, inquiry retries and demo isolation.
- PASS all 148 unique paths from local sitemap.xml returned 200 without redirects. robots.txt and opengraph-image returned 200. This verifies preview availability only.
- Fixed observed regressions in narrow footer wrapping, light theme fallback transparency, hero entrance contrast and duplicate inquiry copy. The form now appears ahead of contact links on narrow screens.
- No live inquiries, database changes or real email sends. The reviewed preview API is intentionally offline. Authentication, live data and real email delivery remain owner-approved staging checks.

## Lighthouse 13.8.0
One local navigation per listed profile with default mobile or desktop preset. The unchanged projects route was measured before the final homepage animation and inquiry changes. Local CPU load and the unavailable API affect timings. Raw numeric summary in lighthouse.json.

Path | Profile | Performance | Accessibility | SEO | LCP s | CLS | Blocking ms
---|---|---:|---:|---:|---:|---:|---:
/projects | desktop | 100 | 100 | 100 | 0.37 | 0.000 | 26
/ | desktop | 72 | 100 | 100 | 0.66 | 0.000 | 781
/ | mobile | 72 | 100 | 100 | 1.78 | 0.000 | 1663
/start-project | mobile | 89 | 100 | 100 | 0.63 | 0.000 | 451

PASS LCP and CLS in these runs. FAIL 95 performance on home and inquiry. Mobile home improved from 3.1 s LCP before font and scene preloads. Scores varied across runs. Lighthouse reported a large unattributed main-thread task in both homepage profiles. Capture a browser performance trace on target hardware before attributing it to a specific script. The 3D chunk was not among the large initial requests. INP requires field observations.
