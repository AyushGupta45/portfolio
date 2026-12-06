# Performance measurements

Figures are laboratory measurements using Headless Chrome 158 on Windows, serving the production build on localhost. The desktop viewport was 1440×900. Cold samples cleared and disabled browser cache, then allowed 1.8 seconds for route prefetch. Transfer totals are browser Resource Timing `transferSize` values, including headers. The before portal used 3198 and the after sample used 3201. Compiler first-load estimates are separate from these transferred totals.

| Route | JS bytes before → after | Image bytes before → after | Requests before → after | Layout shifts before → after |
|---|---:|---:|---:|---:|
| Root | 143,461 → 143,962 | 236,699 → 123,528 | 25 → 24 | 0.00004 → 0 |
| About | 141,352 → 141,847 | 251,690 → 138,519 | 37 → 37 | 0.00292 → 0.00292 |
| Projectdex | 141,352 → 141,847 | 44,208 → 44,208 | 45 → 45 | 0 → 0.00050 |
| ScrapeFlow | 139,162 → 139,657 | 30,783 → 30,783 | 32 → 23 | 0.00087 → 0.00087 |
| Skills | 141,352 → 141,847 | 0 → 0 | 33 → 33 | 0.00123 → 0.00196 |
| Contact | 140,914 → 141,409 | 0 → 0 | 29 → 29 | 0.00036 → 0.00037 |

The local portrait is a lossless WebP derivative of the existing 500×500 PNG. File size dropped from 236,399 to 123,228 bytes, about 48%. Decoding both files with Sharp confirmed identical dimensions, alpha and RGB at every visible pixel. WebP normalizes RGB values behind fully transparent pixels. Both routes keep the same visible portrait, dimensions and alternative text. The source PNG is retained. About and Intro each transfer 113,171 fewer image bytes.

At ScrapeFlow, the catalogue-plus-sibling prefetch count went from 11 to 2 and transfer fell from 42,972 to 6,974 bytes. The contextual list now prefetches only neighbors. The original images and their responsive sizing are preserved. Existing primary links remain eligible for prefetch. The removed VT323 declaration had no verified active consumer. Font loading finished in both runs, and the recorded font transfer was 58,000 bytes before and after.

Under 120ms added latency, 200,000B/s download, 94,000B/s upload and 4× CPU throttle, Projectdex load was 1774ms before and 1763ms after. DOMContentLoaded was 534ms and 545ms respectively. One 51ms long task was observed before and zero after. The unthrottled cold samples recorded no long tasks. A warm About–Projects–About–Projects exercise gave approximately 358/19/20ms before and 373/14/13ms after. These small single-run timing differences are within lab variance and do not demonstrate a latency improvement. The scoped gains are smaller image transfers and fewer sibling route requests. There were no unexpected resource failures or uncaught exceptions in the performance samples.

These numbers do not represent production CDN timing, user interaction distributions or field Web Vitals. [Build and measurement commands](09-BUILD-RESULTS.md)
