# Visual revision: delivery record

Historical record. The owner requested another revision; the active implementation is documented in [integrated-signature-verification.md](integrated-signature-verification.md).

Implementation and recorded rule checks: **PASS**. This is a revised result for the owner's review, not a claim that functional tests establish visual taste or owner acceptance.

Direction and audit: [visual-revision.md](visual-revision.md), [DESIGN.md](../DESIGN.md). Skills applied: using-agent-skills, design-taste-frontend, and [anti-slop](https://github.com/miqdadbadjuber/anti-slop) in the owner's existing `during` mode.

## What changed

- The previous two extruded letter shapes are replaced by closed ribbon meshes with flat faces, chamfered edges and rounded bends. Actual vertex morph targets unfold the WS on scroll and return to its initial form.
- Graphite and cobalt distinguish the interwoven initials. The name is a separate typographic baseline with reserved space and a paper backing for readable contrast.
- Sora is the display face; Manrope remains the reading face. The introduction is short and the hero no longer uses a conventional two-column name/object arrangement.
- Resolume gets a wide visual study. Tani Cerdas and the cropped, original Blayu app screens receive different supporting compositions. The screenshots are real supplied assets.
- The portrait retains its original color. Profile and journal copy is simpler. Contact stays light and uses one email action; decorative labels, the country/time footer strip and duplicate mail action were removed.

## Verification

| Check | Result | Evidence |
| --- | --- | --- |
| Build | PASS | Next.js 16.5.3 built and generated all 31 static entries. |
| TypeScript | PASS | Standalone type check and production build type check passed. |
| Lint | PASS | `npm run lint` exited successfully. |
| Unit tests | PASS | Three tests cover actual ribbon topology, matching morph buffers and normals, sealed mesh edges, pose continuity, clamping and reverse scroll. The unused extruded-outline test was retired with its implementation. |
| Full browser suite | PASS | Ten scenarios passed against the production build. |
| Final framing adjustment | PASS | The affected real-WebGL scenario was run again after the small framing adjustment; deform, settle, pause and resume passed. The production screenshot was recaptured. |
| Responsive | PASS | 320, 390, 768, 1024 and 1440px, with expanded content, have no document overflow in the checks. |
| Enlarged text | PASS | 200% root text at 320, 390 and 1440px, including opened disclosures and form. The hero actions wrap when necessary. |
| Accessibility checks | PASS | Axe checks found no violations in the selected WCAG A/AA rules on the homepage and shared mobile reading shell. Keyboard menu lifecycle and skip link are browser tested. |
| Routes | PASS | All 22 detail URLs returned 200; journal navigation and the custom 404 work. |
| Fallbacks | PASS | Reduced motion, unavailable WebGL and disabled JavaScript retain readable content and contact navigation. |
| Runtime | PASS | The real WebGL and production preview captures had no uncaught page errors. |
| Link inventory | PASS | 35 homepage links were individually clicked: 29 local destinations, five intercepted external destinations and one intercepted mailto action. |

The complete click record is generated at `artifacts/redesign/click-inventory.json`. Work destinations now comprise three featured projects and five index entries; all eight projects remain reachable. Mobile navigation, pause/resume, disclosure expansion, activity retry, required form validation and the WhatsApp composer are exercised by the suite. The existing reading-page navigation is covered by route and reading-shell scenarios.

External destinations were intercepted, and no email or WhatsApp message was sent. The inventory verifies requested destinations, not remote account or CV permission state.

## Measured contrast pairs

| CSS pair | Ratio |
| --- | --- |
| Ink on paper | 14.50:1 |
| Reading gray on paper | 5.75:1 |
| Reading gray on surface | 5.27:1 |
| Cobalt on paper | 6.35:1 |
| Cobalt on surface | 5.82:1 |
| Resolume supporting copy on its visual surface | 9.21:1 |
| Resolume title on its visual surface | 15.48:1 |

These are relative-luminance calculations from the actual CSS values. The name has a paper background rather than passing over a low-contrast blue surface. Source screenshot text is supplied imagery, not newly generated interface text.

## Anti-slop Delivery Gate: Hard Gate

| Item | Status | Evidence |
| --- | --- | --- |
| R-02 | PASS | New displayed copy has no em dashes; legacy reading copy retains its existing punctuation normalization. |
| R-03 | PASS | Five widths and three enlarged-text widths tested without horizontal document overflow. |
| R-17 | PASS | The only new catalog count derives from the three selected project entries. No invented metrics. |
| R-18 | PASS | No testimonial or invented identity was introduced. |
| R-23 | PASS | The owner requested revision of all three visual concerns; the WS asset is explicitly authorized. Existing screenshots and portrait are preserved. |
| R-24 | PASS | Primary navigation destinations and all detail routes remain available and tested. |
| R-25 | PASS | CSS contrast calculations and axe checks above; foreground name is backed by paper. |
| R-26 | PASS | Link clicks, scene controls, menu, retry and contact actions perform their promised behavior. |
| R-27 | PASS | Existing loading, empty, error and retry states remain; the initial and unavailable-WebGL vector stays visible when needed. |
| R-28 | PASS | No template FAQ. |
| R-32 | PASS | Native controls, visible focus, skip link, menu Tab cycle, Escape and focus restoration tested. |
| R-33 | PASS | Features are written in source. The formatter only normalizes whitespace; browser font injection is a test simulation, not a feature patch. |
| R-34 | PASS | One approved light theme is shipped and tested; there is no theme toggle with a broken mode. |
| R-35 | PASS | Build, unit tests, browser checks, actual WebGL capture and individual link records completed. |
| R-36 | PASS | No new security certification, customer, FPS or Web Vitals claim. |
| R-37 | PASS | The audit, assumptions, revision direction and dials were recorded before implementing the revision. |
| R-38 | PASS | Project, credential, portrait and contact sources stay the existing records. New geometry is the owner's WS, not fabricated product evidence. |
| R-39 | PASS | Named controls, native semantics, form labels, alt text, pause and reduced-motion behavior remain. |
| R-40 | PASS | Images reserve dimensions, hero reading images are eager/high priority, the scene is lazy, fonts are self-hosted, and no blocking external script is added. |

## Anti-slop Delivery Gate: Purpose-Gate

| Item | Status | Evidence or purpose |
| --- | --- | --- |
| R-01 | PASS | Light paper, ink and the owner's blue remain the palette. No gradient or glow background. |
| R-04 | PASS | The custom mark is the owner's explicit WS request. Existing menu and motion glyphs have control meanings. |
| R-06 | PASS | Sora relates to machined geometry; Manrope is the reading face. Large terminal-style mono is absent. |
| R-07 | PASS | No background grid or dot field. |
| R-08 | PASS | The gallery action and outbound links have real destinations; arrows are not a universal button decoration. |
| R-09 | PASS | No decorative status capsule or pre-headline badge. |
| R-10 | PASS | No glass panel system. |
| R-12 | PASS | The page uses flat surfaces. The sculpture's highlights describe physical form rather than UI elevation. |
| R-13 | PASS | No decorative glow. Source visual-effects screenshots keep their real output. |
| R-14 | PASS | Wide creative-tool study, web canvas and mobile strip follow different content roles and proportions. |
| R-19 | PASS | Mesh deformation explains the signature's construction; pointer response and hover provide feedback. Scene motion settles and can be paused. |
| R-22 | PASS | Literal owner initials and real supplied work replace generic illustration. |

## Anti-slop Delivery Gate: Liveliness

| Item | Status | Evidence |
| --- | --- | --- |
| Dials explicit | PASS | ENERGY 2 / RHYTHM 3 / MOTION 3; design-taste 8 / 7 / 3. |
| Dials reflected | PASS | Restrained palette, poster opening, varied work studies, real geometric deformation. |
| Focal hierarchy | PASS | Sculptural signature and name, then a dominant work study, supporting media, portrait and editorial content. |
| Structural whitespace | PASS | Reserved name space protects legibility; chapter spacing and supporting-image offsets set rhythm. |
| Deliberate accent | PASS | Cobalt identifies the S ribbon and selected text/focus, while most reading remains neutral. |
| Identity motif | PASS | The interwoven WS is carried through 3D, vector fallback, marks and icons. |
| Design Read | PASS | Declared and saved before the revision's source changes. |

## Anti-slop Delivery Gate: Craftsmanship and Quality Locks

| Item | Status | Evidence |
| --- | --- | --- |
| C-1 | PASS | Geometry, palette, typography, composition and imagery purposes are written in DESIGN.md. |
| C-2 | PASS | Controls have actual actions and browser evidence. |
| C-3 | PASS | The page follows real work, biography, credentials, writing and contact content. |
| C-4 | PASS | Tested layouts, text resize, keyboard and fallback states are preserved. |
| C-5 | PASS | No new invented proof; existing case-study claims are not independently revalidated by this visual revision. |
| R-05 | PASS | Poster, wide study, offset media, portrait, compact journal and light contact create distinct compositions. |
| R-11 | PASS | Small media corners; no universal pill shape. |
| R-15 | PASS | Actions identify work, journal, CV language, or WhatsApp destinations. |
| R-16 | PASS | Poetic filler was replaced with shorter, descriptive project and profile text. |
| R-20 | PASS | The hand-constructed WS mesh, actual work and personal portrait carry the identity. |
| R-21 | PASS | Fixed light is the explicitly approved direction. |
| R-29 | PASS | Neutral paper/ink and one cobalt accent; project screenshot colors remain content. |
| R-30 | PASS | No external website or product template was cloned. |
| R-31 | PASS | Major visual decisions have written purposes in the active design document. |

## Design-taste preflight

PASS within the owner's direction and the tested scope. The redesign audit, explicit dials, single light page theme, display/reading distinction, real work imagery, mobile layouts, cleanup of subscriptions, client-isolated motion and actual geometric animation are implemented. Motion useScroll values replace direct application scroll listeners in the scene. No ornamental progress bar, location strip, version footer, fake testimonial, background mesh or invented statistic was added. The contact heading is not a duplicate email action.

Owner/workflow choices take precedence over generic defaults: the page remains fixed light; the explicitly requested mark is procedural Three.js geometry; real supplied screenshots remain evidence instead of generated product imagery; the existing Framer Motion package supplies the documented Motion hooks without adding another animation package.

Physical mobile hardware, assistive-technology conformance, field Web Vitals, battery use and hardware FPS were not measured. Browser rendering uses isolated Chromium with software WebGL. Preview is local and no public deployment was performed.

## Preview artifacts

- `artifacts/redesign/revision-hero-desktop.png`
- `artifacts/redesign/revision-mobile.png`
- `artifacts/redesign/revision-scroll.png`
- `artifacts/redesign/revision-work-desktop.png`
- `artifacts/redesign/v2-supporting-projects.png`

The artwork and composition were inspected in these captures. Final visual acceptance remains with the owner; the earlier implementation's functional PASS was not evidence that its design met expectations.
