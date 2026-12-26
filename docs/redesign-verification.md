# WS redesign: verification and anti-slop Delivery Gate

Historical record: these checks describe the first implementation. The owner subsequently rejected its visual execution. The active direction and revision are recorded in [visual-revision.md](visual-revision.md); this earlier PASS does not establish visual acceptance of either version.

Direction: [DESIGN.md](../DESIGN.md). Scope: [redesign-spec.md](redesign-spec.md). Rules: [anti-slop](https://github.com/miqdadbadjuber/anti-slop), core plus UI, human, and mobile skills, in `during` mode selected by the owner.

Reading: a personal engineering portfolio for creative discovery, using editorial typography and a sculptural signature. Dials: **ENERGY 2 / RHYTHM 3 / MOTION 3**.

## Recorded checks

| Check | Result | Evidence |
| --- | --- | --- |
| Production build | PASS | Next.js 16.5.3 compiled, type checked, and generated its 31 static entries. |
| Lint | PASS | `npm run lint` exited successfully. |
| TypeScript | PASS | `npm run typecheck` and the production build's type check passed. |
| Unit tests | PASS | Three tests cover pose boundaries, reverse scroll, continuity, and closed letter outlines. |
| Browser tests | PASS | Ten Playwright scenarios, listed below, passed against the local production server. |
| Existing detail URLs | PASS | All 22 detail routes returned HTTP 200: eight projects, four experiences, five achievements, five articles. |
| Unknown route | PASS | The custom 404 rendered and its home link returned to the portfolio. |
| Generated assets | PASS | `/icon`, `/apple-icon`, `/manifest.webmanifest`, `/sitemap.xml`, and `/robots.txt` returned 200 with the expected content types. |
| Accessibility automation | PASS | Axe found no violations in the selected WCAG A/AA rules on the homepage and mobile project shell. |
| Repository whitespace | PASS | `git diff --check` found no whitespace errors. |
| Production dependency audit | PASS | `npm audit --omit=dev` reported zero vulnerabilities after the compatible Next.js update. |

Browser environment: isolated Chromium, with software WebGL enabled for reproducible 3D checks. Viewports: 320, 390, 768, 1024, and 1440 pixels. Enlarged text: 200% at 320, 390, and 1440 pixels, with project, credential, milestone and contact disclosures open. No horizontal document overflow was found in those checks.

## Browser scenarios

1. Real WebGL renders the WS. Scrolling changes its rendered image and progress. The pose settles. Pause freezes the pose while the page still scrolls; resume restores interaction. No uncaught page errors were observed in this scenario.
2. The layout reflows at five widths with disclosures expanded. Mobile screenshots are recorded.
3. The mobile menu opens, keeps Tab focus inside, closes with Escape and its Close button, restores trigger focus, and navigates to all four destinations.
4. Reduced motion, unavailable WebGL, and disabled JavaScript keep readable content. With JavaScript disabled, navigation and native disclosures work and contact offers a direct WhatsApp link instead of submitting an inert form.
5. Every existing detail route responds. The project reading page, journal navigation and custom 404 work. Detail hero images use `loading="eager"` and `fetchpriority="high"`.
6. Activity is fetched only when requested. Simulated upstream failure shows an explanation and retry; retry reaches the empty state with a real GitHub destination. A loading message and busy state are present while the request is pending.
7. Empty contact submission focuses the required name field. Valid input opens the correctly encoded WhatsApp destination and exposes a fallback link. The outgoing request is intercepted by the test; no message is sent.
8. Axe checks the homepage and shared article shell, including the mobile viewport.
9. Each of the 36 homepage links receives an individual browser click. The complete record is generated at `artifacts/redesign/click-inventory.json`.
10. Enlarged text remains inside the page at the tested desktop and phone widths, including expanded content.

## Click-through record

The homepage inventory contains **29 local navigations, five intercepted external navigations, and two intercepted mailto actions**. These counts come from the generated browser inventory, not analytics or customer metrics.

| Element | Observed destination or action |
| --- | --- |
| Header WS/name | `/` |
| Work | `/#projects` |
| About | `/#resume` |
| Journal | `/blog` |
| Contact | `/#contact` |
| Scroll cue | `#projects` |
| Resolume FFGL feature | `/projects/resolume-ffgl-plugins` |
| Absensi RSD feature | `/projects/absensi-rsd` |
| Token Vendor index row | `/projects/token-vendor` |
| MIT Profiling index row | `/projects/mit-profiling` |
| Blayu index row | `/projects/blayu-mobile` |
| Simple NFT index row | `/projects/simple-nft` |
| MaYPI index row | `/projects/maypi-platform` |
| Tani Cerdas index row | `/projects/tani-cerdas` |
| English résumé | Existing Google Drive download URL requested in a new tab and intercepted. |
| Indonesian résumé | Existing Google Drive download URL requested in a new tab and intercepted. |
| Head of Strategy role | `/experience/gibei-head-of-strategy` |
| GIBEI researcher role | `/experience/galeri-investasi-bei-uisi` |
| HMSI role | `/experience/hmsi-uisi-ristek` |
| Merkle role | `/experience/merkle-innovation` |
| Code Olympiad milestone | `/achievements/code-olympiad-2023` |
| Provincial recognition | `/achievements/provincial-recognition` |
| Graduate milestone | `/achievements/outstanding-graduate` |
| Executive presentation | `/achievements/executive-presentation` |
| Trading competition milestone | `/achievements/virtual-trading-competition-2026` |
| Read the journal | `/blog` |
| Solidity entry | `/blog/solidity-smart-contract-security` |
| Risk management entry | `/blog/algorithmic-trading-risk-management` |
| Flutter entry | `/blog/flutter-biometric-face-recognition` |
| Let’s talk | `mailto:contact.wildansilki@gmail.com`, captured without launching an OS mail app. |
| Displayed email | Same mailto destination, individually clicked and captured. |
| GitHub | Existing `github.com/silkiy` URL requested and intercepted. |
| LinkedIn | Existing profile URL requested and intercepted. |
| Instagram | Existing profile URL requested and intercepted. |
| Footer WS | `/` |
| Back to top | `#top` |

Additional controls: pause/resume, Menu, Close, Escape, all mobile navigation links, native disclosures, activity retry, required contact validation, and the WhatsApp composer are exercised by the browser scenarios. The reading-page All work link returns to the gallery; the journal index opens a real article; the 404 home link returns home. Other reading-page destinations are constructed from the unchanged source datasets and the route inventory above.

A separate browser pass records shared reading controls in `artifacts/redesign/reading-controls.json`: Next project opens `/projects/absensi-rsd`; the article contact footer reaches `/#contact`; the organization link requests `https://merkleinnovation.com/`; the Resolume source link requests `https://github.com/silkiy/plugin-resolume`; and the certificate opens `/certificates/virtual-trading-competition-2026.pdf`. External HTTPS requests are intercepted. Education, milestone and contact disclosures are each opened and closed successfully in that pass.

External interceptions verify the requested browser destination. They do not verify third-party account state, CV permissions, remote uptime, or the user's OS mail application.

## Contrast measurements

WCAG relative-luminance formula, using the actual CSS token pairs:

| Pair | Ratio |
| --- | --- |
| Ink on paper | 13.25:1 |
| Secondary text on paper | 5.14:1 |
| Secondary text on profile surface | 4.79:1 |
| Blue on paper | 5.07:1 |
| Blue on profile surface | 4.72:1 |
| Paper on ink | 13.25:1 |
| Muted contact text on ink | 8.58:1 |
| Contact input boundary on ink | 4.39:1, above the 3:1 non-text requirement |

Pressed controls retain their text colors. Visible focus uses blue on light surfaces and a lighter blue on the dark contact surface. Text within supplied screenshots is source imagery; it is not a newly generated interface claim.

## Delivery Gate, block 1: Hard Gate

| Rule | Status | Concrete evidence |
| --- | --- | --- |
| R-02 | PASS | New UI copy contains no em dashes. Existing long display titles are normalized by the reading shell; source records remain unchanged. |
| R-03 | PASS | Five viewport widths and three 200% text widths checked without document overflow; layouts stack on phones. |
| R-17 | PASS | No invented metrics. Project counts derive from the source dataset; the footer year comes from the build environment. |
| R-18 | PASS | No testimonial section or fictional person is introduced. |
| R-23 | PASS | The owner explicitly approved the WS asset and editorial layout. Portrait and project images are existing files. |
| R-24 | PASS | Homepage navigation was clicked; all detail destinations return successfully. |
| R-25 | PASS | Token contrast ratios above and axe checks cover the implemented text palettes. |
| R-26 | PASS | Recorded link clicks, modal behavior, pause, retry and form submission have actual actions. |
| R-27 | PASS | The activity feed has pending, empty, error and retry states; the sculpture has an initial vector and unavailable-WebGL fallback. |
| R-28 | PASS | No generic FAQ is present. |
| R-32 | PASS | Skip link, native controls, modal focus cycle, Escape and focus restoration are browser tested. |
| R-33 | PASS | UI features are written directly in source. Prettier only formats files; no feature is implemented by a replacement script. |
| R-34 | PASS | One approved light theme is shipped. The dark contact section uses its own tested contrast pairs; no broken theme toggle exists. |
| R-35 | PASS | Build, runtime, route, accessibility and per-link browser records are recorded above. |
| R-36 | PASS | No new performance, customer or security certification claim is added. Existing project notes retain their source, without being promoted as new measurements. |
| R-37 | PASS | The owner approved the concept before implementation; DESIGN.md declares palette, typography, composition and dials. |
| R-38 | PASS | Content comes from existing datasets, photographs, contact links and CV links. Mock activity appears only in tests. |
| R-39 | PASS | Native semantics, named controls, alt text, cursor feedback, labels, pause and reduced-motion handling are implemented. |
| R-40 | PASS | Media reserves space; article heroes are eager/high priority; the homepage signature is a sized vector/WebGL region; no blocking third-party script is introduced. |

## Delivery Gate, block 2: Purpose-Gate

| Rule | Status | Concrete evidence or written purpose |
| --- | --- | --- |
| R-01 | PASS | Approved paper, ink and blue palette. No default gradients or background glows. |
| R-04 | PASS | WS identifies the owner. Menu lines and pause/play marks describe actual controls; no decorative icon library is introduced. |
| R-06 | PASS | DESIGN.md relates Manrope's geometric forms to the constructed initials. Monospace is reserved for real code examples. |
| R-07 | PASS | No background grid, graph paper or dot pattern. |
| R-08 | PASS | Written direction distinguishes external, internal-row, and scroll cues; many links remain plain text. |
| R-09 | PASS | No decorative capsule badge above the headline or fake status indicator. |
| R-10 | PASS | No glass panels or backdrop blur are used in the redesign. |
| R-12 | PASS | Content stays on flat surfaces. The 3D object's lighting communicates actual form, not UI elevation. |
| R-13 | PASS | No glow system is present. |
| R-14 | PASS | The creative-tools feature has greater image weight; the supporting mobile case is offset and smaller; remaining work is a list. |
| R-19 | PASS | Scroll exposes changing views of the same signature. Pointer movement is restrained; motion settles and can be paused. |
| R-22 | PASS | The sculpture is made from the owner's literal initials, not a generic blob or stock illustration. |

## Delivery Gate, block 3: Liveliness

| Item | Status | Evidence |
| --- | --- | --- |
| Explicit dials | PASS | ENERGY 2 / RHYTHM 3 / MOTION 3 recorded before implementation. |
| Dials reflected in output | PASS | Restrained palette, varied chapter compositions, and a real pinned scroll choreography. |
| Focal hierarchy | PASS | Signature opening, dominant work image, profile heading, editorial lists, then the large contact close. |
| Structural whitespace | PASS | Spacing separates chapters and provides room for the sculpture and portrait. |
| Deliberate accent | PASS | Blue belongs to the signature, profile curiosity line, and interaction focus. |
| Identity motif | PASS | The same custom WS appears in the 3D scene, static fallback, navigation, footer, and icons. |
| Design Read | PASS | Declared in the session and saved in DESIGN.md before UI generation. |

## Delivery Gate, block 4: Craftsmanship and Quality Locks

| Item | Status | Evidence |
| --- | --- | --- |
| C-1, intentionality | PASS | Technique purposes are written in DESIGN.md, including the portrait treatment. |
| C-2, completeness | PASS | Native actions, browser inventory, form and menu tests; no placebo control. |
| C-3, content composition | PASS | Work, biography, experience, credentials, writing and contact all use existing content. No filler section is added. |
| C-4, resilience | PASS | Phone/tablet/desktop, 200% text, keyboard, reduced motion, unavailable WebGL and no-JavaScript states checked. |
| C-5, evidence | PASS | No new invented testimonial, measurement, or credential. Source case-study claims are not independently revalidated by this redesign. |
| R-05 | PASS | Sculpture opening, uneven gallery, portrait biography, compact lists and dark contact close use different compositions. |
| R-11 | PASS | Images have small corner rounding; text links and rules remain flat; no page-wide pill treatment. |
| R-15 | PASS | Actions name their destination: All work, Read the journal, résumé language, Continue to WhatsApp. |
| R-16 | PASS | No AI marketing slogans or exaggerated service promises are introduced. |
| R-20 | PASS | The specific WS outlines, motion and existing personal work carry the identity. |
| R-21 | PASS | Light is the explicitly approved art direction. The old stored dark preference cannot override it. |
| R-29 | PASS | Paper, ink, neutral surface and one blue accent. Colors within supplied screenshots remain content. |
| R-30 | PASS | No external website template or popular product layout was copied. |
| R-31 | PASS | Palette, type, spacing, imagery, motion and section hierarchy each have a written purpose. |

## Supplemental skill checks

UI: PASS. Palette and accent derive from direction; no decorative emoji, bento mosaic, fake terminal, nested boxes, pre-heading badge, glow, status light or fabricated feed is introduced. Sections vary; motion has a purpose and stops. Navigation and states are tested. App-dashboard-only checklist items are not applicable to this portfolio.

Mobile: PASS. Defined phone, tablet and desktop states; stacking, scaled type and padding, wrapping metadata, 44px control targets, tap equivalents for links, compact fixed navigation, safe content offsets, no wide data tables, and tested document widths. The 200% check caught and resolved headline, header and milestone-date overflow.

Human: PASS within the recorded checks. Contrast is calculated above; focus and modal lifecycle are browser tested; loading, empty and error states have visible text; controls use native semantics and names; fields have visible labels and 16px-or-larger text; email and name use appropriate input type/autocomplete. Enlarged text and motion preferences are checked.

## Limits and handoff

- These checks do not constitute a full WCAG conformance audit or testing with physical iOS/Android hardware and assistive technology.
- No Lighthouse score, field Web Vitals, hardware FPS, or battery benchmark was measured or claimed.
- Third-party destinations were intercepted during click tests. No email or WhatsApp message was sent, and no download permission was independently established.
- The full dependency installation audit still reports development-tooling advisories. Production dependencies report zero findings; unrelated major tooling migrations were not performed.
- Three.js/Fiber emits a dependency-level Clock deprecation notice; Vitest emits a configuration-loader future-compatibility notice. Neither is an uncaught application error or a failing check.
- Preview is local. The public website has not been deployed by this task.
- Screenshots and the generated click inventory are local artifacts under `artifacts/redesign/`, excluded from Git and reproducible through the browser tests.
