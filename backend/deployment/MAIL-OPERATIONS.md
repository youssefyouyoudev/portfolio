# Portfolio mail operations

These scripts use existing SMTP and Stalwart management credentials. They do not use a Brevo REST API key, change the website, send marketing, or modify ERPlus credentials.

## Health monitoring

Install `portfolio-mail-health.py` root-owned at `/usr/local/lib/portfolio-mail-health/` (0750), with the service/timer under `/etc/systemd/system/`. Create `/var/lib/portfolio-mail-health` (0700). The protected, root-owned `/etc/youssefyouyou/mail-operations.json` (0600) supplies `owner_email`. Keep credentials in their existing owner-only server files; do not add them to this repository.

The timer checks every five minutes. `/var/lib/portfolio-mail-health/status.json` and `journalctl -u portfolio-mail-health.service` show local health. Checks cover certificate validation/expiry, Stalwart and the portfolio worker, Laravel and Stalwart queues, failed jobs/tasks, the mail certificate renewal task, quota-rejection events, disk usage and recovery-backup freshness. A clean worker exit into systemd's normal auto-restart receives a seven-second recovery check; failed exits and a worker that remains down still alert. Alerts go only to the configured owner, with a six-hour repeat cooldown. `--test-alert` sends a clearly marked owner test, whose actual inbox receipt must be checked separately.

Observed Stalwart-to-Brevo recipients are an estimate over the retained current-container log's UTC day. They exclude other applications/channels, may miss logs outside retention, and do not establish the provider's reset window or authoritative remaining balance. Local budget warnings use 210, 255, 285 and 300 recipients. The separate hourly Codex heartbeat **Monitor shared Brevo quota** reads actual account credits through the connected Brevo plugin. It requires that connection and the device's scheduler to remain available. No connector credential is exported to the server. The exact Brevo reset time remains unverified.

Email alerts use the same delivery infrastructure being monitored. A relay outage or exhausted quota can block alert email too. The service's failed status, journal and protected JSON remain available independently; the Codex quota check provides another observation channel. Do not treat email alerts alone as a guarantee of outage detection.

## Consistent recovery backups

The installed Stalwart 1.1.0 configuration does not expose the current documentation's native backup settings. Do not inject unsupported fields or copy a running RocksDB directory file by file.

`portfolio-mail-backup.py` uses a short-lived, 2 GB LVM snapshot of the verified root logical volume. It mounts the snapshot read-only, archives the entire mail data directory including its WAL, configuration and portfolio storage, then removes the mount and snapshot. Production mail is never stopped. It separately makes a single-transaction MySQL dump, copies protected operational credentials/environment, and creates a verified Git source bundle. Secrets remain in root-only backup directories, never in logs or Git.

The timer runs daily at 03:45 UTC with up to five minutes of jitter. `/var/backups/youssefyouyou-mail/latest.json` identifies the latest completed copy; three completed copies are retained. A completion manifest records SHA-256 checksums and sizes. Incomplete copies are not selected as `latest`. On failure, check `journalctl -u portfolio-mail-backup.service`; the health monitor alerts on a failed backup service or a backup older than 36 hours.

This backup procedure is specific to the verified `/dev/ubuntu-vg/ubuntu-lv` ext4 layout. It refuses a different root device or a pre-existing snapshot mount path. After a host migration, review the origin, available volume-group space, filesystem and mounts before enabling it. Do not remove or resize the origin logical volume. Preserve the original Phase 5 rollback backups independently.

## Restore checks and safe recovery

The original archive and a fresh LVM backup were actually restored into separate directories and tested with the same Stalwart image in a network-disabled container, without published ports or production volumes. Restored inbox messages were read through TLS-verified IMAP. Separate temporary MySQL databases were imported and queried, then removed. All test containers, temporary credentials and copied test data were removed afterward.

For a recovery, first verify the backup manifest/checksums and keep the current production data intact. Restore into an isolated location, preserve the archived numeric ownership (or use the verified current volume UID/GID), and test without a network connection. Reapply credential revocations and operational changes newer than the restore point before allowing network access. Verify the host certificate, mailbox messages, SMTP credentials, CRM data and outbound queue. Reconcile recorded SMTP acceptances before resending anything. Only then plan a controlled switch; never overwrite live mail volumes or restore old SQL over the live CRM as a readiness test.

Current backups are local to the server until copied to a different failure domain. An off-server copy and its encryption/recovery key must be verified separately; a local timer alone does not provide disaster recovery against loss of the server. The private owner guide records the verified copy and key locations. Unattended off-server replication is not implied.

## Targeted DKIM rollback

YoussefYouyou mail is routed through Brevo, which signs the final, provider-transformed message. Its redundant Stalwart signing step was excluded with one `MtaStageData.dkimSignDomain` branch. The existing branches and all ERPlus settings/keys remain intact. The original DATA-stage object and change result are retained in the root-only Phase 5 evidence directory. If reverting, restore only that reviewed field and reload settings; verify Gmail headers afterward. Do not rotate working ERPlus keys or alter global signing as a shortcut.
