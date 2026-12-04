# CHECKPOINT 2 — Stage 7 Preview & Gate Report (Awaiting User Approval)

**Preview Video:** `project/output/preview_10s.mp4` (`0–10s`, `300` frames, `1080x1920`, `30fps`, `8.9 MB`)  
**Chosen Stack (`project/stack.md`):** **Stack B — Three.js + Remotion (`@remotion/three`, `--gl=angle`, `--concurrency=2`)**  
- `Blender 5.3.0 BLENDER_EEVEE` measured **`38.177 s/frame`** (~`23.7 hours` for 2235 frames on `7.75 GB` RAM / `Intel Iris Xe`)
- `Three.js + Remotion` measured **`1.171 s/frame`** warm (~32× faster)

## Automated Gate Results (on `preview_10s.mp4` & Storyboard)
- **G1 Reference Analysis:** **PASS** (`59` 2s-rows, `reference_metrics.json`)
- **G2 Forced Alignment (`torchaudio.pipelines.MMS_FA`):** **PASS** (`153` Tenglish words, `51` beats, `0` Telugu Unicode chars, all words inside detected speech, 10-word acoustic spot check max drift **`0.039 s <= 0.15 s`**)
- **G4 Storyboard:** **PASS** (`26` shots, avg length `2.87 s`, `50.0%` [13/26] crowd shots across Mind Archive and real-life finale, `17` light shafts, zero consecutive duplicate `camera.type`)
- **G5 Assets & Manifest:** **PASS** (`17` real CC0/MIT/CC-BY-4.0 assets in `project/manifest.json`: `CesiumMan.glb`, `Michelle.glb`, `Stork.glb`, `Building1_Large.glb`, 6 Poly Haven glTF props, 2 HDRIs, 5 PBR texture sets)
- **G6 Motion (Preview Shots 1–4):** **PASS** — MAD (`0.5s` apart): Shot 1 `11.171`, Shot 2 `13.713`, Shot 3 `14.431`, Shot 4 `27.561` (zero static shots)
- **G7 Pacing & Crowd:** **PASS** — `avg_len=2.87 s` vs ref `2.99 s` (`-4.0%`), `crowd=50.0%` vs ref `45.8%` (`+9.2%`), both within `±25%`
- **G8 Look (Preview Shots 1–4):** **PASS** — 0% fail (`Laplacian variance = 163.5..228.6`, center-to-corner vignette contrast `+25.4..+92.7`)
- **G9 Subtitles OCR (`tesseract eng`):** **BLOCKED** — `tesseract.exe` (`UB-Mannheim.TesseractOCR`) could not be installed silently without an interactive Windows UAC elevation prompt; per `AGENTS.md`, no weaker OCR substitute was marked PASS. Visual inspection confirms crisp white bold bottom-center Tenglish subtitles (`#FF7A00` key word) inside the safe zone.
- **G10 Audio:** **PASS** — Preview `rms=0.1118`, `peak=-3.64 dBFS <= -0.5`, BGM ducked `-18 dB` (`0.125`), SFX RMS verified at `0.13s` (`0.1336`), `3.0s` (`0.0413`), and `5.67s` (`0.0614`, fixed via `startFrom={36}` on `impact.ogg`).

## Next Action Required
Please review `project/output/preview_10s.mp4` and confirm:
1. Approve **Stage 8 Full Render (`project/output/final_video.mp4`, 2235 frames)**, and
2. Either install `Tesseract-OCR` (`winget install UB-Mannheim.TesseractOCR`) so **G9 OCR** can run natively in Stage 9, or let me know if you want to proceed to Stage 8 first.
