# Official profiles, contact and entity SEO — 5 December 2026

## Owner-approved source and verification

`frontend/content/professional-contact.json` is the public source of truth for brand, person, canonical website, professional email, telephone, four official profiles and WhatsApp status/messages. Frontend contact components, Person/Organization markup, the public Laravel profile API, commercial drafts, CV and owner-importable email signature generators consume it. Mail transport credentials remain separate and untouched.

| Destination | Observed result |
|---|---|
| GitHub | HTTP 200, expected profile identity; connected GitHub account matches owner. |
| Instagram | HTTP 200, expected `youssefyouyou.dev` profile and Youssef Youyou name. |
| LinkedIn | Exact official URL resolves to LinkedIn's authentication wall (999); retained as owner-provided official URL, never replaced with an authwall/tracking URL. |
| TikTok | Exact official URL returns 200 but minimal anonymous content; retained as owner-provided official URL. Public account content was not independently authenticated. |
| WhatsApp | Click-to-chat resolves the exact +212610090070 number. Owner explicitly confirmed active and approved for business inquiries on 5 December. Published on that confirmation; no test message was sent and HTTP 200 alone was not treated as account verification. |

No account scraping workaround, login bypass, message or commercial outreach was used.

## Website and entity integration

Localized server-rendered contact/profile anchors appear in the footer, founder area, About and Contact pages and professional CV, with appropriate mobile-menu access. Names, destination URLs, tel/mailto and localized WhatsApp prefilled messages derive from the shared source. Accessible inline icons use existing brand colors, with visible platform labels and descriptive official-profile names. No floating widget or third-party sharing/analytics SDK added.

Person and Organization retain the same canonical `/#person` and `/#business` identifiers across EN/FR/AR. Both sameAs lists contain the four approved professional profile URLs. Verified owner-provided telephone/email appear on the entities/contact point. No legal registration, street address, review, rating or other unverified identifier added. WhatsApp remains a contact channel, not an invented sameAs identity.

The old apex website and noncanonical LinkedIn values in the public profile API are replaced by the source values. Existing API fields remain compatible. Backend profile changes do not alter inquiry persistence, queue workers or SMTP configuration.

## Conversion and privacy measurement

The existing consent gate records `email_clicked`, `telephone_clicked`, `whatsapp_clicked`, `linkedin_clicked`, `github_clicked`, `instagram_clicked`, `tiktok_clicked`. Payloads use only a channel/destination category and sanitized page location; no phone number, address, username URL or prefilled message is transmitted. Official legacy CV links are classified by their exact approved URL too. Clean `/start-project/{service}` CTA tracking was corrected to match the new routes. Tests intercept analytics providers and navigation; no actual message/call is made.

## CV, documents and signatures

The configured CV target returned 404 before this change. A two-page English professional CV now uses existing published experience/skills and truthful project scope notes, the approved brand mark and current clickable contact/profile links. Every generated PDF page was rendered and visually inspected. No new qualification, employment, client result or legal status invented. The existing `/cv` page and download route remain compatible.

Twenty-four updated EN/FR/AR unissued commercial HTML drafts are prepared privately. Three HTML and three text email signatures are ready for owner import at `C:/Users/youssef/.codex/private-commercial/phase-6/signatures/`; mailbox/client configuration was not changed. The existing customer-confirmation HTML/plain-text views also use the shared professional signature; this is presentation-only, with no transport or credential changes. All three language variants render in isolated tests without sending mail. The signature generator is `tools/generate-email-signatures.py`. Commercial documents remain DRAFT/unissued, with legal/payment verification gates unchanged.

## Legitimate backlink preparation — not externally published

The connected GitHub account exposes 19 public repositories. Read-only review focused on the public profile README, this portfolio, ContactPro and erpluspresent; no private source was exposed or changed. The existing profile README contains an apex URL, personal email and old/unapproved social handles. The prepared replacement removes those inconsistencies and adds genuine portfolio/case references: [profile README draft](proposed-social/GITHUB-PROFILE-README.md). It has **not** been applied to the profile repository.

The current portfolio README now contains a genuine clickable reference to the canonical website as part of this authorized repository release. Proposed small additions for owner review:

- **ContactPro:** “Created by YoussefYouyou. See further business-application work and scope notes at https://www.youssefyouyou.com/projects.” The README's repeated sections are a separate cleanup opportunity; no unrelated code/docs were mass-edited.
- **erpluspresent:** “ERPlus engineering case study: https://www.youssefyouyou.com/projects/erplus.” Actual reviewed README identifies Vue/Vite marketing work and approved screenshots; no ownership or paid-client outcome invented.
- Other public demos are not automatically treated as commercial references. No repository visibility, account bio or external social profile changed.

Consistent draft bios (owner review before account edits):

- **LinkedIn:** “Independent software & AI consultancy in Nador, Morocco. Laravel, React and Next.js business applications, websites, integrations and automation. Portfolio: https://www.youssefyouyou.com/”
- **Instagram:** “Software & AI consultancy · Morocco / remote · Websites, business apps & automation · EN/FR/AR · https://www.youssefyouyou.com/”
- **TikTok:** “Software, business apps & practical AI automation from Morocco. Portfolio: https://www.youssefyouyou.com/”

Platform character limits/account eligibility must be checked in the owner's actual editor before applying. Existing Instagram already displays the website; no new referring domain or backlink increase is claimed. No external account modification is authorized by these drafts.

## Verification and release

Release evidence is recorded below. Latest independently verified Seobility score before this integration is **90%** on c2753c2; the normal daily quota was exhausted. Do not present the previous score as a new measurement of this release or infer a new score from local checks.


## Official contact release verification - 5 December 2026

Application **683217a59183614cc03fb27da0ead5be6b0f632c** is pushed to main and deployed for frontend and Laravel presentation/profile changes. Active Next build: **9yyi8YIYWpGYh_wOEr-g9**. Subsequent documentation/deployment-gate commits do not require a rebuild. Approved brand, portrait and project image assets are unchanged.

- Local regression: **19/19 browser tests**; Laravel **2 tests / 34 assertions**. Production contact/consent/SSR regression: **7/7**. No customer email, WhatsApp message or commercial outreach sent by these tests.
- Production crawl: **146 HTTP 200 pages**, one H1 and canonical per page, expected languages; **143 internal destinations** and reciprocal hreflang validated. Schema.org: **0 errors / 0 warnings**.
- Public profile API: **200** with canonical website, telephone and official profiles. Native CV download: **404 before -> 200 after**; two pages visually inspected, clickable contacts verified. PDF SHA-256: `8d3433da83284abbedcddf425e19fd74e0bb4acce96f43847a17c5a278c233ce`.
- Mobile Lighthouse performance samples: 94, 96, 97; median 96. Accessibility, best practices and SEO: 100/100/100 median.
- Desktop Lighthouse performance samples: 99, 100, 100; median 100. Accessibility, best practices and SEO: 100/100/100 median.

Latest independently measured Seobility remains **90/100 on c2753c2**, preceded by 63 and 80. The new contact release is **AWAITING VERIFICATION** because the normal free quota is exhausted. Lighthouse is not substituted for Seobility. No purchase, account bypass or invented overall quality rating.

### Deployment permissions finding and recovery

The initial public profile API check returned 500: the existing `frontend/content` directory was owner-only (700), preventing PHP from reading the new shared public contact JSON. Corrected only this directory to **710, youssef:www-data**, giving the PHP group traversal without directory listing; public JSON remains 644 and `frontend/.env.local` remains **600**. Origin and public API returned 200 after correction. No credential permissions were broadened.

Before declaring future deployments healthy, verify the shared file and all three confirmation renderings as the actual PHP worker user:

```sh
sudo -n -u www-data php8.3 backend/deployment/verify-professional-contact.php
```

The gate is read-only: synthetic unsaved model, no database writes, queue dispatch or email sending. If a fresh checkout restores owner-only directory access, establish the documented narrowly scoped group traversal before this gate. Do not make environment files group/world-readable.

Rollback artifact: `/var/www/youssefyouyou-releases/official-contact-before-683217a.next`; use matching previous source c373fea (previous frontend application c2753c2), retain existing chunks and reload only `youssef-frontend`. No migrations occurred. Reverting source must include the matching backend profile/signature presentation. Existing SMTP credentials, email transport, DNS and DMARC monitoring policy were not changed.

Raw audit captures remain ignored under `docs/phase-6/private/official-social/`; sanitized measurements are in `evidence/official-contact-verification.json`. External bios/profile README are drafts only. Existing Search Console, legal/payment verification, R2 approval and controlled maintenance gates remain unchanged; see FINAL-STATUS.md. This release does not certify those unrelated gates complete.
