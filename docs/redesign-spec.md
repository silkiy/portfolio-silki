# WS portfolio redesign

## Objective

Implement the concept approved in this conversation: a minimal portfolio with a real Three.js WS signature choreographed by native page scroll. The owner explicitly requested immediate implementation and anti-slop during development; routine design and implementation choices are authorized by that brief.

## Stack and structure

Next.js App Router, React 19, TypeScript and Tailwind remain. Add Three.js and React Three Fiber 9 for one lazy client island. New portfolio sections live in `components/Portfolio`, shared article presentation in `components/Editorial`, and existing datasets stay in `data`. Keep routes, metadata, sitemap, and public assets.

## Commands

- Development: `npm run dev`
- Build: `npm run build`
- Lint: `npm run lint`
- Types: `npm run typecheck`
- Unit tests: `npm test`
- Browser tests: `npm run test:e2e`

## Code style

Use named types, small React components, server components for content and client components for browser interaction. Example:

```tsx
export function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="section-label">{children}</p>;
}
```

CSS custom properties own the palette and spacing. Native anchors, buttons, details and dialog provide interaction semantics. Comments explain only non-obvious decisions.

## Acceptance criteria

- A recognizable, beveled WS rendered by WebGL changes pose at multiple scroll positions and settles when input stops.
- A static WS is present before the bundle loads and remains if WebGL fails, animations are paused, or reduced motion is requested.
- The design follows `DESIGN.md`, uses existing work and photos, and has varied editorial compositions.
- All projects, articles, experiences, and achievements remain reachable at their existing URLs with a consistent new shell.
- At 320, 390, 768, 1024 and 1440 pixels: no horizontal overflow, legible type, keyboard focus and working navigation.
- Native scroll, no perpetual animation, lazy 3D, bounded resolution, fixed media dimensions, no external scene dependencies.
- Lint, type check, unit tests, production build, browser smoke tests, keyboard checks and accessibility checks complete with recorded evidence.

## Test strategy

Test pose interpolation for boundary and reverse-scroll behavior. Use Playwright for real WebGL and scroll changes, mobile navigation, routes, reduced motion, WebGL fallback, and overflow. Use axe for the new homepage and shared detail shell. Record actual observations in `docs/redesign-verification.md`, including the full anti-slop Delivery Gate.

## Boundaries

Always preserve existing URL contracts and real content, clean up browser listeners and GPU resources, and verify runtime behavior. Ask only for an unprovided factual claim or deployment authority. Never publish, commit credentials, invent proof, or modify unrelated backend behavior.
