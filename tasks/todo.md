# Redesign tasks

The completed redesign stages below are historical. Unit tests referenced here belonged to the retired monogram implementation; current checks are recorded in `docs/source-cleanup.md`.

## Source cleanup

- [x] Audit import reachability, public asset references and CSS selectors.
- [x] Remove unused legacy components, styles, assets and dependencies.
- [x] Verify lint, strict unused-symbol checks, production build and all 15 browser scenarios.
- [x] Review desktop/mobile captures and record evidence in `docs/source-cleanup.md`.

- [x] WS geometry, scroll pose model, and boundary/reverse-scroll tests.
  - Verify: `npm test` and `npm run typecheck`.
- [x] Lazy 3D island with static fallback, pause, visibility and reduced-motion support.
  - Verify: browser scene renders and scroll changes its pose; fallback remains usable.
- [x] Editorial homepage, navigation, responsive gallery, profile and contact.
  - Verify: browser navigation, keyboard and screenshots at multiple widths.
- [x] Shared presentation for existing detail routes and journal.
  - Verify: all existing route slugs return successfully, unknown slugs show 404.
- [x] Production checks and complete anti-slop Delivery Gate.
  - Verify: lint, types, unit tests, build, browser tests, screenshot review and recorded control inventory.

## Visual revision following owner feedback

- [x] Audit the rejected execution and record the revision direction.
- [x] Replace letter extrusion with sealed ribbon meshes and real scroll morph targets.
- [x] Recompose the hero, refresh display type, and present real work in distinct visual studies.
- [x] Recheck desktop/phone captures, contrast, text enlargement, controls, all detail routes and production build.
  - Evidence: `docs/visual-revision-verification.md`.

## Integrated signature, gallery and navigation revision

- [x] Reproduce the section-offset bug before fixing it (128px measured mismatch).
- [x] Create a connected WS solid, layered depth animation and persistent gallery handoff.
- [x] Recompose Selected Work as a numbered, image-led sequence with a project rail.
- [x] Add real browser regressions for the persistent scene and section alignment.
- [x] Complete production browser checks and record the active Delivery Gate.
  - Evidence: `docs/integrated-signature-verification.md`; 3 unit tests and 12 production browser scenarios pass. The navbar and enlarged-text bugs each have a failing-before/passing-after assertion.
