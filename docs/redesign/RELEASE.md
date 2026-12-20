# Owner review and rollback
This is a local candidate. No live actions have been taken. The preview build uses the reviewed seed and a loopback API. Never copy its .next output to production.

1. Review QA_REPORT.md and browser evidence, resolve outstanding gates and agree on a release commit. Require owner approval before merge and deployment.
2. Follow the host checks in ../../DEPLOYMENT.md. Record the running revision, frontend process, environment and release path. Preserve server drift. Back up code, locked dependencies, current build, configuration, database and uploads in restricted storage. Verify restore separately.
3. In a separate release directory run npm ci, npm run lint and npm run build from frontend with the established production environment. Exclude preview overrides. No Laravel migrations, composer changes, DNS, credential, CRM or payment changes are required.
4. Before promotion verify a staging copy with the approved API catalog, localized prices and articles. Run contact tests with staging mail and CRM sinks, check real mobile devices, theme persistence, consent, no-WebGL mode, redirects and metadata. Do not send test leads to production.
5. Once approved, switch the existing frontend process to the built release using the host's current deployment procedure. Check /, /ar, /fr, /projects/erplus, /pricing, /start-project, /robots.txt and /sitemap.xml. Check logs, assets and response status.
6. If a regression occurs restore the previous release pointer and frontend environment, restart the same process and repeat smoke checks. Keep all incoming inquiries. No database rollback is needed for these changes.

The read-only Filament inquiry pages are a separate Laravel code change. A frontend build alone will not include them. For a future approved backend release, verify discovery of the inquiry list and detail routes, admin access, the frontend CRM destination and any existing server-only resources in staging. Roll back the backend code and its generated caches together if needed. The resource requires no schema change.
