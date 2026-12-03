# Claude Shorts (`claude-shorts-main`)

## 1. Repository Identity
- **Archive:** `skills/claude-shorts-main.zip`
- **Original GitHub Repository:** `https://github.com/AgriciDaniel/claude-shorts`
- **SKILL.md Installed:** Root `SKILL.md` (`name: shorts`) → installed at `.agents/skills/claude-shorts/SKILL.md` (along with the full repo contents).

## 2. Purpose & Design
Interactive 10-step **longform-to-shortform** clipping pipeline: takes a long horizontal video, transcribes it with word-level timestamps (`faster-whisper`), scores 8–12 candidate viral segments, snaps cut boundaries to silences/sentences, reframes to `1080×1920` (with MediaPipe face/cursor tracking), and renders animated captions in **Remotion** (`Bold`, `Bounce`, `Clean` styles).

## 3. Capabilities & Practical Use Cases
- GPU-accelerated word-level transcription (`scripts/transcribe.py` via `faster-whisper`).
- Smart vertical reframing (`scripts/compute_reframe.py` via OpenCV/MediaPipe) and audio-aware boundary snapping (`scripts/snap_boundaries.py`).
- Pre-built Remotion caption hooks (`remotion/src/hooks/useCaptionPages.ts`, `remotion/src/styles/theme.ts`, `remotion/render.mjs`).

## 4. Limitations (What It Cannot Do)
- Built specifically to **clip existing long videos**, not to generate new visual scenes from a script + voiceover audio file.
- Does not generate 3D scenes, B-roll, or illustrations.

## 5. Strengths & Weaknesses
- **Strengths:** Production-ready Remotion caption page-grouping (`useCaptionPages.ts`) and clean Python preflight/transcription/validation scripts.
- **Weaknesses:** Requires `faster-whisper`, `mediapipe`, `numpy`, `opencv-python`, and `ffmpeg` — none except `numpy` are installed locally.

## 6. Dependencies & Requirements
- Python (`requirements.txt`): `faster-whisper>=1.0.0`, `mediapipe>=0.10.0`, `numpy>=1.24.0`, `opencv-python>=4.8.0`.
- Node/Remotion inside `remotion/package.json` + system `ffmpeg`.

## 7. How to Invoke / Use Correctly
- Activate `.agents/skills/claude-shorts/SKILL.md` when clipping a long video into vertical shorts; reuse `remotion/src/hooks/useCaptionPages.ts` as a pattern for word-highlighted captions in our Remotion compositions.

## 8. Compatibility with Antigravity & Remotion Workflow
- **Antigravity:** Auto-discovered at `.agents/skills/claude-shorts/SKILL.md` (whole repo copied into `.agents/skills/claude-shorts/`).
- **Remotion:** **Fully compatible** — natively renders with Remotion 1080×1920.

## 9. Overlaps & Conflicts
- Overlaps with `Whisper-AutoCaption-main` (transcription/captions) and `remotion-captions` (`remotion-main`).

## 10. How It Could Improve Our Pipeline
- Its `transcribe.py` (`faster-whisper` word timestamps) + `useCaptionPages.ts` word-highlight caption style directly solves our static 15-second caption box problem and matches the word-by-word orange highlight style seen in `rank1 animation reference video.mp4`.

## 11. When to Use
- Extracting vertical shorts from long recordings, or borrowing its Remotion word-level caption renderer + Whisper alignment scripts.

## 12. When NOT to Use
- When creating original script-driven visual animation from scratch with no source video footage.
