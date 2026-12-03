# Burra Pariksha Video Production Orchestrator

This workspace rule governs all video production tasks in `burra pariksha video editing folder`.

## 1. Single Primary Renderer
- **Remotion (`render/subitizing-video/`) is the ONLY primary video composition and rendering engine.**
- Do **not** use `hyperframes`, `claude-motion-design`, `lemo-opuscar`, `ghost-editor`, or `editor-main` as rendering engines. Only borrow their design principles, QA checks, or CC0 audio assets as listed in `skills/skill-registry.json`.

## 2. Mandatory Rules & Hardware Constraints
Before planning or rendering any video, ALWAYS read:
1. `input/Video output rules/rules.json`
2. `input/Video output rules/PRODUCTION_RULES.md`

Respect the **8 GB RAM / 128 MB iGPU / CPU-only** hardware profile (`remotionConcurrency: 2`, stylized low-poly 3D, no heavy multi-pass post-processing).

## 3. Selective Skill Loading
- Do **not** load all 309 skills in `.agents/skills/`.
- Consult `skills/skill-registry.json` and load **only** the `authoritativePath` for the current production stage.

## 4. 12-Stage File-Based Pipeline & 5 Checkpoints
Execute stages sequentially under `render/<video_id>/production/` using `production_status.json` and half-open `[startFrame, endFrame)` scene intervals:
1. Input Validation & Rules Loading (`00_preflight.json`)
2. Script Understanding (`01_script_analysis.json`)
3. Audio Analysis & Telugu Alignment (`02_audio_analysis.json`, `02_captions_words.json`) → **Checkpoint 1**
4. Optional Reference Analysis & Creative Direction (`03_reference_analysis.md`, `04_creative_direction.md`)
5. Scene Breakdown & Storyboard (`05_scenes.json`, `06_storyboard.md`) → **Gate 1 + Checkpoint 2**
6. Visual Design & Conditional World Spec (`07_visual_style.json`, `08_world_spec.json`)
7. Asset Creation & Provenance (`09_assets_manifest.json`) → **Gate 2 + Checkpoint 3**
8. Animation & Camera Choreography (`10_camera_animation_spec.json`) → **Gate 3**
9. Sound Design (`11_sound_design.json`) → **Checkpoint 4**
10. Remotion Composition (`src/*`)
11. Adaptive Visual Quality Audit (`12_qa_report.md`, `qa_stills/*.png`) → **Gate 4 + Checkpoint 5**
12. Final Render & Delivery (`output/video/<video_id>.mp4`, `13_render_report.json`)
