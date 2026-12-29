# RiFiTV and RiFiMedia case study review

28 December 2026 · **VERIFIED COMPLETE** for the source review and the local browser checks described below. Production synchronization and release checks are tracked separately in [the release report](PRODUCTION-RELEASE.md).

The [previous assessment](../commercial-excellence/FINAL-SCORECARD.md) rated both presentations 7.5/10. Its open questions concerned provider rights and account completion. The revised case studies explain the parts a visitor can see and the engineering that supports them. The 8.5/10 goal remains an editorial target. No external quality score, client result or conversion change was measured.

## RiFiTV

[English](https://www.youssefyouyou.com/projects/rifitv) · [Français](https://www.youssefyouyou.com/fr/projects/rifitv) · [العربية](https://www.youssefyouyou.com/ar/projects/rifitv)

On a day with no fixtures, a football fan still needs a way to check the rest of the week. The [homepage](https://rifitv.com/) showed the date, zero matches, competition filters and a **View Matches** link. The [full schedule](https://rifitv.com/matches) offered date, region and competition controls with TV information on some historical fixtures. Both public pages returned HTTP 200 during a read-only Chromium check.

The local Laravel routes and controllers confirm that the public match list is paginated, detail lookups require a published match and publication and channel assignments sit behind authentication. The playback endpoint has a separate rate limit. The fixture and result synchronization, homepage cache refresh, stream health and cleanup tasks implement queue jobs. This architecture allows schedule queries to run separately from provider updates. It gives no runtime measurement of freshness, playback reliability or server load.

The [desktop capture](../../frontend/public/images/projects/phase3/rifitv/hero.webp) and [mobile capture](../../frontend/public/images/projects/phase3/rifitv/mobile-20261228.webp) both show genuine empty days. No player was started. No embedded stream, media ownership, provider agreement, licensing, uptime, rights or audience figures were verified. Obtain authorization and current service evidence before expanding those claims.

## RiFiMedia

[English](https://www.youssefyouyou.com/projects/rifimedia) · [Français](https://www.youssefyouyou.com/fr/projects/rifimedia) · [العربية](https://www.youssefyouyou.com/ar/projects/rifimedia)

A Moroccan Smart TV customer can check device support and read how account information will be handled before signing in. The [homepage](https://rifimedia.com/), [services page](https://rifimedia.com/services) and [trust center](https://rifimedia.com/trust-center) returned HTTP 200 with readable public guidance even with JavaScript disabled.

The local Laravel web routes, page controller and Blade views support the described separation between public guidance and sign-in. Onboarding actions require authentication. Plan writes also use a dedicated rate limit and an administrator check in the controller. No private account was used and no payment, support request or editorial action was attempted. The evidence covers device assistance and public policies. It establishes no licensed catalogue, newsroom workflow, support resolution rate or completed onboarding.

The [services capture](../../frontend/public/images/projects/phase3/rifimedia/services.webp) is the revised lead image. The [original homepage](../../frontend/public/images/projects/phase3/rifimedia/hero.webp) remains in the gallery with its original typography. The [desktop trust center](../../frontend/public/images/projects/phase3/rifimedia/trust.webp) and [mobile view](../../frontend/public/images/projects/phase3/rifimedia/mobile-20261228.webp) show the public policies available before account access.

## What was checked

The six source WebPs were visually inspected. Desktop images are 1440 × 900 captures from 4 December. New mobile images were captured from the public sites in Playwright at 390 × 844 on 28 December. They show public interfaces and contain no private account screens. The service page displays the site's public business contact details.

| Local Chromium check on port 3155 | Observed result |
| --- | --- |
| Project listings and case studies in EN, FR and AR | Three listings and six detail routes returned 200. Cards linked to the correct localized detail pages. The six pages fit a 390 px viewport and Arabic used RTL. |
| Gallery controls | All 18 localized selections loaded a decodable image and matched the expected alt text, visible caption and pressed state. All six mobile image dialogs opened and closed with Escape. |
| Metadata and public links | All six pages matched the reviewed headline and description. Each had a self-canonical on www, EN, FR, AR and default alternates, localized Article data, matching Open Graph and Twitter images and the intended live-site link. |
| Commercial journey | All 12 related-service links and six localized inquiry links returned 200. Each service response contained the relevant case URL. RiFiTV led to custom software and RiFiMedia to a business website. No inquiry was submitted. |
| Visual sampling | Reviewed desktop and mobile captures in light and dark presentation, including Arabic mobile headings and gallery controls. Browser emulation provides no physical-device evidence. |

The first browser pass exposed a 390 px capture enlarging to 1,348 × 2,918 in a desktop dialog. It also showed that the previous RiFiMedia cover clipped a word within the source website. A second Chromium pass at 1,440 × 900 confirmed that all six localized dialogs loaded the original WebP directly at 390 × 844. All three RiFiMedia cards now use the services image. Both projects' localized titles, descriptions, contribution text and social images matched the updated catalog. RiFiTV now emphasizes the verified schedule and competition filters.

Comparing the [catalog](../../frontend/content/case-studies.json) to baseline `9bc3e97` showed changes only to `rifitv` and `rifimedia`. No project was removed. For an API-backed release, compare the deployed CMS values before merging just these two changes. Preserve owner edits and all other galleries, including Talib Connect and ERPlus. Check the catalog response and all six localized galleries after the Next.js cache refresh. No changes were made to the two source applications during review.


**DEPLOYED AND VERIFIED.** The release guard matched the published catalog with the earlier eight reviewed cases. Only the two RiFi records changed, in a transaction. The public API matched the new gallery and locale data. The six localized pages exposed the reviewed summaries, mobile captures and cover metadata. See [release probes](evidence/release-check.json), [RiFiMedia mobile](evidence/production/chromium-fr-light-390-mobile-proof.jpg) and [RiFiTV](evidence/production/chromium-en-dark-1440-mobile-proof.jpg).
