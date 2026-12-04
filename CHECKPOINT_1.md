# CHECKPOINT 1 — Stages 1–3 Complete (Awaiting User Approval)

**Pipeline Spec:** `AGENTS.md` (v2 permanent rules installed in repo root)  
**Input Config:** `project/input/video.json`

## Gate Results So Far
- **Gate G1 (`project/scripts/check_g1.py`):** **PASS**
  - Extracted 59 frames at `1 frame / 2s` from `input/reference videos/rank1 animation reference video.mp4` (`116.733s`, `720x1280`, `30fps`).
  - Documented all 59 rows (`00s..116s`) with all 6 fields (`time`, `shot type`, `camera move`, `subject`, `light`, `subtitle`) in `project/reference_analysis.md`.
  - Recorded reference targets in `project/reference_metrics.json`: avg shot length `2.99s`, crowd (20+ chars) `45.8%`, visible light shaft `27.1%`, optical flow `35.13 px/s` (`~1.15 m/s` target).
- **Gate G2 (`project/scripts/check_subs.py`):** **PASS**
  - Note on ASR: `faster-whisper large-v3` download stalled at `1.0 GB` incomplete under unauthenticated HuggingFace rate-limiting, so locally cached `faster-whisper small` (`int8`) was tested first (which produced Sinhala/hallucinated tokens on noisy segments). Therefore, word timings were anchored strictly to the real speech segments / RMS energy pauses in `voiceover_16k.wav` paired with the ground-truth script (`TOP001_QA_SUB001_PERC_SUBIT_BSC_WE02.md`) and written to `project/words_te.json`.
  - Transliterated all 153 words 1:1 into `rank1`-style **Tenglish** in `project/words_tenglish.json` (51 beats of 2–4 words, 1 `key_word` per beat).
  - Verified **0 Telugu Unicode characters (`U+0C00–U+0C7F`)** and **all 24 pauses > 0.4s** match measured audio silence (`RMS < 0.02`).

## Stage 3 Proposal (`project/metaphor.md` — 18 lines)
- **Central Metaphor:** **The Mind Archive — Golden Lantern vs. Running Worker Crowd**
  1. **0–18s:** Dusk highway ambush — lone traveler sees 3 `Stork.glb` birds effortlessly inside warm streetlamp glow; 8 crowded dark birds trigger a frantic flashlight sweep.
  2. **18–41s (Core Mental Process):** Underground brick-and-concrete Mind Archive with **25+ instanced `Soldier.glb` workers**. For `<=4` `old_military_crate`s, one golden `brass_diya_lantern` lights them all at once (**Parallel Processing**) while the crowd stands calm. When a 5th crate slams down, the wide light fails and **25+ workers run/walk frantically** with narrow beams counting 6+ crates one by one (**Serial Counting**).
  3. **41–74.5s (Real Human Life):** Real human room/street payoff (`wooden_table_02`, `brick_wall_005`, `Building1_Large.glb`, `aarfontein_dusk` sunlit exit) culminating in the 5-object visual test.

Please confirm approval of `project/metaphor.md` and the asset list to proceed to **Stage 4 (Storyboard & Gate G4)** and **Stage 5 (Real GLB/HDRI/PBR Asset Download & Gate G5)**.
