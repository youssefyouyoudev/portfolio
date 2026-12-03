# Initial audit — 3 December 2026

## Baseline and rollback
Repository: frontend and backend share one Git repository. Clean initial working tree on `main` at `a12ff3eb7f7a4469ef1f2ef4fd3adb4d6a0328f8`. Implementation branch: `codex/yy-2027-consultancy`. Restore the previous release from that commit if needed; do not reset a working tree containing later work. Database backups and staging validation are required before deployment. No production changes are authorized by this implementation.

## Existing architecture
Next.js 16.2.9, React 19, TypeScript, Tailwind 4, next-themes, Lucide, Framer Motion. Laravel 12, PHP >=8.2, Sanctum, Pest. Custom Next.js administration backed by authenticated Laravel CMS endpoints; Filament is not installed. Existing models cover projects/galleries, blog/categories/tags, services, settings, contacts, chatbot leads, profile content, experience and CV downloads. Reuse these systems.

Public API collections are throttled. Contact messages are stored synchronously; there is no existing lead email notification. Admin routes require Sanctum and admin middleware. Existing generic settings support JSON content and public/private visibility. Existing service fields include price labels. Database environment values were not printed or changed.

Repository deployment templates include TLS/reverse proxy for the frontend and TLS/PHP-FPM for the API. The existing deployment guide references process management and backups. Environment variable names were inventoried without printing values: public site/API and analytics configuration; Laravel app, CORS/Sanctum, database, mail, queue/cache/storage and chatbot provider configuration. Actual production processes and environment remain unverified.

## Public comparison
Read https://youssefyouyou.com/ on 2026-12-03. Public homepage uses the old cartoon, technology-first copy, mixed French/English, CV promotion and many sections. Repository confirms these patterns. Existing indexed service, location, blog, project and recruitment routes must stay accessible. https://erplus.ma/ responds with a public ERP/product marketing website. This verifies the official public link, not tenant adoption, customer counts or production quality of authenticated workflows.

## Priority defects and risks
1. Contact form sends project types and budget labels rejected by Laravel enum validation: launch-blocking conversion failure.
2. Old violet/cyan colors, old logo and 3D illustration conflict with supplied identity.
3. Recruitment CTAs compete with business inquiries.
4. Only a few localized SEO pages exist; complete translated commerce journeys do not yet exist.
5. Contact pipeline only supports read/archive. No history, follow-up or value reporting.
6. Existing fallback project previews are showcase images; their authenticity as application screenshots is unverified. Never label these as verified screenshots.
7. README contains a published seed password; remove it and require secure owner configuration. Production credential rotation must be verified by the owner.
8. Analytics load without an explicit consent gate. Do not transmit inquiry fields or query strings to analytics.

## Implementation order
Approved brand assets and reusable semantic design tokens; server-rendered commercial homepage; preserve old URLs; six business service categories; honest work/status presentation; existing price preservation pending approval; accessible inquiry flow compatible with existing API; additive contact pipeline; French/Arabic commerce routes and RTL; consent-aware analytics; meaningful API and browser tests; release/rollback and sales documentation.

## Asset inventory
All source files copied byte-for-byte from the user's attachments:
- `frontend/public/brand/yy-ribbon-light.png`: attachment 1.
- `frontend/public/brand/yy-ribbon-dark.png`: attachment 3.
- `frontend/public/brand/founder-original.png`: attachment 4, approved wide founder photograph. No face modification.
- `docs/rebrand/approved-homepage-reference.png`: attachment 2, paired design reference, not an implementation screenshot.
Both supplied ribbon files have the approved geometry. Their names designate intended theme usage; visual contrast must be checked in both themes. Brand-folder originals remain untouched; optimized derivatives may only resize/encode/trim transparent margin without changing the artwork.

## Boundaries
Pricing changes, legal assertions and payment policies remain subject to owner approval. No external test mail, outreach, production migrations, DNS changes or traffic switch. Performance and accessibility targets remain targets until measured.
