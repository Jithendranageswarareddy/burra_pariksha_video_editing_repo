# Motion Skills (`motion-skills-master`)

## 1. Repository Identity
- **Archive:** `skills/motion-skills-master.zip`
- **Original GitHub Repository:** `https://github.com/iart-ai/motion-skills` (cited in `awesome-claude-video-skills-main` and `README.md`).
- **SKILL.md Count:** `0` (umbrella showcase + verification helper scripts; actual 56 skills live in 19 separate `iart-ai/*` GitHub packs linked in `README.md`).

## 2. Purpose & Design
Showcase and verification toolkit for `iart.ai`'s 19 motion-graphics skill packs (TikTok, YouTube, Reels, Explainers, Data Animation, Map Animation, 3D/WebGL, Manim, B-Roll, Talking Head). Ships `tools/verify/contact-sheet.sh`, `probe-mp4.sh`, `seek-shot.sh`, and `tools/showcase-to-gif.mjs`.

## 3. Capabilities & Practical Use Cases
- Verification shell scripts (`tools/verify/probe-mp4.sh`, `contact-sheet.sh`, `seek-shot.sh`) for checking rendered MP4 frame integrity, contact sheets, and stream metadata.
- Directory linking to 19 external specialized packs (`tiktok-video-skills`, `explainer-video-skills`, `webgl-animation-skills`, `manim-skills`, etc.).

## 4. Limitations (What It Cannot Do)
- **Zero `SKILL.md` files** in this archive; none of the 19 `iart-ai/*` packs are bundled inside `motion-skills-master.zip`.
- `tools/verify/*.sh` scripts require bash + `ffmpeg`/`ffprobe` on PATH.

## 5. Strengths & Weaknesses
- **Strengths:** Great "deliver-and-verify loop" concept (render → contact sheet → inspect → fix) and ready-made verification scripts.
- **Weaknesses:** Only a pointer/showcase repo without the underlying 56 skill packs included locally.

## 6. Dependencies & Requirements
- Bash, `ffmpeg`, `ffprobe`, Node.js (for `showcase-to-gif.mjs`).

## 7. How to Invoke / Use Correctly
- Use `tools/verify/` concepts (adapted to PowerShell + Remotion's `ffmpeg.exe` / `ffprobe.exe`) as QA gates after rendering.

## 8. Compatibility with Antigravity & Remotion Workflow
- **Antigravity:** Not auto-discovered (0 `SKILL.md` files).
- **Remotion:** Verification scripts (`probe-mp4`, contact sheets) work on any MP4 output from Remotion.

## 9. Overlaps & Conflicts
- Overlaps with `awesome-claude-video-skills-main` (catalog) and `claude-motion-design-main` / `ghost-editor-main` (contact-sheet QA).

## 10. How It Could Improve Our Pipeline
- Implement its **deliver-and-verify contact-sheet loop** on every rendered MP4 before presenting output to the user.

## 11. When to Use
- Designing QA verification scripts for rendered MP4s or browsing `iart-ai` external skill packs.

## 12. When NOT to Use
- Expecting it to act as a standalone auto-discovered skill in `.agents/skills/`.
