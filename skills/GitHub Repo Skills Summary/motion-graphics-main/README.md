# Motion Graphics (`motion-graphics-main`)

## 1. Repository Identity
- **Archive:** `skills/motion-graphics-main.zip`
- **Original GitHub Repository:** Author community link in `README.md`: `https://www.skool.com/barts-ai-workshop-4507/about` (referenced in `awesome-claude-video-skills-main` as `Barty-Bart/motion-graphics`).
- **SKILL.md Installed:** 6 skills (`explainer-default`, `explainer-engaging`, `explainer-high-energy`, `motion-broll`, `object-separation`, `sound-effects`) → installed in `.agents/skills/`.

## 2. Purpose & Design
A modular 6-skill suite for Claude Code covering talking-head B-roll cutaways (`motion-broll`), local SAM 2 rotoscoping (`object-separation`), 3 distinct HTML+Playwright+FFmpeg explainer styles (`explainer-default`, `explainer-engaging`, `explainer-high-energy`), and peak-measured sound design (`sound-effects`, shipping CC0 SFX WAVs + `sound_pass.py`).

## 3. Capabilities & Practical Use Cases
- `motion-broll`: turns talking-head video + transcript into continuous single-shape morphing B-roll cutaways (`engine/build.py`, `words.py`, `composite.py`).
- `object-separation`: local SAM 2 subject isolation/masking.
- `explainer-default` (45–90s UI demo), `explainer-engaging` (10–30s one-take journey), `explainer-high-energy` (12–20s beat-locked hype promo with `window.seek(t)` + shape-carried transitions + HUD).
- `sound-effects`: ships real CC0 SFX files (`sfx/`) and Python `sound_pass.py` / `report.py` to detect audio peaks and mix SFX accurately.

## 4. Limitations (What It Cannot Do)
- `motion-broll` and `object-separation` require **input talking-head video footage** (not faceless voiceover-only audio).
- The `explainer-*` skills render via standalone HTML + Playwright + Python + FFmpeg rather than Remotion or 3D Blender worlds.
- `object-separation` (SAM 2) requires PyTorch + GPU/heavy RAM (missing locally).

## 5. Strengths & Weaknesses
- **Strengths:** Exceptional transition craft (`"Transitions are objects, not cuts"`), clean single-HTML `window.seek(t)` spring helpers, and **ready-to-use CC0 sound effects + `sound_pass.py`**.
- **Weaknesses:** Requires `playwright`, `ffmpeg`, and Python packages not yet installed in this workspace; `explainer-high-energy` explicitly restricts to 12–20s promos and flat palettes (which does not match 74s+ 3D narrative reels like `rank1`).

## 6. Dependencies & Requirements
- Python (`playwright`, `numpy`, `pillow`, SAM 2 / `torch` for `object-separation`), `ffmpeg`, Chromium.

## 7. How to Invoke / Use Correctly
- Note: During the first video generation (`TOP001_QA_SUB001_PERC_SUBIT_BSC_WE02.mp4`), `explainer-high-energy/SKILL.md` was opened and **only its dark palette + HUD corner bar were borrowed**, while its core rules (shape-carried transitions, sound effects, motion blur, no hard cuts) were NOT implemented.
- Use `sound-effects` (`skills/sound-effects/sfx/` + `sound_pass.py`) on ANY rendered video to add real impacts, whooshes, risers, and blips!

## 8. Compatibility with Antigravity & Remotion Workflow
- **Antigravity:** All 6 skills auto-discovered in `.agents/skills/`.
- **Remotion:** `explainer-*` are alternative HTML+Playwright renderers, while `sound-effects` and `motion-broll`'s continuous-shape transition principles are 100% compatible with Remotion post-processing or React animation design.

## 9. Overlaps & Conflicts
- Conflicts with `remotion-main` and `hyperframes-main` as primary video rendering runtimes.
- `sound-effects` overlaps with `OpenMontage-main`'s `sound-effects` and `video-shotcraft-main`'s Freesound sourcing.

## 10. How It Could Improve Our Pipeline
- Immediate win: integrate `sound-effects` CC0 SFX + `sound_pass.py` for professional audio polish, and enforce shape-carried transitions instead of hard cuts in 2D motion-graphics scenes.

## 11. When to Use
- Adding curated CC0 sound effects (`sound-effects`), building UI/SaaS product demos (`explainer-default`), or creating B-roll overlays for talking-head footage (`motion-broll`).

## 12. When NOT to Use
- Using `explainer-high-energy`'s HUD viewfinder chrome on narrative 3D storytelling videos (it makes educational stories look like developer/camera tech promos).
