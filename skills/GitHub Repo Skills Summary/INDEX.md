# GitHub Repo Skills Summary — Master Index

> **Important Audit Note on Count (25 Repositories + `_extracted/` = 26 Items in `skills/`):**
> Inspections of `skills/` confirm **26 top-level items**: **25 GitHub repository `.zip` archives** plus **1 `_extracted/` working directory** containing those 25 unpacked repositories. No 26th GitHub repository archive exists in `skills/`. Across the 25 archives, **17 repositories contain `SKILL.md` definitions** (yielding **309 unique skill directories** installed in `.agents/skills/`), while **8 repositories contain `0` `SKILL.md` files** (libraries, source trees, desktop apps, or catalogs).

## Master Inventory of All 25 GitHub Repositories

| # | Repository Folder | Upstream GitHub Repo | `SKILL.md` Count | Primary Role | Current Readiness | Report |
|---|---|---|---|---|---|---|
| 1 | `awesome-claude-video-skills-main` | Catalog referencing `agentskillshub.top` (exact slug unverified in archive) | 0 | Curated index & benchmarks of 582 video skills | Reference only | [README](./awesome-claude-video-skills-main/README.md) |
| 2 | `claude-motion-design-main` | `https://github.com/howseen-ai/claude-motion-design` (via catalog) | 1 | HTML + Playwright + FFmpeg beat-synced motion design | Needs `playwright`, `ffmpeg` | [README](./claude-motion-design-main/README.md) |
| 3 | `claude-shorts-main` | `https://github.com/AgriciDaniel/claude-shorts` | 1 | Longform-to-Shorts + `faster-whisper` + Remotion captions | Needs `faster-whisper`, `ffmpeg` | [README](./claude-shorts-main/README.md) |
| 4 | `cube-motion-main` | `github:danielwh2/cube-motion` | 1 | WAAPI UI animation primitives (`rise`, `leave`, `morph`, `reveal`) | Web UI only (non-deterministic) | [README](./cube-motion-main/README.md) |
| 5 | `editor-main` | `https://github.com/diffusionstudio/editor` | 0 | Diffusion Studio NLE desktop/web app + MCP server | Needs desktop app / build | [README](./editor-main/README.md) |
| 6 | `evil-buttons-main` | Domain `evilbuttons.com` (exact GitHub slug unverified in archive) | 4 | Next.js shadcn button registry + `grill-me`, `bklit-ui` | `grill-me` ready; UI registry N/A | [README](./evil-buttons-main/README.md) |
| 7 | `FFmpeg-master` | `FFmpeg/FFmpeg` upstream mirror | 0 | FFmpeg C source tree (uncompiled) | Source-only (`ffmpeg` missing on PATH) | [README](./FFmpeg-master/README.md) |
| 8 | `ghost-editor-main` | `https://github.com/kurbaitaev/ghost-editor` | 1 | Talking-head reel editor, 19 styles, QA suite | Needs macOS/bash, `ffmpeg`, Whisper | [README](./ghost-editor-main/README.md) |
| 9 | `gsap-skills-main` | `https://github.com/greensock/gsap-skills` | 8 | GSAP timelines, `MorphSVG`, `SplitText`, `CustomEase` | Needs `npm i gsap` in Remotion | [README](./gsap-skills-main/README.md) |
| 10 | `hairline-main` | `https://github.com/lucasmarkes/hairline` | 2 | Isometric pointer-reactive SVG line figures | Needs `npm i @lucasmarkes/hairline` | [README](./hairline-main/README.md) |
| 11 | `hyperframes-main` | `https://github.com/heygen-com/hyperframes` | 6 (12 mirrored) | HTML-to-MP4 engine + `motion-doctrine`, `seam-craft`, `cut-the-curve` | `hyperframes` CLI missing; craft rules usable | [README](./hyperframes-main/README.md) |
| 12 | `lemo-opuscar-main` | `https://github.com/lemomo-ai/lemo-opuscar` | 1 | 99-style code-to-film library (Three.js + Playwright) | Needs `three`, `playwright-core`, `ffmpeg`, bash | [README](./lemo-opuscar-main/README.md) |
| 13 | `motion-graphics-main` | Community repo (`Barty-Bart/motion-graphics` via catalog) | 6 | `motion-broll`, `object-separation`, `explainer-*`, `sound-effects` | SFX WAVs ready; Python/Playwright missing | [README](./motion-graphics-main/README.md) |
| 14 | `motion-skills-master` | `https://github.com/iart-ai/motion-skills` | 0 | Showcase + `tools/verify/*.sh` QA scripts + 19 pack links | Verification concept ready; needs bash/`ffmpeg` | [README](./motion-skills-master/README.md) |
| 15 | `MotionClone-main` | `https://github.com/Bujiazi/MotionClone` | 0 | PyTorch/AnimateDiff diffusion motion transfer | Needs CUDA GPU + multi-GB checkpoints | [README](./MotionClone-main/README.md) |
| 16 | `oil-motion-main` | `https://github.com/oil-oil/oil-motion` | 1 | Scroll/drag-driven web video & chroma-key atlases | Web interaction only | [README](./oil-motion-main/README.md) |
| 17 | `OpenMontage-main` | `https://github.com/calesthio/OpenMontage` | 92+ (141 mirrored) | Full agentic video OS (`AGENT_GUIDE.md`, `pipeline_defs/`, 3D/Blender, STT/SFX/AI) | Skills discovered; Python/Blender/FFmpeg/API keys missing | [README](./OpenMontage-main/README.md) |
| 18 | `remotion-main` | `https://github.com/remotion-dev/remotion` | 83 (14 public + 69 internal) | Remotion React-to-MP4 framework & Studio | **Active & Verified** (`render/subitizing-video/`) | [README](./remotion-main/README.md) |
| 19 | `shadercn-main` | `https://github.com/shadcn-labs/shadercn` | 2 | WebGPU / TypeGPU shader components | Low compatibility in headless Chromium | [README](./shadercn-main/README.md) |
| 20 | `skills-main` | `https://github.com/social-media-skills/skills` | 106 | Social media strategy, scripting, hooks, AI tool prompts | Docs-only (causes context-budget overflow) | [README](./skills-main/README.md) |
| 21 | `threejs-skills-main` | `https://github.com/CloudAI-X/threejs-skills` | 13 | Three.js r186, R3F, GLTF, lighting, materials, postprocessing | Needs `three`, `@remotion/three`, R3F | [README](./threejs-skills-main/README.md) |
| 22 | `video-shotcraft-main` | `https://github.com/Vincentwei1021/video-shotcraft` | 1 | 124 Remotion shot cards, Ink Press template, SFX/beat sync | **High Remotion compatibility** | [README](./video-shotcraft-main/README.md) |
| 23 | `Whisper-AutoCaption-main` | Fork of `https://github.com/openai/whisper` (exact fork URL unverified) | 0 | Flask + Whisper + MoviePy hardcoded subtitle burner | Superseded by `faster-whisper` + `@remotion/captions` | [README](./Whisper-AutoCaption-main/README.md) |
| 24 | `whiteboard-video-engine-main` | `https://github.com/gnipbao/whiteboard-video-engine` | 0 (skill in separate repo) | Stroke-by-stroke SVG/lineart hand-drawn MP4 CLI | Needs Python 3.11 deps + `ffmpeg` | [README](./whiteboard-video-engine-main/README.md) |
| 25 | `yt-dlp-master` | `https://github.com/yt-dlp/yt-dlp` | 0 | Media/caption downloader source tree | Not installed on PATH (`yt-dlp : NOT FOUND`) | [README](./yt-dlp-master/README.md) |

## Non-Repository Item in `skills/` (#26)
- `skills/_extracted/`: Temporary/working extraction directory created while unpacking the 25 `.zip` archives. Contains full source trees referenced by `.agents/skills/` entries such as `lemo-opuscar` and `OpenMontage`.
