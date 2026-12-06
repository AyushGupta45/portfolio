# Build and regression results

| Command | Result |
|---|---|
| `git status --short --branch`, `git log -3 --oneline`, `git -c core.safecrlf=false diff --check`, `git diff --cached --check` | Identified the 70 reviewed Phase 05 paths and confirmed their scope. |
| `git commit -m "feat(pokedex-v2): checkpoint approved Projectdex and experience"` | Authorized local checkpoint `3c209d1`. |
| `.\node_modules\.bin\tsc.cmd --noEmit --incremental false` | PASS. |
| `npm run lint` | PASS with zero warnings and errors. |
| `npm run build` | PASS on Next 15.5.23 with 26 static/SSG pages. Root first-load JS was 123 kB and the six section routes were 125 kB. |
| `npm run start -- --hostname 127.0.0.1 --port 3198` | Final local production preview. Port 3197 was used for the first pass. |
| `node $env:TEMP/pokedex-phase06-browser.cjs 3198` | Production browser checks, responsive views and capture suite. [Functional evidence](04-FUNCTIONAL-VERIFICATION.md) |
| `node $env:TEMP/pokedex-phase06-extra.cjs 3198` | Actual professional-link tab navigation, emulated safe areas, pixel Not Found and preview isolation. |
| Impeccable `detect --json` on the new TSX and CSS | Zero mechanical findings. |

The repository has no configured test suite. Production verification includes root, direct section routes, representative detail navigation, the employer noindex boundary, development preview isolation and the retained assets. The installed Next package has no `node_modules/next/dist/docs` directory. The versioned framework guides supplied the component and CSS conventions. [Server and client components](https://nextjs.org/docs/15/app/getting-started/server-and-client-components) · [CSS conventions](https://nextjs.org/docs/15/app/getting-started/css)

The actual browser exercised the original shell navigation and project return, with zero uncaught client exceptions in the scoped suite. Phase 06 remains unstaged and uncommitted. Static export, deployment and physical-device release checks were outside the phase. [Visual results](05-VISUAL-VERIFICATION.md)
