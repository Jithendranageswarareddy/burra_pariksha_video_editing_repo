# CINEMATIC VIDEO PIPELINE SPEC v2 (permanent rules, NOT per-video)

Per-video input goes ONLY in `/project/input/video.json`:
`{ "script_te": "...", "voiceover": "path.wav", "emotion": "one line", "reference": "rank1_animation_reference_video.mp4" }`

You are building a 9:16 (1080x1920, 30fps) cinematic 3D video. Quality is judged by AUTOMATED GATES below. A stage is not finished until its gate prints PASS. Never skip a gate, never self-approve a stage that has a USER CHECKPOINT: stop and write the file `CHECKPOINT_<n>.md`, then exit. If a gate cannot be met with the specified method, stop and report. Never substitute a weaker method and mark PASS.

## 0. HARD BANS (any of these = the run is a FAIL)
- No Telugu-script text anywhere in the video. Subtitles are Tenglish (Telugu words in English letters) only.
- No scene made only of primitives (sphere, cone, box, capsule) as the main subject. Hero objects/characters must be loaded from glTF/GLB/FBX files.
- No flat-colour materials on the environment. Every surface uses a PBR texture set (albedo + normal + roughness) or an HDRI.
- No still camera. No slides, text-only screens, stock footage, or flat 2D images.
- Do not illustrate the script literally if the script is an explainer or puzzle. Use ONE physical metaphor (see stage 3).

## STAGE 1 - Reference analysis (gate G1)
Extract 1 frame / 2 s from the reference, write reference_analysis.md with: time, shot type, camera move, subject, light, subtitle.
Then write reference_metrics.json: avg shot length, % shots with crowd (20+ characters), % shots with visible light shaft, avg camera displacement per second. These numbers are the targets for gates G6 and G7.
G1 PASS = both files exist and every row has all 6 fields.

## STAGE 2 - Transcribe and transliterate (gate G2)
1. Whisper large-v3 (language=te) with word timestamps -> words_te.json.
2. Transliterate each word to Tenglish using an LLM, one word per entry, keeping timestamps -> words_tenglish.json. Use the same spelling style as the reference subtitles (e.g. "baaviloki", "gurthinchaayi").
3. Group into beats of 2-4 words; mark exactly one KEY word per beat (the emotionally strongest noun/verb).
G2 PASS = script `check_subs.py` confirms: zero characters in the Telugu Unicode block (U+0C00-U+0C7F), every word has start/end, no gap > 0.4 s between consecutive words unless there is a real pause in the audio.

## STAGE 3 - Metaphor design  >>> USER CHECKPOINT 1 <<<
Write metaphor.md (max 25 lines): central metaphor, world (location, characters, props, light), and a table mapping each part of the idea to a visual.
Rules:
- Pick a story where a CROWD or a CHARACTER physically goes through the idea (reference: rats falling into a well -> humans trapped in a room).
- If the script is a puzzle / quiz / aptitude trick: the metaphor must show the MENTAL PROCESS happening to a character (e.g. a small brain-city where workers count one by one vs. a lantern that lights a group instantly), not the puzzle objects themselves on a table.
- Last 25% of runtime: bring it to real human life (people, rooms, streets).
- List the exact free assets to be used (name + URL + licence) for: environment, character, crowd, props, 2 HDRIs, 5 texture sets.
STOP. Write CHECKPOINT_1.md and wait for the user.

## STAGE 4 - Storyboard (gate G4)
storyboard.json, one entry per beat:
`{ id, t_start, t_end, shot_type, camera:{type, pos_start, pos_end, lookat_start, lookat_end, fov_start, fov_end}, light, characters, animation, subtitle:{words, key_word}, sfx:[{t, name}] }`
Constraints: shot length 1.5-4.0 s, no two consecutive shots with the same camera type, at least 30% shots with 20+ characters (instanced), at least 3 shots with a visible light shaft, camera path length per shot >= 0.8 m or FOV change >= 8 degrees.
G4 PASS = `check_storyboard.py` validates every constraint above.

## STAGE 5 - Assets (gate G5)
Download real files into /project/assets with a manifest.json (name, source URL, licence, file size). Sources: Poly Haven (HDRI, textures, models), Quaternius, Kenney, Sketchfab CC0, ambientCG. Mixamo needs a login: if you cannot download, use a CC0 rigged character with idle/walk/run clips and say so.
Crowds: use instancing with randomised clip offset, scale, and colour tint.
G5 PASS = every asset path in storyboard.json exists on disk and is not a primitive generated in code.

## STAGE 6 - Build the scenes
Stack (decide once, write the decision in stack.md, do not switch silently):
 A) Blender headless (bpy) + EEVEE Next, or Cycles with low samples + denoise - preferred for realism.
 B) Only if Blender is unavailable: Three.js with glTF models, PBR materials, HDRI, SSAO, bloom, DOF, volumetric fog, film grain, vignette. Say why A failed.
Look targets: desaturated earthy palette, ONE warm accent, soft shadows, volumetric god-rays, depth of field, film grain, vignette. Light at the top of frame = hope; darkness = trap.
Camera must follow the keyframes in storyboard.json. Add subtle handheld noise (0.2-0.5 deg) on every shot.

## STAGE 7 - Preview  >>> USER CHECKPOINT 2 <<<
Render ONLY the first 10 s with subtitles + audio -> output/preview_10s.mp4, run all gates below on it, write CHECKPOINT_2.md with the gate report. STOP and wait.

## STAGE 8 - Full render, subtitles, audio
- Subtitles: bottom-centre, white bold, 2-4 words, KEY word #FF7A00, synced from words_tenglish.json, inside a safe area (80 px side margins, above y=1700). Burn in with ASS or Remotion.
- Audio: voice-over is the master clock. BGM ducked -18 dB under voice (sidechain). SFX at every impact/whoosh/footstep/wind/heartbeat from storyboard.json, Pixabay key in .env.
- Export final_video.mp4, H.264, AAC, 1080x1920, 30fps, total length = voice-over length +/- 0.3 s.

## STAGE 9 - Automated QA (all must PASS, results written to qa_report.md with frame images)
G6 Motion: for every shot, mean absolute frame difference between frames 0.5 s apart must be above the threshold; list shots that fail. Zero static shots allowed.
G7 Pacing/crowd: avg shot length and crowd % are within +/-25% of reference_metrics.json.
G8 Look: for 1 frame per shot compute (a) texture variance (flat-colour frames fail), (b) presence of a light shaft or strong light gradient, (c) vignette + grain present. Report the % of shots that fail; limit 10%.
G9 Subtitles: OCR 1 frame per beat (any local OCR engine). Text must match words_tenglish.json; no Telugu glyphs; no text outside the safe area; key word colour #FF7A00 present.
G10 Audio: voice loudness about -16 LUFS, BGM at -18 dB under voice, every SFX timestamp has an audible event (RMS jump).
If any gate fails: fix the cause and re-render only the failed shots. Do not deliver until all pass. If you cannot pass a gate after 3 tries, stop and tell the user exactly which gate and why.

## DELIVERABLE
`/project/output/final_video.mp4` + `qa_report.md` + `manifest.json`. In the final message list gate results (PASS/FAIL) and nothing else.
