# HyperFrames (`hyperframes-main`)

## 1. Repository Identity
- **Archive:** `skills/hyperframes-main.zip`
- **Original GitHub Repository:** `https://github.com/heygen-com/hyperframes`
- **SKILL.md Installed:** 6 unique skills (`captions-overlay`, `changelog-video`, `cut-the-curve`, `motion-doctrine`, `oversized-cursor`, `seam-craft`) mirrored in `.agents/skills/` and `.claude/skills/`. Note: `OpenMontage-main` ALSO ships the core `hyperframes*` router/contract skills (`hyperframes`, `hyperframes-core`, `hyperframes-animation`, `hyperframes-creative`, `hyperframes-media`, `hyperframes-cli`, `hyperframes-registry`).

## 2. Purpose & Design
HeyGen's open-source (Apache 2.0) **HTML-to-MP4 AI video authoring framework** and Studio app. Uses plain HTML/CSS/JS with `data-*` timing attributes, `class="clip"`, deterministic seekable timelines, GSAP/Three.js/Lottie/TypeGPU adapters, and a headless render engine (`@hyperframes/cli`, `@hyperframes/studio`).

## 3. Capabilities & Practical Use Cases
- Deterministic HTML composition rendering (`hyperframes render`, `hyperframes preview`, `hyperframes lint`) without needing React/Remotion.
- Specialized motion-craft skills in this archive:
  - `cut-the-curve`: continuous kinetic motion curves.
  - `seam-craft`: seamless transition/loop choreography.
  - `motion-doctrine`: frame-gate & seam-verification scripts (`seam-gate.mjs`, `seam-stamp.mjs`).
  - `captions-overlay`: designed caption overlay layers.
  - `changelog-video`: weekly changelog video pipeline (`align-captions.mjs`).
  - `oversized-cursor`: tactile cursor interaction shots.

## 4. Limitations (What It Cannot Do)
- `hyperframes` CLI is **NOT installed** globally (`hyperframes : NOT FOUND` in our environment check) and `bun` is not installed, so `hyperframes-main` cannot execute natively until `npm i -g hyperframes` or workspace install is run.
- Does not natively replace Blender for dense organic 3D character rigging/fur/terrain rendering, though it has a Three.js adapter.

## 5. Strengths & Weaknesses
- **Strengths:** Built specifically for AI agents; strict motion-craft standards (`motion-doctrine`, `seam-craft`, `cut-the-curve`); Apache 2.0 (unlike Remotion's company-size license); supports Three.js, GSAP, Lottie, and shader transitions.
- **Weaknesses:** Competes directly with Remotion (`hyperframes/SKILL.md` declares itself the default video engine), creating an **architectural fork** in our `.agents/skills/` folder. Also noted in `awesome-claude-video-skills` benchmarks as slower on 15s builds (~23.5 min in that benchmark).

## 6. Dependencies & Requirements
- Node.js `>=22.19`, `hyperframes` CLI / `@hyperframes/*` packages, `ffmpeg` (not currently installed on PATH).

## 7. How to Invoke / Use Correctly
- Install `hyperframes` CLI if choosing HyperFrames as the primary engine, OR read `motion-doctrine`, `cut-the-curve`, `seam-craft`, and `captions-overlay` as universal animation/transition principles inside Remotion.

## 8. Compatibility with Antigravity & Remotion Workflow
- **Antigravity:** Auto-discovered (`captions-overlay`, `changelog-video`, `cut-the-curve`, `motion-doctrine`, `oversized-cursor`, `seam-craft`, plus `hyperframes*` from `OpenMontage-main`).
- **Remotion:** **Direct competitor** to Remotion (`hyperframes/SKILL.md` vs `remotion-create/SKILL.md`), though `OpenMontage-main` even includes `remotion-to-hyperframes` for migration.

## 9. Overlaps & Conflicts
- **Major Conflict:** `hyperframes/SKILL.md` instructs the agent `"READ THIS FIRST... HyperFrames stays the default for authoring and rendering a finished video"`, directly conflicting with `remotion-main`, `claude-motion-design-main`, and `lemo-opuscar-main`.
- **Duplicate/Split:** Core `hyperframes-*` skills come from `OpenMontage-main`, while the 6 craft skills (`motion-doctrine`, `seam-craft`, etc.) come from `hyperframes-main`.

## 10. How It Could Improve Our Pipeline
- Whether we render via Remotion or HyperFrames, adopting `motion-doctrine`, `cut-the-curve`, `seam-craft`, and `captions-overlay` immediately eliminates hard cuts, frozen frames, and boxy captions.

## 11. When to Use
- When adopting HyperFrames HTML compositions as the primary engine, or applying its seam/curve motion rules.

## 12. When NOT to Use
- Mixing HyperFrames `data-*` HTML attributes inside a Remotion React `<Composition>` (they are two separate runtimes).
