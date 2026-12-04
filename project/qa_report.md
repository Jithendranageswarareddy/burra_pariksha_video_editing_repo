# Automated & Manual QA Report (Checkpoint 4 Previews)

**Audited Previews:**
- Hook Preview (`0–10s`, Shots 1–4): `project/output/preview_10s.mp4`
- Mind Archive Crowd Preview (`18–24s`, Shots 7–8): `project/output/preview_archive_6s.mp4`
- Serial-Counting Failure Preview (`30–38s`, Shots 13–15): `project/output/preview_serial_8s.mp4`
- Real-Life Finale Preview (`66.5–74.5s`, Shots 25–28): `project/output/preview_finale_8s.mp4`

## Automated Gate Summary (G2, G4, G5, G6, G6b, G7–G10, Scene-Graph Counts)
| Gate | Scope | Result | Measured Evidence |
|---|---|---|---|
| **G2 Subtitles & Forced Alignment** | Full script (`153` words, `52` beats) | **PASS** | `method=MMS_FA`, `all_in_speech=True`, `gaps_verified=24`, `spot_check_max_drift=0.039s`, `0` Telugu Unicode chars |
| **G4 Storyboard + G6b Camera Variety** | All `28` shots (`74.544s`) | **PASS** | `shots=28`, `avg_len=2.66s`, `crowd_30plus=57.1% [16/28]`, `light_shafts=19`, consecutive shots differ `>=25 deg` or `>=30%` focal length (`G6b PASS`) |
| **G5 Assets** | `project/manifest.json` & `storyboard.json` | **PASS** | `verified=17` unique storyboard asset paths on disk, `manifest_total=18` |
| **Scene-Graph Object Counts** | `project/scripts/check_counts.py` | **PASS** | `shots=28`, `w1_birds=3/8`, `w2_crates=4/5/6`, `w2_crowd=32`, `w3_crowd=32` |
| **G6 Motion (`0.5s` MAD)** | Shots `1–4, 7–8, 13–15, 25–28` | **PASS** | Hook: `7.077, 9.621, 9.145, 23.621`; Archive: `15.958, 10.298`; Serial: `7.887, 11.906, 17.895`; Finale: `11.524, 21.356, 17.460, 27.407` |
| **G7 Pacing / Crowd** | Storyboard vs `reference_metrics.json` | **PASS** | `avg_len=2.66s` vs `2.99s` (`-11.0%`), `crowd=57.1%` [16/28] vs `45.8%` (`+24.7%`), within `±25%` |
| **G8 Look** | 1 frame per shot (Laplacian var, vignette) | **PASS** | `0%` fail; Serial: `134.0/16.8`, `120.5/10.2`, `187.4/49.5`; Finale: `146.6/139.0`, `213.6/180.6`, `161.9/142.3`, `259.3/191.7` |
| **G9 Subtitles (`rapidocr-onnxruntime`)** | Beats `1–7, 14–16, 22–26, 48–52` | **PASS** | 100% matched `words_tenglish.json`, `0` Telugu glyphs, `#FF7A00` orange pixels (`1325..5960 px`), safe-zone compliant |
| **G10 Audio** | Loudness & SFX RMS jumps | **PASS** | Serial: `rms=0.1146, peak=-4.59 dBFS, sfx=[(2.75, 0.0541), (5.62, 0.0228)]`; Finale: `rms=0.0947, peak=-4.76 dBFS, sfx=[(1.12, 0.0317), (3.65, 0.0417), (5.85, 0.1447)]` |

## Gate G11 — Manual Visual-to-Narrator Alignment Review
| Shot / Frame | Frame Image | Narrator Line (Tenglish) | Match? | One-Line Reason |
|---|---|---|---|---|
| **3 (f200)** | ![Shot 3 Closer 8 Owls](qa_frames/c4_f_200.png) | *"Kaanii adhe line meedha enimidhi pakshulu..."* | **YES** | Closer framing clearly displays all 8 perched owls in one horizontal line over the `asphalt_04` highway with zero clipped traveler. |
| **8 (f700)** | ![Shot 8 Mind Archive 4 Crates](qa_frames/c4_f_700.png) | *"Naalugu varaku vasthuvulu unnappudu oke choopulo gurthisthaam."* | **YES** | Large `5.5x` brass lantern casts a warm shaft over 4 neat crates while 32 desaturated earthy civilians stand calmly around the perimeter. |
| **13** | ![Shot 13](qa_frames/shot_13.png) | *"Kaanii vasthuvulu naalugu dhaati aidhuku cherinappudu?"* | **YES** | Shows 5th crate slammed into the center (total 5 crates) under red overload alarm as the 32 earthy civilians switch to running/walking. |
| **14** | ![Shot 14](qa_frames/shot_14.png) | *"Mana brain serial counting modeloki maaruthundhi."* | **YES** | Hanging industrial lamp sweeps left-to-right over 6 crates (`expected_count=6`) while civilians move around the perimeter. |
| **15** | ![Shot 15](qa_frames/shot_15.png) | *"Appudu okko vasthuvunu vethakaalsi vasthundhi..."* | **YES** | Narrow amber spotlight scans one crate at a time along the 6-crate line, visualizing serial search friction. |
| **25** | ![Shot 25](qa_frames/shot_25.png) | *"Comment sectionlo mee samaadhaanam raayandi."* | **YES** | All 5 brass lanterns sit squarely on the oak table in front of 32 earthy civilians and the radiant `z=-6.8` exit doorway. |
| **26** | ![Shot 26](qa_frames/shot_26.png) | *"Ilaanti interesting vishayaala kosam..."* | **YES** | Low-angle push-in past the 5 glowing lanterns and walking civilians toward the sunlit doorway (`#FF7A00` caption highlight). |
| **27** | ![Shot 27](qa_frames/shot_27.png) | *"...Burra Pariksha ni..."* | **YES** | Elevated angle frames the 5 tabletop lanterns, 32-person courtyard crowd, and `BURRA PARIKSHA` title in the sunlit exit. |
| **28** | ![Shot 28](qa_frames/shot_28.png) | *"...follow avvandi."* | **YES** | Wide courtyard finale reveals the Quaternius buildings, sunlit doorway, 32 civilians, and clean `BURRA PARIKSHA` follow CTA. |
