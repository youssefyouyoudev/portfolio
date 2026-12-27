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

Pending candidate verification and promotion. The final revision, production captures, smoke tests and six live Lighthouse samples will be recorded here after execution.

## Limits

Chromium responsive/touch emulation is lab validation, not physical iPhone/Android testing. Firefox, WebKit and field INP are not verified. TBT is not field INP. Automated accessibility scans are not a comprehensive assistive-technology audit. No real customer inquiry, email or payment is sent by the test suite.
