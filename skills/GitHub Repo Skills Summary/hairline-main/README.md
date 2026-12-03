# Hairline (`hairline-main`)

## 1. Repository Identity
- **Archive:** `skills/hairline-main.zip`
- **Original GitHub Repository:** `https://github.com/lucasmarkes/hairline` (`https://hairline.lucasmarkes.com`)
- **SKILL.md Installed:** 2 skills (`hairline-adopt`, `hairline-create`) → installed in `.agents/skills/`.

## 2. Purpose & Design
Zero-dependency isometric hairline SVG figure library (`@lucasmarkes/hairline`, 33 pointer-reactive isometric line figures for React/DOM) plus two skills: `hairline-create` (build a new isometric line figure as self-contained HTML) and `hairline-adopt` (convert any SVG icon/logo into an interactive isometric Hairline figure).

## 3. Capabilities & Practical Use Cases
- Generates crisp isometric technical/architectural line-art figures (cards, pillars, dot matrices, conveyors, turntables, custom icons) as SVG/HTML or React components (`@lucasmarkes/hairline/react`).

## 4. Limitations (What It Cannot Do)
- Designed for **pointer-reactive web UI graphics**, not MP4 video rendering, audio sync, or shaded 3D animation.
- Monochrome hairline style does not match photorealistic/textured 3D Blender scenes (`rank1` reference).

## 5. Strengths & Weaknesses
- **Strengths:** Clean isometric 3D projection math in pure SVG, zero dependencies, crisp technical aesthetic.
- **Weaknesses:** Pointer-driven gestures don't fire in headless video renders unless pointer coordinates are driven programmatically by `useCurrentFrame()`.

## 6. Dependencies & Requirements
- `npm i @lucasmarkes/hairline` (optional React 18+ peer).

## 7. How to Invoke / Use Correctly
- Invoke `hairline-create` or `hairline-adopt` when designing isometric technical SVG diagrams or web UI accents.

## 8. Compatibility with Antigravity & Remotion Workflow
- **Antigravity:** Auto-discovered (`hairline-adopt`, `hairline-create`).
- **Remotion:** Can be adapted into Remotion only if pointer/gesture inputs are driven by `frame` instead of mouse events.

## 9. Overlaps & Conflicts
- Overlaps conceptually with `svg-character-animation` (`OpenMontage-main`) and `shadercn` for visual accent widgets, without direct conflict.

## 10. How It Could Improve Our Pipeline
- Useful if we ever make clean isometric technical/blueprint explainer cards (e.g., brain-circuit or schematic diagrams).

## 11. When to Use
- Isometric architectural/blueprint line-art illustrations or interactive website hero figures.

## 12. When NOT to Use
- Full-screen 3D textured environments, narrative character animations, or general video editing.
