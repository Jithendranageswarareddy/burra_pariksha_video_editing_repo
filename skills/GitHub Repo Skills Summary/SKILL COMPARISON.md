# Skill Comparison Matrix (All 25 GitHub Repositories)

## 1. Functional Classification

| Category | Repositories | Executable Today on This Windows Machine? | Best Fit for Burra Pariksha (`rank1` 3D/Cinematic Telugu Shorts) |
|---|---|---|---|
| **Primary Video Rendering Frameworks** | `remotion-main`, `hyperframes-main`, `claude-motion-design-main`, `lemo-opuscar-main`, `editor-main` | **Only `remotion-main` works end-to-end today** (Node + Chromium + bundled ffmpeg). Others lack `hyperframes` CLI, `playwright`, `ffmpeg` on PATH, or Diffusion Studio app. | **`remotion-main` (`@remotion/three`)** for code/3D/captions assembly, or **Blender** (via `OpenMontage-main`) for photorealistic 3D scenes. |
| **3D, Shaders & Visual Asset Engines** | `threejs-skills-main`, `OpenMontage-main` (`3d-asset-generation`, `threejs-world-generation`), `whiteboard-video-engine-main`, `hairline-main`, `shadercn-main`, `MotionClone-main` | Partial: `threejs-skills-main` works as soon as `three`/`@remotion/three` are added to `package.json`; Blender/PyTorch/CUDA are missing. | **`threejs-skills-main` + `OpenMontage` 3D specs** (critical for 3D cameras, DOF, shadows, environments). `whiteboard-video-engine` useful for sketch puzzles. |
| **Motion Choreography & Transitions** | `video-shotcraft-main`, `gsap-skills-main`, `motion-graphics-main`, `hyperframes-main` (`motion-doctrine`, `seam-craft`, `cut-the-curve`), `cube-motion-main`, `oil-motion-main` | **Yes (design rules/code patterns)**; `gsap` just needs `npm i gsap`. `cube-motion` & `oil-motion` are web-UI only. | **`video-shotcraft-main` + `gsap-skills-main` + `hyperframes` (`seam-craft`, `cut-the-curve`, `motion-doctrine`)**. |
| **Audio, Transcription & Captions** | `Whisper-AutoCaption-main`, `claude-shorts-main` (`faster-whisper` + `useCaptionPages`), `motion-graphics-main` (`sound-effects`), `OpenMontage-main` (`speech-to-text`, `sound-effects`, `lyria`, `acestep`) | **CC0 SFX files in `motion-graphics-main` exist on disk**, but Python `faster-whisper`/`torch`/`ffmpeg` are NOT installed locally. | **`faster-whisper` / STT + `@remotion/captions`** for word-by-word highlighted Telugu/Tanglish captions + **`sound-effects` WAVs**. |
| **Footage-Led Editors (Talking-Head / Clipping)** | `ghost-editor-main`, `claude-shorts-main`, `motion-graphics-main` (`motion-broll`, `object-separation`) | No (`ffmpeg`, `mediapipe`, `whisper`, bash missing). | **Low fit** for faceless voiceover + animation, except borrowing `claude-shorts` caption hooks & `ghost-editor` QA checks. |
| **Strategy, Marketing & Catalogs** | `skills-main` (106 skills), `evil-buttons-main`, `awesome-claude-video-skills-main`, `motion-skills-master`, `FFmpeg-master`, `yt-dlp-master` | Docs readable; `FFmpeg-master` & `yt-dlp-master` are uncompiled source trees. | **`youtube-shorts`, `hook-writer`, `platform-specs-and-validation`** from `skills-main` for hook/safe-zone rules; prune the rest. |

## 2. Remotion Compatibility vs. Conflicts

| Repository | Compatibility with Remotion | Notes |
|---|---|---|
| `remotion-main` | Native | Core engine; 69 internal contributor skills pollute `.agents/skills/`. |
| `video-shotcraft-main` | Native Remotion | 124 shot cards, Ink Press template, `motion.ts`, `shake.ts`. |
| `threejs-skills-main` | Native via `@remotion/three` | Must drive animation by `useCurrentFrame()`, not `useFrame` clock delta. |
| `gsap-skills-main` | Compatible if scrubbed | Drive `gsap.timeline().seek(frame / fps)` rather than auto-playing. |
| `claude-shorts-main` | Native Remotion captions | `useCaptionPages.ts` + `faster-whisper` JSON pipeline. |
| `OpenMontage-main` | Dual (`remotion-composer` + `hyperframes`) | Orchestrator & 3D/audio tools work with Remotion; its `hyperframes/SKILL.md` tries to hijack default routing. |
| `hyperframes-main` / `claude-motion-design-main` / `lemo-opuscar-main` / `ghost-editor-main` / `editor-main` | **Competing renderers** | Built around HTML+Playwright or Diffusion Studio rather than Remotion JSX. Borrow their QA/motion rules, don't mix runtimes in one render. |
| `cube-motion-main` / `shadercn-main` / `hairline-main` / `oil-motion-main` | Low / Non-deterministic | Rely on WAAPI, WebGPU, or pointer events unsuitable for headless MP4 rendering without heavy adaptation. |

## 3. Dependency Gaps Blocking Skills Today

| Missing Dependency | Blocked Repositories / Capabilities |
|---|---|
| Prebuilt `ffmpeg` & `ffprobe` on PATH | `claude-motion-design`, `claude-shorts`, `ghost-editor`, `hyperframes`, `lemo-opuscar`, `motion-graphics` (`sound_pass.py`), `OpenMontage`, `video-shotcraft` (`sheet.py`), `Whisper-AutoCaption`, `whiteboard-video-engine` |
| `faster-whisper` / `whisper` / `torch` | Automatic word-level Telugu/Tanglish caption alignment (`claude-shorts`, `Whisper-AutoCaption`, `OpenMontage`, `motion-broll`) |
| `blender` (4.5 LTS+) | Production 3D hero worlds & dense character/environment rendering (`OpenMontage` `3d-asset-generation` / `threejs-world-generation`) |
| `playwright` (Python/Node) | Standalone HTML frame renderers (`claude-motion-design`, `lemo-opuscar`, `hyperframes`) |
| `@remotion/three`, `three`, `@remotion/transitions`, `@remotion/captions`, `gsap` | 3D scenes, smooth transitions, word-level captions, and GSAP choreography inside `render/subitizing-video/` |
| `yt-dlp` on PATH | Downloading online reference videos (`video-download`) |
| Cloud API Keys (`.env`) | `OpenMontage` paid providers (`ElevenLabs`, `Atlas Cloud`, `fal.ai`, `Gemini Lyria`, `Kling`, `Azure Speech`) |
