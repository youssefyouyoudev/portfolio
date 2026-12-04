# Performance and accessibility — 4 December 2026

Lighthouse 13.7.0, six local Next.js production-build routes, three sequential default-mobile runs per route, fresh browser per run, loopback isolated API, no concurrent browser suite. `performance-results.json` retains every final-series run and medians. `performance-before-library-fix.json` retains the earlier series, including the 2.77-second library median which prompted a real fix. Raw reports remain in ignored `private/lighthouse/`.

| Route | Performance median | A11y / best practices / SEO | LCP median | CLS | TBT median |
|---|---:|---|---:|---:|---:|
| `/` | 99 | 100 / 100 / 100 | 1.94 s | 0 | 102 ms |
| `/projects` | 99 | 100 / 100 / 100 | 1.94 s | 0 | 105 ms |
| `/projects/erplus` | 98 | 100 / 100 / 100 | 2.01 s | 0 | 127 ms |
| `/services/business-website-development` | 99 | 100 / 100 / 100 | 1.08 s | 0 | 95 ms |
| `/pricing` | 100 | 100 / 100 / 100 | 1.23 s | 0 | 71 ms |
| `/free-website-audit` | 100 | 100 / 100 / 100 | 1.08 s | 0 | 62 ms |

All six local median targets pass. The homepage's first final-series run was 3.12 seconds LCP; later runs were 1.94/1.93 seconds. Server/image-cache warmup and local scheduling affect these numbers. The full distribution is retained, and a passing median does not mean every cold request meets 2.5 seconds. These are not Phase 3 production-CDN measurements, geographic network guarantees or field Core Web Vitals. Field INP is unmeasured. The previous public Phase 2 single run remains 92/100/100/100, LCP 2.91 seconds; it is not replaced by the faster local result.

The first visible library image is now eager/high priority with sizes matching its actual rendered width; remaining gallery/card images load lazily with stable dimensions. The approved hero's 750 px delivered WebP changed from 42,984 to 21,996 bytes by using the existing quality-75 delivery option. Its exact source, identity and crop/layout remain preserved; the delivered image was visually reviewed. New project derivatives total about 1.17 MB across 22 assets, not one initial-page payload.

The browser suite covers 320/390/768/1024/1440/1920 px, EN/FR/AR, light/dark, gallery selection, native-dialog Escape/focus return, mobile-menu focus, validation and inquiry errors. The 768 px pricing overflow was fixed and the full matrix rerun. Axe WCAG A/AA checks pass on tested home themes, inquiry, case library, flagship/Arabic cases, pricing, mobile service and review routes. Reduced-motion preference and a 640 px effective layout viewport corresponding to 200% reflow at 1280 px are tested. Native browser chrome zoom and assistive-technology user testing are not claimed as independently verified. An initial CSS `zoom` experiment was replaced with the correct effective-layout test; it does not reproduce native browser media-query behavior.

Automated scores are supplemental evidence, not WCAG certification. Actual screen-reader journeys, field INP, international mobile networks and post-switch CDN performance remain explicit follow-up checks.

## Post-deployment public measurements

Eighteen sequential live HTTPS Lighthouse runs completed (three per route, same default mobile settings). All six medians meet performance ≥90, accessibility/best practices/SEO ≥95, LCP ≤2.5 seconds and CLS ≤0.1. Full individual runs, including 3.1-second LCP outliers and a performance-89 homepage run, remain in `production-performance-results.json`; medians are not a promise that every request meets the target. No field INP or multi-region field coverage is claimed. The measurement origin is the owner PC against actual Cloudflare production, not the local preview.

| Route | Performance | A11y / best practices / SEO | LCP | CLS | TBT |
|---|---:|---|---:|---:|---:|
| `/` | 96 | 100 / 100 / 100 | 2.39 s | 0 | 97 ms |
| `/projects` | 96 | 100 / 100 / 100 | 2.04 s | 0 | 207 ms |
| `/projects/erplus` | 93 | 100 / 100 / 100 | 2.39 s | 0 | 152 ms |
| `/services/business-website-development` | 99 | 100 / 100 / 100 | 1.03 s | 0 | 125 ms |
| `/pricing` | 96 | 100 / 100 / 100 | 1.16 s | 0 | 172 ms |
| `/free-website-audit` | 98 | 100 / 100 / 100 | 0.98 s | 0 | 160 ms |
