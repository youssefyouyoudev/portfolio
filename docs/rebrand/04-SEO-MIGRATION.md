# URL preservation and SEO

No old public route is intentionally removed or redirected. Existing `/services/[slug]`, `/locations/[slug]`, `/blog/[slug]`, `/projects/[slug]`, CV and recruitment routes retain their destinations. Existing French SEO pages and `/ar/web-developer-nador` remain intact. The URL map is therefore identity mapping for every pre-existing route. Use the baseline Git tree and sitemap for the exact historical slug lists.

| Previous path | Result |
|---|---|
| `/` | Same URL, new consultancy homepage |
| `/services`, `/pricing`, `/about`, `/contact` | Same URL, new commercial presentation |
| `/projects`, `/projects/{slug}` | Preserved work and case study URLs |
| `/blog`, `/blog/{slug}` | Preserved editorial URLs |
| `/services/{historic-slug}` | Preserved detailed content |
| `/locations/{slug}` | Preserved; no new city doorway pages added |
| `/fr/developpeur-*`, `/ar/web-developer-nador` | Preserved localized SEO pages |
| `/cv`, `/cv-download`, `/work-with-me`, recruitment pages | Preserved secondary journeys |
| `/admin`, `/admin/leads` | Private APIs require authorization; noindex metadata |

New pages are additive: six core commercial services, `/solutions`, `/start-project`, `/free-website-audit`, `/for-agencies`, `/morocco`, `/international`, `/how-we-work`, `/faq`, privacy/cookies notices, and a nonbinding project scope planner. Localized core journeys use `/fr` and `/ar` with canonical and hreflang alternates. No IP-based redirect.

The sitemap must list only real published routes. Legal draft terms should remain noindex. Localized project summaries explicitly link to English long-form case studies until their full translations are ready; do not advertise full editorial localization as complete. Google/AI rankings and search volumes have not been measured or promised.

Before release: crawl the old sitemap against staging, check all redirect/alias behavior and translated canonicals, inspect Search Console, submit the new sitemap after approval and monitor 404s and impressions. Preserve existing valuable URLs unless a future evidence-backed migration justifies a permanent redirect.
