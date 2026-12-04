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

Titan history remains unavailable. Existing certificates expire on 10 February 2027; automatic Stalwart renewal is verified below. The shared Brevo free-plan quota is now monitored without a new API key; no paid upgrade was authorized. DMARC remains in monitoring mode pending broader legitimate-sender coverage. The additional YoussefYouyou signature warning was remediated in the final verification below; ERPlus signing was preserved. The owner revoked the exposed API key, its rejection was verified, and its obsolete server copy was removed. The owner Gmail is the connected owner-controlled account; only marked infrastructure tests are sent. No inbox placement guarantee is inferred for other recipients or future correspondence, and no 9.5/10 quality score is claimed from mail activation alone.

The functional mail-activation acceptance checks passed with the explicit owner-approved provider tracking exception. Fresh post-cache website tests persisted in CRM, were visible through the authenticated admin API, were processed automatically by the production worker, produced actual owner inbox notifications, and produced actual Gmail customer inbox confirmations with SPF/DKIM/DMARC pass. Test authentication headers and IDs are retained privately. No sale, payment, marketing send or universal deliverability claim is inferred from these tests.

## Rollback

Keep mailbox data and newly received messages. Never restore an old mail-data archive over current mail as a routine rollback. For configuration failure, restore only the reviewed affected routing/domain settings from snapshots, preserve ERPlus settings, and reload Stalwart. The original container configuration is retained. DNS rollback must be deliberate: obsolete Titan routing is not a working destination according to the owner. For Laravel failure, disable notifications, stop only the portfolio worker, restore the previous backend source/environment/configuration cache, and retain all CRM rows and queued/failed-job evidence. Do not resend any message already recorded accepted without reconciling provider logs.

## Final security and operational verification — 4 December 2026

The following checks were performed after the owner revoked the exposed API key. No replacement API key was generated, no subscription was purchased, no website redesign was performed and no commercial outreach was sent.

### 1. Revoked API key rejection

At 20:20 UTC, a TLS-verified request from the previously authorized production server to Brevo `/v3/account` returned HTTP 401, code `unauthorized`, message `Key not found`. This confirms key rejection, rather than an IP-allowlist failure. The sanitized result is retained privately.

### 2. Obsolete server copy and references

The exact key was searched in the relevant server secret directory, private Phase 5 work directory and backend configuration/source scope before removal; only the designated credential file matched. `/etc/youssefyouyou/secrets/brevo-api.key` was deleted. No active mail configuration depends on that file. The health monitor checks that it does not reappear. Historical report references describe the completed remediation and contain no key value.

### 3. Independent SMTP credentials

Laravel's cached SMTP credential matches its separate send-only mailbox credential, uses `smtps` on `mail.erplus.ma:465`, and is not a Brevo REST API key. Stalwart's existing relay has its own SMTP authentication secret and verified TLS to `smtp-relay.brevo.com:465`. Actual messages delivered after API revocation prove neither production path depends on the revoked key. No working SMTP password was rotated.

### 4. Professional mailbox inbound and outbound

A fresh owner Gmail message was received in the professional IMAP inbox using certificate-verified authentication. Professional outbound tests reached the actual Gmail inbox after revocation and after the targeted signing fix. This is recipient evidence, not SMTP acceptance alone.

### 5. Gmail inbox and authentication

The fresh clean-signature test reached Gmail INBOX with SPF pass, exactly one aligned Brevo DKIM signature passing, and DMARC pass. Fresh French project and Arabic website-review confirmations also reached INBOX with all three passing and no malformed-signature warning. Private Gmail header evidence and message references are retained.

### 6. Production inquiry notifications and confirmations

Actual public French project and Arabic review forms returned 201 and displayed success, before and after the signing change. All four owner notifications were found exactly once in the professional inbox. Fresh customer messages included the approved CID logo and HTML/plain-text alternatives. The four bounded QA rows were archived and soft-deleted after evidence preservation; existing CRM rows were untouched. The earlier Brevo tracking exception remains explicitly owner-approved.

### 7. ERPlus continuity

The same fresh Gmail inbound test was received in both `contact@erplus.ma` and `massine@erplus.ma`. Both outbound tests reached Gmail INBOX with SPF/DKIM/DMARC pass. An additional contact test after the signing change also reached INBOX. Temporary QA app passwords were then revoked and their files removed. Original mailbox credentials, message stores, routing, signing keys and other-domain signing branches were preserved. ERPlus retains its pre-existing extra upstream signature warning; it was not changed as part of this targeted remediation.

### 8. Queues and failed jobs

Laravel notifications remain enabled with SMTP; the dedicated worker is active. Inspections found zero pending Laravel jobs, zero failed jobs and zero Stalwart queued messages. The five-minute health service checks queue age, failed jobs and failed Stalwart tasks, retaining a protected status JSON and system journal independent of successful alert-email delivery. An actual monitor test email reached the owner Gmail inbox.

### 9. Certificate renewal automation

The certificate used by SMTP/IMAP is the existing wildcard ERPlus certificate covering `mail.erplus.ma`, expiring 10 February 2027. Stalwart's ERPlus domain has automatic certificate management through its existing Let's Encrypt DNS-01 provider, with `R23` renewal timing. Its pending `AcmeRenewal` task is scheduled for **11 January 2027 at 12:24:23 UTC**. The YoussefYouyou mailbox uses this hostname/certificate; no separate certificate is needed for its email address. Current SMTP/IMAP certificate verification passes. A future CA challenge was not forced as a test. The monitor checks that the renewal task exists, alerts on failed tasks, and warns below 21 days of certificate validity. The unrelated Certbot timer was inspected but is not represented as the mail certificate's renewal mechanism.

### 10. Shared Brevo quota and monitoring

The newly available connected Brevo account tool independently confirmed at 20:34 UTC: Free plan, `sendLimit`, **300 daily allowance, 276 remaining, 24 consumed, 8% utilization**, relay enabled. Daily reset and no rollover are documented by [Brevo](https://help.brevo.com/hc/en-us/articles/208580669-FAQs-What-are-the-limits-of-the-Free-plan); the exact reset time was not exposed or assumed.

The configured thresholds are **70%: 210/90; 85%: 255/45; 95%: 285/15; 100%: 300/0** (consumed/remaining). An active hourly Codex heartbeat, **Monitor shared Brevo quota**, reads authoritative provider-wide credits through the existing connected plugin. It tracks threshold transitions, recovery, plan changes and connector failures, without storing connector credentials on the server or generating a key. It requires the connected account and the device scheduler to remain available.

Separately, `portfolio-mail-health.timer` inspects local Stalwart relay usage and quota-rejection events every five minutes. Its log-based counts are explicitly estimates over a UTC observation window, exclude other Brevo channels and never replace actual provider balance. Local status therefore does not claim provider-wide verification. Email alerts can be blocked by the same relay/quota outage; systemd state, journal and protected JSON remain available. No sending limit or campaign was changed.

### 11. Malformed DKIM investigation and targeted remediation

An actual locally delivered message had two separate, well-formed Stalwart signatures. Its Brevo-relayed counterpart showed a combined, corrupted upstream signature plus Brevo's valid final signature, localizing the observed transformation to the relay path. Brevo also transforms message content for its approved tracking, making the final relay signature the useful recipient-facing signature.

Using the documented [Stalwart signing-domain expression](https://stalw.art/docs/mta/authentication/dkim/sign/), one branch excludes redundant upstream signing only when `sender_domain == 'youssefyouyou.com'`. The full prior DATA-stage object was backed up, settings were reloaded, and every other field/branch was compared unchanged. Keys and DNS records were retained. Actual subsequent Gmail headers show one valid Brevo signature and SPF/DKIM/DMARC pass without the malformed warning. ERPlus signing was not altered. The rollback field and procedure are recorded in the operations guide.

### 12. Backup and restoration readiness

The original stopped-store mail archive was actually restored into an isolated, network-disabled container using the exact existing Stalwart image, with no published ports or production volumes. Five original accounts loaded; real messages were read from both ERPlus inboxes over verified TLS. The original SQL archive separately restored 38 tables and the original two CRM rows into a temporary database. These tests did not overwrite production.

A fresh LVM point-in-time backup was then taken without stopping production mail. The complete RocksDB directory and WAL were captured together, with configuration, storage, a transactional SQL dump, protected recovery credentials/environment and source bundle. A completion manifest verifies checksums/sizes. That fresh copy was also restored in a network-disabled container: six accounts loaded and real messages were read from all three tested inboxes, including the professional mailbox. Its SQL dump restored 38 tables and 13 rows including QA history. All test containers, copied stores, temporary credentials and temporary databases were removed afterward.

`portfolio-mail-backup.timer` now runs daily at 03:45 UTC with bounded jitter and retains three completed copies. The backup helper validates the actual LVM/ext4 origin, cleans up its short-lived snapshot, verifies archives/source, and advances `latest.json` only after completion. A first source-bundle attempt safely failed Git ownership checks; scoped per-command trust fixed it, the incomplete copy was removed, and the next backup completed. No production mail restart was needed. The health monitor checks backup failures and freshness. Off-server copy verification is recorded in the closing release evidence below.

Operations and recovery procedures: [MAIL-OPERATIONS.md](../../backend/deployment/MAIL-OPERATIONS.md). Protected backup and credential files are never committed. No guarantee of future renewal, uninterrupted third-party service, universal inbox placement or zero-loss recovery is inferred from these tests.

### Closing release evidence

- The operations implementation was pushed to `main` and installed from verified source revision `52c5e455348af67ef0c3a6e6ba55dff1587db042`. No frontend source or approved brand asset changed during this final verification. The running frontend build remains `io-w3PvHB1r9B4jVhVA1B`.
- The completed recovery point `backup-20261204T205104Z` includes 14 verified files and that source revision. An AES-256 GnuPG-encrypted copy was transferred to the owner's PC. Its encrypted SHA-256 matched, it actually decrypted there using the Windows-user DPAPI-protected key, and every internal file matched the manifest. Temporary plaintext archives/passphrase copies and the server transfer directory were removed. The private guide is `C:/Users/youssef/.codex/private-mail/phase-6-recovery/RECOVERY-GUIDE.md`. This is an off-server copy, not a claim of geographic off-site storage or unattended replication.
- The final connected-provider observation at **20:59 UTC** showed **273 remaining, 27 consumed, 9%** of the shared 300-email allowance after the authorized operational tests. The server independently observed 28 relay-accepted recipients over its UTC log window, not 28 provider-consumed credits; earlier provider-rejected tests demonstrate why these figures must remain separate. Neither monitor assumes an exact provider reset time.
- Actual monitor alert and recovery messages reached Gmail INBOX with SPF/DKIM/DMARC pass. One alert exposed an expected clean hourly worker recycle being classified as an outage. The monitor was corrected to recheck only that clean auto-restart after seven seconds; four focused tests cover recovery, failed exits, stopped workers and restarts that remain down. The original mail container remains running with its original named volumes and has not restarted during this verification.
- Final local health checks show SMTP notifications enabled, an active inquiry worker, zero Laravel jobs, zero failed jobs, zero Stalwart queued messages, no quota-rejection events and a pending January 11 ACME renewal. Both monitoring timers are enabled. All temporary ERPlus QA credentials, isolated restore containers/databases and four new QA leads were cleaned up or archived as appropriate. The revoked API credential file remains absent.

Remaining operational limits are the existing Brevo tracking exception, unknown exact daily reset time, device/connector availability for authoritative quota polling, the pre-existing ERPlus extra-signature warning, and the lack of unattended/geographically separate off-server replication. Local daily backups and a tested encrypted PC recovery copy are in place. Host login also reported pending OS updates and a required reboot; these were not assessed or applied in this mail-focused verification. None of these is represented as a guarantee of future inbox placement, a full host vulnerability audit or automatic disaster recovery across both devices.
