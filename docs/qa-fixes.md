# Hero typography and owner QA corrections

The owner supplied ten browser screenshots showing the paused hero panel over Work and About, the small WS over the portrait, the gallery index colliding with WS, and excessive empty contact space. The requested direction puts W and S into the name typography and joins them at Selected Work. Anti-slop continues in the owner's existing DURING mode.

The initial letters occupy measured inline slots in the name. Two bevelled Three.js glyphs follow those slots, then join in a reserved slot beside Selected Work. Both reading text and native initial letters are available in static views. Motion uses actual element rectangles so font changes, browser resizing and anchor navigation follow the layout.

Pause freezes the decorative turn. Position, scale and visibility keep following the page. The removed blue field cannot remain frozen behind subsequent sections. The journey uses overflow clipping to contain the drawing before About. The gallery title carries the signature, so the project index and portrait have their own space.

Repeated navbar navigation to the current hash explicitly scrolls to its section. Contact uses content height and a smaller heading. Its navigation check verifies the full title is visible, allowing the browser's normal bottom-of-document scroll limit.

Verification includes the owner’s 440px mobile viewport and 2560px desktop width, paused scroll to Work and About, repeated Work navigation after manual scroll, text enlargement, existing content routes and controls. Local captures live in artifacts/redesign/qa-*.png.

Anti-slop gate for this scoped correction covers R-02/R-03 copy and reflow, R-23 the explicitly requested initials, R-24/R-26 real navigation and pause behavior, R-25 readable text, R-27 static/error fallback, R-32/R-39 accessible controls and reduced motion, R-33 source edits, R-35 actual browser inspection, R-37 the recorded owner direction and R-40 reserved geometry slots. Purpose checks R-01/R-06/R-14/R-19/R-22 use the cobalt initials, display typography, real project media and scroll transition for identity and navigation. Liveliness retains the declared dials and concentrates motion in the name-to-work transition. Craftsmanship follows actual content and tested controls. Other rules retain the previous delivery record's scope and evidence.

Verification status PASS. The final production build generated all 31 static entries. ESLint and TypeScript passed. All 13 browser scenarios passed against port 3100 in 1.7 minutes, including the added owner-QA regression. The 200% text check measures separation between copy and controls. No public deployment was performed.

## Scoped anti-slop delivery gate

| Item | Status | Evidence |
| --- | --- | --- |
| R-02 | PASS | New visible wording uses no em dash. |
| R-03 | PASS | Five widths and 200% text assertions pass. Owner QA also covered 440px and 2560px. |
| R-23 | PASS | The owner explicitly requested the initials and hero revision. Supplied photos and screenshots remain the visual evidence. |
| R-24 | PASS | Same-page, cross-page and repeated-hash navigation pass browser checks. |
| R-25 | PASS | Ink/paper and existing cobalt/paper text pairs retained. Axe reports no selected WCAG A/AA violations. Initials have a full accessible heading name. |
| R-26 | PASS | Pause freezes rotation while section placement updates. Every homepage destination has a click record. |
| R-27 | PASS | Reduced motion, unavailable WebGL and disabled JavaScript retain readable initials and content. |
| R-32 | PASS | Menu focus loop, Escape, focus restoration, skip link and native controls pass. |
| R-33 | PASS | Source patches implement behavior. Prettier only formats source. |
| R-35 | PASS | Production build, 13 browser scenarios and actual hero, paused Work, About and Contact captures checked. |
| R-37 | PASS | Owner QA and the typography direction were stated before implementation. |
| R-39 | PASS | Native named controls, labels, pause, reduced motion and cleanup of observers remain implemented and tested. |
| R-40 | PASS | Inline initial slots reserve geometry space. Glyphs follow measured rectangles after resizing. Renderer settles on demand. |
| R-01 | PASS | The initial letters carry the cobalt accent. No background field is required for the transition. |
| R-06 | PASS | Sora name typography carries the initials, with Manrope for reading. |
| R-14 | PASS | Large real screenshots and case links retain the gallery's content hierarchy. |
| R-19 | PASS | Scroll joins the initial letters at the next section heading. Pause retains spatial alignment. |
| R-22 | PASS | The actual owner's name and initials supply the visual motif. |
| Liveliness | PASS | ENERGY 3 / RHYTHM 4 / MOTION 4 retained. Name and initials form the opening focal point and transfer to the work title. |
| Craftsmanship | PASS | The requested Pause and About boundary defects have explicit browser regression coverage. Contact is compact and its full heading is checked after navigation. |

Untouched rules retain the preceding delivery record's scope. Visual acceptance remains with the owner. Testing used isolated Chromium and software WebGL.

## Compact hero and Selected Work action

The owner accepted the overall page and narrowed the remaining request to hero whitespace and the lower-left work action. The name now spans the composition diagonally, with Silki aligned to the right and the description beneath it. Content determines hero height. At the captured 440 by 956 viewport the hero measures approximately 536px, bringing the first project into the opening screen. The work link has a visible border and a 44px minimum target.

The new coordinate-click regression reproduced the link failure before the fix. The URL changed to #projects while the section stayed 1123px away from the navbar. The native anchor now explicitly scrolls to the section and updates browser history only when needed. Repeated clicks on the same hash and keyboard Enter are covered. Modified clicks retain native anchor behavior. The 3D transition uses measured hero height to finish joining the initials at the work heading after the height reduction.

| Scoped gate | Status | Evidence |
| --- | --- | --- |
| R-03 | PASS | Five responsive widths and 200% text reflow checked. |
| R-06 | PASS | Existing display type spans the frame through the two name rows. |
| R-08 | PASS | The down arrow identifies the actual work section link. |
| R-11 | PASS | A rectangular border makes the work action visible. |
| R-15 | PASS | Selected work names its actual destination. |
| R-19 | PASS | Transition distance derives from the shorter hero's measured height. |
| R-24 | PASS | Native href targets the existing projects section. |
| R-26 | PASS | Coordinate click, repeated hash and Enter navigate successfully. |
| R-25 | PASS | Existing ink/paper contrast pairs retained and axe checks pass. |
| R-32 | PASS | Keyboard Enter activates the work link. |
| R-39 | PASS | Native link, focus feedback, pause and reduced motion remain usable. |
| R-33 | PASS | Source patches implement the change and Prettier formats it. |
| R-35 | PASS | Production build, browser checks and desktop/mobile captures recorded. |
| R-37 | PASS | Owner explicitly narrowed the change to hero and its work action. |
| R-40 | PASS | Initial slots keep their reserved dimensions. |
| Liveliness | PASS | Name rows occupy both sides of the frame, and the next section appears in the opening phone viewport. |
| Craftsmanship | PASS | The reported click failure has a failing-before and passing-after coordinate regression. |

Other rule scopes retain the preceding record. The active anti-slop mode remains DURING.

Final verification for the compact hero passed. The production build, ESLint and TypeScript checks succeeded, and all 14 production browser scenarios passed in 1.9 minutes. Final captures are artifacts/redesign/compact-hero-1440.png and compact-hero-440.png.

## About before Work

The owner requested Hero, About, Selected Work, Journal and Contact in that order. The homepage and desktop/mobile navigation now follow that order. The scene suppresses initials over the profile and returns them in the reserved work-heading slot. The existing QA regression now asserts About precedes Work and that zero glyphs are visible at the About anchor while paused. The hero action continues to open its named Selected Work destination.

Scoped gate PASS for R-23/R-24 authorized section and navigation order, R-19/R-26 scene visibility and navigation, R-03/R-39 desktop/mobile and pause behavior, and R-35 runtime verification. Four affected browser scenarios passed. Lint and production build including TypeScript passed. Production inspection returned home, resume, projects, blog, contact and zero visible glyphs at About. Other gate blocks retain the previous scope.

## Full-height opening for the About-first sequence

The owner requested a hero that suits the About-first order and occupies a complete opening screen. The hero now uses a 100svh minimum height, with content allowed to expand for enlarged text. The name forms one line on desktop and two aligned lines on mobile. The introduction, name and discipline description form a centered vertical group, while actions occupy the bottom row. About me is the primary native anchor and Selected work remains a secondary direct section action.

Measured desktop and mobile captures at 1440/440 by 956 show a 956px hero and place About below the first viewport. The work-action regression also verifies the new About anchor, full hero height and the section boundary. Captures are artifacts/redesign/full-hero-1440.png and full-hero-440.png.

| Scoped gate | PASS evidence |
| --- | --- |
| R-03 | Full-screen boundaries and enlarged-text reflow are checked in browser scenarios. |
| R-06 | Existing display and reading type form a unified name/introduction group. |
| R-15 | About me and Selected work name their actual section destinations. |
| R-19 | The initials retain their reserved typography slots and section visibility behavior. |
| R-23 | The owner explicitly requested a new opening for the reordered page. |
| R-24 | The primary About and secondary Work links target existing section IDs. |
| R-26 | Coordinate click, repeated hash and Enter exercise real navigation. |
| R-32 | Native named anchors retain keyboard activation and visible focus. |
| R-37 | Direction follows the owner's complete-screen and About-first requirements. |
| R-39 | Motion controls, static rendering and reduced motion retain their existing behavior. |
| R-40 | Min-height reserves a complete viewport while text can grow. |
| Liveliness | The full name is the focal point, cobalt initials carry identity, and actions follow the reading sequence. |
| Craftsmanship | Actual browser rectangles and captures verify the complete-screen requirement. |

Final scoped gate PASS. Production build including TypeScript, ESLint and all 14 production browser scenarios passed. The browser suite completed in 1.9 minutes. R-35 evidence includes viewport-boundary measurements, both hero anchors, real WebGL, pause, static modes, five responsive widths, 200% text, keyboard behavior, route checks and the complete click inventory. Other gate scopes retain the preceding record.
