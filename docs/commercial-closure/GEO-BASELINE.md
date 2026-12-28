# AI search visibility baseline

**28 December 2026 · Morocco · PENDING EXTERNAL MEASUREMENT**

The [30 neutral prompts](geo-prompts.json) and [180 planned observations](geo-baseline.jsonl) form a reproducible test plan. The OpenSEO tracker was unconfigured at the read-only check and contained no runs. No credits were spent, tracker created or schedule enabled. No neutral question was answered in this exercise.

| Measure | Observed result |
|---|---|
| Completed prompt and engine checks | 0 of 180 |
| Eligible AI answers | 0 |
| Brand mention rate | Undefined, no eligible answers |
| Owned-domain citation rate | Undefined, no eligible answers |
| Search Console `generativeAI`, 28 Nov–25 Dec 2026 | 38 impressions and 2 clicks for the domain property |

Search Console describes activity already associated with the site. It gives no observed answer for any matrix row. Keep this aggregate separate from neutral discovery, brand mentions, citations and commercial outcomes.

## Coverage and approval

Ten prompts in each language cover consulting, Laravel, ERP, SaaS, automation, CRM, agency partnerships, maintenance, integration and websites. They use natural local phrasing and similar topics across languages. Some questions differ in intent, so compare the same exact prompt over time. Morocco is the **search market** even when a prompt mentions an overseas client.

| Test group | Planned | State on 28 Dec | One-off estimate | Scheduled estimate per check |
|---|---:|---|---:|---:|
| French · five connected surfaces | 50 | PENDING OWNER APPROVAL | 760 credits | 584 credits |
| Arabic · five connected surfaces | 50 | PENDING OWNER APPROVAL | 640 credits | 592 credits |
| English · same surfaces | 50 | BLOCKED · unsupported language for Morocco in this estimator | Unavailable | Unavailable |
| Bing/Copilot · all languages | 30 | BLOCKED · no connected integration | Unavailable | Unavailable |
| French and Arabic combined | 100 | Estimate only | 1,400 credits | 1,176 credits |

Figures come from the release team's OpenSEO `estimate_ai_visibility_cost` checks using the corresponding language objects in the JSON, including location code 2504 and five engine IDs. They are point-in-time credit estimates. The one-off and scheduled figures describe alternatives. Neither implies an available balance, monetary price or authorization to spend. Refresh estimates before any approval, with an explicit total cap and run count. Do not substitute another country for English or another engine for Copilot.

The five estimator surfaces are ChatGPT, Gemini, Perplexity, Google AI Overviews and Google AI Mode. Bing/Copilot has a separate planning ID and is excluded from estimator payloads. A no-cost, owner-authorized manual run may form a separate series if the exact surface and market are available under provider terms. Do not merge observations from different methods into one trend.

## Repeatable collection and scoring

1. Freeze these prompts as version 1. Start a new dated result file outside the original baseline for each round. Keep the ID, question, locale, surface, country and order unchanged. Record UTC observation time, run ID, provider, displayed model or surface version if available, language, region, device, sign-in state, search mode and personalization settings. Use a clean session per prompt, no prior brand context, no follow-ups and no hints to include a website.
2. Preserve the first complete answer and visible source panel where permitted. Use a restricted evidence reference, with personal account details removed. Record the actual competitor names, cited URLs, supporting sources and any factual errors. Leave unavailable fields null. An observed empty list means a reviewer checked and found none. Retain failed attempts and explanations separately. Log any retry as another attempt without replacing the first valid result.
3. For completed checks use `answer_produced=true` for a substantive generated answer. A returned search page without an AI answer is an observed `false` and is ineligible. Record failures, restrictions, region mismatches, timeouts and unavailable engines separately with null answer fields. Count one eligible answer per prompt, engine and round when the requested conditions held and the answer and citation panel could be inspected. Report incomplete evidence separately. Avoid treating a missing source panel as confirmed absence of citations.
4. Mark `brand_mention` true for an explicit YoussefYouyou name in the answer or an unambiguous reference to Youssef Youyou as this consultant. Ignore a bare domain in the source panel, another person with a similar name or an unrelated ERPlus mention. Mark `owned_domain_citation` true only for an actual answer citation whose resolved hostname is `youssefyouyou.com` or `www.youssefyouyou.com`. Save original links and verified destinations. A third-party profile, lookalike hostname or unlinked mention does not qualify. Count each flag at most once per answer.
5. Review claims about the consultancy against the current [services](https://www.youssefyouyou.com/services), [prices](https://www.youssefyouyou.com/pricing), [founder](https://www.youssefyouyou.com/about) and [project evidence](https://www.youssefyouyou.com/projects). Record accuracy as supported, mixed, contradicted, unverifiable or not applicable, with reasons. Do not infer absent facts, registrations, customer outcomes or rights. Have a second reviewer check ambiguous matches.
6. Divide eligible answers containing the brand by **all eligible answers** for the mention rate. Use the same denominator for answers citing the owned domain. Show numerator, denominator and coverage per engine, language and topic, plus unanswered, failed and unrun counts. Leave both rates undefined at zero eligible answers. Compare only matched rows between rounds, alongside full-round coverage. Counts for a handful of answers cannot establish a ranking change.

## Crawler access observed on 28 December

The [Next.js rules](../../frontend/app/robots.ts) and local build at port 3155 expose the canonical sitemap, allow public pages and disallow seven private or operational prefixes. [Cloudflare's managed robots documentation](https://developers.cloudflare.com/bots/additional-configurations/managed-robots-txt/) describes prefixing its managed block to an existing successful origin response. The live [www robots file](https://www.youssefyouyou.com/robots.txt) returned two bodies on repeated public reads.

| UTC, 28 Dec | Client and encoding | HTTP and decoded bytes | What was present |
|---|---|---|---|
| 19:08:37 and 19:08:39 | python-requests/2.32.5 · identity and gzip | 200 · 2,915 | Managed block, seven origin exclusions and [www sitemap](https://www.youssefyouyou.com/sitemap.xml) |
| 19:08:35 and 19:08:45 | Python-urllib/3.14 · identity and gzip | 200 · 2,676 | Managed block only, private/no-store cache directive |
| 19:08:22 | [Apex](https://youssefyouyou.com/robots.txt) · Requests | 200 · 2,676 | Managed block only |

Both www variants included `search=yes,ai-train=no,use=reference`. GPTBot and Google-Extended were explicitly disallowed. The observed file did not single out OAI-SearchBot, PerplexityBot, Googlebot or Bingbot for exclusion. [OpenAI distinguishes search and training crawlers](https://developers.openai.com/api/docs/bots), [Perplexity documents its search crawler](https://docs.perplexity.ai/docs/resources/perplexity-crawlers) and [Google explains the scope of Google-Extended](https://developers.google.com/crawling/docs/google-extended). A robots response alone cannot prove verified bot access, index inclusion, model access or citation.

Repeat both reads after release. Compare Cloudflare request logs for the sample identity requests, Ray IDs `a712dac0fd70e3b5-LIS` and `a712dacc3bf6f45b-CDG`, against origin status and verified crawler requests. Check redirects, challenges, edge rules and sitemap retrieval before attributing a cause. Keep administrative authorization independent of crawler directives. No crawler impersonation, policy exceptions or changes to training restrictions are required for this review.

## 90 days of measurement

| Dates | Work and evidence |
|---|---|
| 28 Dec 2026 · day 1 | Preserve v1 and current status. Recheck the sitemap and crawler variation. Obtain a spend decision or identify an authorized free method. The first real run establishes the measured baseline. |
| 11 and 25 Jan 2027 · days 15 and 29 | Recheck eligibility and permitted surfaces. Repeat approved groups with fixed settings. Capture coverage, competing domains, errors and independent sources. Record GSC activity separately over equal windows. |
| 8 and 22 Feb · days 43 and 57 | Repeat. Check whether evidence is missing on the most frequently misrepresented topics. Compare against the [buyer guide calendar](CONTENT-EDITORIAL-REVIEW.md), original screenshots and verifiable case limitations. Correct factual errors only after review. Log publication dates. |
| 8 and 22 Mar · days 71 and 85 | Repeat. Review recurring citations and accuracy by engine and language, compare matched prompts and inspect changes in coverage. Prepare only relevant, independently supportable references for owner review. |
| 27 Mar · day 90 | Deliver counts and rates, coverage, unknowns, changes, source evidence and next decisions. If blocked, report the remaining gap and retain null results. No paid run, external publishing or outreach is scheduled. |

## Rebuild or verify the planning file

Run this Python 3 block from the repository root. It has no network calls. It validates the original file if present and recreates only a missing planning file. Each JSON line represents one planned observation. All measurement fields start null.

```python
import json
from pathlib import Path
from collections import Counter

root = Path('docs/commercial-closure')
groups = json.loads((root / 'geo-prompts.json').read_text(encoding='utf-8-sig'))
rows = []
fields = ('observed_at_utc run_id surface_version session_settings answer_produced '
          'eligible brand_mention owned_domain_citation cited_urls competitors '
          'answer_accuracy supporting_sources raw_evidence failure_detail').split()
for group in groups:
    lang = group['languageCode']
    assert group['locationCode'] == 2504
    for prompt in group['prompts']:
        for engine in [*group['engines'], 'bing_copilot']:
            reason = ('no_connector' if engine == 'bing_copilot' else
                      'unsupported_en_ma' if lang == 'en' else 'credits_unapproved')
            rows.append(dict(
                id='/'.join(['v1', lang, prompt['topic'], engine]),
                market='Morocco', location_code=2504, language=lang,
                topic=prompt['topic'], prompt=prompt['text'], engine=engine,
                status='PENDING OWNER APPROVAL' if reason == 'credits_unapproved' else 'BLOCKED',
                reason=reason, **dict.fromkeys(fields)))
assert len(rows) == len({r['id'] for r in rows}) == 180
assert len({r['prompt'] for r in rows}) == 30
assert all(r[key] is None for r in rows for key in fields)
assert Counter(r['reason'] for r in rows) == Counter(
    no_connector=30, unsupported_en_ma=50, credits_unapproved=100)
payload = ''.join(json.dumps(row, ensure_ascii=False) + '\n' for row in rows)
target = root / 'geo-baseline.jsonl'
if target.exists():
    assert target.read_text(encoding='utf-8') == payload
else:
    target.write_bytes(payload.encode('utf-8'))
print(len(rows), Counter(r['reason'] for r in rows))
```
