# Remotion (`remotion-main`)

## 1. Repository Identity
- **Archive:** `skills/remotion-main.zip`
- **Original GitHub Repository:** `https://github.com/remotion-dev/remotion`
- **SKILL.md Installed:** 83 skills total in the monorepo (14 public user skills under `packages/skills/skills/remotion-*` + 69 internal monorepo contributor skills under `.agents/skills/*` such as `merge`, `flake`, `release`, `pr`, `update-stars`, `studio-perf`, etc.) → all copied into workspace `.agents/skills/`.

## 2. Purpose & Design
The full **Remotion** monorepo (React-to-MP4 programmatic video framework, `v4.0.548`). Includes `@remotion/cli`, `@remotion/three`, `@remotion/transitions`, `@remotion/captions`, `@remotion/install-whisper-cpp`, `@remotion/gsap`, `@remotion/lottie`, `@remotion/shapes`, `@remotion/noise`, `@remotion/light-leaks`, `@remotion/motion-blur`, `@remotion/sfx`, and Remotion Studio.

## 3. Capabilities & Practical Use Cases
- **Core Video Creation:** `remotion-create`, `remotion-best-practices`, `remotion-markup`, `remotion-new-markup`, `remotion-render`, `remotion-studio`, `remotion-interactivity`.
- **Rich Extensions (available as npm packages, NOT yet installed in `render/subitizing-video/`):**
  - `@remotion/three` + `three` (3D scenes inside Remotion!)
  - `@remotion/transitions` (`TransitionSeries`, `slide`, `wipe`, `fade`, `flip`, `clockWipe`)
  - `@remotion/captions` + `@remotion/whisper-web` / `install-whisper-cpp` (word-level subtitle parsing & animated TikTok-style captions!)
  - `@remotion/motion-blur`, `@remotion/light-leaks`, `@remotion/noise`, `@remotion/shapes`, `@remotion/sfx`.

## 4. Limitations (What It Cannot Do)
- Cannot magically generate 3D models, characters, or photorealistic environments by itself — 3D meshes/scenes must be coded in Three.js/R3F (`@remotion/three`) or pre-rendered in Blender and composited as video/image layers.
- Windows `tar` extraction failed on Linux/macOS symlinks in `.agents/skills/remotion-*` and `.claude/skills`, though source files in `packages/skills/skills/` extracted cleanly.
- Commercial licensing applies for companies > 3 people (`remotion-license`).

## 5. Strengths & Weaknesses
- **Strengths:** Currently the **only working, end-to-end verified renderer** in this workspace (already rendered `TOP001_QA_SUB001_PERC_SUBIT_BSC_WE02.mp4` via bundled Chromium Headless Shell + bundled `ffmpeg.exe`).
- **Weaknesses:** Copying all 69 internal `remotion-dev/remotion` contributor skills (`add-bug`, `fix-dependabot`, `update-legal-pdfs`, `upload-r2`, etc.) into `.agents/skills/` pollutes Antigravity's skill context budget!

## 6. Dependencies & Requirements
- Node.js (`>=20.19`), `remotion`, `@remotion/cli`, React 19 (already installed in `render/subitizing-video/`).
- Optional packages to add: `@remotion/three`, `@react-three/fiber`, `three`, `@remotion/transitions`, `@remotion/captions`, `@remotion/motion-blur`, `@remotion/media-utils`.

## 7. How to Invoke / Use Correctly
- Use only the 14 public video skills (`remotion-create`, `remotion-best-practices`, `remotion-captions`, `remotion-markup`, `remotion-render`, `remotion-studio`, `remotion-elements`, `remotion-maps`, `remotion-multimedia`, etc.). Keep internal monorepo maintainer skills out of `.agents/skills/`.

## 8. Compatibility with Antigravity & Remotion Workflow
- **Antigravity:** Auto-discovered and actively used for `render/subitizing-video/`.
- **Remotion:** Is the core Remotion framework itself.

## 9. Overlaps & Conflicts
- Overlaps with `OpenMontage-main`'s `remotion` and `remotion-best-practices` skills.
- Competes with `hyperframes-main`, `claude-motion-design-main`, `lemo-opuscar-main`, and `motion-graphics-main` (`explainer-*`).

## 10. How It Could Improve Our Pipeline
- Installing `@remotion/transitions`, `@remotion/captions`, `@remotion/three`, `@remotion/motion-blur`, and `@remotion/media-utils` (`getAudioDurationInSeconds`) inside our Remotion project immediately fixes audio truncation, hard cuts, static captions, and flat 2D graphics.

## 11. When to Use
- Primary programmatic React/Three.js video assembly, transitions, captions, and MP4 rendering in Windows.

## 12. When NOT to Use
- Invoking internal Remotion repo maintenance skills (`add-bug`, `merge`, `release`, etc.) during video production.
