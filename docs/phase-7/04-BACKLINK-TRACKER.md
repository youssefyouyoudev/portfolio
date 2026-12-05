# Search Console, sitemap migration and backlink tracking

## Evidence status

Owner-reported observations on 5 December 2026: property `sc-domain:youssefyouyou.com`;20 total web clicks displayed;45 indexed/97 non-indexed pages; sitemap `https://youssefyouyou.com/sitemap.xml` marked Success, submitted 9 July 2026 and last read 18 July 2026,60 discovered pages. One Laravel/Vite assets article showed 281% impressions growth over the displayed comparison period. Exact date windows, absolute impressions and permission level were not supplied; no CTR, date-specific total, attribution or causal gain is inferred.

Independent current execution: canonical production crawl 148 pages; www canonicals and reciprocal localized links passed at the accepted baseline. The authenticated browser bridge fails before opening the session with `failed to write kernel assets: The system cannot find the path specified. (os error 3)` through both documented browser and Windows entry points. Plugin discovery finds OpenSEO installed, but this chat exposes no callable OpenSEO tools; its actual GSC data connection/permissions remain unverified. No credential, token or new API key requested. Previously reported dashboard access is not denied; it is not currently operable through this execution surface.

## Concrete migration/inspection procedure

Independent public routing check: both HTTP and HTTPS apex sitemap URLs redirect in one 308 hop to the canonical www sitemap, which returns 200 with 148 URLs, all on HTTPS/www. The root entry without a trailing slash is the same canonical host, not an apex URL. The existing submission therefore reaches the current sitemap today; whether Google reprocessed it after July remains an authenticated GSC question. [HTTP/XML evidence](evidence/sitemap-routing.json).

1. In Settings → Users and permissions, verify owner/full-user role for the domain property; keep any existing verification token intact. Confirm public DNS verification is not confused with account permission.
2. Inspect both apex and www sitemap HTTP chains. The submitted apex sitemap may redirect normally; a Success status with a July last-read date is not evidence that the current 148 URLs were processed. Submit the canonical `https://www.youssefyouyou.com/sitemap.xml` once after authenticated access is restored and submission authority confirmed; retain the old entry while comparing results rather than deleting useful history.
3. Export Page indexing with reason counts and sample URLs. Classify redirects/apex duplicates, alternate canonical pages, intentional noindex utility/admin/legal pages and removed pages separately from crawl errors or unexpectedly excluded canonical service/case/article pages. Never request indexing for all 97 URLs indiscriminately.
4. URL Inspect homepage, one canonical EN/FR/AR case/service, `/cv` and the actual Laravel/Vite article URL: record indexed status, last crawl, robots availability, referring sitemap, declared canonical and Google-selected canonical. Use Live Test to distinguish current rendering from stale indexed data. Google may select a canonical differently; HTML declarations alone do not prove selection.
5. Export Performance for explicit last 28 days versus preceding 28 days, and 90 days for context. Preserve search type, timezone, query/page/country/device, clicks, impressions, CTR and position. Compare matching windows and do not label the owner's 281% display as a measured result of this release.
6. Export Links → External links/top linking sites and linking pages. Import source/destination pairs into the private database, then verify actual public anchors. Sampling is not an exhaustive backlink index.

Official references: [permissions](https://support.google.com/webmasters/answer/7687615?hl=en), [URL Inspection](https://support.google.com/webmasters/answer/9012289?hl=en), [reports](https://support.google.com/webmasters/answer/9133276?hl=en), [request recrawling](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl). These describe the procedure, not completed authenticated actions.

## Actual sampled backlink audit

Eight public source pages were checked: six actual project domains plus the official GitHub profile and portfolio repository. **github.com** contained a verifiable public anchor to the portfolio. This is an owner-controlled reference, not independent editorial endorsement. One project domain was unreachable; absence of a link on the sampled homepage does not prove absence across an entire domain. No increase in external authority score is claimed. [Dated source/destination/rel evidence](evidence/backlink-sample.json).

The private SQLite `backlinks` table stores source URL/domain, destination, relevance, verified date, acquisition status, rel and approval reference. Proposed profiles/credits stay proposed until a real published source page and link are observed. Outbound social anchors on the portfolio never count as inbound backlinks. Refresh qualified links monthly and after any approved publication; no background publication or monitoring automation is created here.

## Seobility

Previous independently verified score 90/100 belongs to application c2753c2, with 63 and 80 earlier. The normal free quota was exhausted on 5 December. Do not repeat analyses to bypass it, buy a plan or create another account. A Phase 7 score remains **AWAITING VERIFICATION** until a normal permitted check is available. Lighthouse and local crawl results remain separate measurements.
