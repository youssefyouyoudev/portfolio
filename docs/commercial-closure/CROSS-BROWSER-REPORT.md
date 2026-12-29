# Cross-browser acceptance

The previous 16 browser tests did not establish equivalent coverage on three engines. The [dedicated Playwright projects](../../frontend/playwright.closure.config.ts) use the installed Playwright 1.65.2 and its Chromium, Firefox and WebKit binaries. The matrix starts with an isolated context per test. It never assumes a pre-existing analytics decision.

## Scope and evidence

* [Local opt-in rehearsal](evidence/pw-enabled.txt) passed 135 tests. The provider and inquiry routes were intercepted. The test loaded a substitute measurement script, examined browser requests and event fields, and simulated a failed write followed by success. It measured the bridge and form behavior, without claiming Google ingestion. Loopback used an empty reference response because the deployed API permits the canonical site origin only.
* [Final production cases](evidence/published.txt) use live gallery, language, API and consent behavior. Public optional measurement is disabled. The consent cases on that origin verify the unavailable state, absence of the measurement frame and a usable form. Synthetic inquiry writes remain intercepted. No fixture creates a production lead.
* There are 108 homepage layout cases, crossing 320, 390, 768, 1024, 1440 and 1920 CSS pixels with three languages, two themes and three engines. A second destination rotates by width across the guide, RiFiMedia, contact, pricing, RiFiTV and Talib Connect. The dimensions are not a claim that every page was tested at every width. Cases exercise ERPlus module selection, language and theme changes, document direction, contact links, image enlargement, keyboard dismissal, the assistant interface and reduced-motion hero fallback.
* The 27 additional cases cover JavaScript-disabled HTML, navigation, security observations, axe checks, consent and conversion. The axe sample covers English contact, French RiFiMedia and the Arabic ERP guide. See [Chromium](evidence/production/chromium-axe.json), [Firefox](evidence/production/firefox-axe.json) and [WebKit](evidence/production/webkit-axe.json). A limited scan cannot certify full accessibility.
* [Profile checks](evidence/stage-profiles.txt) covered legacy URLs, native PDF downloads, languages and removal of the secondary tracking request. [Original contact and pilot retests](evidence/reg-retest.txt) verified all seven contact channels and the keyboard CTA. The first fixture also reset consent inside iframes. Restricting fixture setup to the top window removed this artifact.
* An independent keyboard pass focused and pressed Enter on Work, Expertise, Solutions, Insights, About and Start a project in each engine. The six destinations per engine had an H1. The [authenticated Chromium pass](evidence/filament-smoke.json) signed in, opened and dismissed an unsaved testimonial, compared CRM periods and signed out. There were no third-party requests in that final panel check. These are browser-driven checks, without human screen-reader or physical-device certification.

## Regressions investigated

The early matrix identified an optimistic click before the gallery hydrated. Gallery controls now become available when hydrated. Portrait media stay within their original width in the dialog. Firefox script-disabled contexts now check a real heading bounding box instead of waiting for a font promise that cannot resolve. WebKit initially surfaced speculative same-origin Next requests during rapid transitions. The first live run passed 53 of 54 checks. The persistent navbar now avoids speculative downloads. The [24 repeated preview checks](evidence/nav-test.txt) passed, followed by [135 live checks](evidence/live-final.txt). The header remains entirely navigable through real anchors.

The earlier preview also started revalidating from the old production CMS before publication. Catalog comparisons were repeated, the rehearsal used the reviewed seed and both live slugs were verified against Laravel after promotion. The final frontend build uses the normal production API. A later visual check identified a floating assistant covering French text at 320 px. Guides now include the assistant in their actions. Keyboard activation moves focus into the open panel, Escape closes it and focus returns to the trigger. [Focused preview cases](evidence/reading.txt) cover all three languages and themes at 320 px.

## Visual checks

The [paired image check](visual.cjs) compared fresh Chromium renders at 1440×900, 768×900 and 390×900 with motion reduced. All three H1 heights matched. The [measured changed pixel shares](evidence/visual-diff.json) were 0.73%, 2.62% and 2.34% respectively using a maximum channel delta greater than 25. These values describe the initial paired preview, not a design score. Captures of the subsequent live build are retained below.

| Surface | Before | After |
|---|---|---|
| English hero | [Baseline](evidence/baseline/en-light-1440.webp) | [Production](evidence/production/chromium-en-light-1440.jpg) |
| Arabic RTL | [Baseline](evidence/baseline/ar-dark-390.webp) | [Production](evidence/production/webkit-ar-dark-390.jpg) |
| French guide | [First release](evidence/guide-before-320.jpg) | [Production](evidence/production/chromium-fr-light-320-guide.jpg) |

The live gallery views show [RiFiTV on desktop](evidence/production/chromium-en-dark-1440-mobile-proof.jpg) and [RiFiMedia on mobile](evidence/production/firefox-fr-light-390-mobile-proof.jpg).

For reproduction run the two closure specs using the dedicated configuration from the frontend directory. Set PLAYWRIGHT_BASE_URL to the intended origin and CLOSURE_LABEL to a new evidence directory. Use isolated configuration to test the optional analytics branch. Only the public smoke configuration is appropriate on the live host. The [owner checklist](OWNER-ACTIONS.md) covers physical Safari, iPhone and Android verification. No field INP, real iPhone, Safari or human motor-accessibility result is inferred.

## Final production result

**DEPLOYED AND VERIFIED** · 29 December. All 135 cases passed on the final public build in 3.5 minutes, 45 per engine. All nine WCAG-tagged axe sample runs returned empty violation arrays. The final live guide checks included 18 combinations of locale, engine and theme at 320 px with activation and dismissal. The assistant receives focus and returns it to the article control after Escape. The final WebKit gallery pass had no unexpected page exception. Neither the production pass nor the optional measurement rehearsal attempted an external chat submission.
