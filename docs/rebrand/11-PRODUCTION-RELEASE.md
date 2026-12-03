# Production release — 3 December 2026

The owner explicitly authorized pushing to GitHub `main` and deployment over the existing Tailscale/SSH connection. Credentials are not stored in this repository.

## Preflight findings
The server checkout is based on the same original commit but contains uncommitted Filament 3 installation/configuration and a prior Next.js update. Those production changes were preserved in a restricted server backup. The existing Filament panel provider, dependency and asset-publication hook were reconciled into source control rather than discarded. PHP-FPM uses PHP 8.3; Composer resolution retains PHP 8.2 compatibility. The existing frontend process, proxy and filesystem paths were verified directly. Other hosted applications are outside this release.

The code/archive and compressed database backup were created and integrity-checked before modification. Database contents, credentials and private backup locations are not included in this report. Next.js build workers are limited to two to reduce memory pressure on the shared server.

## Release progress
Git publication, isolated server build, restored-database migration check, production switch and smoke tests will be recorded after each completes. No seeding, record deletion, DNS changes or unrelated service restart is part of this release.
