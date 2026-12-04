# Performance report

Fresh local production-build mobile Lighthouse measurements, 4 December 2026:

| Run | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
|---|---:|---:|---:|---:|---:|---:|---:|
| Concurrent with screenshot tests | 85 | 100 | 100 | 100 | 2.51 s | 0 | 464 ms |
| Idle after browser suite | 96 | 100 | 100 | 100 | 2.37 s | 0 | 179 ms |

Raw evidence: `lighthouse-home-mobile.json` and `lighthouse-home-mobile-idle.json`. The first result is retained rather than hidden. Heavy concurrent browser work is a plausible confounder; the idle measurement is the more representative local release check. These are two individual lab runs, not a statistical median or real-user field results.

The idle homepage meets the requested 90+ performance, 95+ accessibility and 2.5-second LCP targets in this local test. Field INP and real-user Core Web Vitals are not measured. New galleries load optimized local WebP images and preserve dimensions; original PNGs stay in documentation rather than in the main page payload. No third-party video autoplay or new animation library was introduced.

Production must be measured again after an approved traffic switch. The prior Phase 1 public result is historical evidence, not a Phase 2 production score. Local loopback latency does not establish CDN or international network performance.
