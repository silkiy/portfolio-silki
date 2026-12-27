# SEO and startup remediation

## Accepted scope

Apply the preceding audit: resubmit the public sitemap and inspect/request indexing for priority pages in the owner's Search Console; consolidate WWW with permanent redirects; stop generating fabricated sitemap modification times; shorten page metadata; scope structured data to the relevant routes without invented free offers; measure and reduce startup JavaScript work while preserving the approved WS portrait-card composition and full 3D interaction.

Keep existing URLs, source content and identity. Do not invent publication/update dates, performance outcomes or project prices. Retain the one-file-per-commit workflow, push verified changes to the existing GitHub production branch, verify Vercel and the public website, then perform Search Console submissions. Google processing is asynchronous and submissions cannot guarantee indexing.

## Verification plan

Record the existing startup profile/Lighthouse baseline before optimizing. Prove metadata/schema, sitemap and WWW redirect regressions before implementation, then run lint, TypeScript, production build and the browser suite. Compare startup measurements under the same local mobile lab conditions, review desktop/mobile captures, and verify card drag, touch, keyboard, pause/reset and static fallbacks. Recheck canonical redirects, sitemap and SEO on the deployed site before Search Console submission.

Unknown last-modification times will be omitted rather than approximated. Existing project/blog bodies and unsupported numeric outcome claims are not re-authored as part of metadata work; they need the owner's actual evidence for a later content review.

## Rollback

The previous production source is commit `84a57c111f58d9f59638cca7843f2876a20d30b8`. Changes are scoped to presentation/runtime startup, SEO metadata and routing; no database migration is involved. If public routes or the card fail after deploy, revert the new source commits and redeploy the prior verified revision. Search Console submissions do not remove or replace indexed content.

## Implementation and local measurements

WWW requests receive a permanent 308 redirect with their path/query preserved. The sitemap retains its existing URLs and omits unknown modification dates. All 22 content routes now use individually written titles/descriptions. The 75/180-character test budgets are editorial checks, not Google limits. ProfilePage appears only on the homepage; global application offers with an unsupported zero price were removed. Existing detail-page CreativeWork and BlogPosting schemas remain.

Startup profiling identified synchronous shader diagnostics and runtime environment-map generation as expensive work. Production skips shader diagnostics, warms shaders asynchronously before showing the card, shares standard-material shaders and starts the card in its resting position. Geometry, interaction, lighting arrangement and the HTML fallback remain. A prefiltered room-lighting map replaces per-visit generation; it is about 94 KB, encoded as logarithmically quantized grayscale HDR values with six cube faces and six mip levels. This is a compact approximation of the original procedural lighting, not a lossless asset.

Regenerate the map after relevant Three.js or lighting changes with `node tools/bake-room.mjs`. Install the project's Playwright Chromium first, or set `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` to an installed Chromium executable. The script serves local Three.js files on loopback port 4319, writes the versioned asset in `public/3d` and an ignored measurement record in `artifacts/redesign/seo-audit`. Keep the versioned asset URL and loader in sync when changing its format.

Lighthouse 13.9.1 mobile simulations against the same local production server recorded TBT falling from 6,112 ms to 1,876 ms (about 69%). Overall performance stayed 70; LCP changed from 1.52 s to 2.49 s, CLS stayed zero and SEO stayed 100. These individual lab runs are noisy and do not establish real-user Core Web Vitals or a ranking improvement. The final run still has startup work worth optimizing; do not describe performance as fully solved. Reports are ignored local artifacts under `artifacts/redesign/seo-audit`.

Lint, TypeScript and the production build passed. The browser suite covers metadata for every content route, canonical redirects, sitemap/schema scope, lighting-load failure, real WebGL drag/keyboard/pause/reset, touch scrolling, navigation and accessibility. Public deployment checks and Search Console submissions are recorded separately after publication; Google must still process any accepted requests.

## Sitemap protocol follow-up

Google's live URL inspection successfully fetched the sitemap on 27 December 2026. However, validating the public response with both the official sitemaps.org schema and Google's image-extension schema exposed 24 ordering errors: the installed Next.js serializer put image extensions before the later changefreq/priority core fields. Well-formed XML parsing alone had not caught these protocol errors. Remove those optional hints, which Google ignores, while retaining all existing URLs and image extensions. The browser regression checks that no core field follows an extension; strict XSD validation is also performed against the production XML. A passing schema and live fetch do not by themselves prove Google's separate sitemap report has processed the file successfully; record its actual result after resubmission.

References: [Sitemap protocol and schemas](https://www.sitemaps.org/protocol.html), [Google sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap), [Search Console sitemap diagnosis](https://support.google.com/webmasters/answer/7451001).

The corrected XML passed both official schemas locally and after deployment, but the Search Console report still had not reported successful processing. A supported UTF-8 text sitemap at `/sitemap.txt` provides an independent format for submission and comparison. It derives URLs directly from the XML generator to prevent drift, is generated statically and contains only one absolute URL per line. The XML and its image extensions remain available; no indexed pages or Search Console history are removed. Do not infer that format ordering caused Google's generic fetch status until the processing result supports that conclusion.

Search Console subsequently reported **Success** for `/sitemap.txt` with **26 discovered URLs** on 27 December 2026. `robots.txt` now references that successfully processed sitemap. Vercel request logs recorded a Googlebot user agent fetching the text sitemap with HTTP 200 and firewall action allow; the project had no custom firewall rules, IP blocks or attack challenge mode enabled. No firewall settings were changed. The legacy XML report still showed the generic fetch status at the successful text verification, so its processing issue is not described as resolved. Its XML schema defect is fixed and both formats continue sharing the same URL list. Sitemap discovery is distinct from indexing all 26 URLs.
