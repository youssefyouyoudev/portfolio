# Security headers and browser observations

28 December 2026 · **VERIFIED COMPLETE** for the baseline review and local observations. **PENDING EXTERNAL MEASUREMENT** for CSP enforcement. Keep both applications in [report-only mode](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy-Report-Only). Blocking the current violations would put hydration and administration at risk.

## Live baseline and edge correction

[Sanitized evidence](evidence/header-baseline.json) covers 11 anonymous production GETs, five local GETs and fresh Chromium contexts. The requests retained selected headers and cookie attributes only. No sign-in, form submission, chat message or payment was made.

At 19:10 UTC the [homepage](https://www.youssefyouyou.com/), [frontend admin shell](https://www.youssefyouyou.com/admin) and [Filament login](https://api.youssefyouyou.com/admin/login) each loaded a script from `static.cloudflareinsights.com` before any choice. Each attempted one `/cdn-cgi/rum` POST, intercepted before transmission. The release lead disabled [Cloudflare Web Analytics](https://developers.cloudflare.com/web-analytics/get-started/) for this domain only. Results were mixed at 19:11:18. At 19:11:34 all three pages plus [contact](https://www.youssefyouyou.com/contact) and [an Arabic case study](https://www.youssefyouyou.com/ar/projects/rifitv) returned 200 with **zero** beacon elements, script responses or attempted RUM posts. This verifies the sampled routes at this edge. Keep RUM off pending owner review.

## Header ownership

| Layer | Findings and candidate behavior |
| --- | --- |
| Cloudflare | All sampled production responses were DYNAMIC. No duplicate security headers or baseline CSP appeared. The TLS hosts returned HSTS for 31,536,000 seconds. |
| [Next.js](../../frontend/next.config.ts) | Existing HSTS, SAMEORIGIN, nosniff, strict-origin-when-cross-origin and disabled camera, microphone and geolocation remain. Public HTML can be revalidated. The legacy admin shell advertised a one-year shared cache lifetime. Its [dynamic candidate](../../frontend/app/(en)/admin/page.tsx) returned private, no-store locally. |
| API Nginx and [Laravel](../../backend/app/Http/Middleware/SecurityHeaders.php) | Nginx supplies HSTS, SAMEORIGIN and nosniff on normal responses. The baseline anonymous leads request returned 401 without the latter two headers. Laravel now supplies those on errors only, plus no-referrer and restricted device permissions. Check 200, 302 and 401 separately after release. |
| Authentication and API | Filament login was private and no-store. Its host-only session cookie was Secure, HttpOnly and SameSite=Lax. XSRF-TOKEN was Secure and Lax with JavaScript access. No website response set a cookie in the sample. API CORS returned the exact www origin and credentials. Candidate admin, login, Livewire, Sanctum, assistant, testimonial and write responses receive private no-store and same-site resource protection. No global COOP or COEP change. |

## CSP review

- The site allows its own scripts, fonts and frames. Local styles need inline CSS. Images include data, blob and the API, and workers may use blob URLs. Forms and frames are same-origin. API requests cover inquiry, assistant and revocable media. Conditional analytics sources are Google Tag Manager and the www and region1 Google Analytics hosts. A source allowance does not enable analytics.
- The JSON policy defaults to none. Filament allows same-origin scripts, fonts and connections, inline styling, local image previews and blob workers. Remote font sources were removed on 29 December. Both policies restrict framing to self. Neither allows unrestricted inline scripts or unsafe-eval. First-party report endpoints discard report bodies and return 204. Controlled browser checks retain aggregate counts.
- Chromium recorded **23, 15, 19 and 3** inline script reports on local home, contact, ERPlus and admin respectively. On home, 19 were consistent with Next.js Flight script blocks and the theme and timing snippets matched their two hashes. [Chromium](evidence/local/chromium-security.json), [Firefox](evidence/local/firefox-security.json) and [WebKit](evidence/local/webkit-security.json) each recorded 23 inline reports and zero captured runtime errors in the navigation and assistant check. That local flow mocked the testimonials response. The baseline login loaded Livewire and Bunny Fonts.

Before enforcing, resolve route-specific streamed scripts and validate authenticated Filament, Livewire uploads, hydration, previews, forms, chat and consent in isolation. [Next.js documents](https://nextjs.org/docs/app/guides/content-security-policy) why per-request nonces require dynamic rendering. Never reuse a nonce across cached responses. The separate dashboard's local-storage bearer token remains a risk to review.

The release team reported a clean local Composer audit after patching CommonMark and Pint. The lock also updates email-validator, HTML5 and Nette Utils. A tracked filename check for environment files, PEM, KEY, P12 and credential JSON matched only example environments. It cannot rule out embedded secrets.

**Rollback.** Revert the affected header configuration through the [verified release checkpoint](MASTER-CHECKPOINT.md), retain private cache controls, refresh route caches and rerun the anonymous probes. Preserve data, keys and uploads. The previous Cloudflare RUM setting was enabled with auto-install and lite mode. Re-enabling it requires a separate privacy decision.

## Release evidence

The [edge responses](evidence/release-check.json) confirm single policies on the tested application routes, no-store on both private Next entry points, all three reference feeds, admin login, private Filament redirects and the unauthenticated leads response. On 4xx and 5xx Laravel adds nosniff and SAMEORIGIN because the existing Nginx add_header directives have no always modifier for those two fields. No Nginx change was necessary. Confirmed secure, HttpOnly, Lax session cookie using case-insensitive attribute checks. The CSRF cookie remains script-readable by design. Cross-origin isolation was not introduced. The private route resource policy is same-site.

Production scripts still report inline framework execution. See the [Chromium observation](evidence/production/chromium-security.json). The application intentionally discards posted report bodies, which could include personal URLs. Controlled browser probes count directive categories only. The release retains report-only protection pending further observation. CommonMark, Pint, email-validator, HTML5 and Nette Utils lock changes resolved all findings from the pending release audits. The Ubuntu production-only lock audit and npm production audit both passed. The tracked change scan found no high-confidence credential patterns. Neither check is a guarantee against undiscovered issues.


## Signed-in follow-up on 29 December

Production served a secure sign-in form but the authenticated testimonials table tried to import its module over HTTP. The origin behind Cloudflare generated an insecure absolute path inside JavaScript. Laravel now forces HTTPS when running in production with an HTTPS application URL. No proxy trust boundary was expanded. The first successful [signed-in trace](evidence/filament-before-local-assets.json) also revealed the default avatar service. The final panel uses a fixed local SVG and the installed font stack without remote fonts.

The [final authenticated trace](evidence/filament-smoke.json) covers a real login, testimonial list, opening the draft form without submission, inquiry cohort comparison and logout. All four Livewire calls returned 200. No external HTTP hosts or script exceptions were observed. The editor produced five inline and 122 evaluation reports, the dashboard five and 57 respectively. These are counts within one controlled session. Do not enforce the current policy against Filament or add broad script exceptions. Validate a CSP-compatible Livewire and Alpine approach, review streamed Next.js scripts and retest authenticated uploads and form writes in isolation before any enforcement decision.
