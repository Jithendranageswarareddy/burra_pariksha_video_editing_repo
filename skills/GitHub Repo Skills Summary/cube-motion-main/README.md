# Cube Motion (`cube-motion-main`)

## 1. Repository Identity
- **Archive:** `skills/cube-motion-main.zip`
- **Original GitHub Repository:** `github:danielwh2/cube-motion` (from `package.json`; homepage `https://github.com/danielwh2/cube-motion-site`).
- **SKILL.md Installed:** `skills/cube-motion/SKILL.md` → `.agents/skills/cube-motion/SKILL.md`.

## 2. Purpose & Design
Zero-dependency TypeScript UI motion library providing four opinionated Web Animations API (WAAPI) presets — `rise`, `leave`, `morph`, `reveal` — with adapters for React, Vue, Solid, Svelte, and vanilla DOM.

## 3. Capabilities & Practical Use Cases
- Instant staggered UI entrances (`rise`), exits (`leave`), icon/state morphs (`morph`), and scroll reveals (`reveal`) for web apps.

## 4. Limitations (What It Cannot Do)
- Uses browser **WAAPI (`Element.animate`)**, which runs on real-time wall-clock time rather than frame-accurate `useCurrentFrame()` / `window.seek(t)`.
- Not suitable for deterministic Remotion MP4 rendering or 3D animation.

## 5. Strengths & Weaknesses
- **Strengths:** Tiny, zero-dependency, clean API for web UIs.
- **Weaknesses:** Incompatible with deterministic frame-by-frame video capture (`Remotion` / `HyperFrames` require frame-driven transforms, not fire-and-forget WAAPI).

## 6. Dependencies & Requirements
- `npm i cube-motion` (zero runtime dependencies).

## 7. How to Invoke / Use Correctly
- Use only for interactive web UI apps (e.g., a React dashboard), not inside Remotion video frames.

## 8. Compatibility with Antigravity & Remotion Workflow
- **Antigravity:** Auto-discovered at `.agents/skills/cube-motion/SKILL.md`.
- **Remotion:** **Incompatible** for video rendering (WAAPI animations are time-based, not deterministic per-frame).

## 9. Overlaps & Conflicts
- Competes with `gsap-skills-main` and `framer-motion` for UI motion recommendations.

## 10. How It Could Improve Our Pipeline
- Minimal impact on video rendering; only useful if building a companion web preview/dashboard UI.

## 11. When to Use
- Adding quick UI micro-interactions to a React/Next/Svelte web interface.

## 12. When NOT to Use
- Inside Remotion `<Composition>` components or deterministic MP4 renders.
