# Final Full-Video QA Report (`project/output/final_video.mp4`)

- **Container & Format:** `H.264` (`avc1`), `AAC` (`48 kHz` stereo), `1080x1920`, `30 fps`, `2235` frames
- **Duration:** `74.481s` vs voice-over `74.544s` (`diff = -0.063s`, within `±0.3s`)
- **Render Method:** 3 chunks (`0-25s` frames `0-749`, `25-50s` frames `750-1499`, `50-74.5s` frames `1500-2234`) concatenated with FFmpeg and muxed with synchronized `storyboard.json` SFX + sidechain-ducked BGM (`-18 dB`) + voice-over.
- **World03 Human-Only Verification:** Confirmed zero `Xbot.glb` robots in `World03HumanLife.tsx` (`humansOnly={true}` on `CivilianCrowd`, `CesiumMan.glb` only).

## Automated Gate Summary
| Gate | Scope | Result | Measured Evidence |
|---|---|---|---|
| **G1 Reference** | `reference_analysis.md` & `reference_metrics.json` | **PASS** | 59 rows (`avg_shot_length_sec=2.99`, `crowd=45.8%`, `light_shaft=27.1%`) |
| **G2 Subtitles & Alignment** | Full script (`153` words, `52` beats) | **PASS** | `method=MMS_FA`, `all_in_speech=True`, `gaps_verified=24`, `spot_check_max_drift=0.039s`, `0` Telugu glyphs |
| **G4 Storyboard + G6b Camera Variety** | All `28` shots (`check_storyboard.py`) | **PASS** | `shots=28`, `avg_len=2.66s`, `crowd_30plus=57.1% [16/28]`, `light_shafts=19`, consecutive shots `>=25 deg` or `>=30%` focal change |
| **G5 Assets** | `project/manifest.json` (`check_assets.py`) | **PASS** | `verified=17` unique storyboard asset paths on disk, `manifest_total=18` |
| **Scene-Graph Object Counts** | `project/scripts/check_counts.py` | **PASS** | `shots=28`, `w1_birds=3/8`, `w2_crates=4/5/6`, `w2_crowd=32`, `w3_crowd=32` |
| **G6 Motion (`0.5s` MAD)** | Full `final_video.mp4`, all `28` shots | **PASS** | All `28` shots `>= 0.8` MAD (zero static shots) |
| **G7 Pacing / Crowd** | Storyboard vs `reference_metrics.json` | **PASS** | `avg_len=2.66s` vs `2.99s` (`-11.0%`), `crowd=57.1%` vs `45.8%` (`+24.7%`), within `±25%` |
| **G8 Look** | Full `final_video.mp4`, 1 middle frame/shot | **PASS** | `fail_pct=0.0%` (`0` failed shots) |
| **G9 Subtitles (`rapidocr-onnxruntime`)** | Full `final_video.mp4`, all `52` beats | **PASS** | `passed=52/52`, `0` Telugu glyphs, `#FF7A00` key highlight present, safe-zone compliant |
| **G10 Audio** | Full `final_video.mp4`, all `25` SFX events | **PASS** | `rms=0.1121`, `peak_dBFS=-1.50`, `failed_sfx=[]` |
| **G12 Camera Frustum** | Full `final_video.mp4`, all `28` shots | **PASS** | `G12_FRUSTUM PASS` — all `expected_count` objects verified inside camera frustum at mid-frame |

## Gate G11 — Manual Visual-to-Narrator Alignment Review (All 28 Shots)
| Shot | Middle Frame | Narrator Beat (Tenglish) | Match? | One-Line Reason |
|---|---|---|---|---|
| **1** | ![Shot 1](qa_frames/shot_01.png) | *"Highway meedha velthunnappudu power lines choodandi."* | **YES** | Wet `asphalt_04` highway, barriers, headlights, poles, mounted overhead lamp, and empty wires. |
| **2** | ![Shot 2](qa_frames/shot_02.png) | *"Akkada moodu pakshulu unte kshanamlo cheppesthaam."* | **YES** | Frames the 3 perched barn owls on the upper wire under the warm overhead lamp. |
| **3** | ![Shot 3](qa_frames/shot_03.png) | *"Kaanii adhe line meedha enimidhi pakshulu..."* | **YES** | All 8 perched barn owls aligned cleanly on the lower wire above the approaching car. |
| **4** | ![Shot 4](qa_frames/shot_04.png) | *"Vaatini lekkapettadaaniki manam aagi choodaalsi vasthundhi."* | **YES** | Narrow vertical light beam scans across all 8 perched owls in frame. |
| **5** | ![Shot 5](qa_frames/shot_05.png) | *"Moodu pakshulu endhuku sekanulo thelusthaayi?"* | **YES** | Crisp close-up of the 3 perched owls on the upper wire in golden light. |
| **6** | ![Shot 6](qa_frames/shot_06.png) | *"Kaani enimidhi pakshulu endhuku aagi lekkapettaali?"* | **YES** | Low-angle push-in showing the 8-owl line over the highway under red alert tint. |
| **7** | ![Shot 7](qa_frames/shot_07.png) | *"Dheeni venuka mana medhadu chese oka magic undhi."* | **YES** | Enters the Mind Archive chamber lit by the large brass lantern surrounded by earthy civilians. |
| **8** | ![Shot 8](qa_frames/shot_08.png) | *"chese oka magic undhi."* | **YES** | Top-down view directly through the golden brass lantern onto the neat 4-crate group. |
| **9** | ![Shot 9](qa_frames/shot_09.png) | *"Naalugu varaku vasthuvulu..."* | **YES** | Tracking close-up past earthy civilians toward the 4 neatly arranged crates. |
| **10** | ![Shot 10](qa_frames/shot_10.png) | *"...unnappudu oke choopulo gurthisthaam."* | **YES** | Wide push-in showing the 4-crate group illuminated together under the lantern beam. |
| **11** | ![Shot 11](qa_frames/shot_11.png) | *"Dheenne subitizing leka parallel processing ani antaaru."* | **YES** | Warm Mind Archive chamber with calm earthy civilians around the 4 crates. |
| **12** | ![Shot 12](qa_frames/shot_12.png) | *"Dheeniki kanti kadhalikalu avasaram ledhu."* | **YES** | Calm earthy crowd stands steady in warm golden light with zero scanning motion. |
| **13** | ![Shot 13](qa_frames/shot_13.png) | *"Kaanii vasthuvulu naalugu dhaati aidhuku cherinappudu?"* | **YES** | Red overload alarm triggers as the 5th crate slams into the center and civilians start running. |
| **14** | ![Shot 14](qa_frames/shot_14.png) | *"Mana brain serial counting modeloki maaruthundhi."* | **YES** | Hanging industrial lamp begins scanning the 6-crate line as civilians run around the perimeter. |
| **15** | ![Shot 15](qa_frames/shot_15.png) | *"Appudu okko vasthuvunu vethakaalsi vasthundhi."* | **YES** | Top-down view showing all 6 crates with the narrow lamp highlighting one crate at a time. |
| **16** | ![Shot 16](qa_frames/shot_16.png) | *"Andhuke manaku samayam ekkuva paduthundhi."* | **YES** | Wide crane pull revealing all 6 crates, scanning beam, and running civilian crowd. |
| **17** | ![Shot 17](qa_frames/shot_17.png) | *"Ilaanti anubhavam manaku rojuu edhuravuthundhi."* | **YES** | Transitions to real-life cobblestone courtyard with wooden table, brick walls, and human crowd. |
| **18** | ![Shot 18](qa_frames/shot_18.png) | *"Gudlu moodu unte kallu automaticgaa pattukuntaayi."* | **YES** | Displays the 3-item cluster on the left side in warm light. |
| **19** | ![Shot 19](qa_frames/shot_19.png) | *"Kaani aaru-edu unte maathram aagi lekkapettaali."* | **YES** | Displays the 7-item cluster on the right requiring serial counting. |
| **20** | ![Shot 20](qa_frames/shot_20.png) | *"Taalaam chevi rendu unte nadusthuune gurthupadathaam."* | **YES** | Walking human civilians pass the 2-item cluster on the left. |
| **21** | ![Shot 21](qa_frames/shot_21.png) | *"Aaru unte aagi vethukkovali."* | **YES** | Top-down view over the 6-item cluster under the narrow scanning spotlight. |
| **22** | ![Shot 22](qa_frames/shot_22.png) | *"Moodu varaku parallel processing vaadandi."* | **YES** | Clean side view highlighting the 3-item parallel group. |
| **23** | ![Shot 23](qa_frames/shot_23.png) | *"Aaru unte serial counting cheyandi."* | **YES** | Wide angle showing the 6-item serial group in front of the sunlit courtyard exit. |
| **24** | ![Shot 24](qa_frames/shot_24.png) | *"Ippudu screen pai enni vasthuvulu unnayo choodandi."* | **YES** | All 5 brass lanterns seated squarely across the wooden table in front of the human crowd. |
| **25** | ![Shot 25](qa_frames/shot_25.png) | *"Meeru kshanamlo gurthinchaaro ledho cheppandi."* | **YES** | Clean unobstructed frame of all 5 lanterns on the tabletop. |
| **26** | ![Shot 26](qa_frames/shot_26.png) | *"Comment sectionlo mee samaadhaanam raayandi."* | **YES** | Push-in past the human crowd and 5 lanterns toward the sunlit exit doorway. |
| **27** | ![Shot 27](qa_frames/shot_27.png) | *"Ilaanti interesting vishayaala kosam..."* | **YES** | Elevated angle framing all 5 lanterns on the table and human crowd heading toward the exit. |
| **28** | ![Shot 28](qa_frames/shot_28.png) | *"...Burra Pariksha ni follow avvandi."* | **YES** | Wide finale with human crowd, 5 tabletop lanterns, sunlit doorway, and `BURRA PARIKSHA` follow CTA. |
