# Oil Motion (`oil-motion-main`)

## 1. Repository Identity
- **Archive:** `skills/oil-motion-main.zip`
- **Original GitHub Repository:** `https://github.com/oil-oil/oil-motion`
- **SKILL.md Installed:** Root `SKILL.md` → copied in full into `.agents/skills/oil-motion/`.

## 2. Purpose & Design
Agent-agnostic skill for turning AI-generated continuous video clips, green-screen videos, or sprite sheets into **interactive web animations** bound to scroll, mouse, drag, touch, or device orientation (`assets/interactive-motion.ts`, `chroma-video-renderer.ts`, `scripts/compile_scroll_video.py`, `chroma_key.py`, `loop_cleanup.py`).

## 3. Capabilities & Practical Use Cases
- Chroma-keying green-screen AI videos into alpha atlases / WebM/sprite assets (`scripts/chroma_key.py`, `composite_alpha_keyframe.py`).
- Optimizing motion budgets (`motion_budget.py`, `optimize_motion.py`) and compiling scroll-scrubbed web animations (`compile_scroll_video.py`).

## 4. Limitations (What It Cannot Do)
- Explicitly out of scope (per `README.en.md`): *"Standalone video editing and one-off illustrations are out of scope too."*
- Designed for **interactive frontend web pages**, not rendering narrative MP4 Shorts with audio/captions.

## 5. Strengths & Weaknesses
- **Strengths:** Strong production gates (`production_gate.py`), chroma-key/alpha-atlas tooling, and interactive web optimization.
- **Weaknesses:** Misaligned with MP4 video output workflows; requires Python deps (`scripts/requirements.txt`) + FFmpeg for media scripts.

## 6. Dependencies & Requirements
- Python (`scripts/requirements.txt`), TypeScript, FFmpeg, optional AI image/video API keys (`api-key-setup.md`).

## 7. How to Invoke / Use Correctly
- Trigger `.agents/skills/oil-motion/SKILL.md` only when building interactive scroll/drag web animations from video/sprite assets.

## 8. Compatibility with Antigravity & Remotion Workflow
- **Antigravity:** Auto-discovered at `.agents/skills/oil-motion/SKILL.md`.
- **Remotion:** Not built for Remotion MP4 rendering (could only help chroma-key an asset before importing into Remotion).

## 9. Overlaps & Conflicts
- Overlaps with `object-separation` (`motion-graphics-main`) for subject isolation and `threejs-*` / `gsap-*` for web motion.

## 10. How It Could Improve Our Pipeline
- Its chroma-key (`chroma_key.py`) and loop cleanup utilities could prep green-screen 3D character overlays for Remotion if ever needed.

## 11. When to Use
- Embedding continuous, scroll-scrubbed or pointer-scrubbed AI motion assets on a website.

## 12. When NOT to Use
- Standard 9:16 MP4 video editing, narration sync, or Remotion/Blender rendering.
