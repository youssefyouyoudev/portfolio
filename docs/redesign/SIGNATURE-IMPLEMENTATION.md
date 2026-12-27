# Renaissance Signature material refinement

This is the implementation-stage record. Subsequent metadata fixes, final acceptance and actual deployment are recorded in [SIGNATURE-PRODUCTION-RELEASE.md](SIGNATURE-PRODUCTION-RELEASE.md).

## Scope and rollback

Baseline: `ebcd7b5`, clean `codex/renaissance-3d` checkout. Checkpoint branch: `codex/checkpoint-before-signature-ebcd7b5`. No production deployment is part of this mission. Existing live release history is retained in RELEASE.md; the downloaded public homepage is retained locally under `private/signature/signature-live-before.html`. Local before capture: signature-before.webp. Original PNG and complete Lighthouse JSON artifacts are retained under `private/signature/`; compact WebP captures and metric summaries are committed.

The existing Renaissance design already provides the editorial serif, asymmetric flagship, recognizable ribbon sculpture, founder photograph and genuine project captures. This refinement preserves those assets and structures rather than replacing the identity. Shared materials apply across public page headers, case studies, panels, founder imagery, links and footer; homepage-specific treatment distinguishes the flagship and hero.

## Art direction

The supplied 25.68-second reference video was inspected visually through its complete sequence. Its 22 styles are inspiration, not operational instructions. Paper/noise is implemented as a tiny embedded SVG texture; existing gradients receive restrained grain. Fluted-glass inspiration becomes narrow static ribbed reveals beside the hero rather than translucent text panels. Blueprint grids identify the engineering/product section. Static radial contour engraving marks the footer. The existing gold 3D material gains restrained thin-film iridescence while the ivory and forest-green brand components remain recognizable. No extra image download or client component is needed for the CSS materials.

Thermal gradients, halftone, felt/grass textures, dithering, dot matrix, pixel mosaic, blurred photos, impressionist painting, stippling, lens distortion and ASCII were considered and excluded: they weaken evidence screenshots, the founder's recognizable photograph or the mature architectural hierarchy. Existing landscape/water/sky imagery remains the approved Renaissance scenery; no new synthetic customer imagery was made. The narrow fluting is a CSS interpretation, not a physically simulated glass refraction effect.

## Implementation

- `signature-materials.css`: paper, grid, contour and fluting; finer borders, reading surfaces, founder framing and focus outlines. Loaded after the existing identity stylesheet to avoid material/cascade conflicts.
- `RootDocument.tsx`: imports the shared material stylesheet; URLs, metadata, JSON-LD, fonts and sitemap logic unchanged.
- `ribbon.ts`: physical material with low iridescence only on the gold component. Existing deferred GPU loading, reduced-motion fallback, low-memory/save-data checks, drag interaction and cleanup retained.

No Laravel, Filament, CRM, quotation, contact transport, pricing data, translations, project facts or legal/payment configuration changed. No dependencies added. Interactive form verification used intercepted synthetic responses, never production leads or messages.

## Validation

- Optimized Next.js build: pass, TypeScript pass, 208 pages generated. Existing metadataBase warning appeared during build; this refinement does not claim to resolve it.
- ESLint: pass.
- Existing Renaissance suite: 7/7 pass on the production-mode local server. Covers Lab, approved gallery selection, reduced-motion/no-WebGL, locale switching, scene/theme loading, localized inquiry payloads and retry identity.
- Route/theme/viewport matrix: 108/108 pass. Home, projects, pricing, about, inquiry and ERPlus case; EN/FR/AR; light/dark; 390/768/1440 pixels. HTTP 200, H1 presence and horizontal overflow checks. This is representative route-family coverage, not a click test of every sitemap URL.
- axe WCAG 2 A/AA mobile scans: zero violations in all six language/theme combinations. Automated accessibility checks do not replace assistive-technology testing.
- Before/after captures and 18 full-page language/theme/viewport screenshots saved alongside this report. Scroll-assisted captures account for the existing content-visibility rendering optimization. French light desktop and Arabic dark mobile reviewed visually, plus desktop hero and material cascade.

## Actual Lighthouse results

Lighthouse production-mode local homepage, default simulated settings, fresh mobile and desktop audit, performance/accessibility/best-practices/SEO categories:

| Device | Performance | Accessibility | Best practices | SEO |
|---|---:|---:|---:|---:|
| Mobile | 99 | 100 | 100 | 100 |
| Desktop | 98 | 100 | 100 | 100 |

Mobile LCP 1.8 seconds, CLS 0, total blocking time 70 ms. One sample per device is reported, not a median or a production/field measurement. Saved JSON files contain full diagnostics. INP under 200 ms is **not established** by Lighthouse TBT; it requires real-user monitoring or a separately defined interaction measurement. Physical iPhone Safari and midrange Android testing remains pending. The enhanced physical material should be reviewed on those devices before approving production release.

Early development-server runs failed because the local preview origin prevented client dev resources from loading; these were replaced by the successful production-mode tests. A visual check also caught and corrected the old studio background inheriting the grid tile size before the final build.

## Release gate

Implementation is committed for review. Do not deploy the local `.next` artifact: it uses local environment inputs. A future approved release must use the established isolated production build/backup process, inspect owner/server drift, preserve the matching rollback artifact, and verify public routes after promotion. No production service was changed during this implementation. Outstanding physical-device/field INP checks and the existing metadata warning are stated rather than claimed complete.
