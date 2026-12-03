# Whisper AutoCaption (`Whisper-AutoCaption-main`)

## 1. Repository Identity
- **Archive:** `skills/Whisper-AutoCaption-main.zip`
- **Original GitHub Repository:** Fork/extension of `https://github.com/openai/whisper` combined with Flask + MoviePy + `yt-dlp` (exact GitHub owner of this fork is not stated in `README.md` or `setup.py`).
- **SKILL.md Count:** `0` (Python Flask app + Whisper package, not an Antigravity skill).

## 2. Purpose & Design
A Flask web app and Jupyter notebook (`whisper-caption.ipynb`, `app.py`) that downloads videos via `yt-dlp`, extracts audio, transcribes via OpenAI `whisper`, and burns `.srt` subtitles onto the video using `moviepy` (`SubtitlesClip`).

## 3. Capabilities & Practical Use Cases
- End-to-end automated `.srt` generation + hardcoded subtitle burning onto existing MP4s using Python `whisper` + `moviepy`.

## 4. Limitations (What It Cannot Do)
- **Zero `SKILL.md` files** — invisible to Antigravity's skill discovery.
- Uses older `openai-whisper` (`transformers>=4.19.0`, `torch`, `moviepy`, `ffmpeg-python==0.2.0`), **none of which are installed locally**.
- Only outputs basic burned-in MoviePy subtitles (sentence-level `.srt`), NOT modern word-by-word animated TikTok/Reels karaoke highlights like `rank1` or Remotion `@remotion/captions`.

## 5. Strengths & Weaknesses
- **Strengths:** Simple all-in-one Python transcription + subtitle burn-in reference.
- **Weaknesses:** Superseded by `faster-whisper` (4x faster, word-level timestamps in `claude-shorts-main` and `OpenMontage-main`) and `@remotion/captions` (`remotion-main`).

## 6. Dependencies & Requirements
- Python (`numpy`, `torch`, `tqdm`, `more-itertools`, `transformers>=4.19.0`, `ffmpeg-python==0.2.0`, `moviepy`, `yt-dlp`, `flask`, `opencv-python`, `pandas`) + system `ffmpeg`.

## 7. How to Invoke / Use Correctly
- Do not use as an agent skill. If needed, run `app.py` or `whisper` CLI only after creating a dedicated Python venv with PyTorch + FFmpeg.

## 8. Compatibility with Antigravity & Remotion Workflow
- **Antigravity:** Not auto-discovered (0 `SKILL.md` files).
- **Remotion:** Superseded by `faster-whisper` JSON output → `@remotion/captions`.

## 9. Overlaps & Conflicts
- Directly superseded by `claude-shorts-main` (`faster-whisper`), `OpenMontage-main` (`transcriber` / `speech-to-text` / `azure-speech-to-text`), and `remotion-main` (`remotion-captions`).

## 10. How It Could Improve Our Pipeline
- Minimal; use `faster-whisper` or ElevenLabs Scribe / Azure STT instead for accurate Telugu/Tanglish word-level timestamps.

## 11. When to Use
- Only if someone wants a standalone Flask UI to burn plain `.srt` subtitles into an existing video.

## 12. When NOT to Use
- Word-level animated captions in Remotion or Telugu/Tanglish Shorts production.
