# Build and regression results

## Commands

| Command | Result |
|---|---|
| git status --short --branch; git diff --cached --stat; git diff --check | Established Phase 00 and 01 boundaries. No unrelated working changes found. |
| git commit -m "chore(pokedex-v2): checkpoint approved design system foundation" | Local approved checkpoint 49cc5cd162743b2008a0282afdcc45d0cbe05f8c. It contains only Phase 00 and 01. |
| npm run dev -- --hostname 127.0.0.1 --port 3190 | Initial smoke pass. Stopped before building. |
| .\node_modules\.bin\tsc.cmd --noEmit --incremental false | PASS. |
| npm run lint | PASS. The three pre-existing unused declarations disappeared naturally when Intro was detached from the old routing provider. Zero warnings and zero errors. |
| npm run build | PASS. 26 static pages generated. Project details are SSG with static params for all eleven slugs. |
| npm run start -- --hostname 127.0.0.1 --port 3190 | PASS. Used to validate the optimised production build and generate the final screenshots. |
| node $env:TEMP/pokedex-phase02-browser.cjs 3190; node $env:TEMP/pokedex-phase02-refresh.cjs 3190 | Chromium CDP verification, screenshots, measurements, native keyboard/touch simulation and targeted refresh/focus coverage. |
| & 'C:/Users/gupta/.agents/skills/impeccable/scripts/impeccable.cmd' detect --json src/components/bag/device-shell.tsx src/components/bag/device-shell.css src/components/bag/panels/pokedex-panel.tsx | Completed with zero findings. |
| curl.exe -s -o NUL -w "%{http_code}" against local production routes | Canonical routes and metadata endpoints return 200. Unknown /projects/unknown and preview paths return 404. |
| git diff --cached --exit-code; git -c core.safecrlf=false diff --check; git status --short --branch | Phase 02 work remains unstaged for review. |

No npm test script or test suite exists. The build uses the installed Next.js 15.5.23 and dependencies. Static export, arbitrary subpaths and deployment were outside this verification.

## Production and preview

The build emits /, all six content paths, and all eleven native details. It retains /icon.svg, /opengraph-image, /twitter-image, /robots.txt and /sitemap.xml. In the build output, first load JS was approximately 175 kB for / and 155 kB for content routes, compared with 201 kB for the original all-in-one route. These are Next build estimates.

The approved Phase 01 specimen app remains on its own localhost port 3191 and sends noindex, nofollow. The normal production server returned 404 for /design-system, /pokedex-preview and /tools/pokedex-preview. It has no preview in its route manifest or portfolio links.

Compared with Phase 00, the content routes refresh directly, the shell persists within the group, project cards are native links, editable shortcuts no longer activate navigation, and project return has explicit restoration. The previous status ambiguity during initial muted load was fixed. The appearance of the enclosure changed as authorized while the content files and artwork retain their original facts and layout approach.

The build serves a normal 404 page for invalid project slugs. Next’s production console may emit its internal NoFallbackError diagnostic for an expected uncatalogued path. Browser evidence distinguishes that expected 404 from unhandled client failures. No push, deployment or Phase 02 commit occurred.
