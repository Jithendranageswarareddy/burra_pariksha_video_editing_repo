# Skill Orchestration Guide

> Because `.agents/skills/` currently exposes **309 skills** with conflicting default routers (`hyperframes/SKILL.md` vs. `remotion-create/SKILL.md` vs. `motion-design/SKILL.md` vs. `lemo-opuscar/SKILL.md`), Antigravity needs an explicit **task-based orchestration plan** instead of letting skills compete blindly.

## 1. Recommended Core Architecture (No Conflicting Renderers)

Choose **OpenMontage's orchestration pattern** (`AGENT_GUIDE.md` + `video-reference-analyst.md` + QA gates) paired with **Remotion + Three.js (`@remotion/three`)** (and **Blender** when photorealistic 3D characters/worlds are required) as the single deterministic rendering backbone.

## 2. Task-by-Task Skill Orchestration Matrix

### Task A: Reference Video Analysis ("Make it like `rank1 animation reference video.mp4`")
1. **`OpenMontage-main/skills/meta/video-reference-analyst.md`** — Structure the audit of pacing, shot duration, camera angles, lighting, and caption style.
2. **`ffmpeg` / `ffprobe` (`@remotion/compositor` or prebuilt binary)** — Probe FPS, resolution, bitrates, audio LUFS, and extract keyframe contact sheets.
3. **`viral-reverse-engineering` (`skills-main`)** — Extract retention hooks and narrative pacing arc.

### Task B: Script Breakdown, Hook & Safe-Zone Planning
1. **`youtube-shorts` + `hook-writer` + `scripting-and-storyboarding` (`skills-main`)** — Validate 0–3s hook, beat pacing, and retention loops.
2. **`platform-specs-and-validation` (`skills-main`)** — Lock `1080×1920` (30fps) safe zones (avoiding YouTube Shorts / Reels right-rail buttons & bottom title overlay).
3. **`input/Video output rules/*`** — Read all project-specific visual/audio/caption rules before generating scenes.

### Task C: Audio Analysis & Word-Level Caption Timing
1. **`speech-to-text` / `azure-speech-to-text` / local `faster-whisper` (`OpenMontage-main` & `claude-shorts-main`)** — Generate word-level JSON timestamps from `input/audio/*.mp3` (mandatory to sync visuals to exact spoken words and measure exact duration!).
2. **`@remotion/media-utils` (`remotion-best-practices`)** — Read exact MP3 duration programmatically (`getAudioDurationInSeconds`) so audio is never clipped.
3. **`remotion-captions` (`remotion-main`) + `useCaptionPages.ts` (`claude-shorts-main`)** — Render compact, word-by-word highlighted captions (matching `rank1`'s orange active-word highlight without bulky boxes).

### Task D: Visual & 3D Scene Production (Closing the Gap to `rank1`)
- **For 3D Environments, Characters, Lighting & Depth of Field (Primary for `rank1` style):**
  1. **`threejs-world-generation` & `3d-asset-generation` (`OpenMontage-main`)** — Author a persistent world spec (`explicit_constraints`, terrain, scatter, camera path, provenance manifest).
  2. **`threejs-fundamentals`, `threejs-react-three-fiber`, `threejs-lighting`, `threejs-materials`, `threejs-loaders`, `threejs-postprocessing` (`threejs-skills-main`)** — Implement inside Remotion `<ThreeCanvas>` (`@remotion/three`) or route hero character/environment shots to **Blender 4.5+**.
- **For 2D Kinetic Typography, Diagrams & Motion Graphics Inserts:**
  1. **`video-shotcraft-main` (`SKILL.md` + `references/shots/` + `assets/lib/helpers/motion.ts`)** — Pick proven Remotion camera/typography/data shot recipes.
  2. **`gsap-timeline` + `gsap-plugins` (`gsap-skills-main`)** — Scrubbed GSAP timelines (`tl.seek(frame / fps)`) for `MorphSVG` and `SplitText`.
  3. **`seam-craft` + `cut-the-curve` + `motion-doctrine` (`hyperframes-main`)** — Enforce object-carried transitions, zero frozen frames, and continuous motion curves.
  4. **`whiteboard-video-engine-main`** — Optional stroke-by-stroke hand-drawn clip generator for puzzle/diagram segments.

### Task E: Sound Design & Audio Mastering
1. **`sound-effects` (`motion-graphics-main/skills/sound-effects/`)** — Mix CC0 impacts, whooshes, risers, and blips aligned to transition frames (`sound_pass.py` / Remotion `<Audio>`).
2. **`acestep` / `lyria` / `music` (`OpenMontage-main`)** — Subtle background music ducked beneath Telugu voiceover, mastered to `-14 LUFS`.

### Task F: Pre-Delivery Visual & Sync QA
1. **`motion-skills-master/tools/verify/` & `claude-motion-design-main/probe` pattern** — Render a multi-frame contact sheet (`6–12` key timestamps across all scenes) and inspect every frame visually before declaring completion.
2. **`OpenMontage-main/lib/verify_scene_pacing.py` & `slideshow_risk.py`** — Verify no static slide exceeds pacing thresholds and audio matches video duration (`74.54s` vs `74.54s`).

## 3. Skills That Should NOT Be Mixed Together
- **Never mix rendering runtimes in the same composition:** Do NOT follow `hyperframes-core` (`data-*` HTML), `claude-motion-design` (`window.seek` HTML), `lemo-opuscar` (`core/render/video.mjs`), and `remotion-create` (`<Composition>`) in the same project. Pick **Remotion** (with `@remotion/three` + Blender assets) as the single assembly/render layer.
- **Prune irrelevant skills from `.agents/skills/`:** Remove the 69 `remotion-main` repo-maintainer skills (`merge`, `flake`, `add-bug`, etc.) and ~90 non-video `skills-main` marketing skills (`linkedin-*`, `pinterest-*`, `reddit-*`) so Antigravity's skill context budget stays focused on video production.
