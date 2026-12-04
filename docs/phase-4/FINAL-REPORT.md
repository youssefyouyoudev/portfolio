# Phase 4 — deployed release and first-sale preparation

Verified 4 December 2026. Live site: https://www.youssefyouyou.com. The tested frontend release is on GitHub main and deployed: source `2e16fde3580595b6b639624226cf2c2bdb2d81d1`, build `HZSNDQyPhiJeuZPRGCEfv`. Follow-up backend source `2cf8710c4ed11e92f3177452a4c63e44b077b029` fixes anonymous API requests without a JSON Accept header. Later documentation-only commits do not change that compiled frontend artifact.

## Completed and evidenced

- Confirmed and fixed HTTPS apex duplication. All three noncanonical scheme/host combinations now return a single permanent 308 to HTTPS `www`, preserving French paths and query parameters. Canonical requests return 200. Observed Cloudflare responses are DYNAMIC; no additional cache inconsistency was reproduced, so no speculative purge or DNS change was made.
- Tightened analytics consent/private-URL handling and sanitized tested configuration/events. No fake conversions were sent during QA. Provider-side enhanced-measurement settings remain outside verified scope.
- Added three visually reviewed authentic screenshots with provenance, retaining owner CMS edits and hidden records. Twenty-five project screenshots now serve correctly. Evidence notes are expandable, while case classification and material demo captions remain present. The approved photograph, face and logos match all three original hashes.
- Found and fixed a pre-existing API authentication failure: anonymous requests without a JSON Accept header now receive 401 JSON instead of 500. Invalid API input likewise receives JSON validation errors. No access was granted to private lead data.
- Fresh restricted backup, database integrity verification and disposable frontend rollback rehearsal passed. The build ran separately from the live artifact; only the portfolio PM2 process reloaded. An initial dependency-symlink build failure was corrected by copying the locked dependencies into the isolated build directory; no incomplete build was switched live. The frontend environment file is now owner-only, with values unchanged. Preview processes were stopped.

## Validation

| Check | Observed result |
|---|---|
| Frontend lint / optimized build | Passed; 174 generated routes |
| Backend suite | 27 passed; 140 assertions |
| Browser regression suite | 28 passed |
| Live localized routes | 36 returned 200; no horizontal overflow or JavaScript page errors |
| Live automated accessibility | Six axe scans; zero violations |
| Project assets / original brand assets | 25 screenshot hashes and three original brand hashes matched |
| Anonymous API / CORS | Leads/me 401 JSON; permitted origin accepted, unrelated origin not allowed |
| Public environment/Git paths | Frontend 404; API 403 |
| Production dependency advisories | npm and Composer: zero known advisories |
| Fresh public Lighthouse | 18 runs; six route performance medians 95–97; accessibility, best practices and SEO 100 in every run |

Performance medians: home 95 / LCP 2.060 s; library 97 / 2.067 s; ERPlus 97 / 2.056 s; service 96 / 1.055 s; pricing 97 / 1.207 s; review 97 / 1.023 s. CLS was zero in all runs. Slower individual samples remain in the evidence, including home performance 90 and an ERPlus LCP of 2.639 s. These are lab samples from the owner PC, not field Core Web Vitals, INP or guaranteed customer results.

Raw compact evidence: `production-browser-results.json`, `production-redirect-results.json`, `production-security-smoke.json`, `production-performance-results.json` and `release-evidence.json`. Screenshots/raw research remain private. No production test inquiry or email was submitted in this phase; local inquiry/CRM coverage is not represented as a fresh production inbox receipt.

## Sales preparation delivered privately

The owner-only directory `C:/Users/youssef/.codex/private-sales/phase-4-2026-12-04/` contains:

- 100 distinct researched business records: 59 Moroccan businesses and 41 international agency targets; sources, dates, public contact routes, observed context, offer/scope, priority, owner, approval state and next action. Company office/registration sources are recorded; distributed-team location is explicitly distinguished from verified legal domicile where relevant.
- 60 private initial drafts: 40 French, 10 Arabic and 10 English, with evidence and follow-up limits.
- Three limited public-site reviews, three draft proposal scopes and a discovery/payment-verification checklist.
- A CSV authored and round-tripped using the spreadsheet runtime, with unique-domain and ID/name/URL checks and formula-prefix neutralization. Its duplicate at `docs/phase-4/07-prospect-tracker.csv` is explicitly ignored and not published or committed.

These are research/ICP-fit targets, not 100 sales-qualified opportunities. Actual needs, budgets, authority, timing, language and agency willingness to subcontract require confirmation. Explicit freelance/partner invitations are prioritized; Ontario-only employment, never-outsourced and other clearly unsuitable candidates were removed as discovered. A vendor application requiring genuine company references stays conditional; no references are invented. Public contact information alone is not permission to send marketing.

Business Website Launch and Technical Fix Sprint lead the proposed sales approach; Workflow Starter requires a specific process discovery. Existing public prices are unchanged. The recommended 50/50 milestone split is draft planning only. Legal/tax identity, payment account, actual delivery capacity and each final quotation remain unverified. No invoice, binding offer, payment request or external message has been sent.

Actual outreach sent, replies, discovery calls, proposals sent, accepted projects and verified payments: **zero**. No first sale is claimed. The 7–13 December objective is future work requiring lawful owner-approved outreach, a real buyer and cleared payment; no background execution is configured.

## Remaining blockers and limits

1. **Email receipt:** the owner will provide a designated inbox/service reference later. Production notifications remain disabled/log-only. SMTP acceptance, real receipt, DKIM and DMARC readiness are not established; no email DNS or credential change was made. Monitor actual leads manually in the existing admin meanwhile.
2. **Commercial commitments/outreach:** owner approval of audience/content/channel/cadence and final scope/price remains required. Legal/invoicing identity, an owner-controlled payment method and actual delivery availability must be verified before commitments. Market practice cannot establish those personal facts.
3. **Separate Invoix provider credential:** prior public-file containment remains documented; provider revocation/rotation and access-history review are still outstanding. No complete Invoix security certification is claimed.
4. **Evidence gaps:** Student Transportation source remains unavailable. RiFiTV has one reviewed screenshot rather than fabricated extra views; no stream or broadcast-rights outcome is claimed. No client financial, adoption, traffic or ranking result is invented.
5. **Independent verification:** Search Console coverage, GA property configuration, field INP and real assistive-technology testing remain unverified.

## Quality assessment

Provisional reviewer judgement under the Phase 4 weights, not an independent certification: brand/UX 14/15; evidence/trust 18/20; offers 14/15; conversion 17/20; localization/SEO 9/10; performance/accessibility 9/10; security/release 9/10 = **90/100 (9.0/10)**. The real-mail and commercial readiness gaps prevent a defensible 9.5 claim. Different earlier audit rubrics are not directly comparable. This does not justify delaying approval-controlled selling preparation, which is delivered.
