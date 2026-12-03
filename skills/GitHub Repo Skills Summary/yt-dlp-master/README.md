# yt-dlp (`yt-dlp-master`)

## 1. Repository Identity
- **Archive:** `skills/yt-dlp-master.zip`
- **Original GitHub Repository:** `https://github.com/yt-dlp/yt-dlp` (Unlicense)
- **SKILL.md Count:** `0` (Python CLI/library source repo; the companion `video-download` skill is provided separately by `OpenMontage-main` at `.agents/skills/video-download/SKILL.md`).

## 2. Purpose & Design
Industry-standard command-line audio/video/subtitle downloader supporting 1000+ websites (YouTube, Instagram, etc.).

## 3. Capabilities & Practical Use Cases
- Downloading reference videos, audio tracks, metadata JSON, and subtitles from YouTube/social URLs for study or sourcing (`video-download/SKILL.md`).

## 4. Limitations (What It Cannot Do)
- `yt-dlp` is **NOT installed** on system PATH (`yt-dlp : NOT FOUND` in our environment check).
- Contains **0 `SKILL.md` files** itself and performs zero video editing, animation, or rendering.

## 5. Strengths & Weaknesses
- **Strengths:** Best-in-class media/reference downloader once installed as a binary or Python package.
- **Weaknesses:** Source archive in `skills/` is not compiled/installed on PATH; requires `ffmpeg` for merging best video+audio streams.

## 6. Dependencies & Requirements
- Python 3.9+ (`pip install yt-dlp`) or `winget install yt-dlp.yt-dlp`, plus `ffmpeg` for muxing.

## 7. How to Invoke / Use Correctly
- Install `yt-dlp` globally (`winget` or `pip`), then follow `.agents/skills/video-download/SKILL.md` (from `OpenMontage-main`) to fetch reference reels or transcripts.

## 8. Compatibility with Antigravity & Remotion Workflow
- **Antigravity:** `yt-dlp-master` has 0 `SKILL.md` files, while `.agents/skills/video-download/SKILL.md` wraps `yt-dlp`.
- **Remotion:** Pre-production helper only (fetching reference videos/audio).

## 9. Overlaps & Conflicts
- Used internally by `Whisper-AutoCaption-main` and documented by `OpenMontage-main`'s `video-download` skill.

## 10. How It Could Improve Our Pipeline
- Allows automated fetching of new reference Shorts/Reels and their transcripts/metadata for style analysis.

## 11. When to Use
- Downloading reference videos or audio/captions from a URL (respecting copyright/licensing).

## 12. When NOT to Use
- Local script-to-video editing or rendering when inputs are already in `input/`.
