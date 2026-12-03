# Quality Assurance Report (`12_qa_report.md`)

**Video ID:** `TOP001_QA_SUB001_PERC_SUBIT_BSC_WE02`  
**Output:** `output/video/TOP001_QA_SUB001_PERC_SUBIT_BSC_WE02_v2.mp4`

## 1. Gate 3 — Determinism & Static Code Audit (`PASSED`)
- `eslint src && tsc` (`npm run lint`): **0 errors, 0 warnings**.
- Static scan across `src/**/*.tsx`: **0** occurrences of `setTimeout`, `setInterval`, `Math.random`, `useFrame`, or CSS `transition`.

## 2. Gate 4 — Adaptive Visual & Sync QA (`PASSED`)
Rendered **8 adaptive diagnostic PNG stills** (`f_0120`, `f_0340`, `f_0545`, `f_0720`, `f_1060`, `f_1380`, `f_1650`, `f_1960`) with `--gl=angle` and inspected them visually:
- **Initial Defect Caught & Fixed:**
  1. Portrait `9:16` edge clipping on outer objects in Scenes 1, 2, 3, and 6 → resolved by adjusting `CameraRig` Z-depth (`z = 9.2–12.2`) and verified on re-rendered `f_0340.png` and `f_1960.png`.
  2. Caption inter-line word spacing (`చెప్పేస్తాం.కానీ`) → resolved in `Captions.tsx` by ensuring leading spaces on cross-line tokens.
  3. Scene 5 right-tray key overlap → spread 6 keys cleanly across the tray.
- **Verified Visual Quality:** Bright sunlit miniature-world 3D environments, directional shadows, zero dark-grid/HUD clutter, zero raw Unicode emojis, and readable Telugu Unicode captions with gold active-word highlights inside safe zones.

## 3. Audio & Sync Verification (`PASSED`)
- `ffprobe` on `v2.mp4`: `74.517s` (`2235` frames @ `30 fps`), `1080×1920`, H.264 `844.8 kbps`, Stereo AAC `48 kHz` (`317.4 kbps`).
- Duration delta vs. input MP3 (`74.544s`): `0.027s` (`< 1` frame at 30fps) — **zero premature truncation**.
