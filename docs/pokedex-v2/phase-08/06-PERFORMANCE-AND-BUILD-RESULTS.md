# Performance and build results

## Build and dependency review

| Check | Result |
|---|---|
| `npm run build` | Passed under Next 15.5.29 and Node 24.14.0. Generated 26 pages. Compiler first-load JS is 124 kB at root and 125 kB for main sections and project details. |
| `npm run lint` and `tsc --noEmit --incremental false` | Passed. The repository has no configured test script. Final browser assertions ran against `next start`. |
| Production smoke | The Next development overlay was absent. Deliberate 404 requests behaved as expected. Installed Next package has no bundled guide directory, so the matching Next 15 documentation was used for responsive image and metadata behavior. |
| Impeccable detector | Four mechanical border notices point to the pre-existing unused portrait-focus corner rules in the legacy stylesheet. The final components do not introduce those patterns. |
| Dependency maintenance | Updated Next and its matching ESLint config from 15.5.23 to 15.5.29. Updated existing transitive source-map-js, cross-spawn and proxy-addr within their allowed ranges. No major upgrade or bulk audit fix was run. |

The production npm audit went from one critical, three high to zero critical, two high and one moderate package findings. The full development-inclusive audit after the targeted updates reports zero critical, 11 high and 14 moderate package findings. The remaining production findings are Sharp 0.34.5, PostCSS 8.4.31 and Next through its PostCSS dependency. The resolved Next advisory set and remaining package versions should be reviewed against the actual hosted optimizer and build pipeline before promotion. [Next security advisory](https://github.com/advisories/GHSA-2xp9-vwfh-vxw4) · [PostCSS advisory](https://github.com/advisories/GHSA-6g55-p6wh-862q) · [Sharp advisory](https://github.com/advisories/GHSA-rgj7-g3m4-5g8c)

## Lab measurements

Chrome sampled cold requests at 1440×900 with cache cleared and disabled and a 1.8-second prefetch window. Warm navigation reused the browser session. Timings and transfer include local response behavior and headers. The throttled sample applied 120ms latency, 200,000 B/s download, 94,000 B/s upload, and 4× CPU throttling. [Phase 07 comparison](../phase-07/06-PERFORMANCE-MEASUREMENTS.md)

| Route | JS bytes, Phase 07 → 08 | Image bytes, Phase 07 → 08 | Requests, Phase 07 → 08 | Lab layout shift, Phase 07 → 08 |
|---|---:|---:|---:|---:|
| Intro | 143,962 → 144,317 | 123,528 → 123,528 | 24 → 24 | 0 → 0 |
| About | 141,847 → 142,275 | 138,519 → 138,519 | 37 → 37 | 0.00292 → 0 |
| Projectdex | 141,847 → 142,275 | 44,208 → 44,208 | 45 → 45 | 0.00050 → 0.00060 |
| ScrapeFlow | 139,657 → 140,090 | 30,783 → 30,783 | 23 → 23 | 0.00087 → 0.00109 |
| Skills | 141,847 → 142,275 | 0 → 0 | 33 → 33 | 0.00196 → 0.00199 |
| Contact | 141,409 → 141,838 | 0 → 0 | 29 → 29 | 0.00037 → 0.00060 |

Fonts completed on every sample at 58,000 B. Initial request counts and the two ScrapeFlow prefetches held. The updated build added roughly 0.4 KB of compressed JS per sampled route. The cold About sample recorded one 82ms long task. The other initial samples and the throttled Projectdex run recorded none. No unexpected resources failed and no console errors were observed.

The first throttled Projectdex load was 1823ms versus 1763ms in Phase 07. DOMContentLoaded was 730ms versus 545ms. Three rechecks loaded in 1781–1825ms with DOMContentLoaded between 589ms and 750ms. Two rechecks recorded one long task apiece, at 61ms and 89ms. Three cold About rechecks loaded in 122–191ms and one recorded a 77ms long task. The variation and single Phase 07 baseline limit direct latency comparison. Warm About–Projects–About–Projects took 92/9/18ms versus the prior 373/14/13ms sample. Recheck the slower throttled DOMContentLoaded samples on the hosted candidate. CDN behavior and real-user Web Vitals remain pending.
