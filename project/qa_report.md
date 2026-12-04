# Automated & Manual QA Report (Checkpoint 3 Previews)

**Audited Previews:**
- Hook Preview (`0–10s`, Shots 1–4): `project/output/preview_10s.mp4`
- Mind Archive Crowd Preview (`18–24s`, Shots 7–8): `project/output/preview_archive_6s.mp4`

## Automated Gate Summary (G6–G10)
| Gate | Scope | Result | Measured Evidence |
|---|---|---|---|
| **G6 Motion** | Shots 1–4, 7–8 (`0.5s` MAD) | **PASS** | Shot 1: `7.077`, Shot 2: `9.621`, Shot 3: `9.145`, Shot 4: `23.621`, Shot 7: `15.958`, Shot 8: `10.655` (zero static shots) |
| **G7 Pacing / Crowd** | Storyboard vs `reference_metrics.json` | **PASS** | `avg_len=2.87s` vs `2.99s` (`-4.0%`), `crowd=50.0%` [13/26] vs `45.8%` (`+9.2%`), within `±25%` |
| **G8 Look** | 1 frame per shot (texture var, gradient, vignette) | **PASS** | `0%` fail (`Laplacian var = 113.8..232.7`, vignette center-corner contrast `+12.3..+67.3`) |
| **G9 Subtitles (`rapidocr-onnxruntime`)** | All 10 beats in `0–10s` & `18–24s` | **PASS** | 10/10 beats matched Tenglish `words_tenglish.json`, `0` Telugu glyphs, `#FF7A00` orange pixels (`1325..5960 px`), safe-zone compliant |
| **G10 Audio** | Loudness & SFX RMS jumps | **PASS** | Hook `rms=0.1117, peak=-3.64 dBFS`, SFX RMS (`0.1437`, `0.0413`, `0.0614`); Archive `rms=0.1188, peak=-4.54 dBFS`, SFX RMS (`0.0660`, `0.0769`) |

## Gate G11 — Manual Visual-to-Narrator Alignment Review
| Shot | Frame Image | Narrator Line (Tenglish) | Match? | One-Line Reason |
|---|---|---|---|---|
| **1** | ![Shot 1](qa_frames/shot_01.png) | *"Highway meedha velthunnappudu power lines choodandi."* | **YES** | Shows wet `asphalt_04` highway with lane markings, concrete barriers, approaching car headlights, power poles, and mounted overhead lamp with empty wires. |
| **2** | ![Shot 2](qa_frames/shot_02.png) | *"Akkada moodu pakshulu unte kshanamlo cheppesthaam."* | **YES** | Frames exactly 3 perched barn owls evenly spaced on the upper wire inside a soft golden shaft, readable in one glance. |
| **3** | ![Shot 3](qa_frames/shot_03.png) | *"Kaanii adhe line meedha enimidhi pakshulu unte emavuthundhi?"* | **YES** | Shows all 8 perched barn owls cleanly separated along one horizontal wire with zero overlap over the night highway. |
| **4** | ![Shot 4](qa_frames/shot_04.png) | *"Vaatini lekkapettadaaniki manam aagi choodaalsi vasthundhi."* | **YES** | Soft narrow torch beam illuminates the perched birds one by one from left to right as the camera pans. |
| **7** | ![Shot 7](qa_frames/shot_07.png) | *"Dheeni venuka mana medhadu chese oka magic undhi."* | **YES** | Enters the brick/cobblestone Mind Archive chamber lit by an overhead golden lantern surrounded by 24+ varied instanced civilians and cargo crates. |
| **8** | ![Shot 8](qa_frames/shot_08.png) | *"Naalugu varaku vasthuvulu unnappudu oke choopulo gurthisthaam."* | **YES** | Overhead brass lantern casts a wide warm beam lighting the crate group at once while the civilian crowd moves calmly around it. |
