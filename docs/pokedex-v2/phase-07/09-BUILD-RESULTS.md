# Build results

| Command | Result |
|---|---|
| `git status --short --branch`, `git -c core.safecrlf=false diff --check`, `git diff --cached --check` | Inspected and verified the 46 approved Phase 06 paths. |
| `git commit -m "feat(pokedex-v2): checkpoint approved skills and contact panels"` | Authorized local checkpoint `cd4dbde`. |
| `.\node_modules\.bin\tsc.cmd --noEmit --incremental false` | PASS. |
| `npm run lint` | PASS with zero warnings and errors. |
| `npm run build` | PASS. Next.js 15.5.23 generated 26 static/SSG pages. Compiler first-load JS remained 123 kB for root and 125 kB for section and detail routes. |
| `npm run start -- --hostname 127.0.0.1 --port 3202` | Final local production preview. The approved baseline used port 3198. |
| `node $env:TEMP/pokedex-phase07-baseline.cjs 3198` | Baseline route, geometry, production screenshot and lab performance measurements. |
| `node $env:TEMP/pokedex-phase07-final.cjs 3202` | Final Chrome matrix, accessibility, interactions, screenshot evidence and route metadata. |
| `node $env:TEMP/pokedex-phase07-focused.cjs 3201` | Focused responsive, project origin, native PDF and coarse-pointer checks. |
| `node $env:TEMP/pokedex-phase07-performance.cjs 3201` | After lab image and navigation transfer samples. |
| `node $env:TEMP/pokedex-phase07-edge.cjs 3201` | Chromium Edge smoke on About, ScrapeFlow and handheld Contact. |
| `node $env:TEMP/pokedex-phase07-fallback.cjs 3202` | 404 heading, recovery contrast at rest and on hover, and keyboard recovery. |
| Impeccable detector on the changed interactive surfaces | Zero mechanical findings. |

No repository test suite is configured. The installed Next package does not include the local docs bundle at `node_modules/next/dist/docs`. The versioned Next guide was consulted for link and prefetch behavior. [Linking and navigating](https://nextjs.org/docs/15/app/getting-started/linking-and-navigating)

No push, merge or deployment occurred. The local preview is the production server. Phase 07 remains unstaged and uncommitted. [Functional results](07-FUNCTIONAL-REGRESSION-RESULTS.md) · [Measurements](06-PERFORMANCE-MEASUREMENTS.md)
