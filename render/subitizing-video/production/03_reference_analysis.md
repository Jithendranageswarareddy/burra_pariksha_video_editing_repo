# Reference Video Analysis (`03_reference_analysis.md`)

- **Reference File:** `input/reference videos/rank1 animation reference video.mp4`
- **Technical Telemetry (`ffprobe`):** `720×1280` (`9:16`), `30 fps`, `116.84s` (`3502` frames), `2,105.4 kbps` H.264, `yuv420p` (`bt709`), AAC stereo `48 kHz`.
- **Sampled Keyframes Inspected:** `t=5s`, `15s`, `30s`, `45s`, `60s`, `75s`, `90s`, `105s`.

## Key Cinematic Observations (Benchmark Only — Not a Template)
1. **Environment & Depth Separation:** Every shot is grounded in a physical world (agricultural fields, stone pits, crowd plazas) with clear **foreground** (out-of-focus grass stalks), **midground** (primary subject), and **background** (distant hills, sky haze).
2. **Camera Choreography:** Strong variety across cuts — macro close-ups (`t=5s`), dramatic 3/4 angles (`t=15s`, `60s`), top-down bird's-eye views (`t=45s`, `90s`), and low-angle tracking shots (`t=75s`).
3. **Lighting & Materials:** Directional daylight, crisp cast shadows, tactile surface materials, and atmospheric fog give high visual richness (`2105 kbps` vs. our v1 `268.9 kbps`).
4. **Caption Footprint:** Compact 2–4 word phrases centered around `~78%` vertical height with active-word orange highlight and soft drop shadow (no heavy rectangular box). Note: `rank1` uses Tanglish, whereas our permanent rule (`rules.json`) requires **Telugu Unicode script**.
5. **Zero HUD Clutter:** No developer timecodes, corner brackets, or `SCENE 01` UI overlays.
