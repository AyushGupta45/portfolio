# Build and regression results

| Command | Result |
|---|---|
| `git status --short --branch`, `git log -4 --oneline`, `git -c core.safecrlf=false diff --check`, `git diff --cached --check` | Identified and verified the authorized 58-path Phase 03 checkpoint. |
| `git commit -m "feat(pokedex-v2): checkpoint approved encounter and trainer profile"` | Created local checkpoint `2b29fb4`. The tree was clean immediately afterward. |
| `.\node_modules\.bin\tsc.cmd --noEmit --incremental false` | PASS, exit 0. |
| `npm run lint` | PASS, zero warnings or errors. |
| `npm run build` | PASS, Next.js 15.5.23 generated 26 static/SSG pages. Root first-load JavaScript was 123 kB. The main section routes were 139 kB. |
| `npm run start -- --hostname 127.0.0.1 --port 3194` | Final production-mode preview. |
| `node $env:TEMP/pokedex-phase04-browser.cjs 3194` and `node $env:TEMP/pokedex-phase04-interactions.cjs 3194` | Chrome DevTools viewport evidence, production routes, asset checks, native zoom and a focused interaction rerun. See the functional report for the harness correction. |
| `node $env:TEMP/pokedex-phase04-final.cjs 3194` | Final 1440×900 alternate-hardware capture and verification of muted handheld dialogue under standard motion. |
| `rg -il '(/pokemon/\|pikachu\|lucario\|charizard\|greninja\|infernape\|gengar\|bulbasaur\|mewtwo\|dragonite\|eevee)' .next/static .next/server/app` | No character name or asset path matches in the rebuilt production output. |
| `git ls-tree -r --name-only HEAD -- public/pokemon` and `Invoke-WebRequest -SkipHttpErrorCheck` against each old public path | All 26 removed files returned HTTP 404 from the final production port. |

The repository has no configured test script or test suite. The production server rendered root, About, Experience, Education, Projects, all 11 existing details, Skills and Contact. The metadata image routes returned 200. `/design-system` and `/pokedex-preview` returned 404 in production while the separate Phase 01 preview on 3191 retained its `noindex, nofollow` response. An ignored prior static-export directory is separate from the normal server output. A new static export was outside this verification.

The installed Next package lacks `node_modules/next/dist/docs` in this checkout. Server/Client component boundaries and CSS conventions were reviewed against the versioned Next documentation. [Server and Client Components](https://nextjs.org/docs/15/app/getting-started/server-and-client-components) · [CSS](https://nextjs.org/docs/15/app/getting-started/css)

The Impeccable mechanical check on the changed modern surfaces returned zero findings. The final diff contains Phase 04 source, master specification and review evidence. No Phase 04 paths are staged. [Functional results](04-FUNCTIONAL-VERIFICATION.md) · [Visual results](05-VISUAL-VERIFICATION.md)
