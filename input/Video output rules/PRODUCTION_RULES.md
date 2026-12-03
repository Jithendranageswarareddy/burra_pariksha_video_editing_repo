# Permanent Video Production Rules (`PRODUCTION_RULES.md`)

These rules are mandatory for every video generated in **Burra Pariksha (బుర్ర పరీక్ష)**.

## 1. Hardware Profile & Resource Safety (8 GB RAM / 128 MB iGPU / CPU-Only)
- Render with `concurrency: 2` to prevent Out-Of-Memory (OOM) crashes.
- Use `--gl=angle` with `--gl=swiftshader` fallback for headless Three.js rendering.
- Keep 3D scenes **stylized and low-poly** with compressed textures/GLBs; avoid multi-GB assets or heavy multi-pass post-processing (e.g., expensive screen-space raytracing or heavy bloom/DOF stacks).
- Use `faster-whisper` with `small` / `int8` on CPU when running local ASR.

## 2. Cinematic Memory-First Storytelling (Benchmark: `rank1 animation reference video.mp4`)
- **Visuals First, Captions Second:** The video must play like a memorable movie scene in the viewer's mind. Captions are strictly secondary support.
- **Physical Environments & Depth:** Ground every scene in a tangible environment with clear **foreground, subject, and background** separation.
- **Dynamic Camera Choreography:** Use crane up/down, dolly push-ins, macro-to-wide reveals, and motivated tracking shots. Static holds are allowed only when they directly serve comprehension (e.g., counting challenges).
- **Real Physical Interactions:** Show concepts through physical metaphors and real object interactions. **Ban** flat slide decks, default dark `#090A10` grids, developer HUDs (`REC`, corner brackets), and raw Unicode emojis (`🥚`, `🔑`).
- **Bright, Readable Default:** Prefer bright, clean, topic-appropriate palettes; dark scenes are allowed only when creatively justified.

## 3. Telugu Unicode Captions
- Default caption language is **Telugu Unicode script** aligned to `input/script/*.md` (never Tanglish unless explicitly configured).
- Position captions cleanly in the lower safe zone (`bottomPx >= 320`, `rightPx >= 140`) without covering the visual action.

## 4. Audio Storytelling
- Preserve Telugu voice clarity above all else; duck BGM `-18` to `-22 dB` under speech.
- Synchronize SFX to meaningful visual events; keep true peak `<= -1.0 dBTP` with zero clipping.
