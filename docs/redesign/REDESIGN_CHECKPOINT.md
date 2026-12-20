# Renaissance checkpoint
Baseline 182057e51bc2634d9d6fdded36636f04686cd2ca on clean main. Branch codex/renaissance-3d.
1. Inventoried routes and confirmed Next 16.5, React 19, Three 0.184, Laravel 12 and Filament 3. Local Fontsource packages and environment plates installed. See ROUTES.md. Next implement sculpture. No tests yet.

2. Hero, Sculpture, ribbon, Navbar, ThemeToggle and icons implemented. Playwright Chromium 1440 dark WebGL inspected, smoothed folds and aligned shelf, captured transparent still. Next replace legacy sections.

3. Home, Workstation, Lab, Process, Frame and Atlas SVG added. Existing reviewed gallery and CMS visibility used. Next unify public templates and test.

4. Shared Frame now wraps English articles, locations, authority, roadmap and legacy services. Updated 404, errors, About and inquiry. Next production build succeeded (208 pages, metadataBase warning). Initial lint caught a JSX issue, an effect and CommonJS scripts. Fixed JSX and URL subscription, scoped require rule to CJS. Browser detected 320px footer overflow. Next correct and validate.

5. Fixed footer wrapping, captured WebGL RGBA directly, deferred renderer until pointer, touch or scroll. Locale switch follows hreflang. Added tests/renaissance.spec.ts. Lint exit 0, build completed. Static HTML audit found no localhost OG images. Next run Lighthouse and regression tests at 127.0.0.1:3142.

6. Final frontend build and lint passed. 24 regression tests and 4 case-study checks passed on port 3144, 148 sitemap paths returned 200. Reviewed all requested widths, pointer response and context loss. See QA_REPORT.md for the acceptance register and lighthouse.json for misses. Next prepare release gates.

7. Owner review candidate bf1bbdc. RELEASE.md covers backup, promotion and rollback. No backend or deployment diff. See git diff --name-only 182057e..HEAD for the complete manifest. Preview at http://127.0.0.1:3144 uses reviewed data and loopback only. Rebuild and start with the two QA_REPORT environment overrides if the server exits.

Next action: record a Chrome performance trace of a cold homepage navigation and first interaction on representative mobile hardware. Investigate the unattributed blocking task, repeat Lighthouse and verify inquiry delivery in an isolated staging CRM and mail sink. Complete manual accessibility, physical device and remaining CMS visual checks before approval. Do not merge or deploy without owner approval.

8. Local performance follow-up. Supersedes the phase 7 profiling action. Final Chromium homepage 98 mobile and 99 desktop, projects 97 and 100. Chrome 158 homepage 99 and 100. Build, lint and 30 selected tests passed. Verified live pointer response, context loss and theme change in Chromium. Precomputed lighting textures, vector orbit, scoped renderer startup, lighter navigation props, no logo prefetch and pre-rendered EN/FR/AR inquiry forms. Legacy query selection now happens during hydration. See QA_REPORT.md, lighthouse.json and ASSET_INVENTORY.md. No deployment.

Next action: compare cold mobile inquiry bootstrap traces on target hardware. Chromium 159 mobile inquiry median 90 vs installed Chrome 158 score 99. Staging mail and CRM, device and manual accessibility checks remain open. Local preview at http://127.0.0.1:3144 only.

9. Mobile inquiry follow-up supersedes the earlier local inquiry result. The dedicated inquiry component removes unrelated gallery and pricing code from the English form route. Playwright Chromium 159 cold mobile scores were 97, 97 and 96 with median blocking time of 190 ms. Desktop scored 100. Build, lint and 31 selected tests passed, including no-script access and a mocked 503 to 201 retry at 390 px. See QA_REPORT.md and lighthouse.json. Staging CRM persistence and mail, physical device and manual accessibility checks remain open. Local preview only. No deployment.

10. Verified the inquiry flow against isolated Laravel SQLite and loopback SMTP. Both normal delivery and a temporary requester failure followed by manual and scheduled retries produced a single lead and two messages per scenario. CRM updates persisted. Filament admin sign-in passed, but the panel has no inquiry resource. The owner link opens the separate frontend CRM. Laravel inquiry and mail suites passed 34 tests with 245 assertions. Temporary backend and sink stopped. See QA_REPORT.md. No deployment or external email.

11. Read-only Filament inquiry list and detail verified against the frontend CRM and loopback SMTP. Supersedes the missing resource in step 10. All 47 Laravel tests and 31 selected browser tests passed. See QA_REPORT.md for the integrated flow. No deployment.

12. Visual review candidate after 242c2ef. Revised the original ribbon mesh, camera, lighting, touch and fallback frames. Refined ERPlus and project layouts, founder framing, transitions and interior mastheads. Fixed article width. See review/index.html, review/interaction.mp4 and QA_REPORT.md for the visual comparison, all 148 route checks, 31 browser regressions and current Lighthouse runs. Local only. No backend changes or deployment.

13. Production live on www.youssefyouyou.com from 25e68ca at 2026-12-20 22:46:22 UTC. Approved f26068b and inquiry checkpoint 242c2ef retained. Rollback 08c33d1. See QA_REPORT.md and live/ for production checks. No customer submissions or external test email.

14. Maintenance mode · 2026-12-20 23:17:34 UTC. Production online at https://www.youssefyouyou.com/ on app cd583bb. Homepage mobile Lighthouse 95 / 92 / 95, median 95 versus baseline 93. Accessibility and SEO 100, CLS 0. Approved design and inquiry checkpoint unchanged. See QA_REPORT.md for rollback and pending physical phone checks and live/home-mobile.json for results. Feature work closed.
