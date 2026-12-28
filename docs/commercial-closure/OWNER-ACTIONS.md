# Owner decisions and physical-device checks

**28 December 2026 · YoussefYouyou · Commercial Closure**

Record the decision, reviewer, date, applicable service, private evidence reference and next review date for each item. Keep identity documents, filings, client permissions, contracts, account identifiers and unredacted captures in restricted storage outside Git. This is a checklist for the owner and advisers. No regulatory filing, approval, device result or compliance certification is asserted.

| Decision | Status | Evidence that closes it |
|---|---|---|
| Moroccan processing, cookies and transfers | PENDING OWNER APPROVAL | Purpose register, CNDP receipts or decisions and documented basis for any exemption |
| EU territorial scope, suppliers and retention | PENDING OWNER APPROVAL | Signed assessment covering each activity, contracts, retention schedule and deletion test |
| Optional analytics and attribution | PENDING OWNER APPROVAL | Applicable clearances, dated property settings and redacted network evidence |
| Commercial activation | PENDING OWNER APPROVAL | Validated registration, employment review, approved invoice details and collection route |
| New client quote, image or logo | PENDING OWNER APPROVAL | Client-specific permission, verification and approved language versions |
| Physical iPhone and Android validation | PENDING EXTERNAL MEASUREMENT | Completed device records with redacted captures and retest results |

## 1. Establish who processes each record

- [ ] Confirm the legal controller behind YoussefYouyou, contact address for rights requests and authorized administrators. Check the applicable controller name against the [privacy notice](https://www.youssefyouyou.com/privacy-policy), [cookies page](https://www.youssefyouyou.com/cookies), forms and all translations. Distinguish the consultancy's own leads from personal data handled under a client's instructions.
- [ ] Review inquiry and quotation management, support chat, mail delivery and tracking, security logs, audience measurement, campaign attribution and testimonial publication separately. For each, record purpose, data fields, necessity, legal basis, source, recipients, storage locations and duration. Remove unnecessary fields. Never treat an inquiry acknowledgement as permission for marketing.
- [ ] Check the [Moroccan territorial rules](https://www.cndp.ma/traitement-des-donnees-personnelles-au-maroc/) and [Law 09-08](https://www.cndp.ma/wp-content/uploads/2023/11/Loi-09-08-Fr.pdf), particularly Articles 3–5, 7–10, 12, 20, 23 and 43–44. The stated Moroccan operation makes this a priority. Use the [CNDP notification procedure](https://www.cndp.ma/notifier-un-traitement/) to classify each activity as a prior declaration, prior authorization or a documented exception. Check current filings immediately for existing activities. Obtain any required decision before adding a new covered use.
- [ ] Match the actual collection points to [CNDP website guidance](https://www.cndp.ma/conformite-des-sites-web/). State the responsible party, purposes, mandatory and optional fields, consequences of withholding them, recipients, rights, contact and genuine receipt or authorization references where required. Escalate missing filings to Moroccan counsel or the CNDP. Never fill a gap with a placeholder number.
- [ ] Monitor [contact@youssefyouyou.com](mailto:contact@youssefyouyou.com). Verify identity proportionately, log the request privately, assign the applicable deadline and search CRM, chat, mail and relevant processors. Handle access, correction, objection and any applicable withdrawal or deletion. The [CNDP rights guide](https://www.cndp.ma/vos-droits-en-matiere-de-protection-des-donnees-a-caractere-personnel/) gives a maximum of ten clear days for covered rectification, including action with recipients. Record the response and any lawful reason for retaining restricted records.

## 2. Resolve cookie, transfer and EU scope decisions

**Morocco.** Review [CNDP decision D-939-2025, sections 3–10](https://www.cndp.ma/wp-content/uploads/2025/12/Deliberation-N%C2%B0-D-939-2025-du-28112025-relative-au-modele-de-declaration-simplifiee-relative-au-traitement-des-donnees-a-caractere-personnel-de-cookies-sur-un-terminal.pdf). For covered cookie processing, confirm the simplified declaration and pre-deposit notice. Section 5 caps the retention of identifiable cookie-derived data at six months, after which it must be deleted or anonymized. Section 6 caps remembered refusal at six months. Preserve explicit opt-in as the site's standard for optional measurement.

- [ ] Ask the CNDP or counsel how the decision applies to each cookie, local storage choice, tab-scoped campaign record and downstream CRM copy. Sections 3, 9 and 10 require prior authorization for covered profiling, foreign transfers or interconnection across distinct purposes. Specifically assess whether attaching first and last campaign details to an identified inquiry constitutes such a link. Withhold unapproved optional transfers or joins pending clearance. A browser consent click alone cannot establish these approvals.
- [ ] Trace local hosting and administrators, Cloudflare edge and logs, Stalwart and Brevo mail including tracking, Google Analytics if connected, the configured AI endpoint if used, and backup operators. For each record entity, role, countries of processing and support access, subprocessors, contractual safeguards, deletion, incident notification and onward transfers. Treat deliberate external link visits separately from embedded requests. Check [CNDP transfer procedures](https://www.cndp.ma/notifier-un-traitement/) against Articles 43–44. Confirm the underlying processing file first. An EU bucket or encryption alone cannot resolve a Moroccan transfer review. No new off-site transfer is approved here.

**European Union.** The [international offer](https://www.youssefyouyou.com/international), French content and EUR quotation option warrant a documented assessment. These signals alone leave the outcome open. Under [GDPR Article 3 and recitals 23–24](https://eur-lex.europa.eu/eli/reg/2016/679) and [EDPB territorial guidance](https://www.edpb.europa.eu/system/files/documents/files/file1/edpb_guidelines_3_2018_territorial_scope_after_public_consultation_en_1.pdf), evaluate each activity separately.

- [ ] Document any EU establishment and links to its activities. Otherwise record intentional offers to individuals in the EU, countries targeted, country-specific campaigns and customer journeys, plus any monitoring of behaviour there. Consider analytics purpose and actual tracking, including profiling. Public accessibility by itself is insufficient. Distinguish company procurement from data about identifiable contacts.
- [ ] If applicable, review lawful bases, information and rights procedures, Article 27 representative and exceptions, Article 28 contracts, security, incident handling and Chapter V safeguards for relevant transfers. Review contracts for EU client data independently. Check local implementation of [ePrivacy Article 5(3)](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:02002L0058-20091219) for device access and strictly necessary exceptions. Record counsel's reasoning and reassess before entering a new market.

## 3. Approve retention and measurement settings

Set a specific duration, start event, deletion method, responsible person and documented exceptions for each row. Actual deletion schedules still need verification.

| Records | Decision and proof |
|---|---|
| Unconverted leads, quotations, correspondence | Set expiry from closure or last meaningful contact. Reconcile CRM, inbox, provider logs and exports. Separate signed work and any accounting records with adviser-confirmed periods. |
| Assistant | Check browser session identifier and the tab's 30-message limit. The [server responder](../../backend/app/Services/ChatbotResponder.php) can send up to eight recent messages plus instructions and context to a configured endpoint. Verify provider, retention and processing terms. Set server expiry for messages, leads, IPs, user agents and error logs independently. |
| Consent, campaign data, Google cookies and event data | Test acceptance, refusal, expiry and withdrawal, including older stored choices. Trace copied attribution separately. Confirm covered records never exceed the applicable limit even with repeat visits. |
| Testimonials and audit history | Define permission expiry, prompt removal after withdrawal, proof retention and restricted access. Separate public text and assets from private evidence. |
| Logs, mail archives and backup snapshots | Set rotation and legal holds, restrict access and test deletion on isolated data. Reapply erasures and withdrawals after restoration before reconnecting a restored service. |

**GA4 owner review.** Save sanitized configuration evidence for the correct property and web stream. If no authorized stream exists, leave the external connection pending.

1. Confirm least-privilege access. Disable unnecessary advertising features, Google signals, user-provided data collection and unused linked destinations. Review [enhanced measurement](https://support.google.com/analytics/answer/9216061?hl=en) for overlapping history, outbound, download and form events. Disable automatic collection that duplicates or expands the application's explicit events.
2. Review [GA retention](https://support.google.com/analytics/answer/7667196?hl=en). Prefer two months for eligible user and event records and disable reset on new activity. Verify aggregate reports, linked exports and [browser cookie expiry and update settings](https://developers.google.com/tag-platform/security/guides/customize-cookies) separately. Check a return visit for sliding expiry.
3. In an isolated build with a test destination, compare pending, rejected, accepted and withdrawn states. Capture only sanitized host, event type and count. Require zero optional requests before acceptance and after withdrawal, no contact data or private URLs, one event per action and a single lead after confirmed success. Do not create artificial production leads. Browser withdrawal stops future optional use. Handle existing stored records separately.

## 4. Authorize public and commercial use

- [ ] Confirm the application outcome at the [national auto-entrepreneur register](https://rn.ae.gov.ma/) and retain the validated certificate, activity and effective date privately. Review the employment agreement for conflicts, confidentiality, intellectual property and outside-work terms. Obtain adviser approval of invoice identifiers, tax treatment, numbering and recordkeeping. Confirm domestic and international collection routes with the owner-controlled bank. Keep live payments, signed commitments and outreach on hold until specifically approved.
- [ ] For each reference, follow [Filament testimonial review](TESTIMONIALS.md). Verify identity, project, exact wording, public name, role, translations, channel, dates and separate photograph, company mark and link rights. Record permission privately. On withdrawal remove public access, check every locale, cached pages and asset URLs, record the outcome and prevent republication under the withdrawn grant.
- [ ] Use the [guide review and calendar](CONTENT-EDITORIAL-REVIEW.md) for the byline, publication date, current prices and examples. Confirm language nuances before promotion. Keep new client results, pricing changes and private screenshots outside the public library until separately authorized. For RiFiTV and RiFiMedia confirm usage rights before any expanded screenshots, embeds or claims of licensing, distribution or partnership.

## 5. Run on real phones

Use one physical iPhone with Safari and one physical Android phone with Chrome. Record model, OS, browser version, build or release hash, date, connection, language, theme and result per step. Automated WebKit and Chromium coverage cannot establish these results.

- [ ] On each phone start with clean site data in a separate test context. Open [English](https://www.youssefyouyou.com/), [French](https://www.youssefyouyou.com/fr) and [Arabic](https://www.youssefyouyou.com/ar). Test both themes, portrait and landscape. Check notch clearance, menu, back navigation, readable text, RTL, zoom and no horizontal scrolling.
- [ ] Open cookie settings, confirm optional measurement starts off, reject and reload. Reopen through the footer, save preferences, accept in a fresh permitted test context, withdraw and reload. Ensure the dialog, keyboard and floating controls never hide the action buttons.
- [ ] Enable reduced motion and battery saver. Reload, scroll the hero, tap all five ERPlus controls, open project screenshots and inspect captions. Check Talib Connect, RiFiTV and RiFiMedia galleries, pricing, a localized blog guide and its inquiry link.
- [ ] With VoiceOver or TalkBack, check menu names, logical focus, dialog dismissal, module state and form errors. Open the assistant and close it. Test the software keyboard, validation and return to the form. Cancel phone, mail and WhatsApp handoffs before calling or sending. Complete submissions only on an isolated test build with intercepted writes and messaging.
- [ ] Record pass, failure or unavailable per device. Keep redacted screenshots and reproduction steps privately. Report crashes, obscured controls, tracking before consent, incorrect RTL and broken forms immediately. Retest against the corrected release. No field INP conclusion follows from this exercise.
