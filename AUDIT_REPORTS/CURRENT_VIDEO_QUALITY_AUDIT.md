# Part 5 — Existing Output & Quality Audit (`CURRENT_VIDEO_QUALITY_AUDIT.md`)

This audit compares our current rendered output [TOP001_QA_SUB001_PERC_SUBIT_BSC_WE02.mp4](file:///c:/Users/jithendra/OneDrive/Desktop/burra%20pariksha%20video%20editing%20folder/output/video/TOP001_QA_SUB001_PERC_SUBIT_BSC_WE02.mp4) against the provided Rank 1 reference [rank1 animation reference video.mp4](file:///c:/Users/jithendra/OneDrive/Desktop/burra%20pariksha%20video%20editing%20folder/input/reference%20videos/rank1%20animation%20reference%20video.mp4) using `ffprobe` telemetry, visual inspection of extracted keyframes, and source code review (`render/subitizing-video/src/Composition.tsx`).

## 1. Technical Telemetry Comparison (`ffprobe`)

| Metric | Rank 1 Reference (`rank1 animation reference video.mp4`) | Current Output (`TOP001_QA_SUB001_PERC_SUBIT_BSC_WE02.mp4`) | Input Audio (`AUD_PROD_...mp3`) |
|---|---|---|---|
| **Resolution / Aspect** | `720×1280` (`9:16`) | `1080×1920` (`9:16`) | — |
| **Frame Rate** | `30 fps` (`3502` frames) | `30 fps` (`2220` frames) | — |
| **Duration** | `116.84s` (video `116.73s`) | **`74.005s`** (`74.000s` video) | **`74.544s`** (**0.544s clipped!**) |
| **File Size** | `31,791,129` bytes (`31.8 MB`) | `5,508,770` bytes (`5.5 MB`) | `1,789,677` bytes (`1.79 MB`) |
| **Video Bitrate** | **`2,105.4 kbps`** (high visual detail) | **`268.9 kbps`** (nearly 8× lower — mostly flat dark background) | — |
| **Color / Format** | `yuv420p`, `bt709` | `yuvj420p`, `bt470bg` (JPEG intermediate frames) | — |
| **Audio Stream** | AAC Stereo `48 kHz`, `66.8 kbps` | AAC Stereo `48 kHz`, `317.4 kbps` | MP3 Mono `48 kHz`, `192 kbps` |

## 2. Side-by-Side Visual & Production Comparison (From Extracted Keyframes)

### A. Visual Quality & Environments
- **Rank 1 Reference (`t_5`, `t_15`, `t_30`, `t_45`, `t_60`, `t_75`, `t_90`, `t_105`):**
  - Full 3D CGI environments (agricultural rice fields, earthen bunds, stone pit walls, sky horizon haze, crowd plazas).
  - Rich surface materials (soil displacement/textures, fur/whisker detail on rats, checkered lungi cloth on farmer, grass blades, rock normal detail).
- **Current Output (`t_5`, `t_18`, `t_34`, `t_46`, `t_58`, `t_68`):**
  - Flat 2D dark-mode SaaS/developer aesthetic (`#090A10` radial gradient + `60px` CSS grid lines).
  - Uses primitive SVG `<ellipse>`/`<circle>`/`<polygon>` birds, solid CSS circles, rounded-rect borders, and **raw OS Unicode emojis** (`🥚🥚🥚`, `🔑🔑🔑🔑🔑🔑` in Scene 4).

### B. Scene Design & Visual Storytelling
- **Rank 1 Reference:** Every narrative beat has a **literal, dramatized 3D scene** (rats swarming a field, attacking a pig, farmer in lungi pulling a rope, overhead crowd encirclement). Zero UI chrome (`@Figureitout-w5x` subtle watermark only).
- **Current Output:** Uses generic slide-deck templates (`BRAIN MODE 01`, `BRAIN MODE 02`, comparison cards, `≤ 4 → FAST / ≥ 5 → COUNT` bullet typography) plus **distracting developer HUD chrome** (`● BURRA PARIKSHA // బుర్ర పరీక్ష`, `01 / HOOK`, `REC 05.0s / 74.0s`) borrowed loosely from `explainer-high-energy/SKILL.md`. Worse, Scene 4 shows only `3` eggs and `6` keys (not the `7` eggs or plate/tray mentioned in lines 18–21 of the script), and Scene 6 shows 5 plain rotated squares instead of real everyday objects.

### C. Cinematography & Camera Movement
- **Rank 1 Reference:** Cinematic camera variety across cuts — macro close-ups (`t_5`), dramatic 3/4 angles (`t_15`, `t_60`), top-down bird's-eye shots (`t_45`, `t_90`), and low-angle grass-level tracking shots (`t_75`).
- **Current Output:** **Completely static locked camera** (`scale` only on text containers; zero camera pan, dolly, orbit, tilt, or rack focus across all 74 seconds).

### D. Animation, Transitions & Motion
- **Rank 1 Reference:** Continuous character/creature/crowd motion with depth and momentum.
- **Current Output:**
  - **Hard cuts between all 6 scenes** (`frame < 480`, `frame >= 480 && frame < 960`, etc.).
  - After initial ~0.5s `spring()` entrance, Scenes 2, 4, 5, and 6 sit **almost completely frozen** for 8–15 seconds at a time (violating `claude-motion-design` and `OpenMontage/slideshow_risk.py` anti-slideshow rules!).

### E. Lighting, Depth & 3D
- **Rank 1 Reference:** Directional sunlight, crisp ground contact shadows, atmospheric distance fog, and realistic **shallow depth of field** (foreground grass stalks blurred in bokeh at `t_5` and `t_75`).
- **Current Output:** Purely flat 2D CSS (`boxShadow` glow on 4 circles in Scene 2 only); zero 3D perspective, zero scene lighting, zero shadows, zero bokeh.

### F. Audio & Caption Synchronization Issues
1. **0.544s Audio Clipping Bug:** Input MP3 is `74.544s` (`~2237` frames at 30fps), whereas `Root.tsx` hardcodes `durationInFrames={2220}` (`74.0s`), cutting off the end of the final sentence (`...బుర్ర పరీక్ష ని ఫాలో అవ్వండి`).
2. **No Speech-to-Text Alignment:** Scene switches at `16s`, `32s`, `44s`, `56s`, `65s` are rough guesses — visuals are not locked to exact spoken timestamps (e.g., when the narrator says "3 birds" vs "8 birds" or "3 eggs" vs "7 eggs").
3. **Caption Style Mismatch:**
   - `rank1` uses **short 2–4 word center-lower captions** (~78% height) with **orange active-word highlighting** and soft drop shadow (minimal screen footprint, easy to read while watching the 3D scene).
   - Current output puts a **large dark rectangular card** at the bottom with static 15-second bilingual summaries (`హైవే పవర్ లైన్స్: 3 పక్షులు vs 8 పక్షులు`) that don't reflect the actual sentence being spoken word-by-word.
4. **Dry Audio Mix:** Voiceover only — no subtle background music, no transition whooshes, no counting blips, no impact hits.

## 3. Root Technical Limitations in `Composition.tsx`
- Monolithic single-file architecture (`393` lines in one `Composition.tsx`) instead of modular scene components.
- Hardcoded `durationInFrames={2220}` instead of `calculateMetadata` + `getAudioDurationInSeconds`.
- Zero 3D libraries (`three`, `@remotion/three`), zero transition packages (`@remotion/transitions`), zero caption packages (`@remotion/captions`), and zero motion-blur/camera rigs installed in `render/subitizing-video/package.json`.
