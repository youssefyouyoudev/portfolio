# Local mobile performance — 3 December 2026

Measured against the local Next.js production server at `http://127.0.0.1:3100`, using Lighthouse 13.7.0 with default mobile simulation. The release run was performed after the browser suite finished, without concurrent browser-test load. These are single-run laboratory results on the development host, not production field metrics or a guarantee for real visitors.

| Check | Final release run | Brief target |
|---|---:|---:|
| Performance | 98 | 90+ |
| Accessibility | 100 | 95+ |
| Best practices | 100 | 95+ |
| SEO | 100 | 95+ |
| Largest Contentful Paint | 2.4 seconds | <=2.5 seconds |
| Cumulative Layout Shift | 0 | <=0.1 |
| Total Blocking Time | 60 ms | Lab diagnostic; not INP |
| Field Interaction to Next Paint | Not measured | <=200 ms |

Final evidence: `lighthouse-mobile-release.report.html` and `lighthouse-mobile-release.report.json`. Run timestamp: `2026-12-03T22:02:18.052Z`. No Lighthouse run warnings.

## Changes measured
The first mobile run scored 89 performance, 100 accessibility, 96 best practices and 92 SEO, with 3.2-second LCP and 230-ms TBT. It revealed an eager chatbot API request failing CORS from localhost, unnecessary animation code on initial load, vague offer links and missing hero request priority. The assistant now loads on request; the hero has an explicit high priority; offer links are descriptive; redundant brand accessible naming was removed.

An intermediate run performed while the browser suite was consuming CPU scored 76 performance, with 690-ms TBT. It is retained as `lighthouse-mobile-final.*` for transparency and is not the isolated release measurement. The next isolated check scored 98, followed by the final release check above after persistent market selection was added. Do not compare concurrent-load timing with an isolated run as if all conditions were identical.

## Implementation details
Approved originals remain intact; responsive Next.js images use optimized WebP derivatives. Fonts are served through Next.js font output. Content is server-rendered with revalidation where appropriate. Large historic animation/chart components are not imported by the new homepage. The existing assistant is deferred until requested. Layout boxes reserve image space. Reduced-motion preferences are supported.

## Limits and next measurement
No production mobile network, cache/CDN behavior, real-device INP, Search Console field data or authenticated admin performance has been measured. Repeat staging checks with actual API/media configuration, then use real visitor data to prioritize improvements. Lighthouse accessibility and SEO scores do not replace manual audits, legal review, content verification or real search outcomes.
