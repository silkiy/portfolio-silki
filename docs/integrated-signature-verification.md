# Integrated signature: delivery record

Active revision for the owner's review. This replaces the ribbon/poster execution. Functional verification does not establish the owner's visual acceptance.

Direction was recorded before implementation in [scroll-redesign.md](scroll-redesign.md); the active visual language is in [DESIGN.md](../DESIGN.md). Applied workflows: using-agent-skills, frontend design/engineering, debugging, and [anti-slop](https://github.com/miqdadbadjuber/anti-slop) in the owner's existing `during` mode.

## Delivered behavior

- A connected WS outline replaces the separate ribbon curves. Three bevelled solid layers separate and rotate on scroll. The opening uses an ivory face over a cobalt field. The same scene moves into the gallery margin, shrinks, reassembles and changes to cobalt on paper.
- Desktop has a persistent signature and a three-project anchor index. Mobile reserves space for the smaller signature beside the sticky gallery heading. Project text and images remain independently readable and linked.
- Selected Work is a numbered sequence of large real screenshots, with project titles, descriptions, technologies and case-study links. All eight existing project destinations remain reachable.
- One global fixed-header offset replaces doubled scroll-padding/scroll-margin. Entry padding is reduced for Work, About and Contact. Contact has enough minimum height for its heading to align below the navbar even when near the document end.
- Mobile hero text wraps in normal flow. Enlarged text can move the introduction below the name and increase the visual stage's height rather than overlap it.

## Verification evidence

| Check | Recorded evidence |
| --- | --- |
| Navbar regression | The original browser assertion failed with a 128px section/header mismatch. Coverage now measures section top against actual header bottom within 2px, at 1440 and 390px, with normal and reduced motion, same-page links, mobile dialog links, cross-page links and direct hash loading. |
| Persistent scene | The browser marks the original canvas, visits Work and the second case, checks smaller scale and leftward position, compares actual rendered images, then returns to the hero. Canvas identity remains unchanged and the opening scale returns. |
| Geometry and pose | Three unit tests cover finite solid geometry, cap/edge material groups, extrusion depth, continuous pose boundaries, overscroll clamping, reverse scroll and stable gallery placement. |
| Production build | Next.js 16.5.3 generated 31 static entries, including all existing detail pages. |
| Static checks | ESLint and standalone TypeScript checks pass. |
| Full browser suite | PASS: all twelve scenarios passed against the final production preview in 1.7 minutes, including the strengthened enlarged-text assertions. |
| Responsive | Expanded content at 320, 390, 768, 1024 and 1440px; no document overflow in the browser assertions. |
| Enlarged text | 200% root text at 1440, 390 and 320px. A visual inspection caught overlap missed by the old overflow-only assertion. The new overlap assertion failed on the earlier production build (13,701px² overlap). The correction wraps the hero copy and reserves the stage; both overlap and stage-clearance assertions now run. |
| Accessibility | Axe checks on the homepage and shared mobile article shell; keyboard menu focus loop, Escape, restoration, skip link, form labels and native disclosures. |
| Content routes | All 22 detail routes, journal navigation and unknown-route recovery exercised by the suite. |
| Runtime | Actual desktop/mobile production captures contain no uncaught page errors. Canvas settles, pauses and resumes. Reduced motion, no WebGL and no JavaScript retain readable content. |
| Click record | `artifacts/redesign/click-inventory.json` records 38 individual homepage link clicks, including three new project-index anchors. Outbound destinations and composers are intercepted. |

Control evidence: Work/About/Contact navigate to their real sections; Journal opens `/blog`; project index anchors visit each project chapter; featured and archive case links open existing detail URLs; Pause freezes the same canvas and Resume continues it; mobile menu opens, traps Tab, closes by Escape or Close and restores focus; native disclosures reveal their content; activity loads only on opening, retries after an intercepted error and shows an empty state; empty contact submission focuses the required name field; completed contact data produces the expected intercepted WhatsApp URL and fallback link. CV, social and mail destinations are captured in the link inventory. No message was sent.

Actual CSS contrast pairs retain the previous values: ink/paper 14.50:1, reading gray/paper 5.75:1, gray/surface 5.27:1, cobalt/paper 6.35:1 and cobalt/surface 5.82:1. Text remains outside 3D/media surfaces. Screenshot text is original supplied imagery.

## Delivery Gate: Hard Gate

| Item | Status | Evidence |
| --- | --- | --- |
| R-02 | PASS | New visible copy uses no em dash; existing reading normalization remains. |
| R-03 | PASS | Five responsive widths, three enlarged-text widths, explicit hero overlap and stage-clearance assertions. |
| R-17 | PASS | Project numbering describes the three actual selected projects; no invented success metric. |
| R-18 | PASS | No testimonial or invented identity added. |
| R-23 | PASS | Owner explicitly requested the WS replacement and gallery redesign. Screenshots and portrait reuse supplied assets. |
| R-24 | PASS | Main links and every existing detail route have browser evidence. |
| R-25 | PASS | Existing measured text pairs remain; axe checks pass for tested WCAG A/AA rules. The sculpture has no text overlay. |
| R-26 | PASS | Link inventory, section position assertions, pause/resume, menu lifecycle, retry and composer exercise real behavior. |
| R-27 | PASS | Vector loading/failure fallback, feed loading/error/retry/empty states and contact result remain usable. |
| R-28 | PASS | No FAQ introduced. |
| R-32 | PASS | Native links, disclosure controls, visible focus, skip link, menu keyboard lifecycle and form validation tested. |
| R-33 | PASS | Changes are written in source patches. Prettier changes formatting only; text-size injection is a browser test. |
| R-34 | PASS | One agreed light theme; no nonfunctional theme toggle. |
| R-35 | PASS | Production build, unit/browser runs, actual render inspection and element-by-element link/control record accompany the result. |
| R-36 | PASS | No new security, customer, certification, FPS or Web Vitals claims. |
| R-37 | PASS | Audit, purpose, dials, direction and acceptance were recorded in scroll-redesign.md before source implementation. |
| R-38 | PASS | Existing content sources retained. Procedural initials are identity artwork, not invented product proof. |
| R-39 | PASS | Named native controls, alt text, labels, pointer/focus states, pause and reduced-motion behavior remain. Pages preserve language, titles and landmarks. |
| R-40 | PASS | Image dimensions and scene space reserved, scene loaded as a client island, fonts self-hosted. Pending WebGL detection preserves normal-motion hero geometry; reduced-motion CSS applies before hydration. No new blocking third-party script. |

## Delivery Gate: Purpose-Gate

| Item | Status | Evidence or purpose |
| --- | --- | --- |
| R-01 | PASS | Flat paper and a cobalt field establish identity and the handoff; no default gradient or glow. |
| R-04 | PASS | Custom initials are requested identity. Menu and pause symbols identify actual controls. |
| R-06 | PASS | Sora reflects the angular construction; Manrope serves readable content. No large monospace display. |
| R-07 | PASS | No background grid, blueprint or dot pattern. |
| R-08 | PASS | Down arrow identifies the work anchor; case-study arrows indicate opening a detail. Controls elsewhere stay plain. |
| R-09 | PASS | No decorative status capsule or pre-heading badge. |
| R-10 | PASS | No glass panel treatment. |
| R-12 | PASS | Flat interface surfaces; 3D reflections describe bevels and layer depth. |
| R-13 | PASS | No interface glow; supplied effects imagery retains its real content. |
| R-14 | PASS | A shared project sequence makes cases easy to compare; image treatment follows actual desktop, live-visual and mobile media. No generic feature-card grid. |
| R-19 | PASS | Scroll separates the constructed layers and moves the mark into work. Motion settles, reverses and pauses; reading content does not wait for animation. |
| R-22 | PASS | Literal owner initials, actual portrait and actual work supply the visuals. |

## Delivery Gate: Liveliness

| Item | Status | Evidence |
| --- | --- | --- |
| Dials explicit | PASS | ENERGY 3 / RHYTHM 4 / MOTION 4; design-taste dials 8 / 7 / 3. |
| Dials reflected | PASS | Bold constructed opening and travelling scene; stable image-led reading below. |
| Focal hierarchy | PASS | Name and constructed identity in the opening, large individual project image in work, portrait, journal and contact. Captures inspected. |
| Structural whitespace | PASS | Space reserves the sculpture rail, separates projects and protects text. Large text increases hero height instead of overlapping the stage. |
| Deliberate accent | PASS | Cobalt field becomes cobalt mark during the transition; reading remains neutral. |
| Identity motif | PASS | One connected WS silhouette across the 3D scene, fallback, header/footer and icons. |
| Design Read | PASS | Recorded in the pre-implementation scroll-redesign.md. |

## Delivery Gate: Craftsmanship and Quality Locks

| Item | Status | Evidence |
| --- | --- | --- |
| C-1 | PASS | Identity, media, layout, movement and color purposes recorded in DESIGN.md. |
| C-2 | PASS | All controls have real behavior and recorded browser checks. |
| C-3 | PASS | Composition follows actual engineering projects, biography, credentials, writing and contact. |
| C-4 | PASS | Layout, text enlargement, fallbacks, feed states and keyboard behavior checked. |
| C-5 | PASS | No invented proof. Existing case-study claims remain supplied content, not independently revalidated facts. |
| R-05 | PASS | Constructed opening, continuous project sequence, portrait, editorial journal and plain contact have distinct roles. |
| R-11 | PASS | No universal pill or heavily rounded card system. |
| R-15 | PASS | Links name work, cases, articles, CV language and contact destinations. |
| R-16 | PASS | Short discipline and project descriptions use concrete source-based wording. |
| R-20 | PASS | Connected initials, scroll construction and real personal work carry the identity. |
| R-21 | PASS | Fixed light theme is the existing owner-approved direction. |
| R-29 | PASS | Neutral paper/ink and one cobalt accent; project media retains its own source colors. |
| R-30 | PASS | No external website or product template cloned. |
| R-31 | PASS | Each active visual technique has a stated purpose in DESIGN.md. |

Owner direction overrides generic skill defaults: procedural WS is explicitly requested; real screenshots remain evidence instead of generated product imagery; the agreed theme is fixed light; existing Framer Motion supplies the scroll hooks. No new animation dependency or model download is introduced.

Limits: isolated Chromium with software WebGL, not physical phone/GPU testing. Field Web Vitals, battery use and hardware FPS were not measured. No public deployment performed.

Preview files: `artifacts/redesign/final-hero-1440.png`, `final-scroll-desktop.png`, `final-work-1440.png`, `final-hero-390.png`, `final-work-390.png`, and `hero-text-200-fixed.png`. These are local screenshots, not published assets.

Final verification status: **PASS** for the recorded build, lint, TypeScript, three unit tests and all twelve production browser scenarios. The strengthened overlap/stage-clearance regression passes on the corrected build. Final visual acceptance remains with the owner.
