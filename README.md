# Youssef Youyou Portfolio

Production-minded full-stack portfolio for [YoussefYouyou — Software & AI Consultancy](https://www.youssefyouyou.com/).

Professional contact and profile details are maintained in `frontend/content/professional-contact.json` and used by the website, public profile API and document generators.

- `backend`: Laravel API CMS, MySQL schema, Sanctum admin auth, Resources, Form Requests, seed data, media uploads, contact messages and CV download tracking.
- `frontend`: Next.js 16, TypeScript, Tailwind CSS 4, Framer Motion, SEO routes, responsive portfolio UI and a hidden `/admin` CMS dashboard.
- `deploy`: Nginx production configs for `youssefyouyou.com`, `www.youssefyouyou.com` and `api.youssefyouyou.com`.

The public site has no promoted admin links. Admin access is available at `/admin` and authenticates against the Laravel `/api/admin/login` endpoint.

For a new local setup, set `ADMIN_INITIAL_PASSWORD` securely before seeding. Existing admin passwords are preserved. Never use a published shared password. Do not seed production content during a release.

Run backend:

```bash
cd backend
composer install
php artisan migrate --seed
php artisan storage:link
php artisan serve
```

Run frontend:

```bash
cd frontend
npm install
npm run dev
```

Production backend:

```bash
cd backend
composer install --optimize-autoloader --no-dev
php artisan migrate --force
php artisan storage:link
php artisan config:cache
php artisan route:cache
php artisan optimize
```

Production frontend:

```bash
cd frontend
npm install
npm run build
npm run start
```

Main docs: `DEPLOYMENT.md`.

Consultancy rebrand: `docs/rebrand/`. Review `09-PRODUCTION-DEPLOYMENT.md` before releasing this branch. Browser checks: run the frontend production server on port 3100, then `npx playwright test`. Backend checks: `php artisan test` (in-memory SQLite, array mailer).
