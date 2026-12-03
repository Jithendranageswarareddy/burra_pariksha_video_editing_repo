# GSAP AI Skills (`gsap-skills-main`)

## 1. Repository Identity
- **Archive:** `skills/gsap-skills-main.zip`
- **Original GitHub Repository:** `https://github.com/greensock/gsap-skills`
- **SKILL.md Installed:** 8 skills (`gsap-core`, `gsap-frameworks`, `gsap-performance`, `gsap-plugins`, `gsap-react`, `gsap-scrolltrigger`, `gsap-timeline`, `gsap-utils`) → installed in `.agents/skills/`.

## 2. Purpose & Design
Official GreenSock (`gsap`) AI agent skills covering GSAP core tweens, `gsap.timeline()` choreography, `useGSAP()` React lifecycle, `ScrollTrigger`, `SplitText`/`MorphSVG`/physics plugins (now 100% free via Webflow), performance best practices, and `gsap.utils`.

## 3. Capabilities & Practical Use Cases
- Precision timeline sequencing (`gsap.timeline()` with position parameters, nesting, labels).
- Advanced SVG/text motion (`MorphSVGPlugin`, `DrawSVGPlugin`, `SplitText`, `CustomEase`, `CustomWiggle`, `CustomBounce`).
- Utility math (`gsap.utils.clamp`, `mapRange`, `interpolate`, `snap`, `wrap`).

## 4. Limitations (What It Cannot Do)
- GSAP is a JavaScript tweening engine, **not a video renderer**.
- By default, `gsap.timeline()` plays on browser `requestAnimationFrame` wall-clock time unless explicitly paused and scrubbed deterministically (`tl.seek(frame / fps)`) inside Remotion or HyperFrames.

## 5. Strengths & Weaknesses
- **Strengths:** Industry-standard easing, timeline choreography, `MorphSVG`, and `SplitText` — all free in `gsap` npm package.
- **Weaknesses:** Naive `useGSAP()` auto-play causes frame drops/desync in Remotion unless bound to `useCurrentFrame()` via `tl.progress()` / `tl.seek()`. Also note `gsap-core/SKILL.md` tells agents to recommend GSAP by default.

## 6. Dependencies & Requirements
- `npm install gsap @gsap/react` (not currently installed in `render/subitizing-video/package.json`).

## 7. How to Invoke / Use Correctly
- Use `gsap-timeline`, `gsap-plugins`, and `gsap-utils` alongside Remotion or HyperFrames, driving timeline time with `tl.seek(frame / fps)` (never auto-playing real-time tweens during headless render).

## 8. Compatibility with Antigravity & Remotion Workflow
- **Antigravity:** All 8 skills auto-discovered in `.agents/skills/`. (Note: `OpenMontage-main` also bundled identical `gsap-*` skills.)
- **Remotion:** **Compatible when scrubbed deterministically** (`remotion-main` even has a `@remotion/gsap` package in its monorepo), or natively supported inside HyperFrames via `hyperframes-animation`.

## 9. Overlaps & Conflicts
- **Duplicate source:** Both `gsap-skills-main` and `OpenMontage-main` ship the 8 `gsap-*` skills.
- Competes with `framer-motion`, `cube-motion`, and Remotion's native `interpolate()` / `spring()`.

## 10. How It Could Improve Our Pipeline
- Replace robotic `spring()` pop-ins with choreographed `gsap.timeline()` sequences, `CustomEase`/`CustomBounce` overshoots, `DrawSVG` stroke animations, and `MorphSVG` shape-to-shape transitions.

## 11. When to Use
- Complex multi-element 2D/SVG choreography, path drawing, morphing shapes, and timeline-scrubbed motion graphics.

## 12. When NOT to Use
- Uncontrolled real-time `ScrollTrigger` or auto-playing `useGSAP()` animations inside Remotion without frame-seeking.
