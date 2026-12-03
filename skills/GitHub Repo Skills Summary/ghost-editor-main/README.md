# Ghost Editor (`ghost-editor-main`)

## 1. Repository Identity
- **Archive:** `skills/ghost-editor-main.zip`
- **Original GitHub Repository:** `https://github.com/kurbaitaev/ghost-editor` (`https://ghost-editor.dev`)
- **SKILL.md Installed:** Root `SKILL.md` (`name: ghost-editor`) → copied in full into `.agents/skills/ghost-editor/`.

## 2. Purpose & Design
Talking-head reel editor for `1080×1920` vertical video: takes raw multi-take talking-head recordings, removes pauses/retakes (`vad_pauses.py`, `autocut.py`, `takes.py`), aligns word-timed captions avoiding the speaker's face (`facescan.py`, `subcheck.py`), builds motion scenes across 19 visual recipes (`recipes/`), mixes SFX (`sfx_fetch.py`), and runs automated QA (`qa.py`, `allframes_qa.py`, `framecheck.py`).

## 3. Capabilities & Practical Use Cases
- 19 visual style recipes (`clean-os`, `seoul-list`, `explainer-vector`, `halftone-dossier`, `hologram-hud`, `kinetic-doc`, `news-package`, `whiteboard`, `swiss-grid`, `data-story`, etc.).
- Audio QA & voice enhancement (`voice_enhance.py`, `voice_smooth.py`, `setup_audioqa.sh`), matte/cutout (`matte.py`), LUT generation (`gen_luts.py`, `film_look.py`), B-roll fetching/QA (`broll_fetch.py`, `broll_qa.py`).
- HTML/JS + FFmpeg rendering via `scripts/build.mjs` and `scripts/hf.sh`.

## 4. Limitations (What It Cannot Do)
- Built primarily for **talking-head phone footage** (retake selection, face-box safe captions, head-pose tracking) and explicitly tuned for **macOS** (`renders on your Mac`, `.sh` bash setup scripts, `hf.sh`).
- Does not generate 3D Blender worlds or full-scene 3D character animations like `rank1 animation reference video.mp4`.

## 5. Strengths & Weaknesses
- **Strengths:** Outstanding QA discipline (`allframes_qa.py`, `subcheck.py`, `qa.py`, `approval_sheet.py`), 19 distinct motion graphic recipes, and strict audio/caption hygiene.
- **Weaknesses:** Heavy reliance on macOS/bash scripts (`.sh`), external tools (`ffmpeg`, `whisper`, Python venvs in `setup_*.sh`), and talking-head workflows rather than faceless Telugu explainers.

## 6. Dependencies & Requirements
- Python (`matte-requirements.txt`, `transcribe.py`, `vad_pauses.py`), Node.js (`scripts/build.mjs`), bash, `ffmpeg`, Whisper, ElevenLabs (optional).

## 7. How to Invoke / Use Correctly
- Trigger `.agents/skills/ghost-editor/SKILL.md` when editing raw talking-head footage into vertical reels, or inspect `recipes/` and `scripts/qa.py` for QA patterns.

## 8. Compatibility with Antigravity & Remotion Workflow
- **Antigravity:** Auto-discovered at `.agents/skills/ghost-editor/SKILL.md`.
- **Remotion:** **Separate renderer** (uses its own `hf.sh`/HyperFrames/HTML+FFmpeg pipeline rather than Remotion); `.sh` scripts require Git Bash/WSL on Windows.

## 9. Overlaps & Conflicts
- Overlaps heavily with `motion-graphics-main` (`motion-broll`), `lemo-opuscar-main`, `hyperframes-main`, and `claude-shorts-main`.

## 10. How It Could Improve Our Pipeline
- Adopt its **QA checklist** (`approval_sheet.py` contact sheets, pause checks, caption bounding-box checks, SFX loudness checks) and adapt visual recipe layouts (e.g., `data-story`, `explainer-vector`, `kinetic-doc`).

## 11. When to Use
- Editing a human presenter's talking-head video with retakes, B-roll cutaways, and face-aware captions.

## 12. When NOT to Use
- Native Windows Remotion builds without bash, or faceless 3D animated storytelling (`rank1` style).
