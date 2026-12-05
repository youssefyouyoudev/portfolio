# Encrypted off-site replication — approval pending

Inspection: 5 December 2026. Cloudflare account `c02ffeccd98d83ab8eb136883d3a0b44`, displayed name `Contact@youssefyouyou.com's Account`.

The authenticated bucket-list API returned HTTP 403, code 10042: **Please enable R2 through the Cloudflare Dashboard.** R2 activation is therefore required before bucket inspection/creation. No suitable bucket has been verified. No billing was activated and no data transferred.

## Proposed destination and cost

Private Standard-class bucket `youssefyouyou-private-backups`, jurisdiction **eu**. A Western Europe location hint alone does not guarantee EU residency. Jurisdiction is immutable after creation. S3 endpoint: `https://c02ffeccd98d83ab8eb136883d3a0b44.eu.r2.cloudflarestorage.com`. Public development URL and custom domains must remain disabled; do not bind public Workers.

Measured existing compressed encrypted recovery archive: **154,122,337 bytes**, approximately 0.154 GB. At this size, seven daily copies occupy about 1.079 GB; 30 copies about 4.624 GB, plus manifests and growth. Propose 30 daily copies, a 7 GB warning and 9 GB stop/owner review threshold. This estimate covers the measured protected backup set, not every unrelated hosted project or future mailbox growth.

Current Standard list rates: $0.015/GB-month; Class A $4.50/million; Class B $0.36/million; no egress fee. Account-shared monthly allowance: 10 GB-month, one million A, ten million B. Approximately 30 uploads, daily listings/HEAD checks and one full monthly restore are far below operation allowances. Expected incremental charge **$0 only if shared free allowance remains available**. Without storage allowance, 4.624 GB rounds up to five GB-month, about **$0.075/month storage**, before shared-operation overages/taxes. Cloudflare rounds billable units upward. Do not promise a hard billing cap from local alerts.

Sources checked 5 December 2026: [R2 pricing](https://developers.cloudflare.com/r2/pricing/), [jurisdiction restrictions](https://developers.cloudflare.com/r2/reference/data-location/).

## Prepared security and execution design

1. Retain daily local backup success and manifest validation as prerequisites. Encrypt the archive locally with GPG AES-256 using a protected passphrase file; never place the key inside the archive or bucket. Existing protected PC recovery material remains separate.
2. Dedicated S3 Object Read & Write credentials restricted to this one bucket, no account-wide/admin token. Proposed root-only file `/etc/youssefyouyou/secrets/r2-backup-credentials.env`, mode 600, root:root. This file and credentials have **not** been created. Scope should permit PUT, HEAD, GET, LIST and retention deletion only within the approved bucket.
3. Upload ciphertext under a unique dated staging key. Read it back and compare SHA-256 before writing a final success manifest. A successful HTTP upload alone is insufficient. No success marker until ciphertext and local backup manifest pass integrity checks. Lifecycle aborts incomplete multipart uploads; incomplete runs alert and cannot trigger deletion of the last good copy.
4. Retain 30 completed daily copies only after an approved restore test; never delete the newest verified recovery point. Failed/unverified uploads are excluded from recovery inventory. Keep local retention unchanged.
5. Daily timer after the local backup completes, with flock, bounded retries and a nonzero failure exit. Existing operational alert channel reports transfer failures, stale latest success and capacity thresholds; alerts must identify local estimates versus provider-wide usage.
6. Isolated restore: download a selected ciphertext to a private temporary directory, compare checksum, decrypt with the separately held key, verify every manifest file, restore databases/mail configuration into isolated targets only, record results, then securely remove temporary plaintext. Never overwrite live mail/database state as a test.

## Owner actions before any transfer

Prepared implementation: `backend/deployment/portfolio-r2-backup.py` and disabled service/timer/alert templates. Its actual server dry run verified **14 manifest files, 154,105,365 compressed bytes**, with approval and credential files absent; no network operation occurred. Five integrity/authorization tests pass. Execution requires a protected root-owned approval record, exact EU destination/private-access approval and bucket-scoped credentials. The optional boto3 dependency, unit installation, restore test and transfer path remain untested/not enabled pending activation and approval. Retention deletion is gated on an accepted isolated restore test. A verified ciphertext readback precedes the final success marker. A 7 GB warning and 9 GB stop use local bucket estimates, not an authoritative account-wide bill.

- Explicitly approve R2 activation/billing terms, EU bucket creation, budget/retention and production-data transfer after reviewing this proposal.
- Review Moroccan personal-data processing and cross-border obligations with CNDP; encryption alone does not establish compliance. [CNDP transfer guidance](https://www.cndp.ma/transfert-de-donnees-a-letranger/) states that the underlying processing declaration/authorization must be approved before a transfer authorization is granted.
- Confirm the separate decryption-key recovery custodian and approve bucket-scoped credential creation/storage. No new Brevo API key is involved.
- Verify activation, jurisdiction and disabled public access in the actual account before enabling the replication timer. Until then, replication remains **NOT ENABLED**.
