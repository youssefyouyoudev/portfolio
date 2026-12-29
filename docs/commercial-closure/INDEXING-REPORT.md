# Search coverage and discovery

**PENDING EXTERNAL MEASUREMENT** for Google’s recrawl. See [URL inspections and daily data](search-console.json), [baseline crawl](before.json), [local crawl](local.json) and [release crawl](production.json).

## Observations from Search Console

The connected sc-domain:youssefyouyou.com property returned 858 impressions and 10 clicks from 28 November through 25 December 2026. The calculated CTR is 1.17% and the impression-weighted position from daily rows is about 20.84. The preceding baseline of 929 impressions, 10 clicks, 1.08% and about 22 overlaps this window. The change is 71 fewer impressions with flat clicks. Neither window measures this release. In a separate generative AI search slice, 38 impressions produced two clicks. Those are Google search measurements, outside the neutral AI answer denominator.

The small query and page sample includes 23 impressions at 13.1 for “saas development agency morocco” and 7 at 8.3 for “developpeur laravel maroc”. Neither pair produced a click. Keep accent variants and landing pages separate. Query samples do not sum to site totals.

On 28 December, 19 individual URL inspections returned the following statuses.

| Google state | URLs on www.youssefyouyou.com |
|---|---|
| Submitted and indexed, Google chose the declared URL | /, /fr, /ar, /services, /pricing, /projects/erplus, /contact, /fr/developpeur-laravel-maroc, /services/saas-development-morocco, /services/custom-software-development |
| Crawled duplicate, Google chose /contact | /start-project |
| Unknown to Google in the inspection snapshot | /projects, /projects/talibconnect, /fr/projects/talibconnect, /ar/projects/talibconnect, /projects/rifimedia, /projects/rifitv, /fr/start-project, /ar/start-project |

An unknown URL has no confirmed Google crawl here. It is neither evidence of a penalty nor proof of a robots exclusion. Dates and selected canonicals are retained when available. These 19 inspections cannot establish coverage of the whole sitemap.

## Corrections

[Contact](https://www.youssefyouyou.com/contact) now directs existing project questions, partnerships, general questions and reviews. [Start a project](https://www.youssefyouyou.com/start-project) explains a new brief, the existing toolchain, decision makers, acceptance tests and budget or time constraints. Each offers a relevant link to the other. Both keep their existing forms, localized URLs and self-canonicals. Reassess consolidation only if the new versions remain duplicates after recrawling and visitors do not benefit from distinct entry points.

Before release all 151 submitted-in-file entries passed the HTTP and canonical checks, but 38 had no incoming links from other crawled pages. There were three title collision groups and three description collision groups. Contact, project scoping, regional service navigation and localized metadata resolve these locally. The 30 new guide URLs have relevant links from their language’s [blog](https://www.youssefyouyou.com/blog). The crawl counts distinct paths from server HTML and excludes self-links from incoming links. A JSON-LD parse plus type and guide checks does not certify eligibility for rich results. Cloudflare-dependent robots variation is documented in [GEO](GEO-BASELINE.md).

## Monitoring

The [www sitemap](https://www.youssefyouyou.com/sitemap.xml) is the current public file. The connected Search Console integration exposes performance and URL inspection. No submission or indexing-request action was available there. Verify the current www file in Search Console Sitemaps, submit it once if missing, then request individual recrawls of the two conversion URLs and priority case studies through the owner interface if eligible. Do not use the restricted Google Indexing API. IndexNow acceptance only confirms submission to participating engines.

Every Monday save the complete 28-day range and compare with a non-overlapping previous period. Record clicks, impressions, CTR, average position, language, query and URL. Check the sitemap read date, redirects, deliberate exclusions, duplicates and Google-selected canonicals. Inspect the 19 URLs above and a rotating sample of new guides until all 30 are covered. Retain before and after crawl dates. Investigate new 4xx, noindex or nonreciprocal alternates immediately, and evaluate qualified inquiries separately from traffic.

## Live verification on 28 December

[Production crawl](production.json) passed all 181 sitemap entries with zero HTTP or metadata errors, broken extra destinations, orphans, duplicate title or description groups or nonreciprocal alternate pairs. Raw HTML checks found one H1 and parseable schema on each. All 30 guides passed the individual checks and their 54 distinct internal destinations resolved. The original Python urllib client separately encountered a 403 on the edge. The documented rerun uses the same Requests client as the site crawl. This is an edge variation to monitor alongside the robots observations. All three canonical apex redirect probes passed.

[OpenSEO submission record](evidence/indexnow.json) confirms 64 changed or new URLs submitted to IndexNow with none skipped. No paid checks or Google indexing API calls were made. A subsequent Google-selected canonical has not yet been observed.
