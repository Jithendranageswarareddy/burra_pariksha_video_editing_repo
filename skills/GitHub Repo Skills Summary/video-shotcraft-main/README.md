# Video Shotcraft (`video-shotcraft-main`)

## 1. Repository Identity
- **Archive:** `skills/video-shotcraft-main.zip`
- **Original GitHub Repository:** `https://github.com/Vincentwei1021/video-shotcraft` (`https://vincentwei1021.github.io/video-shotcraft/`, Apache 2.0)
- **SKILL.md Installed:** Root `SKILL.md` → copied in full into `.agents/skills/video-shotcraft/`.

## 2. Purpose & Design
A **Remotion-native** cinematic product-video skill library containing **124 tuned motion recipe "shot cards"** (`references/shots/` across camera, data, effects, interaction, opening, outro, rhythm, transition, typography, ui-entrance), the *Ink Press* Remotion template (`template/`), Remotion motion helpers (`assets/lib/helpers/motion.ts`, `rand.ts`, `shake.ts`), Freesound SFX sourcing (`assets/scripts/sfx-source.py`), and a 6-stage production workflow (`references/pipeline.md`).

## 3. Capabilities & Practical Use Cases
- **124 Shot Cards:** Pre-tuned Remotion camera moves (`space-camera-moves`, `graze-face-tour`), typography reveals, UI entrances, transitions, and data visuals.
- **Audio & Beat Sync:** `references/sound-design.md`, `references/music-beat-sync.md`, `references/sfx-sourcing.py` (Freesound search + audio analysis).
- **Contact-Sheet & Aesthetic QA:** `references/final-review.md`, `references/aesthetic-rules.md`, `shot-polish/sheet.py`.

## 4. Limitations (What It Cannot Do)
- Focused on **software/product promos & UI showcases** (frontend capture + Ink Press), NOT 3D narrative characters or Telugu Whisper captioning.
- Installing the root directory into `.agents/skills/video-shotcraft/` copied the entire repository (including `demos/`, `gallery/`, `workbench/`).

## 5. Strengths & Weaknesses
- **Strengths:** Directly built on **Remotion**! Its 124 shot recipes, `motion.ts`/`shake.ts` helpers, beat-sync docs, and SFX design rules integrate seamlessly with our Remotion workspace.
- **Weaknesses:** Primarily bilingual EN/ZH docs; Freesound API script requires a Freesound API key for automated downloads.

## 6. Dependencies & Requirements
- Remotion (`template/package.json`), Node.js, Python (`sfx-source.py`, `sheet.py`), `ffmpeg` (for audio/sheet ops).

## 7. How to Invoke / Use Correctly
- Use `.agents/skills/video-shotcraft/SKILL.md` for Remotion shot recipes (`references/shots/`), camera shake/motion helpers (`assets/lib/helpers/`), and sound-design/beat-sync rules (`references/sound-design.md`).

## 8. Compatibility with Antigravity & Remotion Workflow
- **Antigravity:** Auto-discovered at `.agents/skills/video-shotcraft/SKILL.md`.
- **Remotion:** **100% native Remotion** architecture.

## 9. Overlaps & Conflicts
- Overlaps with `claude-motion-design-main`, `hyperframes-main`, and `remotion-main` for promo choreography, and with `motion-graphics-main` (`sound-effects`) for SFX sourcing.

## 10. How It Could Improve Our Pipeline
- Immediately upgrades Remotion compositions with proven camera-move recipes, micro-shake (`shake.ts`), beat-locked transitions, and aesthetic review gates (`references/aesthetic-rules.md`).

## 11. When to Use
- Designing Remotion camera choreography, kinetic typography shots, transitions, and SFX layering.

## 12. When NOT to Use
- 3D character rigging/terrain (`rank1` world scenes) or raw talking-head cutdowns.
