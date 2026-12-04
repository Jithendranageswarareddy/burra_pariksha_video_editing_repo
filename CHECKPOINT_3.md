# CHECKPOINT 3 — Revised Hook & Mind Archive Previews (Awaiting User Approval)

**Preview 1 (Hook 0–10s):** `project/output/preview_10s.mp4`  
**Preview 2 (Mind Archive Crowd 18–24s):** `project/output/preview_archive_6s.mp4`  
**QA Report (G6–G11 + Frames):** `project/qa_report.md`

## All Checkpoint 2 Fixes Verified
1. **Perched Birds (Zero Flying Loop / Zero Overlap):** Replaced flying `Stork.glb` with CC0 perched `barn_owl.glb` (`clipBelowY` removing display stands), evenly spaced (`3` on upper wire, `8` on lower wire), zero mesh intersections with each other or the lamp.
2. **Visible Highway & Poles:** Built visible `asphalt_04` PBR road with white dashed lane markings, road edge stripes, concrete barriers, 2 wooden power poles with crossarms carrying the wires, and the industrial streetlamp mounted on a physical pole (visible right from Shot 1).
3. **Soft Volumetric Shafts:** Replaced faceted cone cylinders with 2D Gaussian radial + vertical soft-falloff crossed additive planes (`VolumetricBeam`).
4. **One-Glance Counting Clarity:** Shot 1 shows the highway & empty wires; Shot 2 frames only the **3** perched birds (`moodu pakshulu`); Shot 3 frames all **8** perched birds cleanly on one wire (`enimidhi pakshulu`).
5. **Strict 2–4 Word Beats:** Split `"enimidhi pakshulu unte emavuthundhi?"` into `"enimidhi pakshulu"` + `"unte emavuthundhi?"` and re-ran `MMS_FA` forced alignment + `check_subs.py` (`52` beats, **G2 PASS**).
6. **G9 OCR via `rapidocr-onnxruntime`:** Updated `AGENTS.md` to `"any local OCR engine"` and ran `rapidocr-onnxruntime` on every beat across both previews (**10/10 PASS**).
7. **Gate G11 Added to `project/qa_report.md`:** Embedded `shot_01..04`, `shot_07..08` PNGs with explicit YES/NO narrator-match audit (**6/6 YES**).
8. **Audio Sync Fix:** Trimmed `whoosh.ogg` lead-in (`startFrom={24}`) alongside `impact.ogg` (`startFrom={36}`), passing **G10 Audio** on both previews.

## Next Action
Please review `project/output/preview_10s.mp4`, `project/output/preview_archive_6s.mp4`, and `project/qa_report.md`, and confirm if I may proceed to **Stage 8 (Full 2235-Frame Render -> `project/output/final_video.mp4`)** and **Stage 9 (Full G6–G11 QA)**.
