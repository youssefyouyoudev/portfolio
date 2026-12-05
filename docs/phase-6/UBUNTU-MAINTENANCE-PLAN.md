# Ubuntu maintenance and reboot plan — NOT AUTHORIZED FOR EXECUTION

Audit: 5 December 2026. Proposed window **03:00–04:00 Africa/Casablanca**, date to be approved. Server clock is UTC: convert the approved date explicitly with `TZ=Africa/Casablanca date`; do not assume a permanent offset during Ramadan. No packages were installed or server rebooted in this phase.

## Actual audit

Ubuntu 24.04.5 LTS, running kernel **6.8.0-147-generic**. Reboot-required lists gnome-shell, libc6, linux-base and installed kernels 6.8.0-149 / 151. A restart is pending from previous changes; this is not evidence that every outstanding update needs reboot.

Cached APT simulation: **127 upgraded, 0 new, 0 removed, 4 held back**; package lists dated 4 December. Security-status reports **25 ESM Apps updates**, subscription not enabled. No subscription activated. Exact CVE criticality is **not yet established**; refresh package metadata and reconcile Ubuntu Security Notices/package changelogs inside the approved maintenance review before selecting packages. Do not report zero critical vulnerabilities from a package-count audit.

Installed: Nginx 1.24.0-2ubuntu7.21; PHP-FPM 8.3.35 (third-party repository); MySQL 8.0.46; Docker CE 29.8.2; Node 22.23.3; systemd 255.4-1ubuntu8.18. Simulated changes include systemd, Docker/containerd, Node, PHP 8.3/8.4/8.5 and Tailscale. These may restart hosted workloads or change runtime behavior. Do not perform an unattended blanket upgrade or release upgrade to 26.04.

Root filesystem about **91% used, 8.9 GB free**; /boot 12% used. RAM 7.8 GB, about 3.8 GB available; swap 3.9/4.1 GB occupied at audit. VG has 135.42 GB unallocated; this is not filesystem free space. No volume resized. Free-space/headroom review is a prerequisite for package downloads and restore staging; do not delete release rollback artifacts or mail archives automatically.

Enabled and active: Nginx, PHP8.3-FPM, MySQL, Docker, Cloudflare Tunnel, Tailscale, PM2, cron, UFW, portfolio mail-health and backup timers. Portfolio/ERPlus/Youpanel workers enabled; RifiTV worker was in its automatic restart cycle during one sample. Stalwart restart policy **unless-stopped**. PM2 saved inventory matches seven current applications: portfolio, control panel, RifiTV, ERPlus presentation/landing, FreeOpenAI and AyaKantana.

Startup ordering: Nginx/Docker/cloudflared follow network-online; MySQL requires root mount; PM2 follows network.target. Portfolio worker follows network-online and required mounts and has Restart=always/5 s, allowing database readiness retries. PM2 does not wait for every upstream API; post-boot smoke tests remain mandatory. Cron and timers are enabled, not proof every individual task ran successfully.

Two audit failures: (1) mail-health falsely flagged an untouched future-scheduled DMARC aggregate report; a narrow tested fix is prepared. (2) Certbot's 4 December failure concerns **blog.youssefyouyou.com and invoix.youssefyouyou.com**. Do not confuse these legacy certificate failures with the accepted Stalwart ACME renewal setup. Their challenge/dependency remediation remains a separate pre-maintenance issue; no unrelated service changed.

Read-only baseline acceptance runner executed 27 checks and correctly returned nonzero: **telenador.ma does not resolve from the server**, and **rifitv-queue is repeatedly exiting with status 1** (610,714 accumulated restarts, Restart=always). This is not a harmless clean worker recycle. No RifiTV application/configuration or DNS was changed. Treat these as pre-existing service exceptions requiring investigation before any reboot acceptance. The runner was expanded to include additional discovered API/blog/FreeOpenAI hosts; their final baseline must be reviewed too. Physical-console and firmware power recovery remain untested.

Expanded runner actually executed **31 checks: 28 passed, 3 exceptions** — TeleNador DNS, blog.youssefyouyou.com DNS and the failing RifiTV worker. Portfolio/ERPlus and the other tested HTTPS hosts, portfolio API, database ping, Nginx configuration, mail TLS and required remaining services passed. These are read-only baseline checks, not an actual reboot or fresh email receipt test. Certbot legacy renewals remain separately documented failures. Unit-template verification and 13 Python tests passed on the production host; no R2 timer installed or enabled.

## Recovery gate

Tailscale SSH currently works. LAN address was observed, but independent LAN login, physical attendance, BIOS/UEFI power-on-after-loss and a hardware/hypervisor console are **UNVERIFIED**. Tailscale and Cloudflare Tunnel depend on this server and are not independent recovery consoles. Owner must confirm physical/recovery-console availability and firmware settings before approving reboot. Keep an SSH session open, but do not rely on it surviving reboot.

Latest accepted backup manifest dated 4 December 20:51 UTC; daily timer next scheduled around 03:45 UTC with jitter. Existing isolated restoration verification and encrypted PC copy remain accepted. PC ciphertext size 154,122,337 bytes; protected Windows DPAPI key is separate. Recheck the latest success immediately before maintenance; do not reuse this historical timestamp as proof of a future backup.

## Exact preflight commands — read-only

```bash
date -u; TZ=Africa/Casablanca date
uname -r; cat /var/run/reboot-required.pkgs
df -h / /boot; free -m; sudo vgs
apt-get -s upgrade
pro security-status
systemctl --failed --no-pager
systemctl list-timers --all --no-pager
sudo nginx -t
sudo mysqladmin ping
sudo docker inspect --format '{{.HostConfig.RestartPolicy.Name}}' stalwart
pm2 status
python3 backend/deployment/phase6-post-maintenance.py
sudo cat /var/backups/youssefyouyou-mail/latest.json
```

Capture full configuration/package inventory privately with mode 600; never upload .env or mailbox archives into Git. Save `dpkg-query -W`, `apt-mark showhold`, service unit overrides, Nginx configuration, MySQL grants/schema backup, Docker inspect output and PM2 dump in the approved encrypted recovery set. Docker/PM2 full dumps may contain credentials and must not be printed in chat. Preserve previous kernels and tested Next build `/var/www/youssefyouyou-releases/phase6-before-30d1015.next`.

## Execution after explicit final approval only

1. Require current backup success, verified recovery access, sufficient root-space headroom and green baseline checks or an explicitly accepted existing exception. Resolve certificate challenge failures separately before treating automation as green.
2. Run `sudo apt-get update`, then repeat `apt-get -s upgrade`; review exact package versions/security notices. Save downloadable rollback packages where available. Package downgrade is not a guaranteed database/configuration rollback; restore the tested encrypted backup when formats change. Do not remove old kernels.
3. Install only the reviewed package list, in small dependency groups during the approved window. Use `sudo apt-get install --only-upgrade <reviewed-package-list>`; the placeholder must be replaced with the reviewed list, not pasted literally. Do not run `dist-upgrade`, `autoremove`, Docker image updates or `do-release-upgrade` in this window.
4. Recheck Nginx/PHP config, database and workloads after each group. If regressions occur, stop further updates and restore reviewed packages/configuration. Never recreate Docker mail volumes.
5. After owner confirmation at the final reboot gate, use `sudo shutdown -r +1 'Approved maintenance'`. Cancel with `sudo shutdown -c` if gates fail. This command has **not** been executed.
6. Expected reboot interruption **2–10 minutes**, with the whole hour reserved for package and recovery work; estimate only. All websites/APIs, mail transport/IMAP, CRM, queues, scheduled jobs and tunnels on this host may be interrupted. Brief mail deferral/retry is expected; do not claim zero downtime.

## Post-boot acceptance and rollback

Run `backend/deployment/phase6-post-maintenance.py` as the owner with sudo access; it performs read-only HTTPS/TLS/service/configuration checks and returns nonzero on failure. Also compare `pm2 jlist` against saved app names without exposing environment values, check MySQL databases and each app's API health, inspect queues/failed jobs, backup/monitor timer last results and firewall state. Review `journalctl -b -p err` privately. Genuine owner-authorized mail receipt tests can be scheduled for that maintenance window; TLS handshakes alone do not establish delivery.

If remote access fails after ten minutes, use the confirmed physical/independent console, check boot/device/network status, select the previous kernel in GRUB if necessary, then restore service configuration or the isolated-tested backup. Avoid speculative remote power cycles. For portfolio-only rendering regression, preserve the current failing build, restore the retained `.next` artifact and its matching Git source, reload only `youssef-frontend`, and repeat the smoke checks. Do not roll back unrelated ERPlus services.

Acceptance: every baseline healthy website/API returns expected status, all saved PM2 apps and required units recover, MySQL responds, Stalwart is running with original volumes and valid TLS, no new failed queue jobs, timers enabled with fresh success, and confirmed SSH plus independent recovery remains available. Until an approved real maintenance/reboot exercise succeeds, this is a **tested read-only audit and prepared procedure**, not a demonstrated reboot recovery.

Reference: [Ubuntu security notices](https://ubuntu.com/security/notices). Private full evidence: `/home/youssef/portfolio-phase6-private/maintenance-audit.json` and security-status captures.
