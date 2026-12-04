# CHECKPOINT 4 — Checkpoint 3 Fixes & Dual 8s Previews Ready for Review

All **7 Checkpoint 3 review items** have been implemented and verified across two new 8-second previews (`preview_serial_8s.mp4` and `preview_finale_8s.mp4`), without starting the full 2235-frame render yet.

## Summary of Fixes Implemented
1. **G11 Literal Object Counting (`project/scripts/check_counts.py`):** Added `expected_count` per shot in `project/storyboard.json` and verified programmatically against the TSX scene graphs (`World01HighwayAmbush.tsx`, `World02BrainBunker.tsx`, `World03HumanLife.tsx`): `COUNTS PASS (shots=28, w1_birds=3/8, w2_crates=4/5/6, w2_crowd=32, w3_crowd=32)`.
2. **Desaturated Earthy Civilians & No Dancing (`AnimatedGlbActor.tsx`, `CivilianCrowd.tsx`):** Removed `Michelle.glb` completely; replaced with `Xbot.glb` (`MIT`, clips `idle` / `walk` / `run`) + `CesiumMan.glb` (`CC-BY-4.0`) tinted exclusively in muted earthy tones (`#4A3B31`, `#3D4249`, `#364454`, `#4F483E`, `#3B453F`, `#4D3D38`) and driven by `crowd_state` per shot.
3. **32-Civilian Crowd & Large Lantern (`World02BrainBunker.tsx`, `World03HumanLife.tsx`):** Upgraded crowd to `32` instanced civilians in an outer cleared perimeter (`innerClearRadius` `2.35–2.45m`, zero crate/table intersections) inside the `5.5x` brass lantern light.
4. **4 Mind Archive Camera Types in 6s + Gate G6b (`project/storyboard.json`, `check_storyboard.py`):** Shots 8–11 cycle 4 distinct camera types across `18.17..24.70s` (`low_angle`, `top_down`, `tracking_cu`, `wide_push_in`), and `check_storyboard.py` enforces `>= 25 deg` angle change or `>= 30%` focal-length change between every consecutive shot (`G4 + G6b PASS`).
5. **Shot 1 & 8-Owl Framing (`World01HighwayAmbush.tsx`):** Removed the clipped Shot 1 traveler and tightened the 8-owl spacing (`[-1.54..1.54]`, `scale=0.33`).
6. **Two New 8s Previews + Full G6–G11 Audit:**
   - `project/output/preview_serial_8s.mp4` (`30–38s`, frames `900–1139`):
     - `G6 Motion`: **PASS** (`7.887`, `11.906`, `17.895`)
     - `G7 Pacing/Crowd`: **PASS** (`avg_len=2.66s`, `crowd=57.1%`)
     - `G8 Look`: **PASS** (`Laplacian=120.5..187.4`, `vignette=+10.2..+49.5`)
     - `G9 RapidOCR`: **PASS** (beats `22–26` matched, `#FF7A00` present, `0` Telugu glyphs)
     - `G10 Audio`: **PASS** (`rms=0.1146`, `peak=-4.59 dBFS`, `sfx=[(2.75, 0.0541), (5.62, 0.0228)]`)
     - `G11 Visual Alignment`: **PASS** (Shots `13–15` verified in `project/qa_report.md`)
   - `project/output/preview_finale_8s.mp4` (`66.5–74.5s`, frames `1995–2234`):
     - `G6 Motion`: **PASS** (`11.524`, `21.356`, `17.460`, `27.407`)
     - `G7 Pacing/Crowd`: **PASS** (`avg_len=2.66s`, `crowd=57.1%`)
     - `G8 Look`: **PASS** (`Laplacian=146.6..259.3`, `vignette=+139.0..+191.7`)
     - `G9 RapidOCR`: **PASS** (beats `48–52` matched, `#FF7A00` present, `0` Telugu glyphs)
     - `G10 Audio`: **PASS** (`rms=0.0947`, `peak=-4.76 dBFS`, `sfx=[(1.12, 0.0317), (3.65, 0.0417), (5.85, 0.1447)]`)
     - `G11 Visual Alignment`: **PASS** (Shots `25–28` verified in `project/qa_report.md`)
7. **Attribution (`project/output/CREDITS.txt`):** Created with full CC-BY-4.0 (`CesiumMan.glb`), MIT (`Xbot.glb`), and CC0-1.0 asset credits.

**Awaiting User Approval:** Reply **"Proceed to Stage 8"** (or share feedback) to run the full 2235-frame render (`project/output/final_video.mp4`) and final full-video G6–G11 QA.
