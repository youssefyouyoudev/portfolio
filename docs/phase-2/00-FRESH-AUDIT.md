# Fresh audit — 4 December 2026

Baseline: `1695f316a7e07cf9aaeb96e2721c004431ae0974`. Work branch: `codex/phase-2-commercial-excellence`. Baseline working tree was clean. Phase 1 production remains unchanged by this branch.

## Public production check

Eight public GET checks returned HTTP 200: homepage, projects, ERPlus, French and Arabic homepages, website review, robots and sitemap. See `production-readonly-audit.json` for timestamps, cache and HSTS headers. No production forms were submitted and no production database was changed during Phase 2.

## Inconsistent content: actual cause

The source used separate rendering systems: the new consultancy Home/Pages components and older standalone English project index/detail pages. Existing API normalization and project enhancement data also retained older descriptions and staging labels. This is a source/content divergence, not evidence of a browser-only cache failure.

Public responses also expose Next ISR with `s-maxage=300` and a long stale-while-revalidate window; API fetches revalidate after 300 seconds. A `STALE` response is normal ISR behavior, not proof of a bad release. A release must deploy source and matching `.next` artifacts together, restart the correct PM2 process and verify actual response text and assets. Cloudflare headers alone cannot prove source freshness.

## Implemented response

The project library and English project detail shell now use the consultancy Frame. ERPlus and TeleNador have dedicated multilingual evidence pages. The homepage preserves the supplied portrait, logos, colors and themes; it uses actual product captures where available and a text treatment for private infrastructure. Website review is a separate single-step form. An RTL honeypot overflow and local image-preview redirect failure were found during browser checks and corrected.

## Unavailable evidence

The user confirmed the delivered Student Transportation source is not available yet. Sanitized publication is authorized, but implementation claims and screenshots remain withheld. SMTP is not configured for real delivery in the known production baseline. No new claim of delivered email is made.
