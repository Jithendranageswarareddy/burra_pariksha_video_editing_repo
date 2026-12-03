# Lemo-Opuscar (`lemo-opuscar-main`)

## 1. Repository Identity
- **Archive:** `skills/lemo-opuscar-main.zip`
- **Original GitHub Repository:** `https://github.com/lemomo-ai/lemo-opuscar` (`https://lemomo-ai.github.io/lemo-opuscar/`)
- **SKILL.md Installed:** `plugin/skills/lemo-opuscar/SKILL.md` → `.agents/skills/lemo-opuscar/SKILL.md`.

## 2. Purpose & Design
A massive **99-style code-to-film library** (`styles/`), built on Three.js (`three@^0.170.0`), Playwright (`playwright-core@^1.63.0`), Python audio/SFX synthesizers (`core/audio/pluck.py`, `sampler.py`, `sfx.py`), and HTML/WebGL frame capture (`core/render/video.mjs`, `still.mjs`, `mux.sh`). Covers styles from `hd-2d`, `lowpoly-island`, `impasto`, `ink-wash`, `isometric-picture-book`, `hologram-hud`, `data-physical`, `dark-documentary`, `papercut-red`, to `cel-anime-80s`.

## 3. Capabilities & Practical Use Cases
- 99 complete visual style specifications (`styles/*/STYLE.md`) spanning 3D Three.js worlds (`lowpoly-island`, `hd-2d`, `backrooms`), editorial/documentary (`dark-documentary`, `news-package`, `map-explainer`), and painterly/tactile looks (`impasto`, `chalkboard`, `crayon-world`).
- Built-in Three.js helpers (`core/three/`), TTS/voice/music hooks (`core/tts/`, `requirements-voice.txt`, `requirements-music.txt`), and frame-verification tools (`core/render/readcheck.mjs`, `sheet.py`, `still.mjs`).

## 4. Limitations (What It Cannot Do)
- **Broken standalone installation path:** `.agents/skills/lemo-opuscar/SKILL.md` instructs running `sh "<skill>/scripts/setup.sh"` to clone/find `$LIB`, while the actual `core/` and `styles/` live inside `skills/_extracted/lemo-opuscar-main/lemo-opuscar-main/` (not inside `.agents/skills/lemo-opuscar/`!).
- Uses `.sh` scripts (`mux.sh`) and `playwright-core` + `three` dependencies that are not installed in the root workspace.
- Not designed for editing raw user video clips (`"Not for plain editing, trimming or converting the user's existing video files"`).

## 5. Strengths & Weaknesses
- **Strengths:** Unmatched library of **99 concrete visual/cinematic style recipes** with Three.js 3D integration, audio synthesis, and director workflow (`DIRECTOR.md`, `TECHNIQUE.md`).
- **Weaknesses:** Requires cloning/installing its `package.json` + Python deps + `ffmpeg` + bash (`sh`), and competes with Remotion as a standalone Playwright renderer.

## 6. Dependencies & Requirements
- Node.js `>=20`, `playwright-core@^1.63.0`, `three@^0.170.0`, Python (`requirements.txt`, optional `requirements-voice.txt`, `requirements-music.txt`), `ffmpeg`, bash.

## 7. How to Invoke / Use Correctly
- Point `$LIB` to `skills/_extracted/lemo-opuscar-main/lemo-opuscar-main` (after installing its `npm` deps + `ffmpeg`), pick a style from `styles/` (e.g., `lowpoly-island`, `dark-documentary`, `iso-infographic`, `hd-2d`), or borrow its Three.js scene/shader/lighting techniques into Remotion (`@remotion/three`).

## 8. Compatibility with Antigravity & Remotion Workflow
- **Antigravity:** Auto-discovered at `.agents/skills/lemo-opuscar/SKILL.md`, though `scripts/setup.sh` pathing must be handled carefully on Windows.
- **Remotion:** **Alternative renderer** (Playwright + Three.js vs. Remotion), though its `STYLE.md` art-direction prompts and Three.js patterns can enrich `@remotion/three` compositions directly.

## 9. Overlaps & Conflicts
- Competes directly with `hyperframes-main`, `remotion-main`, `claude-motion-design-main`, and `video-shotcraft-main` as a full end-to-end film generator.

## 10. How It Could Improve Our Pipeline
- Huge upgrade for visual variety and 3D environments: use `lowpoly-island`, `hd-2d`, `dark-documentary`, or `isometric-picture-book` style specs + Three.js lighting/camera rigs instead of flat 2D cards.

## 11. When to Use
- Creating stylized 3D/2.5D/editorial short films in code when you want a curated cinema aesthetic.

## 12. When NOT to Use
- Cutting/trimming existing camera footage, or running in a Windows environment lacking `ffmpeg`/Playwright/bash without setup.
