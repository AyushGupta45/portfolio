# Deployment and rollback plan

## Repository compatibility

The existing Next.js App Router production path uses `npm ci` followed by `npm run build`. The build generates native sections, static project paths, metadata endpoints, the 404 route and framework-managed assets. The installed Next.js 15 package declares Node `^18.18.0 || ^19.8.0 || >=20.0.0`. Local verification used Node 24.14.0. Confirm the managed Node version in the actual Vercel project. No tracked `vercel.json` or local linked project configuration was present, so account-side settings and assignments remain unverified.

`next.config.ts` enables compressed responses and Next image optimization for the standard runtime. Its `STATIC_EXPORT` and `NEXT_PUBLIC_BASE_PATH` switches are for alternate hosting. Keep both unset for the established Vercel root configuration unless the owner approves a hosting change. The production portfolio has no required environment secret in active source. Check the runtime settings by name in the dashboard and keep secret values out of review artifacts. Verify that Vercel serves project media, the portrait, the PDF, both social images and the SVG favicon from the intended candidate.

## Controlled release

1. Resolve the owner publication and dependency decisions. Record the currently served deployment and commit, domain assignments and the known-good rollback target.
2. After source approval, create the final commit and obtain authorization for a Vercel candidate. Use a protected Preview or a staged Production deployment with automatic domain assignment disabled, as appropriate to the project settings.
3. Run the route, image, accessibility and contact smoke checks on the hosted candidate. Confirm production origin metadata, robots and sitemap, employer visibility treatment, and environment parity. Obtain explicit authorization before assigning the live domain.
4. Promote the accepted candidate and verify the live domain. Check fresh navigation, status codes, PDF delivery, canonical/sitemap links, social assets, 404 and image responses. Record the build ID and begin hosted performance monitoring. [Vercel promotion](https://vercel.com/docs/deployments/promoting-a-deployment)

## Rollback

If the promoted deployment disrupts critical routes, asset delivery, privacy boundaries or contact actions, use Vercel Instant Rollback to the recorded eligible production deployment. Check domain status, representative routes and runtime logs after traffic moves. Instant Rollback reuses the earlier artifact and configuration, including its environment. Verify that the target complies with current publication decisions. A prior build that exposes material requiring withholding is unsuitable. After fixing the issue, run the candidate checks again and obtain approval before promotion. Verify automatic production assignment when leaving the rolled-back state. [Vercel Instant Rollback](https://vercel.com/docs/instant-rollback)

No deployment, account change, promotion or rollback was executed.
