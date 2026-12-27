# ERPlus Option C — final production release

Owner-approved baseline: `9656de5`, `codex/erplus-product-showcase`. Scope remains the genuine ERPlus product showcase; no laptop hardware, generated dashboard, new WebGL scene, dependency or backend change.

## Final refinements

- Equal-width, three-column mobile module controls with a balanced second row, including Arabic RTL; 44px minimum touch targets.
- Reduced mobile grid gaps and softer, layered browser-frame shadows in both themes.
- Original genuine WebP screenshots served directly, without additional Next.js recompression, cropping or changed aspect ratio. All seven source checksums match the approved baseline. Full-size source links remain available.
- The floating bubble is the AI assistant launcher, not WhatsApp. It clears the viewport while the featured product section is visible, including a 72px safety margin, and returns outside the section. An already-open assistant and all professional contact links retain their behavior.

## Pre-release evidence

`final-local/` contains 24 actual Chromium section screenshots: EN/FR/AR × light/dark × 320/390/768/1440px. No horizontal overflow, no browser exceptions, no launcher over the section, and correct Arabic document direction. Six full-page axe WCAG A/AA scans report zero violations. Automated checks exercise all five controls, uncropped 8:5 screens, selected state, direct source links, launcher return, no-JavaScript rendering, reduced motion, disabled WebGL, localization, social image, and inquiry payload/retry preservation with intercepted writes.

Local optimized build and ESLint pass. Six Lighthouse 13.9.1 runs: mobile **99/99/99**, desktop **100/100/100**, accessibility/best practices/SEO **100** throughout, CLS **0** throughout. Full sample summaries: `final-local/lighthouse.json`. These are local results, not a substitute for post-deployment measurements.

## Rollback and preservation

Pre-release production source: `3cb99077ac478538e376555132d9d8707757527d`; build `zu9MMOBveNSx2g1gYUisH`.

Restricted checkpoint: `/home/youssef/.portfolio-backups/erplus-option-c-final/`. Source bundle verified, gzip archive integrity verified, previous frontend artifact extracted separately and its build ID compared successfully. Configuration/storage and a fresh single-transaction SQL checkpoint are protected there. The SQL archive was integrity-checked; no fresh SQL restoration is claimed. Frontend rollback must preserve incoming database records and uploads.

Rollback, after checking current changes and acquiring the existing deployment lock:

```sh
bash /home/youssef/.portfolio-backups/erplus-option-c-final/rollback.sh
```

The rollback exchanges matching frontend artifacts and restores the previous source revision, restarting only `youssef-frontend`. Environment hashes are checked before and after promotion. Backend, content, public screenshot assets, dependencies and production settings must remain unchanged. No migration, seed, payment, credential or mail operation is part of this release.

## Production acceptance

Application revision: **`8bf29924174c7f59eb095ef6332473521e0c7b2a`**, merged by fast-forward into `main` and pushed to GitHub. The approved baseline is its parent. The same source built on Ubuntu in `/var/www/youssefyouyou-releases/erplus-option-c-final/`, using the unchanged production environment, passed lint/build and **10/10** candidate tests before promotion.

Production promotion: **27 December 2026, 14:30:02 UTC**. Running build: **`xM3f_pAGPY9CHM6yS9-YH`**. Promotion used the existing deployment lock and atomic build exchange, preserving prior static assets for cached clients and rollback. Only the portfolio frontend process was restarted. Source, build marker and unchanged environment checksums were verified afterward. API profile and Filament login return HTTP 200; inquiry worker, Nginx and Cloudflare Tunnel remain active.

Public production verification:

- **10/10 functional tests passed**, including **120 module selections** across 24 configurations. Mobile configurations use Chromium touch emulation; this is not a physical device claim.
- **161 smoke checks passed**, including all **148 sitemap URLs** with the expected production build marker, robots/social image/admin/inquiry entry points, and byte-for-byte verification of all **seven genuine screenshot assets**.
- **24 actual production screenshots**, all locales/themes at 320/390/768/1440px, in [`production/`](production/). All had correct document direction, no horizontal overflow, no JavaScript exceptions and no floating launcher over the featured section.
- **Six production axe scans**, EN/FR/AR × light/dark, found **zero WCAG A/AA violations**. Detailed results: `production/checks.json`.
- Existing contact payloads and retry behavior pass using intercepted fixtures. Real CRM records, quotation records, mail credentials, payments and uploaded assets were not changed. No new email delivery or real payment outcome is claimed.

Local and staging servers/SSH forwarding were stopped after validation. The exchanged old production build remains in the release directory for rollback; the checkpoint and its archives remain protected. This release did not require executing the production rollback, and no fresh database restore was performed.

### Live Lighthouse results

Lighthouse **13.9.1**, default simulated mobile preset and desktop preset, three fresh homepage runs each, on the final public build. All individual timestamps and metrics: [`production/lighthouse.json`](production/lighthouse.json). Full raw reports remain in ignored local evidence storage.

| Preset | Performance samples | Median | Accessibility / best practices / SEO | Median LCP | CLS |
|---|---|---:|---|---|---|
| Mobile | 99 / 94 / 95 | **95** | **100 / 100 / 100** in all runs | **1.801 s** | **0** in all runs |
| Desktop | 100 / 100 / 99 | **100** | **100 / 100 / 100** in all runs | **0.699 s** | **0** in all runs |

All requested median/category/layout-shift targets are met. One mobile sample scored 94, and is retained rather than discarded; a minimum performance of 95 for every run or visit is not established. Median lab TBT is 190.5ms mobile and 11ms desktop; this does not establish field INP. No performance score is substituted for another checker or real-user result.

Production screenshot examples: [English desktop, light](production/en-light-1440.webp), [English desktop, dark](production/en-dark-1440.webp), [French mobile](production/fr-light-320.webp), [Arabic RTL mobile](production/ar-dark-390.webp). These are captures of the actual public site, not local previews.

The final documentation/evidence follow-up changes no application code and requires no rebuild or restart. The deployed application remains the verified `8bf2992` artifact.

## Limits

Chromium responsive/touch emulation is lab validation, not physical iPhone/Android testing. Firefox, WebKit and field INP are not verified. TBT is not field INP. Automated accessibility scans are not a comprehensive assistive-technology audit. No real customer inquiry, email or payment is sent by the test suite.
