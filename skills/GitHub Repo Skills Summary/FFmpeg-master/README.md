# FFmpeg (`FFmpeg-master`)

## 1. Repository Identity
- **Archive:** `skills/FFmpeg-master.zip`
- **Original GitHub Repository:** Upstream mirror of `FFmpeg/FFmpeg` (`https://ffmpeg.org`; no `github.com` URL inside `README.md`, standard upstream C source tree).
- **SKILL.md Count:** `0` (C source code repository, not an Antigravity skill pack; FFmpeg usage skills come separately from `OpenMontage-main` at `.agents/skills/ffmpeg/SKILL.md` and `video-edit/SKILL.md`).

## 2. Purpose & Design
Complete C source code of the FFmpeg multimedia framework (`libavcodec`, `libavformat`, `libavfilter`, `libavutil`, `libswscale`, `libswresample`, `fftools/ffmpeg.c`, `ffprobe.c`, `ffplay.c`).

## 3. Capabilities & Practical Use Cases
- If compiled to binaries (or installed via prebuilt Windows binaries), provides audio/video transcoding, filtergraphs, LUFS normalization, audio mixing, frame extraction, stream probing, and muxing.
- In its **current source-only state** inside `skills/_extracted/FFmpeg-master/`, it is NOT executable.

## 4. Limitations (What It Cannot Do)
- **Cannot run on Windows as-is** because `FFmpeg-master.zip` is uncompiled C source code (`configure` + `Makefile`), and `ffmpeg` / `ffprobe` are **NOT on system PATH**.
- Only Remotion's stripped bundled `ffmpeg.exe` / `ffprobe.exe` (inside `render/subitizing-video/node_modules/@remotion/compositor-win32-x64-msvc/`) is currently runnable, and that build disables most filters (`fps`, `drawtext`, `subtitles`, `xfade`, etc.).

## 5. Strengths & Weaknesses
- **Strengths:** Authoritative upstream multimedia codec/filter source reference.
- **Weaknesses:** Unusable directly on Windows without a MinGW/MSYS2 build or installing a prebuilt `ffmpeg` binary; wastes disk space compared to a prebuilt `ffmpeg.exe`.

## 6. Dependencies & Requirements
- To compile from source: C compiler (GCC/Clang), NASM/YASM, MSYS2/MinGW-w64, `make`.
- Recommended alternative: Install prebuilt FFmpeg via `winget install Gyan.FFmpeg`.

## 7. How to Invoke / Use Correctly
- Do not invoke `FFmpeg-master` directly. Install full `ffmpeg` on PATH, then use `.agents/skills/ffmpeg/SKILL.md` and `.agents/skills/video-edit/SKILL.md` (from `OpenMontage-main`).

## 8. Compatibility with Antigravity & Remotion Workflow
- **Antigravity:** `FFmpeg-master` itself has 0 `SKILL.md` files.
- **Remotion:** Remotion ships its own stripped `ffmpeg.exe` for MP4 encoding, but full `ffmpeg` on PATH is needed by `claude-motion-design`, `ghost-editor`, `motion-broll`, `sound-effects`, `Whisper-AutoCaption`, and `OpenMontage`.

## 9. Overlaps & Conflicts
- Provides the underlying binary expected by `OpenMontage-main`, `motion-graphics-main`, `claude-motion-design-main`, `ghost-editor-main`, `claude-shorts-main`, `lemo-opuscar-main`, and `Whisper-AutoCaption-main`.

## 10. How It Could Improve Our Pipeline
- Once a **full prebuilt `ffmpeg` + `ffprobe`** is on PATH, enables silence detection, LUFS loudness normalization, BGM+SFX mixing, frame extraction, and lossless muxing.

## 11. When to Use
- Reference C filter/codec internals, or replace with prebuilt `ffmpeg.exe` for all post-processing/audio/probe tasks.

## 12. When NOT to Use
- Expecting `FFmpeg-master.zip` to act as a working CLI binary on Windows without compilation.
