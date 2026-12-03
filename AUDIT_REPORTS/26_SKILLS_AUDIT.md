# Part 2 — Audit of All Installed GitHub Repositories (`26_SKILLS_AUDIT.md`)

> **Inventory Reconciliation (25 Repositories + 1 `_extracted/` Directory = 26 Items in `skills/`):**
> Direct inspection (`Get-ChildItem -Force skills`) confirms **26 items** in `skills/`: **25 GitHub repository `.zip` archives** and **1 `_extracted/` directory** holding those 25 unpacked repositories. Individual detailed reports for all 25 repositories — plus `INDEX.md`, `SKILL COMPARISON.md`, and `SKILL ORCHESTRATION.md` — live in [skills/GitHub Repo Skills Summary/](../skills/GitHub%20Repo%20Skills%20Summary/INDEX.md).

## Executive Breakdown by Category

### 1. Video Rendering Frameworks (5 Repositories — Competing Engines)
| Repository | `SKILL.md` | Summary of Capabilities & Limitations | Readiness |
|---|---|---|---|
| **remotion-main** (`remotion-dev/remotion`) | 83 (14 public, 69 internal) | React-to-MP4 framework (`@remotion/three`, `@remotion/captions`, `@remotion/transitions`, Studio). Currently the **only working renderer** (`render/subitizing-video/`). Internal monorepo skills pollute `.agents/skills/`. | **Active** (missing optional `@remotion/three`, `captions`, `transitions`) |
| **hyperframes-main** (`heygen-com/hyperframes`) | 6 (12 mirrored) | HTML-to-MP4 framework + motion-craft skills (`motion-doctrine`, `seam-craft`, `cut-the-curve`, `captions-overlay`). `hyperframes` CLI is **not installed**; its core `hyperframes` skill (from `OpenMontage-main`) tries to hijack default routing. | **Rules usable; CLI missing** |
| **claude-motion-design-main** (`howseen-ai/claude-motion-design`) | 1 (`motion-design`) | Pure HTML `window.seek(t)` + Playwright + FFmpeg pipeline with beat-map sync, log-space camera zoom, 4-still contact-sheet QA, and `-14 LUFS` audio mixing. Needs `playwright` & `ffmpeg`. | **Needs Playwright + FFmpeg** |
| **lemo-opuscar-main** (`lemomo-ai/lemo-opuscar`) | 1 (`lemo-opuscar`) | 99 curated film styles (`STYLE.md`) on Three.js + Playwright + Python audio synthesis. Its `setup.sh` expects `$LIB` rather than `.agents/skills/lemo-opuscar/`; needs `three`, `playwright-core`, `ffmpeg`, bash. | **Styles usable; runner needs setup** |
| **editor-main** (`diffusionstudio/editor`) | 0 | Diffusion Studio desktop/web NLE + MCP server + WebCodecs encoder. Ships no `SKILL.md` in this archive and desktop app/MCP is not installed. | **Not active** |

### 2. Agentic Video OS & Multi-Tool Orchestration (1 Repository)
| Repository | `SKILL.md` | Summary of Capabilities & Limitations | Readiness |
|---|---|---|---|
| **OpenMontage-main** (`calesthio/OpenMontage`) | 92+ (141 mirrored) | Full 3-layer agentic video OS (`AGENT_GUIDE.md`, 13 `pipeline_defs/*.yaml`, `skills/meta/video-reference-analyst.md`, `remotion-composer/`, `backlot/`, `verify_scene_pacing.py`, `3d-asset-generation`, `threejs-world-generation`, TTS/STT/music/AI providers). **Crucial gap:** only `.agents/skills/*` were installed; its orchestrator (`AGENT_GUIDE.md`, `pipeline_defs/`, `tools/`) was NOT exposed, and Python deps/Blender/FFmpeg/API keys are missing. | **Orchestrator unexposed; Layer-3 skills ready** |

### 3. 3D, Shaders, Diagrams & Specialized Animation (6 Repositories)
| Repository | `SKILL.md` | Summary of Capabilities & Limitations | Readiness |
|---|---|---|---|
| **threejs-skills-main** (`CloudAI-X/threejs-skills`) | 13 | Three.js `r186`, R3F 9.8, `gltf-transform`, PBR materials, HDR lighting, shadows, GLTF animations, postprocessing (DOF/bloom). Directly solves our flat-2D gap via `@remotion/three` once packages are installed. | **Needs npm install in Remotion** |
| **video-shotcraft-main** (`Vincentwei1021/video-shotcraft`) | 1 | Remotion-native 124 shot recipe cards, Ink Press template, `motion.ts`/`shake.ts` helpers, beat-sync & Freesound SFX docs. | **High compatibility** |
| **gsap-skills-main** (`greensock/gsap-skills`) | 8 | Official GSAP core, timelines, `MorphSVG`, `SplitText`, `CustomEase` (free). Compatible with Remotion only when scrubbed (`tl.seek(frame/fps)`). | **Needs `npm i gsap`** |
| **whiteboard-video-engine-main** (`gnipbao/whiteboard-video-engine`) | 0 | Python CLI rendering stroke-by-stroke hand-drawn SVG/lineart MP4s with hand cursors & 30 styles. Missing companion `SKILL.md`, Python deps (`pydantic`, `typer`, `torch`), and `ffmpeg`. | **Needs Python venv + FFmpeg** |
| **hairline-main** (`lucasmarkes/hairline`) | 2 | Pointer-reactive isometric SVG line figures (`@lucasmarkes/hairline`). Web-UI focused. | **Low video priority** |
| **shadercn-main** (`shadcn-labs/shadercn`) | 2 | WebGPU/TypeGPU shader components; WebGPU is risky in headless Chromium MP4 rendering. | **Low headless compatibility** |

### 4. Motion Choreography, Talking-Head, Clipping & Web Motion (5 Repositories)
| Repository | `SKILL.md` | Summary of Capabilities & Limitations | Readiness |
|---|---|---|---|
| **motion-graphics-main** (`Barty-Bart/motion-graphics`) | 6 | `motion-broll`, `object-separation` (SAM 2), `explainer-default`, `explainer-engaging`, `explainer-high-energy`, and `sound-effects` (ships CC0 WAVs + `sound_pass.py`). | **SFX WAVs ready; Python/FFmpeg missing** |
| **claude-shorts-main** (`AgriciDaniel/claude-shorts`) | 1 (`shorts`) | Longform-to-Shorts clipper using `faster-whisper`, MediaPipe reframe, and Remotion word-level captions (`useCaptionPages.ts`). | **Caption hooks reusable; Python/FFmpeg missing** |
| **ghost-editor-main** (`kurbaitaev/ghost-editor`) | 1 (`ghost-editor`) | Talking-head reel editor with 19 style recipes, pause cutting, face-safe captions, and `allframes_qa.py` / `approval_sheet.py`. Built for macOS/bash + talking-head footage. | **QA/recipe ideas reusable; macOS-oriented** |
| **cube-motion-main** (`danielwh2/cube-motion`) | 1 (`cube-motion`) | WAAPI `rise/leave/morph/reveal` for web UIs; non-deterministic for MP4 video. | **Not for Remotion renders** |
| **oil-motion-main** (`oil-oil/oil-motion`) | 1 (`oil-motion`) | Scroll/drag-driven web video & chroma-key atlases; explicitly excludes standalone video editing. | **Web interaction only** |

### 5. Transcription, AI Video Research, Utilities & Catalogs (8 Repositories)
| Repository | `SKILL.md` | Summary of Capabilities & Limitations | Readiness |
|---|---|---|---|
| **Whisper-AutoCaption-main** | 0 | Older Flask + OpenAI `whisper` + MoviePy `.srt` burner. Superseded by `faster-whisper` + `@remotion/captions`. | **Superseded / Python missing** |
| **MotionClone-main** (`Bujiazi/MotionClone`) | 0 | PyTorch/AnimateDiff diffusion motion transfer; requires CUDA GPU + `triton` + multi-GB checkpoints. | **Infeasible locally** |
| **FFmpeg-master** (`FFmpeg/FFmpeg`) | 0 | Uncompiled C source tree; does **not** provide `ffmpeg.exe` on PATH. | **Source-only** |
| **yt-dlp-master** (`yt-dlp/yt-dlp`) | 0 | Uninstalled Python downloader source tree (`yt-dlp : NOT FOUND`). | **Source-only** |
| **skills-main** (`social-media-skills/skills`) | 106 | Markdown playbooks for hooks, YouTube Shorts, social growth, and AI prompt guides. Floods `.agents/skills/` context budget. | **Docs-only (prune irrelevant skills)** |
| **evil-buttons-main** (`evilbuttons.com`) | 4 | Next.js animated button registry + `grill-me`, `improve`, `bklit-ui`. | **`grill-me` ready; mostly N/A** |
| **awesome-claude-video-skills-main** | 0 | Catalog & benchmark of 582 video skill repos. | **Reference only** |
| **motion-skills-master** (`iart-ai/motion-skills`) | 0 | Showcase + `tools/verify/*.sh` QA scripts + links to 19 external packs. | **QA scripts reference** |

For complete 12-section audits of every repository, see [GitHub Repo Skills Summary/INDEX.md](../skills/GitHub%20Repo%20Skills%20Summary/INDEX.md).
