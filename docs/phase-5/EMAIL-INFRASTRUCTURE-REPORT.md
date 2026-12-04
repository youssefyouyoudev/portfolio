# Professional email activation — work in progress

4 December 2026. This is an execution record, not a completion claim. The mission and the owner's subsequent migration/recovery authorization were read completely. Commercial outreach remains unauthorized and unsent.

## Infrastructure and migration authority

The existing `stalwart` container runs Stalwart 1.1.0 from its existing image, using named volumes `stalwart-etc` and `stalwart-data`. Ports 25, 465 and 993 are published; management ports 18080/18443 remain loopback-only. No second mail server was installed and no existing volume was deleted or recreated. Existing ERPlus accounts were found with their original IDs and nonzero stored mail usage.

DNS initially routed `youssefyouyou.com` to Titan, with Titan SPF/DKIM and no DMARC record. The owner confirmed Titan hosting was removed, historical mail is inaccessible, and replacement of obsolete routing is authorized. No historical Titan migration is possible from the currently available access; this limitation does not block the new mailbox.

## Backups and administrator recovery

Restricted server directory `/home/youssef/portfolio-phase5-private/` contains the original Docker configuration, consistent stopped-store archives of both configuration and mail data, and before/after relevant DNS/configuration snapshots. Archive integrity was verified before mutation. Mail data was approximately 208 MB at backup.

The official [Stalwart recovery administrator mechanism](https://stalw.art/docs/configuration/recovery-mode/) was used temporarily with the exact existing image and volumes. Its documented normal-operation mode retained mail services while recovering access. Permanent administrative access was created and verified without resetting existing ERPlus credentials. The original container was restored, the temporary instance removed without deleting volumes, and the temporary recovery credential removed. No recovery environment variable remains on the original container.

Permanent admin credentials: `/home/youssef/.stalwart-admin-credentials.json`, owner-only 0600. No password or key is included in this report.

## Professional mailbox and DNS

`contact@youssefyouyou.com` already existed in Stalwart and was preserved. A new client app credential was issued without replacing its existing password. Display name: YoussefYouyou — Software Consultancy. Owner-only credential file: `/home/youssef/.youssefyouyou-mailbox-credentials.json`.

Verified connection settings: IMAP `mail.erplus.ma`, 993, SSL/TLS; SMTP `mail.erplus.ma`, 465, SSL/TLS; username `contact@youssefyouyou.com`. SMTP and IMAP authentication passed. Certificate verification remained enabled; the certificate covers `*.erplus.ma` / `erplus.ma` and expires 10 February 2027. No new mail hostname or certificate mismatch was introduced.

Cloudflare authoritative zone was inspected and backed up before change. New MX is `10 mail.erplus.ma`. Exactly one SPF policy remains: `v=spf1 mx -all`. Actual existing Stalwart-generated RSA and Ed25519 DKIM selectors were published. DMARC starts in monitoring mode with aggregate reports to the owner mailbox. Public DNS resolves the new records, and unrelated website records were compared unchanged. Only DKIM automatic publication was enabled for this domain, using a separate DNS-provider configuration; ERPlus provider settings were preserved.

Brevo's [shared-IP authentication guidance](https://help.brevo.com/hc/en-us/articles/12163873383186-Authenticate-your-domain-with-Brevo-Brevo-code-DKIM-DMARC) does not require inventing an SPF include for its relay. Actual recipient authentication headers, not DNS presence alone, will establish SPF/DKIM/DMARC delivery results.

## Relay investigation

The existing route initially sent only `erplus.ma` through Brevo. A separate YoussefYouyou condition was added while preserving the ERPlus condition, and settings were explicitly reloaded. The new domain uses strict TLS settings without the existing unrelated invalid-certificate fallback. The first test, sent before the configuration reload, was rejected by Gmail's direct-delivery IP policy; this is retained as a failed test, not a successful delivery.

A subsequent test was accepted by `smtp-relay.brevo.com`. This proves relay acceptance only. Gmail receipt, spam placement and recipient authentication headers are still pending. Brevo API access has been requested to investigate provider delivery/drop logs, sender authorization, domain authentication and limits. No new account, paid plan or marketing campaign was created.

## Application preparation

Prepared English/French/Arabic HTML and plain-text confirmations for project, review, agency and estimate requests, with RTL, approved embedded logo, reference, reply address, next steps and privacy text. There is no tracking pixel or promised response deadline. Internal notifications contain relevant lead details and a sign-in-protected admin link, with requester Reply-To and the professional From address.

The job retains saved leads, records per-stage failures without SMTP diagnostic strings, retries missing notifications without repeating recorded transport acceptances, and preserves existing admin retry/activity visibility. Timeout/lock/queue retry intervals are coordinated. A dedicated portfolio mail worker unit is prepared; no unrelated queue service is changed.

Local verification: 42 tests / 293 assertions passed. Twelve localized template variants and partial-failure retry behavior are covered; actual MIME includes HTML, plain text and a CID logo. Six desktop/mobile previews had no overflow; English desktop and Arabic mobile were visually inspected. Production currently remains log-only with notifications disabled until the relay receipt issue is resolved. Code preparation is not represented as deployed mail integration.

## Remaining acceptance checks

Actual Gmail receipt and headers; Gmail reply back to the mailbox; Brevo sender/domain status and limits; production form-to-CRM/admin-to-worker-to-inbox checks; actual internal/customer receipts; scoped production failure/retry verification; ERPlus inbound/outbound continuity evidence and removal of its temporary test credentials. The owner Gmail is the connected owner-controlled account; only marked infrastructure tests are sent.

## Rollback

Keep mailbox data and newly received messages. Never restore an old mail-data archive over current mail as a routine rollback. For configuration failure, restore only the reviewed affected routing/domain settings from snapshots, preserve ERPlus settings, and reload Stalwart. The original container configuration is retained. DNS rollback must be deliberate: obsolete Titan routing is not a working destination according to the owner. For Laravel failure, disable notifications, stop only the portfolio worker, restore the previous backend source/environment/configuration cache, and retain all CRM rows and queued/failed-job evidence. Do not resend any message already recorded accepted without reconciling provider logs.
