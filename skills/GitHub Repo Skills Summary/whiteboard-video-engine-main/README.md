# Whiteboard Video Engine (`whiteboard-video-engine-main`)

## 1. Repository Identity
- **Archive:** `skills/whiteboard-video-engine-main.zip`
- **Original GitHub Repository:** `https://github.com/gnipbao/whiteboard-video-engine` (MIT License; companion Codex skill is in separate repo `gnipbao/codex-whiteboard-video-skill`).
- **SKILL.md Count:** `0` (`SKILL.md` is NOT included in this archive; it is the Python CLI engine `whiteboard_skill`).

## 2. Purpose & Design
Local-first Python whiteboard animation CLI (`whiteboard`) that converts SVGs, line-art images, illustrations, and photos into **stroke-by-stroke hand-drawn MP4 videos** with skeleton tracing, path smoothing, hand cursor overlays (`asian`, `black`, `children`, `white`), contour-aware color fill, 30 visual styles, and optional TTS/word-timed SRT pacing.

## 3. Capabilities & Practical Use Cases
- Stroke-by-stroke hand-drawn explainer animations from SVG or raster images (`src/whiteboard_skill/compose.py`, `cli.py`).
- Neural photo-to-lineart conversion (`providers/lineart.py` using PyTorch) and Doubao/Edge TTS pacing.

## 4. Limitations (What It Cannot Do)
- **Zero `SKILL.md` files** in this archive — not auto-discovered by Antigravity.
- Cannot run locally without installing Python 3.11+ dependencies (`pydantic>=2.7`, `typer`, `loguru`, optional `torch`/`torchvision`, plus `ffmpeg`) — currently `pydantic`, `typer`, `torch`, and `ffmpeg` are all missing.
- Whiteboard 2D sketch style is distinct from `rank1 animation reference video.mp4` (3D Blender-style narrative).

## 5. Strengths & Weaknesses
- **Strengths:** Genuine stroke-order path tracing with hand-drawing overlay and 30 built-in whiteboard/illustration styles — awesome for educational math/logic explainers!
- **Weaknesses:** Missing its companion `SKILL.md` (lives in `codex-whiteboard-video-skill`) and missing Python/FFmpeg dependencies locally.

## 6. Dependencies & Requirements
- Python `>=3.11`, `numpy>=1.26`, `Pillow>=10.3`, `pydantic>=2.7`; optional `torch`, `torchvision`, `typer`, `loguru`, `edge-tts`, `openai`, plus `ffmpeg`.

## 7. How to Invoke / Use Correctly
- Install `pip install -e skills/_extracted/whiteboard-video-engine-main/whiteboard-video-engine-main[full]` in a Python 3.11+ venv, then invoke `whiteboard` CLI to generate hand-drawn scene MP4 clips that can be imported into Remotion.

## 8. Compatibility with Antigravity & Remotion Workflow
- **Antigravity:** Not auto-discovered (0 `SKILL.md` files).
- **Remotion:** Compatible as an **asset/clip generator** (render stroke-by-stroke hand-drawn explainer scenes to MP4/frames and composite them inside Remotion `<Video>` sequences).

## 9. Overlaps & Conflicts
- Overlaps conceptually with `ghost-editor-main`'s `whiteboard` recipe and `remotion-main` SVG stroke animations.

## 10. How It Could Improve Our Pipeline
- Great for Burra Pariksha puzzle/math/brain-teaser segments where a hand sketching birds, eggs, or diagrams adds authentic educational charm.

## 11. When to Use
- Educational puzzle/whiteboard explainer scenes that call for hand-drawn stroke-by-stroke reveals.

## 12. When NOT to Use
- Photorealistic 3D environments (`rank1` style) or without installing its Python 3.11+ environment.
