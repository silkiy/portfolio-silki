# WS ID card hero

The owner approved the generated concept and requested a real interactive 3D card using the existing portrait and project screenshots. The approved composition places the name and actions on the left, the ID card on the right and three project-image planes behind it. Paper, ink and cobalt remain the identity. ENERGY 3 / RHYTHM 4 / MOTION 4. About remains before Work.

The card has an extruded bevelled body, an independent textured front face, a woven-texture ribbon surface following a 3D curve and a metal clip. The front uses the exact local outdoor portrait, the actual WS outline and literal name/role/location text. The three collage figures use the existing Tani Cerdas, Resolume BeatMosaic and Blayu files. The app panel crops the supplied red phone screens. The collage is presentation imagery and project navigation is provided by Selected work.

Pointer dragging translates and tilts the 3D group within a bounded range. Releasing returns it smoothly. Pointer movement adds a restrained tilt. Arrow keys rotate the focused card, Home returns the view, and Reset view restores the default pose even while paused. Pause freezes the rendered pose. Touch uses horizontal manipulation with native vertical panning retained. Motion renders on demand and stops when settled or outside the viewport. Resources, observers and listeners are cleaned up.

The renderer stays inside the hero and cannot overlay About. On mobile the copy appears above the spatial collage. The layout reserves art dimensions and has a minimum viewport height, expanding when content or enlarged text requires it. The 1440px and 440px final captures both measure 956px at a 956px viewport height. Static HTML retains the portrait card and project imagery for reduced motion, unavailable WebGL and disabled JavaScript.

## Verification

The build generated 31 static entries and passed TypeScript. ESLint passed. Production checks passed for mouse drag, changed canvas pixels, keyboard rotation, reset during pause, touch drag, vertical touch panning, text enlargement and axe accessibility. The complete production run passed 14 scenarios. The direct-hash check was updated to assert that the offscreen renderer stays outside the viewport, since its animation intentionally stops there. Both navigation scenarios then passed on rerun. All 15 current browser scenarios are verified. The click record contains 39 individually clicked homepage links with outbound destinations intercepted.

Existing tests for the retired travelling initials were replaced with relevant ID-card and containment assertions. The tests now verify actual canvas changes and rotation, keyboard input, reset during pause, canvas persistence, confinement to the hero, and navigation through About and Work. No performance or hardware FPS claim is made. Browser rendering uses isolated Chromium with software WebGL and mobile emulation.

Preview files are artifacts/redesign/id-final-1440.png and id-final-440.png. No public deployment is part of this change.

## Scoped anti-slop gate

| Rule | PASS evidence |
| --- | --- |
| R-02 | New visible copy uses plain role, project and control labels. |
| R-03 | Five viewport widths and 200% root text are covered by browser layout assertions. |
| R-17 | No new statistics or outcomes are introduced. Screenshot content remains supplied imagery. |
| R-18 | The card identifies the actual owner and adds no testimonial. |
| R-23 | The owner explicitly authorized the portrait card and existing screenshot collage after selecting the concept. |
| R-24 | About and Selected work target the existing section IDs and preserve repeated-hash behavior. |
| R-25 | Existing measured ink/paper, gray/paper and cobalt/paper text pairs retained. Axe checks cover the updated page. |
| R-26 | Real 3D transformations, drag, touch, arrow keys, Home, reset, pause and navigation have browser coverage. |
| R-27 | The local portrait and HTML card provide loading/failure/static fallback. Existing content states remain available. |
| R-32 | The focusable card has instructions and arrow-key support. Native buttons and anchors preserve keyboard use. |
| R-33 | Source code implements the scene and UI. Prettier only formats source. |
| R-34 | The agreed light theme is the active theme. |
| R-35 | Build, types, lint, actual WebGL captures and browser controls are verified. |
| R-36 | No invented performance, security, certification or availability claim. |
| R-37 | The owner selected the visual mockup before implementation. |
| R-38 | The actual local portrait and screenshots are the visual sources. The preview illustration is not used as project evidence. |
| R-39 | Pointer, keyboard, named controls, paused cursor, reduced motion, labels and alternative text are implemented. |
| R-40 | Image dimensions, minimum art height, lazy client scene, demand rendering and local assets reserve layout and avoid external model downloads. |
| R-01 | Paper and cobalt identify the owner and ID spine. |
| R-04 | The existing WS mark is used on the card and page. |
| R-06 | Sora carries the name, Manrope carries reading and control text. |
| R-08 | The About arrow points toward the following section. |
| R-11 | The physical card has bevelled corners. Interface actions use restrained rectangular shapes. |
| R-12 | Local shadows express the card and screenshot planes' spatial hierarchy. |
| R-14 | The three real media sources keep their distinct landscape/mobile proportions. |
| R-19 | Motion responds to deliberate input, settles, pauses and respects reduced motion. |
| R-22 | The owner portrait, actual WS and actual work supply the visual subjects. |
| Liveliness | The tactile portrait card is the focal point and the three real project planes connect the identity to work. |
| Craftsmanship | Source imagery, responsive composition, state fallbacks and actual interaction tests substantiate the implementation. |

Other rules retain their preceding scope. The existing owner-selected anti-slop mode is DURING. Final scoped gate status is PASS for the evidence above. The live local production preview runs at port 3100. Physical phone/GPU behavior and field performance metrics were not measured.

## Detail refinement within the accepted UI

The owner accepted the current UI while noting the remaining difference from the concept image. The refinement concentrates on the card and keeps that accepted composition as its basis. The frame is deeper and darker, the fabric ribbon is now a closed mesh with actual thickness, and the metal clip uses bevelled rounded geometry. The photo uses a closer crop of the same original portrait, and the card name uses the active display font. Small adjustments to the rear project planes balance their overlap. Captures are artifacts/redesign/id-polish-1440.png and id-polish-440.png.

The scoped checks apply R-23 to the existing authorized portrait/identity, R-25 to retained label contrast, R-26/R-39 to working card controls and static modes, R-33 to source edits, R-35 to rendered inspection and regression checks, and R-40 to reserved layout and disposal of the new clip geometry. The material techniques serve depth and the explicitly selected ID-card concept. Other gate scopes retain the preceding evidence.

Scoped gate PASS. Lint and the production build including TypeScript passed. Four affected production browser scenarios passed in 39.2 seconds, covering mouse drag, keyboard, reset during pause, touch drag, vertical panning, five responsive widths, reduced motion, unavailable WebGL and disabled JavaScript. The updated production preview runs at port 3100.
