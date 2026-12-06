# Build and regression results

| Command | Result |
|---|---|
| git -c core.safecrlf=false diff --check; git status --short --branch; git rev-parse HEAD | Initial Phase 02 status matched its 21 tracked changes and 45 new files. Final tracked edits and additions are scoped to Phase 03. |
| git commit -m "feat(pokedex-v2): checkpoint approved hardware shell and navigation" | Approved Phase 02 checkpoint a1f1d49. |
| npm run dev -- --hostname 127.0.0.1 --port 3192 | Development visual sample. Stopped before producing the normal build. |
| .\node_modules\.bin\tsc.cmd --noEmit --incremental false | PASS, exit 0. |
| npm run lint | PASS, zero warnings or errors. |
| npm run build | PASS. Next.js 15.5.23 generated 26 pages with the same section routes, eleven project details and metadata endpoints. |
| npm run start -- --hostname 127.0.0.1 --port 3190 | Served the final local production preview and browser matrix. |
| node $env:TEMP/pokedex-phase03-browser.cjs 3190; node $env:TEMP/pokedex-phase03-extra.cjs 3190 | Production Chrome CDP checks for viewports, focus, route behavior, assets, accessibility, audio events and visual evidence. |
| curl.exe -s -o NUL -w "%{url_effective} %{http_code}" against representative localhost routes | /, /about, /experience, /education, /projects, /projects/scrapeflow, /skills and /contact returned 200. |
| & 'C:/Users/gupta/.agents/skills/impeccable/scripts/impeccable.cmd' detect --json src/components/bag/encounter.css src/components/bag/intro-screen.tsx src/components/bag/boot-sequence.tsx src/components/bag/panels/trainer-profile.css src/components/bag/panels/trainer-profile-panel.tsx src/components/bag/panels/trainer-dialogue.tsx | Zero mechanical findings. |
| git diff --cached --exit-code; git -c core.safecrlf=false diff --check | Nothing staged for Phase 03 and no whitespace errors in tracked diffs. |

The repo contains no existing test script or test suite. Native production routes and the canonical model remain unchanged. The isolated Phase 01 design preview returned HTTP 200 and X-Robots-Tag noindex, nofollow on port 3191, while /design-system and /pokedex-preview returned 404 on port 3190.

Build estimates were 123 kB first-load JS for / and 141 kB for /about. The Phase 02 equivalents were 175 kB and 155 kB. Intro no longer imports GSAP, but the dependency and shared utility remain available. Existing experience, education, project, skills, contact, navigation, audio-engine and Konami source files were not modified in Phase 03.

The original assets, datasets, lockfile and routing configuration remain intact. Phase 03 is unstaged and uncommitted. No push, merge or deployment occurred.
