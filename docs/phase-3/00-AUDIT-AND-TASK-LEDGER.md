# Phase 3 audit and task ledger

Baseline: `6d50d5223fb4f68f6327fb63c32f8c23f5ff2481`, clean main, 4 December 2026. Branch: `codex/phase-3-commercial-proof`. The active portfolio is one repository containing Next.js frontend and Laravel backend; historical separate portfolio copies/remotes are being inventoried rather than assumed to be the production source.

Baseline checks: 17 backend tests / 56 assertions passed; frontend lint passed; production build passed (158 routes). Approved YY-Hero-Original.png is byte-identical to the preserved founder-original.png (SHA-256 `7940931e1e863776ba33cbaa2fb835b51012714575c1e2c1964225567fdf384b`). Source hero and logos remain unchanged.

The table below is the initial audit snapshot; final dispositions at the end supersede its pending checkpoint cells.

| ID | Fresh evidence / reproduction | Status and root cause | Implementation / acceptance | Approval dependency | Commit |
|---|---|---|---|---|---|
| A01 | Phase 2 library is commercial but its five cards are a separate frontend array | Improve: duplicated source bypasses CMS | Use existing project records and localized case-study fields; verify hide/edit behavior | No approval for reversible code | Pending |
| A02 | Current dedicated ERPlus route includes real demo gallery and erplus.ma | Already substantially resolved; verify current captures, enrich walkthrough | Public/internal evidence mapped to modules; no unsupported adoption | Reuse already authorized demo assets | Pending |
| A03 | Youssef Control uses a private text card; RiFiTV lacks a real cover | In progress | Isolated Control demo and safe RiFiTV captures; no live streams or infrastructure details | Confidential assets remain withheld | Pending |
| A04 | Current review is already single-step with URL/email/consent | Preserve; add replay reliability, market and exact localized CTA | Isolated persistence, validation, duplicate retry and failed notification tests | No production submission/mail without authorization | Pending |
| A05 | Six numeric packages plus one general quote-only paragraph | Improve catalog and admin control without changing amounts | Dedicated editable quote-only AI/automation/maintenance entries; service/currency preselection | Numeric price changes require owner approval | Pending |
| A06 | Six specific workflow sections/FAQs exist; related evidence is limited | Extend substantive differences and evidence links | Unique deliverables/examples, supported mobile offer, inquiry selections | No contractual promises | Pending |
| A07 | Fresh clean Chromium retrieves current consultancy homepage | Compare raw/public/origin/API and record release/cache evidence | Distinguish old crawler content from actual current responses; no global purge | Production switch requires task authorization | Pending |
| A08 | Core localized pages exist; supporting case metadata/catalog remain mixed | Audit all selected cases and journeys | EN/FR/AR statuses/categories/content/metadata, RTL and market persistence | No approval dependency | Pending |
| A09 | Baseline tests pass; Phase 2 public LCP 2.91s and real SMTP unavailable | In progress | Median performance, security/access tests, safe mail sink and browser evidence | Real SMTP receipt needs designated authorized recipient | Pending |
| A10 | Fresh public captures of six reachable domains; TeleNador DNS fails | In progress | Authenticate contributions and rights; actual reviewed derivative assets only | AyaKantana personal imagery/delivery classification asked; client confidentiality respected | Pending |

## Live-domain discovery checkpoint

Actual Chromium visits completed for erplus.ma, ayakantana.com, rifimedia.com, rifitv.com, invoix.ma and youssefyouyou.com, all HTTP 200. telenador.ma failed DNS resolution in this environment. RiFiMedia is a Smart TV/media-device support website, independently distinct from RiFiTV's match/channel application. RiFiTV's real homepage currently has an empty match schedule; this is documented and not filled with fabricated live matches. Invoix's public site describes invoicing but authenticated functionality still needs isolated verification. AyaKantana includes personal/professional content; capture permission is separate from publication permission.

Original screenshots, private source locations and inspection text stay in ignored `private/`. Only privacy/rights-reviewed optimized derivatives are eligible for public assets. No production project forms, purchases or login bypass were attempted.

## Implementation checkpoint: inquiry replay protection

Added an optional UUID idempotency key, a unique nullable database hash, payload matching and a market field. A replay returns the existing saved result without duplicating the lead, creation history or notification dispatch; a changed payload using the same key is rejected. The browser retains the key after a failed response and replaces it when the user edits a failed submission. Existing clients without a key remain compatible. The review CTA now uses the requested localized wording. No submitted URL is fetched.

Validation: 19 backend tests / 69 assertions passed, including same-key replay, changed-payload conflict and invalid key/market. Baseline 16 browser tests also passed before runtime changes. Migration is additive and tested only against isolated SQLite so far; production remains unchanged.

## CMS and authentic evidence checkpoint

Seven selected cases now share the existing Laravel `Project.case_study.commercial` schema. The reviewed JSON is an import artifact, not a public fallback: runtime reads the API and does not resurrect owner-hidden records. Import previews do not write; repeated imports preserve edits and soft-deleted records. EN/FR/AR pages, library, featured cards, metadata and galleries use the same records. Admin controls edit translations, classification, publication, featured order and gallery approval/order. Legacy project pages remain available separately.

Twenty-two reviewed derivatives total 1,171,246 bytes. Original captures remain ignored/private; hashes, provenance, dimensions, captions and permissions are recorded in the CSV and asset manifest. AyaKantana publication and delivered-client classification were explicitly authorized. Invoix authenticated invoice creation was verified only in an isolated local database using fictional data. Control uses real authentication and its existing mock providers. TeleNador remains a local prototype; RiFiTV's empty schedule is not populated with invented activity.

Validation checkpoint: 23 backend tests / 96 assertions passed; 22 browser tests passed, including 21 localized case routes and a 320/390/768/1024/1440/1920 px matrix across three locales and two themes. The first browser run found pricing overflow at 768 px; a two-column tablet layout fixed it and the full matrix passed. Automated WCAG AA checks passed on tested critical pages. Production dependency audits returned zero known advisories in both ecosystems. Lint and final release build will be rerun after the last adjustments.

Eleven pricing offers include the unchanged six approved MAD amounts and five additional quote-only scopes. USD/EUR remain independently quoted. Eight services include distinct mobile and maintenance offers. Offer links carry service and market. Notification retries are serialized per lead; SMTP crash/acceptance reconciliation remains a transport limitation, and real delivery is not claimed.

Separately authorized Invoix containment is live: public credential URL returns 404, secret moved outside web root, configuration mapping preserved. Provider-side revocation/rotation is still outstanding and must not be described as complete remediation. Its targeted source change is committed in its own repository, not included in the portfolio code.

## Production authorization and final source check

The owner explicitly instructed: “continue until u finish and production ready and deploy.” This authorizes the Phase 3 main push and production rollout; no repeated release approval is required. Final browser verification passed 25 tests; backend verification passed 25 tests / 109 assertions. The final Ubuntu preview passed nine browser routes with no JavaScript errors, catalog version 3/seven cases, and three specific service-interest writes to its isolated MySQL database.

Fresh production API inspection found legacy RiFiTV still featured. The initial commercial import now applies the reviewed featured/order selection once when migrating a legacy record, preserving its publication state and other owner content. Subsequent imports preserve commercial owner edits and selection. A regression test verifies that distinction. The intended default home selection is ERPlus, AyaKantana and Control, rather than promoting an empty media schedule because of an old legacy flag.

## Final dispositions — deployed application source 1db660d

| ID | Disposition / root cause and fix | Acceptance evidence | Approval / remaining dependency |
|---|---|---|---|
| A01 | Resolved: replaced separate recruiter-era catalog array with existing CMS commercial records and honest classifications | Seven cases, filters, owner hide/edit/delete regression tests, live library 200 | Authorized |
| A02 | Resolved/preserved: Phase 2 real ERP walkthrough retained and migrated into three-language CMS content; public product link verified | Seven dated actual application views, erplus.ma 200, 21 localized case routes | No adoption/result claim |
| A03 | Resolved: Control now has authenticated isolated captures; RiFiTV uses actual empty public schedule instead of schematic | Reviewed derivatives and real source/runtime provenance | Real infrastructure operations/broadcast rights not claimed |
| A04 | Already single-step at baseline; preserved and hardened with replay protection and exact CTA | Browser lost-response retry; one real production QA lead/activity across two requests; admin read 200 | No external mail sent |
| A05 | Resolved: eleven scoped offers, independent currency books, service/market preselection, editable approved Settings overrides | Six MAD values preserved; three new service interests stored; browser selectors passed | New numeric prices need separate approval |
| A06 | Improved: eight scopes, specific discovery/FAQ content, real evidence links and regional journeys | Build, 57 local route checks, 36 live browser routes | Native-mobile delivery proof withheld until source available |
| A07 | Reported live inconsistency not reproduced in fresh checks; deployed one verified release and compared origin/CDN/API | Matching title/H1 and 200 on six pairs, API version 3/seven cases, correct build/SHA and hashes | Search-engine cached index freshness not established |
| A08 | Resolved for selected/core scope: EN/FR/AR copy, taxonomy, status, image text, metadata, RTL and currency handling | 216 layout combinations; selected canonicals/titles/sitemap verified | Legacy articles are not relabeled as translated |
| A09 | Core production readiness verified; dependency/build/auth/storage/admin/accessibility/performance evidence recorded | 25 backend tests/109 assertions, 25 browser tests, live QA and 18 public Lighthouse runs; backup restore rehearsal | Real SMTP receipt, field INP and native AT/zoom remain N/V |
| A10 | Improved: authorized Aya delivered-client proof and 22 authentic reviewed assets; no fabricated endorsements | Live asset/source hashes, explicit permissions, realistic classifications and sales drafts | Invoix provider rotation and unavailable Transportation source remain explicit |

Production traffic switch was expressly authorized and completed. The temporary deployment permission error was corrected before the frontend switch; it is documented in the release evidence. No unknown outcome is converted into a success claim.
