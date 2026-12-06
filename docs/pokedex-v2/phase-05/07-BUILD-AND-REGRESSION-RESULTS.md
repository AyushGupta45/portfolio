# Build and production verification

| Command | Result |
|---|---|
| `git status --short --branch`, `git log -3 --oneline`, `git -c core.safecrlf=false diff --check`, `git diff --cached --check` | Verified and separated the 83 approved Phase 04 paths. |
| `git commit -m "feat(pokedex-v2): checkpoint approved journey and academic records"` | Local Phase 04 checkpoint `73cf37c`. |
| `.\node_modules\.bin\tsc.cmd --noEmit --incremental false` | PASS. |
| `npm run lint` | PASS with zero warnings or errors. |
| `npm run build` | PASS. Next.js 15.5.23 generated 26 static/SSG pages. Root first-load JS was 123 kB. Section and project routes were 128 kB. |
| `npm run start -- --hostname 127.0.0.1 --port 3196` | Final local production preview. The first build was sampled at port 3195. |
| `node $env:TEMP/pokedex-phase05-browser.cjs 3196` | Production viewport captures, native zoom, project metadata, direct routes and interactions. |
| `node $env:TEMP/pokedex-phase05-full-index.cjs 3196` | Complete catalogue capture with every thumbnail checked. |
| `node $env:TEMP/pokedex-phase05-extra.cjs 3195` | Sidebar arrow and Enter interaction, new-tab PDF action and clipboard verification. |
| `Select-String -Path src/data/projects.ts` and `Invoke-WebRequest -SkipHttpErrorCheck -TimeoutSec 12` for each registry demo and repo | All 13 existing external actions returned HTTP 200. This verifies availability, with internal third-party app behavior outside scope. |
| `Invoke-WebRequest http://127.0.0.1:3191/ -SkipHttpErrorCheck` | Separate development specimen returned 200 and `X-Robots-Tag: noindex, nofollow`. |

The installed Next 15 package lacks `node_modules/next/dist/docs`. Relevant routing and native link conventions were checked against the versioned guides. [Linking and navigating](https://nextjs.org/docs/15/app/getting-started/linking-and-navigating) · [Link component](https://nextjs.org/docs/15/app/api-reference/components/link)

No repository test script is configured. The Impeccable detector reported zero mechanical findings on the edited surfaces. Local production route, metadata and accessibility evidence is recorded in the [functional report](05-FUNCTIONAL-VERIFICATION.md). Static export and deployment were outside the Phase 05 verification.
