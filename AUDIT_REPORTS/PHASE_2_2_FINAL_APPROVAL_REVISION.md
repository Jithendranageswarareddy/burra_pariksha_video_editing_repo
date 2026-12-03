# Phase 2.2 — Critical Architecture Corrections & Final Approval Revision

> **Document Status:** Final Revision for Product Owner Approval (Planning & Documentation Only).
> **Strict Compliance:** No application source code modified, no dependencies installed/uninstalled, no skills deleted/moved, no Git state or nested `.git` altered, no video rendered, and Phase A implementation has **not** started.

---

## 1. Corrected Architecture Overview

This revision corrects 13 technical, operational, and creative-flexibility flaws identified in Phase 2.1 while preserving all verified decisions:
- **Single Primary Composition & Render Engine:** **Remotion (`4.0.548`, React `19.3.1`)** extending `render/subitizing-video/` safely.
- **Preferred 3D Direction:** **Three.js + React Three Fiber (`@remotion/three@4.0.548`, `@react-three/fiber@9.2.0`, `three@0.178.0`)** used *only* where 3D adds pedagogical or cinematic value, alongside 2.5D, 2D motion graphics, typography, diagrams, or static frames. Blender remains an optional later-phase hero renderer.
- **Zero Rigid Templates:** No mandatory 3D in every scene, no mandatory camera movement in every shot, no fixed shot duration limit, no single universal color palette, and no single hardcoded LUFS loudness target.
- **Optional Reference Analysis:** The pipeline operates cleanly whether or not `input/reference videos/` contains a target reference.

---

## 2. Clear List of Changes from Phase 2.1

| # | Area | Phase 2.1 Flaw | Phase 2.2 Correction |
|---|---|---|---|
| **1** | **Telugu Audio Alignment** | Treated `faster-whisper` as a forced-alignment solution. | Separated **transcription**, **script-to-transcript matching**, **timestamp alignment**, **confidence scoring**, and **manual correction**. Defined a Telugu-compatible alignment approach + mandatory small validation test before locking the final method. |
| **2** | **Git Safety** | Suggested `git bundle` of `render/subitizing-video/.git`, which omits uncommitted `Composition.tsx`, `Root.tsx`, and `public/`. | Defined a full filesystem + hash-verified backup of working tree (`src/`, `public/`, `package.json`, lockfile, configs, `output/`) **plus** `.git` bundle/history before any Git migration. |
| **3** | **Split Phase A** | Combined Git migration, rules, and skill orchestration into one Phase A. | Split into **Phase A1** (Backup & Git migration), **Phase A2** (Rules & schema validation), and **Phase A3** (Skill registry & orchestrator), each with separate deliverables, verification, rollback, and approval. |
| **4** | **Static Shot QA** | Enforced an automatic failure if any shot > 4.0s was static. | Removed time-based auto-fail. Static shots pass when justified by educational clarity, counting/reading comprehension, and storyboard intent. |
| **5** | **Audio Loudness** | Hardcoded `-14 LUFS` as a universal mandatory target. | Made `targetLufs` configurable in `rules.json` (optional). Primary criteria are **voice clarity, true peak (`<= -1.0 dBTP`), BGM/SFX balance, and zero clipping**. |
| **6** | **Adaptive Visual QA** | Required a fixed `12` stills for every video. | Replaced with **adaptive sampling** scaled to scene count, transitions, animation complexity, key visual events, and caption/safe-zone risk areas. |
| **7** | **Production State & Resume** | `production_status.json` lacked hashes, timestamps, invalidation, and atomic writes. | Added `schemaVersion`, input/output SHA-256 hashes, stage versions, timestamps, retry/error logs, atomic temp-file-then-rename writes, downstream invalidation, stale approval detection, and safe resume. |
| **8** | **Frame & Timeline Contract** | Used `Math.ceil(durationSec * fps)` as if it guaranteed sample-accurate sync. | Standardized all scene ranges as half-open intervals **`[startFrame, endFrame)`**; clarified frame quantization vs. audio sample boundaries, end-padding/fade tolerance, and `ffprobe` final-duration verification. |
| **9** | **Dependencies & Preflight** | Marked Python, `ffmpeg` on PATH, and `faster-whisper` universally mandatory upfront. | Checked Remotion's bundled `ffmpeg.exe` / `ffprobe.exe` first (verified `loudnorm`, `amix`, `silencedetect`, `-ss` frame extraction already work!); made Python/external FFmpeg/Blender/cloud tools **stage-conditional**. |
| **10** | **Asset Provenance** | `09_assets_manifest.json` lacked attribution, integrity hash, and reuse permissions. | Added `sha256`, `sourceUrl`, `license`, `attributionRequired`, `attributionText`, `reusePermissions`, and verification status. |
| **11** | **Rules & Registry Schemas** | `rules.json` and `skill-registry.json` had no schema versions or exact authoritative paths. | Added `schemaVersion`, JSON Schema validation requirements, and **exact verified workspace paths** for every skill registry entry. |
| **12** | **Reference Video** | Assumed a reference video is always analyzed in Stage 4. | Made Stage 4 reference analysis **optional** (`referenceAnalysisSkipped: true` when no reference is supplied). |
| **13** | **Creative Flexibility** | Over-prescribed bright palettes, 3D, and camera motion. | Creative choices (3D/2D/static/palette/pacing) are driven strictly by script meaning, emotion, and audience comprehension. |

---

## 3. Updated 12-Stage Production Workflow

### Half-Open Frame & Timeline Contract
- Every scene uses half-open frame intervals **`[startFrame, endFrame)`** where `scene[0].startFrame === 0`, `scene[i].endFrame === scene[i+1].startFrame`, and `scene[last].endFrame === totalFrames`.
- **Audio–Frame Quantization:** Because audio duration `D` (seconds) rarely divides evenly by `1 / fps` (`74.544s × 30 = 2236.32` frames), `totalFrames = Math.ceil(D * fps)` (`2237` frames = `74.567s`) **does not** by itself guarantee sample-accurate sync—it only prevents premature audio truncation. Sync accuracy is ensured by:
  1. Measuring exact `D` via `ffprobe` (`format.duration` and audio stream `duration`),
  2. Mapping word/sentence `startMs`/`endMs` to frames via `Math.round((ms / 1000) * fps)`,
  3. Rendering `totalFrames = Math.ceil(D * fps)` so the final audio tail (`0.023s` padding) finishes cleanly without clipping, and
  4. Verifying `Math.abs(renderedVideoDuration - inputAudioDuration) <= 1 / fps` (`±0.033s` at 30fps) via `ffprobe` after Stage 12.

### Telugu Audio Alignment Architecture (Stage 3)
`faster-whisper` is a **speech recognition (ASR)** engine, **not** a forced aligner. On Telugu Unicode scripts, raw ASR frequently mis-transcribes inflectional endings or splits loanwords (e.g., "Parallel Processing", "Serial Counting" in Telugu script). Therefore, Stage 3 separates 5 distinct sub-steps:
1. **Audio Probing & Energy/Silence Analysis:** Run Remotion-bundled `ffprobe.exe` (exact duration, sample rate) + `ffmpeg.exe` (`silencedetect`) to locate speech pauses.
2. **Audio Transcription (Candidate Timing Source):** Run local `faster-whisper` (`language="te"`, `word_timestamps=True`, *unverified accuracy on Telugu loanwords*) OR an optional cloud STT (`azure-speech-to-text` / `speech-to-text` ElevenLabs Scribe v2) to obtain raw spoken segment/word timestamps.
3. **Script-to-Transcription Matching (Deterministic Alignment):** Align the **authoritative `input/script/*.md` lines/words** against the ASR timestamps + silence boundaries using dynamic programming / Levenshtein similarity + pause anchoring. The displayed caption text **always comes from the verified script** (Telugu Unicode by default), never raw noisy ASR text.
4. **Confidence Scoring:** Score each aligned line/word (`0.0–1.0`) based on acoustic match, duration-per-syllable sanity, and pause boundary alignment; flag any segment `< 0.70` as `needsReview: true`.
5. **Manual Correction & Validation Test:** Present flagged regions at **Checkpoint 1** for human timestamp adjustment. **Mandatory Pre-Selection Test:** Before committing to local `faster-whisper` as the primary Telugu timing source, run a small validation test on `AUD_PROD_TOP001_...mp3` (first 15 seconds / 6 lines) comparing raw `faster-whisper` (`small`/`medium` CPU `int8`) vs. silence-anchored script alignment to measure actual Telugu timestamp drift.

### Updated Stage Summary Table

| Stage | Purpose & Key Changes from 2.1 | Required Tools | Output Files |
|---|---|---|---|
| **1. Input Validation & Rules Loading** | Validate inputs, `rules.json` schema, and stage-specific tool readiness. | Node, Remotion-bundled `ffprobe.exe` | `00_preflight.json`, `production_status.json` |
| **2. Script Understanding** | Extract pedagogical arc, explicit counts/nouns, and visual intent. | LLM | `01_script_analysis.json` |
| **3. Audio Analysis & Alignment** | 5-step Telugu alignment (probe → ASR → script match → confidence → manual review). | `ffprobe.exe`, `ffmpeg.exe` (`silencedetect`), optional `faster-whisper` / cloud STT | `02_audio_analysis.json`, `02_captions_words.json` |
| **4. Reference & Creative Direction** | **Reference video is optional.** If absent, skip reference sampling and derive direction directly from script + rules. | Optional `ffmpeg.exe` (`-ss` stills) | `03_reference_analysis.md` *(optional)*, `04_creative_direction.md` |
| **5. Scene Breakdown & Storyboard** | Half-open `[startFrame, endFrame)` scenes; choose 3D/2.5D/2D/diagram/static per beat. | Storyboard validator | `05_scenes.json`, `06_storyboard.md` |
| **6. Visual Design & World Spec** | Topic-fit palette (no forced single palette), readable typography, optional `08_world_spec.json` only if 3D scenes exist. | JSON schema validator | `07_visual_style.json`, `08_world_spec.json` *(conditional)* |
| **7. Asset Creation** | Build/source 3D GLBs, custom SVGs, or Blender clips with full provenance & SHA-256 hashes. | CC0 assets, optional `three`/`blender` | `09_assets_manifest.json`, `public/assets/*` |
| **8. Animation & Camera Choreography** | Frame-driven motion & intentional framing (static allowed when pedagogically stronger). | `@remotion/three` (if 3D), `@remotion/transitions`, optional `gsap` | `10_camera_animation_spec.json`, `src/scenes/*.tsx` |
| **9. Sound Design** | Voice-first mix: optional BGM + event SFX; configurable loudness, true peak `<= -1.0 dBTP`. | Remotion-bundled `ffmpeg.exe` (`amix`, `loudnorm`) | `11_sound_design.json`, `public/audio/*` |
| **10. Remotion Composition** | Modular Remotion `4.0.548` assembly (`calculateMetadata`, `@remotion/captions`). | `remotion`, `@remotion/*` | `render/<video_id>/src/*` |
| **11. Adaptive Quality Audit** | Adaptive still sampling + short test slice + audio/script/sync checks. | `npx remotion still`, `ffprobe.exe` | `12_qa_report.md`, `qa_stills/*.png` |
| **12. Final Render & Delivery** | Full render (`imageFormat: "png"` for lossless intermediate frames), `ffprobe` sync check. | `npx remotion render`, `ffprobe.exe` | `output/video/<video_id>.mp4`, `13_render_report.json` |

---

## 4. Updated Schemas, Skill Registry & Production State/Resume Strategy

### A. `input/Video output rules/rules.json` (Schema `v1.0.0`)
```json
{
  "$schema": "./schemas/rules.schema.json",
  "schemaVersion": "1.0.0",
  "video": { "width": 1080, "height": 1920, "fps": 30, "videoImageFormat": "png" },
  "captions": {
    "enabled": true,
    "language": "telugu-unicode",
    "allowTanglishFallback": false,
    "safeZones": { "topPx": 180, "bottomPx": 320, "leftPx": 80, "rightPx": 140 }
  },
  "creative": {
    "defaultTone": "bright-readable",
    "banDefaultHudChrome": true,
    "banRawUnicodeEmojis": true,
    "requireStoryPurposePerVisual": true
  },
  "audio": {
    "primaryCriteria": ["voice-clarity", "zero-clipping", "bgm-sfx-balance"],
    "maxTruePeakDbtp": -1.0,
    "targetLufs": null,
    "bgmDuckingDb": -20
  }
}
```

### B. `skills/skill-registry.json` (Schema `v1.0.0` — Exact Authoritative Paths)
Every entry maps to an exact verified file path so overlapping repos never conflict:

| Skill ID | Authoritative Source Path (Verified) | Origin Repo | Stage(s) | Load Mode |
|---|---|---|---|---|
| `remotion-best-practices` | `skills/_extracted/remotion-main/remotion-main/packages/skills/skills/remotion-best-practices/SKILL.md` | `remotion-main` | 10, 12 | Auto (Stages 10, 12) |
| `remotion-captions` | `.agents/skills/remotion-captions/SKILL.md` | `remotion-main` | 3, 10 | On-demand |
| `remotion-render` | `.agents/skills/remotion-render/SKILL.md` | `remotion-main` | 12 | Auto (Stage 12) |
| `threejs-r3f` | `.agents/skills/threejs-react-three-fiber/SKILL.md` | `threejs-skills-main` | 6–8 | Conditional (3D scenes) |
| `threejs-world` | `.agents/skills/threejs-world-generation/SKILL.md` | `OpenMontage-main` | 6, 7 | Conditional (3D worlds) |
| `asset-3d` | `.agents/skills/3d-asset-generation/SKILL.md` | `OpenMontage-main` | 7 | Conditional (3D assets) |
| `video-reference-analyst` | `skills/_extracted/OpenMontage-main/OpenMontage-main/skills/meta/video-reference-analyst.md` | `OpenMontage-main` | 4 | Optional (if ref exists) |
| `video-shotcraft` | `.agents/skills/video-shotcraft/SKILL.md` | `video-shotcraft-main` | 5, 8 | On-demand |
| `sound-effects` | `skills/_extracted/motion-graphics-main/motion-graphics-main/skills/sound-effects/SKILL.md` | `motion-graphics-main` | 9 | On-demand |
| `youtube-shorts` | `.agents/skills/youtube-shorts/SKILL.md` | `skills-main` | 2, 5 | On-demand |
| `seam-craft` / `motion-doctrine` | `.agents/skills/seam-craft/SKILL.md`, `.agents/skills/motion-doctrine/SKILL.md` | `hyperframes-main` | 8, 11 | On-demand (principles only) |

*(Note: `OpenMontage-main` overwrote `remotion-best-practices` and `sound-effects` inside `.agents/skills/` during bulk extraction; therefore `skill-registry.json` points directly to the authoritative `remotion-main` and `motion-graphics-main` paths inside `skills/_extracted/` without needing to delete anything.)*

### C. `09_assets_manifest.json` (Asset Provenance Contract, Schema `v1.0.0`)
Each asset entry requires: `id`, `type` (`glb` | `svg` | `png` | `mp4` | `font` | `audio`), `localPath`, `sha256`, `sourceType` (`generated` | `cc0-catalog` | `user-supplied`), `sourceUrl`, `license`, `attributionRequired` (`bool`), `attributionText`, `reusePermissions`, `verifiedAt`.

### D. `production_status.json` (State Machine, Invalidation & Safe Resume, Schema `v1.0.0`)
```json
{
  "schemaVersion": "1.0.0",
  "videoId": "TOP001_QA_SUB001_PERC_SUBIT_BSC_WE02",
  "currentStage": 1,
  "completedStages": [],
  "failedStages": [],
  "canProceed": false,
  "stages": {
    "1": {
      "stageVersion": "1.0.0",
      "status": "pending",
      "startedAt": null,
      "completedAt": null,
      "inputHashes": {},
      "outputFiles": [],
      "outputHashes": {},
      "validationPassed": false,
      "retryCount": 0,
      "lastError": null
    }
  },
  "approvals": {
    "checkpoint_1_understanding": { "approved": false, "approvedAt": null, "basedOnHashes": {}, "stale": false },
    "checkpoint_2_storyboard":    { "approved": false, "approvedAt": null, "basedOnHashes": {}, "stale": false },
    "checkpoint_3_assets":        { "approved": false, "approvedAt": null, "basedOnHashes": {}, "stale": false },
    "checkpoint_4_motion_audio":  { "approved": false, "approvedAt": null, "basedOnHashes": {}, "stale": false },
    "checkpoint_5_final_qa":      { "approved": false, "approvedAt": null, "basedOnHashes": {}, "stale": false }
  }
}
```
- **Atomic Writes:** Every stage writes to `<file>.tmp`, verifies JSON/schema validity, and atomically renames to `<file>`.
- **Downstream Invalidation & Stale Approvals:** Before running any stage `S`, the runner computes SHA-256 of `S`'s inputs (`inputHashes`). If an upstream file changed (`hash !== basedOnHashes`), all downstream stages `> S` and any dependent checkpoints are automatically marked `stale: true` / `approved: false`, requiring re-execution/re-approval only from the invalidated stage onward.

---

## 5. Revised Approval Checkpoints

1. **Checkpoint 1 (End of Stage 3):** Human reviews `01_script_analysis.json`, `02_audio_analysis.json`, and flagged regions in `02_captions_words.json` (correcting any uncertain Telugu word timestamps).
2. **Checkpoint 2 (End of Stage 5):** Human approves `04_creative_direction.md` and `06_storyboard.md` (`05_scenes.json` passes Gate 1).
3. **Checkpoint 3 (End of Stage 7):** Human approves `07_visual_style.json`, optional `08_world_spec.json`, and `09_assets_manifest.json` (passes Gate 2).
4. **Checkpoint 4 (End of Stage 9):** Human reviews short animation/audio preview slice (`10_camera_animation_spec.json` + `11_sound_design.json` voice clarity).
5. **Checkpoint 5 (End of Stage 11):** Human approves adaptive QA stills + `12_qa_report.md` → authorizes Stage 12 full render.

---

## 6. Split Phase A Implementation Plan (No Implementation Started)

### Phase A1 — Existing Project Backup & Git Migration
- **Deliverables:** Full verified filesystem backup of `render/subitizing-video/` + `output/video/`, un-nested `render/subitizing-video` tracked directly in root GitHub repo.
- **Verification:** SHA-256 manifest match between original and backup; `git ls-files render/subitizing-video/src` lists `Composition.tsx`, `Root.tsx`, `index.ts`.
- **Rollback:** Restore `render/subitizing-video/` (including `.git/`) from timestamped backup archive and reset root index (`git reset --hard <pre-A1-sha>`).
- **Gate:** Explicit Product Owner approval required before proceeding to Phase A2.

### Phase A2 — Permanent Production Rules & Schema Validation
- **Deliverables:** `input/Video output rules/rules.json`, `input/Video output rules/PRODUCTION_RULES.md`, JSON schemas under `schemas/` (`rules.schema.json`, `production_status.schema.json`, `assets_manifest.schema.json`, `scenes.schema.json`), and schema validation script.
- **Verification:** Validator passes on `rules.json` and rejects intentionally malformed test fixtures.
- **Rollback:** `git checkout` / remove newly added rule & schema files.
- **Gate:** Explicit Product Owner approval required before proceeding to Phase A3.

### Phase A3 — Skill Registry & Orchestration Architecture
- **Deliverables:** `skills/skill-registry.json` (with exact authoritative paths + `schemaVersion`), `.agents/rules/video-orchestrator.md` (single-engine Remotion routing + stage loader), and registry path verifier script.
- **Verification:** Every `authoritativePath` in `skill-registry.json` resolves to an existing file on disk; zero skills deleted or moved.
- **Rollback:** Delete `skills/skill-registry.json` and `.agents/rules/video-orchestrator.md`.
- **Gate:** Explicit Product Owner approval required before starting Phase B.

---

## 7. Dependency & Compatibility Risks

- **Checked Remotion-Bundled Capabilities First:** `render/subitizing-video/node_modules/@remotion/compositor-win32-x64-msvc/` already ships `ffmpeg.exe` (with `loudnorm`, `amix`, `silencedetect`, `aresample`, `scale`) and `ffprobe.exe`. Thus **system `ffmpeg` on PATH is NOT mandatory for Stage 1, 3 (`ffprobe`), 9 (`amix`/`loudnorm`), or 11 (`-ss` stills)**—it is only optional if advanced video filters (`fps`, `xfade`, `drawtext`) are needed outside Remotion.
- **Essential (Initial Phase B–E):**
  - `@remotion/three@4.0.548`, `@remotion/transitions@4.0.548`, `@remotion/captions@4.0.548`, `@remotion/media-utils@4.0.548` (pinned to exact `remotion@4.0.548`).
  - `@react-three/fiber@9.2.0` + `three@0.178.0` + `@types/three@0.170.0` (verified compatible with `react@19.3.1` in `remotion-main/packages/template-three/package.json`).
- **Stage-Conditional / Optional:**
  - Standalone Python 3.11/3.12 `.venv/` + `faster-whisper` (only needed if local Telugu ASR alignment passes our pre-selection validation test; **must not** pollute Inkscape's Python).
  - Full `Gyan.FFmpeg` on PATH, `gsap`, `yt-dlp`, cloud STT/music APIs, **Blender 4.5 LTS** (Phase 2/3 hero 3D only).
- **Not Recommended:** `MotionClone-main`, `shadercn` (`typegpu`), `cube-motion`, `oil-motion`, `Whisper-AutoCaption`, and competing HTML renderers (`hyperframes`, `lemo-opuscar`, `claude-motion-design`).
- **Key Compatibility Risk:** Headless Chromium WebGL (`--gl=angle` vs. `--gl=swiftshader`) performance on this Windows machine is **unverified** until Phase D tests a single `<ThreeCanvas>` frame.

---

## 8. Backup, Rollback & Git Migration Procedures (Phase A1 Detail)

Because `render/subitizing-video/.git` has **uncommitted changes** (`M src/Composition.tsx`, `M src/Root.tsx`, `?? public/`) that `git bundle` does **not** capture:
1. **Complete Pre-Migration Backup:** Copy the entire `render/subitizing-video/` working tree (excluding `node_modules/`), `output/video/`, and `render/subitizing-video/.git` into a timestamped backup directory outside the repo (e.g., `../_backups/pre_A1_<timestamp>/`) **plus** create `render_subitizing.bundle` from `render/subitizing-video/.git`.
2. **Verify Backup Integrity:** Compare file count and SHA-256 hashes of `Composition.tsx`, `Root.tsx`, `index.ts`, `public/audio.mp3`, `package.json`, `package-lock.json`, `remotion.config.ts`, `tsconfig.json`, and `output/video/*.mp4` against the backup. Abort if any mismatch.
3. **Migrate Safely:** `git rm --cached render/subitizing-video` → remove `render/subitizing-video/.git/` → verify `render/*/node_modules/` is ignored → `git add render/subitizing-video` → verify `git diff --cached --stat` shows all `src/` & config files → commit & push.
4. **Rollback:** Restore `render/subitizing-video/` from `../_backups/pre_A1_<timestamp>/` and `git reset --hard <pre-A1-commit>`.

---

## 9. Adaptive Visual QA, Test Plan & Objective Completion Criteria

### Adaptive Visual QA (Replaces Fixed 12-Still Rule)
Stage 11 computes the required inspection set dynamically from `05_scenes.json` and `10_camera_animation_spec.json`:
- **Every scene** contributes at least **1 mid-scene frame** (plus **start/end frames** for complex 3D or multi-beat scenes).
- **Every transition** contributes **1 midpoint transition frame**.
- **Every caption-dense or object-count beat** (e.g., `3` vs `8` birds, `7` eggs, `6` keys) contributes **1 verification frame** checking safe zones and exact count accuracy.
- Short 3–5s test slice rendered for any new 3D camera rig or transition before full render.
- **Static Shots:** Valid whenever `06_storyboard.md` marks `purpose: "comprehension-hold" | "counting-challenge"` and visual readability/contrast pass.

### Test Plan & Objective Completion Criteria
- **A1:** Backup SHA-256 verification passes 100%; `git ls-files` tracks `render/subitizing-video/src/*`.
- **A2–A3:** Schema validator passes `rules.json`, `skill-registry.json`, and rejects invalid fixtures; all registry paths resolve `True`.
- **Stage 3 Pilot Test:** 15-second Telugu alignment test on `AUD_PROD_TOP001_...mp3` documents actual word-timing drift before selecting local `faster-whisper` vs. cloud STT.
- **Stage 11–12 Benchmark:** Output duration within `±1/fps` (`±0.033s`) of input MP3 (`74.544s`), zero clipping (`TP <= -1.0 dBTP`), and 100% of adaptive QA frames pass visual inspection.

---

## 10. Remaining Unresolved Risks

1. **Telugu `faster-whisper` Accuracy:** Unverified on `AUD_PROD_TOP001_...mp3` until the Stage 3 pilot test runs.
2. **Headless WebGL Speed/Support:** `--gl=angle` vs. `--gl=swiftshader` on this Windows host is unverified until Phase D.
3. **Telugu Unicode Font Shaping:** `Noto Sans Telugu` rendering inside headless Chromium must be verified via `npx remotion still` in Phase E.
4. **Python Environment Isolation:** Installing standalone Python 3.11/3.12 `.venv/` without colliding with Inkscape's bundled Python.

---

## Implementation-Readiness Assessment

**Status: READY FOR PHASE A1 APPROVAL (Conditional on A1→A2→A3 Gated Execution).**
The architecture, schemas, half-open timeline contract, Telugu alignment strategy, adaptive QA, and backup-first Git migration plan are fully specified and verified against the actual workspace files. No code or configuration has been altered.

**Awaiting your explicit approval to begin Phase A1 (Backup & Git Migration).**
