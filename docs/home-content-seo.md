# Home content and SEO

## Scope and acceptance

Use the accepted WS card composition with the existing Tani Cerdas, MaYPI Platform and MIT Profiling screenshots in the hero only. Keep the Selected Work section unchanged. Expand the English About overview using the existing project, experience and credential data, without adding results or metrics. Add Home as the first desktop/mobile navigation link and support returning to the hero from the homepage and detail routes, including repeated activation.

Preserve existing route URLs, canonical URLs, title/description metadata, Open Graph/Twitter tags, robots rules, Google verification and sitemap. Align navigation structured data with the visible navigation. Check actual server HTML and public endpoints, and distinguish technical readiness from search indexing/ranking.

## Implementation and checks

Edit the hero component and its collage styles, profile copy, navbar links and navigation JSON-LD. Use the current React/Next.js patterns, local images with real dimensions, semantic anchors and the existing responsive breakpoints. No dependency or deployment change is required.

Verify with `npm run lint`, `npm run typecheck`, `npm run build`, and the Playwright suite against the local production server using `E2E_BASE_URL=http://localhost:3100`. Browser checks cover Home return/repeated hashes/cross-page navigation, all three hero images, mobile navigation, enlarged text and SEO metadata in server-rendered HTML. Review desktop and mobile screenshots.

## Public SEO baseline

The read-only public check found HTTP 200 responses for the homepage, robots.txt, sitemap.xml, journal, all three requested project routes and the existing Google verification HTML file. The homepage has one H1, its expected title/description, canonical URL, JSON-LD and no X-Robots-Tag restriction. The sitemap contains 26 entries and robots allows content crawling while excluding `/api/`. Raw evidence is kept locally in ignored `artifacts/redesign/seo-live-audit.json`.

Google Search Console coverage, indexed URL state, rich-result eligibility, field Core Web Vitals and search rankings are not established by these checks.

## Verified implementation

- The hero uses the existing landscape screenshots for Tani Cerdas, MaYPI Platform and MIT Profiling. Their alt text describes the actual supplied interfaces. The MIT caption is aligned to the exposed right edge of its plane. The separate Selected Work gallery retains its previous projects.
- About now has four broad paragraphs covering web/mobile work, the Merkle internship, smart contracts, creative/AI/low-code experiments and university research activities. These are drawn from the repository's existing projects, experience and credentials; no new metrics or outcomes were added.
- Home appears first in both menus. Real clicks return to the hero from the homepage and a project detail page, close the mobile menu and work when the hash is activated again.
- Existing title, description, canonical, Open Graph/Twitter and robots metadata are unchanged. Navigation JSON-LD now matches Home, About, Work, Journal and Contact. Local server-HTML checks also cover the Google verification tag/file, the three project canonicals, sitemap membership and a 404/noindex response.
- ESLint, TypeScript and the final production build passed. The complete 17-scenario Playwright suite passed in 2.3 minutes. After the final caption alignment and test formatting, four affected showcase/SEO/responsive/200%-text scenarios passed again in 13.1 seconds.
- Before implementation, the new checks failed on the absent showcase and old navigation schema; they pass with the new implementation. Existing interaction, route, contact, keyboard, fallback and automated accessibility scenarios remain covered by the complete suite.

Reviewed local captures are `artifacts/redesign/home-projects-1440.png`, `home-projects-440.png`, `about-expanded-1440.png` and `about-expanded-440.png`. The scoped visual checks preserve the accepted WS composition and identity: R-03 responsive/text layout, R-17/R-36 no invented outcomes, R-24 navigation, R-26/R-39 interaction, R-33 source changes, R-35 runtime verification and R-38 existing imagery. No new visual technique or asset generation was introduced.

These changes are verified locally and are separate from the public SEO baseline above. Publishing the updated build is a separate action.
