# Claude Motion Design (`claude-motion-design-main`)

## 1. Repository Identity
- **Archive:** `skills/claude-motion-design-main.zip`
- **Original GitHub Repository:** Cited in `awesome-claude-video-skills-main/README.md` as `https://github.com/howseen-ai/claude-motion-design` (author: Raphaël Aubry / Howseen; exact remote URL not inside `claude-motion-design-main/README.md` itself).
- **SKILL.md Installed:** `skill/motion-design/SKILL.md` → installed at `.agents/skills/motion-design/SKILL.md`.

## 2. Purpose & Design
A code-only motion design pipeline using **pure HTML + Playwright + FFmpeg + Python** (no After Effects, no Remotion license). Every frame is rendered deterministically from a `window.seek(t)` pure function, blended for subframe motion blur, cut to a `BEATMAP.md` music beat grid, and paired with peak-aligned synthesized/Mixkit SFX mixed to `-14 LUFS / TP -1.3`.

## 3. Capabilities & Practical Use Cases
- Deterministic `window.seek(t)` HTML/CSS/Canvas/WebGL frame renderer (`render.py` with `deviceScaleFactor=2` for 4K, parallel frame rendering, contact-sheet `probe` mode).
- Beat-mapped pacing (`scripts/analyze_song.py`, `BEATMAP.md`) and synthesized audio + SFX mixing (`scripts/audio_template.py`, `scripts/mixkit_sfx_search.py`).
- Reference video remake workflow (`scripts/remake/remake_analyze.py`, `remake_stub.py`, `remake_sync.py`, `remake_render.py`, `remake_qa.py`).
- Read-only motion critic & design critic QA pattern and `svgl_logos.py` icon/logo fetcher.

## 4. Limitations (What It Cannot Do)
- Does **not** integrate with Remotion React `<Composition>` or Remotion Studio.
- Cannot render realistic 3D character/creature animation like Blender/Eevee unless hand-coded in Three.js inside the HTML stage.
- Not designed for Telugu ASR alignment out of the box (focuses on product promos/launch films).

## 5. Strengths & Weaknesses
- **Strengths:** Extremely high motion-craft rigor (closed-form springs, log-space camera zoom interpolation, zero frozen frames, mandatory 4-still contact-sheet inspection before full render, LUFS-normalized audio).
- **Weaknesses:** Requires Python `playwright`, `imageio-ffmpeg`, `numpy`, `pillow`, plus `ffmpeg` on PATH — `playwright` and `ffmpeg` are currently **missing** in our environment.

## 6. Dependencies & Requirements
- Python packages: `playwright`, `imageio-ffmpeg`, `numpy`, `pillow` (`playwright`, `imageio-ffmpeg` missing locally).
- System tools: Chromium (via Playwright) and `ffmpeg` on PATH (missing locally).

## 7. How to Invoke / Use Correctly
- Trigger via `.agents/skills/motion-design/SKILL.md` for standalone HTML motion-design promos, or adopt its `BEATMAP.md`, log-space camera zoom, and 4-still probe QA workflow.

## 8. Compatibility with Antigravity & Remotion Workflow
- **Antigravity:** Auto-discovered at `.agents/skills/motion-design/SKILL.md`.
- **Remotion:** **Alternative/Competing renderer** (HTML+Playwright vs. Remotion). Its spring physics, camera math, and QA probe concepts can be ported into Remotion, or run standalone.

## 9. Overlaps & Conflicts
- Conflicts with `hyperframes`, `remotion-create`, and `explainer-high-energy` over which rendering runtime owns video generation.
- `SKILL.md` also contains project-specific rules for Howseen ("no Howseen name/logo in AI-generated images", Howseen CMS list) that do not apply to Burra Pariksha.

## 10. How It Could Improve Our Pipeline
- Adopt its **mandatory contact-sheet probe (`4 stills`) before full render**, **zero frozen frames rule**, **log-space camera zoom**, and **`-14 LUFS` audio/SFX mixing**.

## 11. When to Use
- Building high-energy motion-graphic explainers or remaking motion-graphic references via `window.seek(t)` once Playwright + FFmpeg are installed.

## 12. When NOT to Use
- When producing Remotion React compositions, editing talking-head footage, or generating photorealistic 3D Blender character scenes.
