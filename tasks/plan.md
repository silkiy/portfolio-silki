# Implementation plan

The sections below record earlier implementation stages. The active hero is documented in `docs/id-card-hero.md`; current source cleanup is documented in `docs/source-cleanup.md`.

1. Establish the approved design tokens and a custom WS geometry/pose model. Verify geometry bounds and pose interpolation before wiring scroll.
2. Build the client sculpture island with demand rendering, reduced-motion, pause, WebGL fallback and visibility handling. Verify the slice with types and unit tests.
3. Build the server-rendered editorial homepage and shared navigation/footer using existing content and images. Check desktop and phone layouts.
4. Bring project, journal, experience, achievement and not-found routes into the same visual system without changing their URLs or datasets.
5. Run build, lint, types and browser tests, inspect screenshots, exercise every new control, resolve failures and write the full anti-slop delivery report.

The owner approved the concept and requested direct implementation. No further design approval is pending. Deployment is outside this task.

## Integrated signature revision

1. Reproduce navbar gap with a failing measured browser assertion; remove duplicated offsets and reduce section entry padding.
2. Replace ribbons with a connected, bevelled solid WS. Build a persistent scene across the hero and work with depth separation, rotation, color and position changes.
3. Replace the gallery with numbered image-led project chapters and a desktop project index. Keep small-screen motion inside a reserved sticky heading area.
4. Inspect desktop/mobile and scroll captures. Verify all controls, fallbacks, section alignment including cross-page hashes, enlarged text, build and routes. Record the new Delivery Gate.
