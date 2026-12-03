# Part 4 — Skills Utilization Audit (`SKILL_UTILIZATION_AUDIT.md`)

## 1. Discovery Audit: What Is Actually Discovered?
- **Location:** `.agents/skills/*/SKILL.md` in the workspace root.
- **Total Discovered Skill Folders:** **309** directories inside `.agents/skills/`, all verified with valid `SKILL.md` YAML frontmatter.
- **NOT Auto-Discovered (8 Repositories):**
  - `awesome-claude-video-skills-main` (0 `SKILL.md`)
  - `editor-main` (0 `SKILL.md`)
  - `FFmpeg-master` (0 `SKILL.md`)
  - `motion-skills-master` (0 `SKILL.md`)
  - `MotionClone-main` (0 `SKILL.md`)
  - `Whisper-AutoCaption-main` (0 `SKILL.md`)
  - `whiteboard-video-engine-main` (0 `SKILL.md`)
  - `yt-dlp-master` (0 `SKILL.md`)
- **Hidden Orchestration Assets NOT Surfaced to Discovery:**
  - `OpenMontage-main`'s core brain (`AGENT_GUIDE.md`, `pipeline_defs/*.yaml`, `skills/meta/video-reference-analyst.md`, `skills/pipelines/*`, `lib/verify_scene_pacing.py`) and `lemo-opuscar-main`'s 99 `styles/*/STYLE.md` remain inside `skills/_extracted/` without a top-level workspace rule pointing Antigravity to them.
- **Context Budget Overflow Evidence:**
  - Because **309 skills** were dumped into `.agents/skills/` (including **106** marketing skills from `skills-main` and **69** internal monorepo maintainer skills from `remotion-main`), Antigravity's system `<skills>` prompt explicitly truncated the list: *"The following items were excluded due to context budget limits: ai-image-editing, ... threejs-world-generation, ... youtube-long-form..."* — **hiding critical skills like `threejs-world-generation` and `motion-doctrine` from top-level skill visibility!**

## 2. Which Skills Were Actually Invoked During Video Production?
Verified directly from the session execution history:
- **Only 2 skills** out of 309 were even read (`read_file` up to line 100):
  1. `.agents/skills/remotion-create/SKILL.md` (used only for `npx create-video@latest --yes --blank --no-tailwind`)
  2. `.agents/skills/explainer-high-energy/SKILL.md` (read only lines 1–100; dark palette `#090A10` / `#FF4F1A` / `#2F47FF` and HUD top-bar/timecode aesthetics were loosely copied, while its shape transitions, motion blur, SFX, and 4-still QA rules were skipped)
- **Skills Completely Ignored (307 of 309):**
  - `threejs-*` (all 13 skills) and `threejs-world-generation` / `3d-asset-generation` → **Ignored**
  - `remotion-captions`, `remotion-best-practices`, `remotion-markup`, `remotion-studio`, `remotion-render` → **Ignored**
  - `video-shotcraft`, `gsap-timeline`, `gsap-plugins` → **Ignored**
  - `sound-effects`, `acestep`, `lyria`, `music` → **Ignored**
  - `claude-shorts`, `speech-to-text`, `azure-speech-to-text` → **Ignored**
  - `seam-craft`, `cut-the-curve`, `motion-doctrine`, `captions-overlay` → **Ignored**

## 3. How Antigravity Decides Which Skill to Use (Root Cause of Ignored Skills)
1. Antigravity relies on **progressive disclosure**: only skill `name` and `description` are injected into `<skills>`, and the model chooses which `SKILL.md` to `read_file` on-demand.
2. With **no central `AGENTS.md` / `.agents/rules/*.md` routing rule** for Burra Pariksha, the model defaulted to the quickest familiar path (`remotion-create` → single-file `Composition.tsx`).
3. **Conflicting "Default" Instructions Across Installed Skills:**
   - `hyperframes/SKILL.md` demands: *"READ THIS FIRST... HyperFrames stays the default for authoring and rendering a finished video."*
   - `remotion-create/SKILL.md` assumes Remotion React compositions + opening Remotion Studio first.
   - `motion-design/SKILL.md` and `explainer-high-energy/SKILL.md` mandate pure HTML + `window.seek(t)` + Playwright + FFmpeg (no Remotion).
   - `lemo-opuscar/SKILL.md` mandates `sh setup.sh` + `$LIB/AGENTS.md` + Playwright.
   - `gsap-core/SKILL.md` tells agents to recommend GSAP by default.
4. **Missing Runtime Dependencies Prevent Skill Execution:**
   - Even if Antigravity tried to invoke `claude-shorts`, `motion-broll`, `sound_pass.py`, `claude-motion-design`, `whiteboard-video-engine`, or `OpenMontage` 3D pipelines, our environment audit proved `ffmpeg`, `ffprobe`, `blender`, `yt-dlp`, `hyperframes`, `playwright`, `torch`, `whisper`, `faster_whisper`, `cv2`, and `mediapipe` are **not installed**.

## 4. Can Multiple Skills Be Orchestrated in One Workflow?
**Yes — but ONLY if we separate roles cleanly and eliminate runtime conflicts:**
- **Design/Rules Skills** (`video-reference-analyst`, `youtube-shorts`, `platform-specs-and-validation`, `seam-craft`, `cut-the-curve`, `threejs-world-generation`) can run sequentially in planning/design.
- **Asset/Audio Skills** (`faster-whisper` / STT, `sound-effects`, `3d-asset-generation` / Blender) produce files (`captions.json`, `sfx/*.wav`, `.glb` / `.mp4` renders).
- **Single Rendering Backbone** (`remotion-main` + `@remotion/three` + `@remotion/captions` + `@remotion/transitions` + scrubbed `gsap`) assembles and renders the final MP4.

## 5. Changes Needed to Use Skills Effectively
1. **Prune `.agents/skills/`** from 309 down to ~35–45 relevant production skills (removing 69 Remotion internal repo skills and ~95 non-video social-marketing skills) so zero video skills get truncated by context limits.
2. **Add a workspace `AGENTS.md` (or `.agents/rules/video-pipeline.md`)** acting as the **single central orchestrator** — resolving conflicts in favor of Remotion + Three.js/Blender and enforcing mandatory stages (Read `input/Video output rules/` → Analyze Reference Video → Transcribe Audio → World/Shot Plan → Build → Contact-Sheet QA → Render).
3. **Install missing local dependencies:** Prebuilt `ffmpeg`/`ffprobe`, `faster-whisper` (Python venv), and Remotion packages (`@remotion/three`, `three`, `@remotion/captions`, `@remotion/transitions`, `@remotion/media-utils`, `gsap`), plus `blender` if pursuing local 3D world renders.
