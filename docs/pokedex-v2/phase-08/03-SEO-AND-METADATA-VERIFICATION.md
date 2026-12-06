# SEO and metadata verification

The Phase 07 fallback emitted a `noindex` directive alongside inherited `index, follow`, the homepage title and the homepage canonical. The root route now exports its own page metadata. The shared layout retains the production base URL, author and profile structured data, and supplies fallback title and description. Both an unknown root path and an unknown project path return HTTP 404 with a single `noindex` directive, the fallback tab title and no canonical. [Next.js metadata inheritance](https://nextjs.org/docs/15/app/api-reference/functions/generate-metadata#merging) · [Next.js 404 handling](https://nextjs.org/docs/15/app/api-reference/functions/not-found)

| Surface | Production checks |
|---|---|
| Root and six primary sections | HTTP 200, approved titles and descriptions, route-specific canonicals, matching Open Graph URL and normal indexing directives. |
| Eleven project details | HTTP 200, distinct project titles/descriptions and canonical paths. EduTract and Guardian Bank Chatbot supply `noindex, follow` for robots and Googlebot. |
| Sharing and tab presentation | Open Graph and Twitter title, description and image fields present on all intended pages. The favicon SVG and both PNG social endpoints return image content. The existing Person JSON-LD uses approved profile fields. |
| Discovery | `robots.txt` allows crawling and names the production sitemap. `sitemap.xml` lists 16 absolute URLs, including nine project details. Both employer-associated routes are excluded. |

Canonical and social URLs resolve to the configured `https://ayush-pokedex.vercel.app` origin. The owner still needs to confirm the target canonical domain. Search exclusion has no effect on direct HTTP access to employer-related entries. [Release decisions](08-RELEASE-READINESS-AND-OWNER-DECISIONS.md)

Requests to an intentionally unknown project slug emitted Next’s internal `NoFallbackError` in the server log while returning the verified HTTP 404. The existing static route allowlist remains in effect.
