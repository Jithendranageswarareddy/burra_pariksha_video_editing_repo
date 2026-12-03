# Part 6 — Current Architecture & Recommended Improvements (`RECOMMENDED_ARCHITECTURE.md`)

> Per audit instructions, **no pipeline changes have been implemented yet**. Below is the evidence-based gap analysis and recommended architecture for future implementation.

## 1. What Is Already Working Correctly
- Clean workspace input/output layout (`input/script/`, `input/audio/`, `input/reference videos/`, `input/Video output rules/`, `output/video/`, `render/`).
- `.gitignore` properly excludes `node_modules/`, `skills/*.zip`, `skills/_extracted/`, and `input/reference videos/` (150 files) from GitHub bloat.
- Remotion (`4.0.548`) renders `1080×1920` 30fps MP4s cleanly on Windows using its bundled Chromium Headless Shell and bundled `ffmpeg.exe`.
- All 25 skill archives are unpacked and indexed, with strong capabilities available across `OpenMontage-main`, `remotion-main`, `threejs-skills-main`, `video-shotcraft-main`, `gsap-skills-main`, `motion-graphics-main`, and `claude-shorts-main`.

## 2. What Is Missing or Broken & Which Skills Solve Each Gap

| Problem / Missing Piece | Root Cause | Recommended Skills / Tools to Solve It |
|---|---|---|
| **Audio clipped by 0.544s (`74.0s` vs `74.544s`)** | `Shell.Application` returned integer seconds; `durationInFrames={2220}` hardcoded. | `@remotion/media-utils` (`getAudioDurationInSeconds` inside Remotion `calculateMetadata`) + `ffprobe`. |
| **No word-level audio–visual sync or word-highlighted captions** | No STT transcription step; `SCENES` timings guessed manually. | `faster-whisper` (`claude-shorts-main/scripts/transcribe.py` or `OpenMontage` `speech-to-text` / `azure-speech-to-text`) → `@remotion/captions` (`remotion-captions`). |
| **Flat 2D vector slides vs. `rank1` 3D depth, lighting & camera** | `three`, `@remotion/three`, `Blender`, and 3D world specs were never used. | **`threejs-world-generation` + `3d-asset-generation` (`OpenMontage-main`)** + **`threejs-skills-main`** (`@remotion/three` `<ThreeCanvas>`, PBR materials, lighting, DOF) + optional **Blender 4.5 LTS** hero renders. |
| **Hard cuts, frozen frames & repetitive dark-grid template** | No transitions, camera rig, or anti-slideshow QA gate. | `video-shotcraft-main` (`references/shots/`, `motion.ts`, `shake.ts`), `@remotion/transitions`, `gsap-timeline`, and `seam-craft` / `motion-doctrine` + `OpenMontage` `slideshow_risk.py`. |
| **Zero BGM or SFX polish** | Only narration `<Audio>` mounted; no `ffmpeg` on PATH. | `motion-graphics-main` (`skills/sound-effects/sfx/` + `sound_pass.py`) + `acestep`/`lyria` BGM ducked under voiceover. |
| **`input/Video output rules/` ignored** | Folder contains only a 3-line `README.md`; nothing reads it. | Add `rules.json` + `style_rules.md` inside `input/Video output rules/`, loaded by a preflight script and Remotion props/rulebook. |
| **309 skills causing context overflow & engine conflicts** | Blind copy of all 17 skill-bearing repos (incl. 106 marketing & 69 Remotion-dev maintainer skills). | Prune `.agents/skills/` to ~40 production skills + add a workspace `AGENTS.md` / `.agents/rules/` central orchestrator. |
| **`render/subitizing-video` tracked as broken gitlink (`160000`)** | `create-video` left a nested `.git/` inside `render/subitizing-video/`. | Remove nested `.git/` before committing source code so `src/`, `package.json`, and `remotion.config.ts` push properly to GitHub. |

## 3. Is a Skill Orchestration Layer Needed?
**Yes — strictly mandatory.** Without a central orchestration contract:
1. Antigravity sees competing default instructions (`hyperframes` vs. `remotion-create` vs. `motion-design` vs. `lemo-opuscar`).
2. Context budget limits truncate `threejs-world-generation` and other critical skills from `<skills>`.
3. `OpenMontage-main`'s `video-reference-analyst.md` and `verify_scene_pacing.py` stay unused inside `skills/_extracted/`.

## 4. Recommended Repeatable Production Workflow

```text
[1. Preflight & Rules]
   Read `input/Video output rules/*` + check system tools (`ffmpeg`, `ffprobe`, `faster-whisper`, `blender` / `@remotion/three`)
        │
        ▼
[2. Reference & Input Analysis]
   - `ffprobe` exact MP3 duration (`74.544s`)
   - Transcribe audio → `transcript_words.json` (word-level timestamps)
   - Analyze target reference (`rank1` contact sheet + `video-reference-analyst.md`)
        │
        ▼
[3. Beat-Locked Storyboard & 3D/Motion Spec]
   - Map every spoken sentence/phrase to exact frame ranges (`startFrame`, `endFrame`)
   - Define 3D world/camera path (`threejs-world-generation`) + Shotcraft motion recipes (`video-shotcraft`)
   - Enforce safe zones (`youtube-shorts` / `platform-specs-and-validation`)
        │
        ▼
[4. Modular Asset & Scene Build (Single Engine: Remotion + Three.js / Blender)]
   - Hero 3D scenes via `@remotion/three` (`<ThreeCanvas>`) or pre-rendered Blender MP4/EXR sequences
   - Dynamic camera rig + `@remotion/transitions` + scrubbed GSAP / spring physics (no frozen frames > 1s)
   - Word-by-word highlighted Telugu/Tanglish captions via `@remotion/captions`
   - Narration + ducked BGM + frame-aligned CC0 SFX (`sound-effects`)
        │
        ▼
[5. Mandatory Multi-Frame Visual & Audio QA Gate]
   - Render 8–12 frame contact sheet across all scenes (`probe` / `ffmpeg`)
   - Visually inspect every frame + verify audio duration & `-14 LUFS` loudness
   - Only after QA passes → full `1080×1920` render to `output/video/<id>.mp4`
```
