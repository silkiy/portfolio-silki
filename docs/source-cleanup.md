# Source cleanup after the WS hero redesign

## Scope

The owner requested removal of unused files and code, followed by one file per commit. The accepted portrait-card UI and the Hero → About → Selected Work → Journal → Contact order are retained. Existing uncommitted redesign changes are included in this delivery.

## Removed

- 22 obsolete source/tooling files: the previous homepage sections, navbar variants, helper buttons, theme toggle/provider, navigation constants, retired monogram geometry/scene/tests and Vitest configuration. Five monogram files were untracked drafts; the other 17 were tracked files.
- 15 unreferenced public assets: superseded skill icons, unused logo exports and duplicate trading-award JPG/PNG files. The active WebP, original portrait, project screenshots, certificates, search-verification endpoint and assets referenced by metadata remain.
- 166 CSS selectors associated with retired markup, followed by consolidation of repeated gallery/contact declarations and removal of a duplicate border declaration.
- One unused React import from the homepage route.
- Ten direct dependencies used only by retired UI or tests: Framer Motion, Lucide, next-themes, react-icons, the three Testing Library packages, the Vite React plugin, jsdom and Vitest. npm removed 101 packages including transitive dependencies. The package manifest and lockfile are synchronized.

The retired unit tests exercised deleted monogram geometry. Their runner, setup, dependencies and README command were removed together. Playwright remains the active regression suite. Design documentation now describes the active card; earlier design and verification reports remain explicitly historical.

## Verification

- ESLint passed.
- TypeScript passed with `--noUnusedLocals --noUnusedParameters`.
- The production build passed, including all 22 existing content detail routes.
- All 15 Playwright scenarios passed against the production build in 2.2 minutes. Coverage includes pointer/touch/keyboard card controls, pause/reset, real hero CTA clicks, section hashes, mobile focus behavior, five responsive widths, 200% text, static modes, route responses, lazy activity states, contact validation, intercepted outbound links and automated accessibility checks.
- A local import-graph audit found all 30 application/data source files reachable from App Router entries, with no unresolved local imports or missing referenced image/logo/certificate files. This is a static local-source check; public endpoints without internal links were reviewed separately.
- Before/after captures at 1440×956 and 440×956 retain identical full-page dimensions: 1440×6704 and 440×6109. The hero composition and page layout were reviewed. Raster differences from 3D/text rendering are not treated as an exact pixel-match assertion.
- `npm audit --omit=dev` reported zero production findings. Development tooling findings remain outside this source-cleanup change; no blanket dependency upgrade was applied.

Local evidence is stored under ignored `artifacts/redesign/`: `cleanup-source-audit.json`, `cleanup-css-audit.json`, `cleanup-visual-comparison.json`, and the `cleanup-before-*` / `cleanup-after-*` captures. Browser click inventories and the existing test artifacts remain available there.

The scoped anti-slop checks retain the accepted visual direction: R-03 responsive/text checks, R-24 working section links, R-26/R-39 actual interaction checks, R-33 source-based implementation, R-35 production verification and R-40 retained reserved layout/demand rendering. No new visual technique was introduced by cleanup. Historical gate reports remain evidence for their own revisions.

## Git delivery

Each delivered commit contains exactly one file, with a message describing that file's change. Superseded untracked drafts have no deletion commit because they were never in Git. Generated screenshots, local environment files and build output are excluded.
