# Implementation status

| Section | Status |
| --- | --- |
| Navigation and SEO | Radio is canonical. Static redirect fallback and Nginx HTTP 301 support the old route. Existing Magazine URLs are retained. The sitemap includes canonical section and detail routes. |
| Home and timeline | Hero, stream metadata, current programming, event window, editorial links and nine timeline chapters are implemented. Both the carousel and founder portrait are retained. |
| Radio | Four current pages, twelve original-series pages, five selector programme pages and six performance pages. The searchable archive also retains the historical artwork and existing magazine records. |
| Magazine | Existing articles regrouped, artist features retained, related links added. Author and audio fields are available for verified stories. Draft stories remain outside public routes. |
| Listening Room and The Space | Editorial pages and cross-links are in place. Future session formats are marked as in development. Existing contact and room booking are retained. |
| Shop, Library and Correspondence | Record Store supports inventory and availability classes. Books still use their existing catalog. Correspondence entries require explicit verification, public visibility and permission. |
| Content architecture | Typed static IDs, shared media metadata and bidirectional many-to-many lookups. Astro remains the only runtime. |

The supplied editorial brief and PDF were used for classification and timeline context. The local repository supplied assets and existing publication records. No production deployment, database migration or new runtime dependency was introduced.

See the content inventory and team handoff for editorial verification and media still needed.

## Validation

- Astro production build generated 54 HTML documents, including one legacy redirect. A static audit checked local links, anchors and asset references across all documents, checked for duplicate IDs and confirmed the draft 1959 article, programme and sample record route were absent.
- TypeScript strict checks passed for the site, content models, catalog, route helpers and sitemap. Git whitespace checks passed. The checkout has no lint or test scripts and does not include the optional Astro template checker.
- In the browser, checked the home hero and Listening Room at a narrow viewport, verified the old Shows route navigates to Radio, searched for Awake, opened its archive note with the keyboard and checked the collapsed navigation and contact dialog.
- Radio.co returned current track metadata in the preview, and the stream endpoint responded with HTTP 200 and audio/aac. Sustained audio playback in the in-app browser and availability of the external archive media were not verified.
