# Professional email activation — production verification

4 December 2026. The mailbox and production inquiry emails are active. Actual Gmail inbox receipt with SPF, aligned DKIM and DMARC pass was verified after DNS cache expiry. The mission and the owner's subsequent migration/recovery authorization were read completely. No commercial outreach was sent. The owner-approved Brevo tracking exception and operational limitations are recorded below.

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

A subsequent test was accepted by `smtp-relay.brevo.com`, but Brevo's actual event log showed an error: the sender was invalid because the domain was not registered/authenticated. API access was established using a root-only credential file after the owner authorized the production server IP in Brevo. No key is included here.

Registered the existing domain in the existing Brevo account and published its actual generated verification TXT and two DNS-only DKIM CNAME records (`brevo1` and `brevo2`). All pre-existing records were compared unchanged. The existing single DMARC policy was retained; no second policy or speculative SPF include was added. Brevo reports the domain verified/authenticated, both DKIM records valid, and the new sender active without SPF/DKIM errors. The existing shared relay is enabled; the account is on a free send-limit plan (296 remaining credits at the first account inspection; tests consume credits). No paid plan or campaign was created, and existing suppressions were not changed.

Actual owner Gmail inbox receipt is verified for mailbox outbound tests and Laravel confirmations; a Gmail reply was found in the professional mailbox by authenticated, read-only IMAP search. Early recipient headers after publication reported SPF pass, Brevo DKIM “no key,” and DMARC fail. Public DNS and independent verification of the exact received signature already passed. At 20:03 UTC (21:03 Morocco), a fresh test after cache expiry reached Gmail INBOX with **SPF pass, DKIM pass (`d=youssefyouyou.com`, selector `brevo1`), and DMARC pass**. The earlier failures remain documented rather than rewritten as successes. An additional malformed upstream Stalwart signature is visible in both the original ERPlus flow and the new flow; it does not prevent the valid aligned Brevo signature/DMARC from passing. No working ERPlus signing configuration was changed.

## Application preparation

Prepared English/French/Arabic HTML and plain-text confirmations for project, review, agency and estimate requests, with RTL, approved embedded logo, reference, reply address, next steps and privacy text. There is no tracking pixel or promised response deadline. Internal notifications contain relevant lead details and a sign-in-protected admin link, with requester Reply-To and the professional From address.

**Owner-approved provider exception:** the templates add no tracking, but inspection of delivered mail/provider events revealed Brevo's automatic tracking. Brevo's [29 October 2026 documentation](https://developers.brevo.com/changelog?rl_entry=184d74014eef) restricts recipient pixel removal to Enterprise; merely passing the option on a free account is ignored. Automatic website emails were briefly held while this conflict was raised. The owner explicitly authorized “Allow existing Brevo tracking for now”; notifications were then re-enabled. This is not a claim that delivered emails are pixel-free. No plan upgrade, new relay or ERPlus tracking change was made.

The job retains saved leads, records per-stage failures without SMTP diagnostic strings, retries missing notifications without repeating recorded transport acceptances, and preserves existing admin retry/activity visibility. Timeout/lock/queue retry intervals are coordinated. A dedicated portfolio mail worker unit is prepared; no unrelated queue service is changed.

Local verification: 42 tests / 293 assertions passed, including a repeat after deployment preparation. Twelve localized template variants and partial-failure retry behavior are covered; actual MIME includes HTML, plain text and a CID logo. Six desktop/mobile previews had no overflow; English desktop and Arabic mobile were visually inspected.

Code `af5e775c56e1d7be5be3812f8713d23089ea16e3` was pushed to GitHub `main` and fast-forwarded on production using a verified Git bundle when the server Git SSH key required an unavailable passphrase. The existing Next.js artifact was preserved; no frontend source rebuild was needed. A consistent portfolio database/storage/environment/source backup was taken before deployment. Laravel config and Blade caches compiled successfully.

The subsequent privacy disclosure change at `671d2191b9e0ca4e18d32c7410e413833f3287fb` did require a frontend build. Local production build and TypeScript checks passed. Production was built in an isolated release directory with the existing protected frontend environment and locked dependencies; all three privacy routes passed before switching. The prepared build `io-w3PvHB1r9B4jVhVA1B` was switched into service, retaining prior immutable chunks and the complete previous artifact at `/var/www/youssefyouyou-releases/phase5-before-671d219.next`. Only the portfolio frontend was reloaded. Live English/French/Arabic privacy pages passed browser checks for the provider disclosure and mobile overflow. Home, API profile and the approved email logo returned 200 afterward. Hero/face/logo source assets were not edited.

Production SMTP uses the verified public hostname on port 465 with `smtps`, the professional From address, and a separate send-only app credential. IMAP mailbox access using that send-only credential is denied. An empty `MAIL_URL` override discovered during real integration was corrected to `null`; all unrelated environment settings were retained. Notifications are enabled and `portfolio-inquiry-worker.service` is enabled/active as `www-data`, consuming only this application's database mail/default queues. Its unit passed systemd validation. Other applications' workers were not restarted.

## Production evidence

| Check | Verified result |
| --- | --- |
| SMTP / IMAP login and TLS | Passed with certificate verification enabled |
| Public inbound SMTP | STARTTLS certificate verification passed; unauthenticated external relay rejected with 550; no test message body transmitted |
| Gmail to professional mailbox | Actual IMAP inbox receipt |
| Recipient authentication | Fresh Gmail message: SPF pass, aligned Brevo DKIM pass, DMARC pass |
| Professional mailbox to Gmail | Actual Gmail INBOX, not SPAM |
| Gmail reply | Actual professional IMAP inbox receipt |
| French project / Arabic review forms | Real public UI submissions returned 201; success visible; no mobile overflow |
| CRM persistence | QA leads persisted before email work |
| Admin visibility | Authenticated production origin admin API returned the QA leads; test token revoked |
| Owner notification | Exactly one actual IMAP inbox notification for each active-mail form test; requester Reply-To verified |
| Customer confirmation | Actual Gmail INBOX receipt in French and Arabic, approved CID logo; English confirmation also received. Fresh post-cache French project and Arabic review confirmations both passed SPF, aligned DKIM and DMARC |
| Received message format | Both fresh customer messages contain text/plain, text/html and the embedded approved PNG |
| Scoped transport failure | Only a QA process used an unreachable SMTP port; lead and failure activity survived |
| Retry | Saved QA lead subsequently delivered owner/customer messages; repeat invocation did not add accepted stages |
| Queue | Worker processed the real form jobs; jobs=0 and failed_jobs=0 at inspection |
| ERPlus continuity | Both contact and massine received inbound tests and delivered outbound tests into Gmail INBOX |
| ERPlus authentication | Working contact test had SPF/DKIM/DMARC pass; its existing extra signature warning was preserved |
| Cleanup | Temporary ERPlus test app credentials revoked; seven bounded owner QA leads archived and soft-deleted after evidence preservation; original leads and mailbox messages preserved |

Private evidence includes provider JSON, DNS before/after snapshots, message references/headers, browser form screenshots and job/activity records. Owner test addresses and secrets are excluded from this public report. Early failed Titan/direct-route/provider tests are retained as failed baselines, not counted as delivery successes.

The secure client setup guide is outside Git at `C:/Users/youssef/.codex/private-mail/phase-5/MAIL-CLIENT-SETUP.md`. It contains verified Gmail mobile/Outlook/Thunderbird settings and only the protected credential location, not a password. The domain registry currently reports expiration on 3 December 2027 and `pending transfer`; no registration or transfer settings were changed.

## Operational limitations and follow-up

Titan history remains unavailable. Existing certificates expire on 10 February 2027 and must continue renewing through the existing infrastructure. The Brevo free-plan quota is shared and should be monitored; no paid upgrade was authorized. DMARC remains in monitoring mode pending broader legitimate-sender coverage. The extra upstream signature warning remains, while aligned Brevo DKIM and DMARC pass. The API key supplied in chat should be replaced/revoked through the owner's provider account after diagnostics; its protected server copy is root-only and no key was committed or included in this report. The owner Gmail is the connected owner-controlled account; only marked infrastructure tests are sent. No inbox placement guarantee is inferred for other recipients or future correspondence, and no 9.5/10 quality score is claimed from mail activation alone.

The functional mail-activation acceptance checks passed with the explicit owner-approved provider tracking exception. Fresh post-cache website tests persisted in CRM, were visible through the authenticated admin API, were processed automatically by the production worker, produced actual owner inbox notifications, and produced actual Gmail customer inbox confirmations with SPF/DKIM/DMARC pass. Test authentication headers and IDs are retained privately. No sale, payment, marketing send or universal deliverability claim is inferred from these tests.

## Rollback

Keep mailbox data and newly received messages. Never restore an old mail-data archive over current mail as a routine rollback. For configuration failure, restore only the reviewed affected routing/domain settings from snapshots, preserve ERPlus settings, and reload Stalwart. The original container configuration is retained. DNS rollback must be deliberate: obsolete Titan routing is not a working destination according to the owner. For Laravel failure, disable notifications, stop only the portfolio worker, restore the previous backend source/environment/configuration cache, and retain all CRM rows and queued/failed-job evidence. Do not resend any message already recorded accepted without reconciling provider logs.
