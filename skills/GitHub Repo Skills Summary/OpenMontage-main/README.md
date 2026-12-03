# OpenMontage (`OpenMontage-main`)

## 1. Repository Identity
- **Archive:** `skills/OpenMontage-main.zip`
- **Original GitHub Repository:** `https://github.com/calesthio/OpenMontage` (`https://openmontage.video`, License: AGPLv3)
- **SKILL.md Installed:** **92+ unique Layer-3 skills** inside `.agents/skills/` (total 141 `SKILL.md` files across `.agents/skills/` and `.claude/skills/` in the archive), PLUS full multi-stage pipelines in `pipeline_defs/*.yaml`, `skills/pipelines/*`, `skills/meta/video-reference-analyst.md`, `tools/`, `backlot/` (FastAPI live storyboard UI), and `remotion-composer/`.

## 2. Purpose & Design
The most comprehensive **agentic video production operating system** in the `skills/` folder. Enforces a 3-layer architecture (`AGENT_GUIDE.md` → `pipeline_defs/*.yaml` → Stage Directors in `skills/pipelines/` → Layer-3 provider/tool skills in `.agents/skills/`). Supports 13 production pipelines (`animated-explainer`, `animation`, `cinematic`, `character-animation`, `documentary-montage`, `talking-head`, `hybrid`, `localization-dub`, `podcast-repurpose`, `screen-demo`, `avatar-spokesperson`, `clip-factory`, `framework-smoke`), 5 creative playbooks (`anime-ghibli`, `clean-professional`, `flat-motion-graphics`, `minimalist-diagram`, `premium-minimalist`), a **Reference Video Analyst** (`skills/meta/video-reference-analyst.md`), a **Remotion Composer** (`remotion-composer/`), and **3D/Blender/Three.js world generation** (`3d-asset-generation`, `threejs-world-generation`).

## 3. Capabilities & Practical Use Cases
- **Reference-Driven Analysis:** `skills/meta/video-reference-analyst.md` + `tools/analysis/` (video analyzer, scene detection, frame sampling, transcription).
- **3D & Blender Worlds:** `3d-asset-generation`, `threejs-world-generation`, `threejs-*`, `blender_world` tool integration for dense textured 3D environments (directly matching `rank1 animation reference video.mp4`).
- **Audio, STT, TTS, Music & SFX:** `faster-whisper`, `azure-speech-to-text`, `speech-to-text` (ElevenLabs Scribe v2), `lyria`, `acestep`, `music`, `sound-effects`, `bgm-montage-lite`.
- **AI Media & Video Providers:** `atlas-cloud`, `comfyui`, `kling-official`, `minimax-h3`, `seedance-2-5`, `ltx2`, `grok-media`, `bfl-api`, `dashscope`, `gemini-omni`.
- **Rendering Backends:** Both `remotion-composer/` (Remotion) and `hyperframes*` (HyperFrames), plus `manim-composer`, `d3-viz`, `beautiful-mermaid`, `character-rigging`, `svg-character-animation`, `canvas-procedural-animation`.
- **QA & Pacing Gates:** `lib/verify_scene_pacing.py`, `slideshow_risk.py`, `variation_checker.py`, `source_media_review.py`, `character-animation-qa`.

## 4. Limitations (What It Cannot Do)
- **Cannot run out-of-the-box in our current workspace** without installing its Python dependencies (`requirements.txt`: `pyyaml`, `pydantic`, `fastapi`, `uvicorn`, `google-genai`, `openai`, etc. — currently **missing**), `ffmpeg`, `faster-whisper`, `blender` (for 3D production renders), and cloud API keys (`.env`) for paid providers (`Atlas Cloud`, `fal.ai`, `ElevenLabs`, `Kling`, `Gemini`, etc.).
- Note also: because our install script only copied `.agents/skills/*` into workspace `.agents/skills/`, OpenMontage's **orchestration brain** (`AGENT_GUIDE.md`, `pipeline_defs/`, `skills/meta/`, `skills/pipelines/`, `tools/`, `lib/`) stayed buried inside `skills/_extracted/OpenMontage-main/OpenMontage-main/` and was **NOT surfaced to Antigravity's auto-discovery**!

## 5. Strengths & Weaknesses
- **Strengths:** Solves almost every weakness we found — has `video-reference-analyst.md`, `verify_scene_pacing.py`, `slideshow_risk.py`, `3d-asset-generation`, `threejs-world-generation`, `remotion-composer`, `faster-whisper` word timestamps, and `character-animation-qa`.
- **Weaknesses:** Heavy setup footprint (Python + Node + optional GPU + API keys + Blender); bundles `hyperframes` with `"READ THIS FIRST"` routing that conflicts with `remotion-main`; AGPLv3 license on the OpenMontage orchestrator itself.

## 6. Dependencies & Requirements
- Python 3.11+ (`pyyaml`, `pydantic`, `jsonschema`, `python-dotenv`, `Pillow`, `numpy`, `requests`, `fastapi`, `uvicorn`, `google-genai`, `openai`, etc.).
- Optional/pipeline-specific: `ffmpeg`, `faster-whisper`, `torch`/`torchaudio`, `blender` 4.5+, Node.js, Playwright, plus provider API keys in `.env`.

## 7. How to Invoke / Use Correctly
- Follow `AGENT_GUIDE.md` **Rule Zero**: inspect reference video with `video-reference-analyst.md` → run preflight capability audit → select `pipeline_defs/*.yaml` → follow stage directors → read Layer-3 `.agents/skills/*` before invoking tools.

## 8. Compatibility with Antigravity & Remotion Workflow
- **Antigravity:** Its 92 `.agents/skills/` are auto-discovered, **but** `AGENT_GUIDE.md`, `pipeline_defs/`, and `tools/` are NOT auto-discovered unless explicitly read or registered.
- **Remotion:** **Compatible** — ships `remotion-composer/` and `remotion` / `remotion-best-practices` skills, alongside `hyperframes` as an alternative.

## 9. Overlaps & Conflicts
- **Internal & External Overlaps:** Bundles `gsap-*`, `threejs-*`, `hyperframes*`, `remotion*`, `sound-effects`, `ffmpeg`, `video-download` — duplicating `gsap-skills-main`, `threejs-skills-main`, `hyperframes-main`, `remotion-main`, `motion-graphics-main`, `FFmpeg-master`, `yt-dlp-master`.
- **Routing Conflict:** Its `hyperframes/SKILL.md` tells agents to default to HyperFrames, conflicting with Remotion and OpenMontage's own `remotion-composer`.

## 10. How It Could Improve Our Pipeline
- Adopting OpenMontage's **Reference Video Analyst + Pipeline YAML + Pacing/Slideshow Gates + 3D World/Asset Spec + `remotion-composer` / Blender workflow** is the single highest-leverage upgrade for reaching `rank1` quality.

## 11. When to Use
- As the **central orchestration architecture** for reference-driven, multi-scene, 3D/explainer/cinematic videos.

## 12. When NOT to Use
- Trying to call cloud provider skills (`atlas_3d`, `kling_official`, `lyria`) without checking preflight tool availability, API keys, and cost approvals first.
