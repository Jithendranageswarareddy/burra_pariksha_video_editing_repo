# Three.js Skills (`threejs-skills-main`)

## 1. Repository Identity
- **Archive:** `skills/threejs-skills-main.zip`
- **Original GitHub Repository:** `https://github.com/CloudAI-X/threejs-skills`
- **SKILL.md Installed:** 13 skills (`threejs-animation`, `threejs-asset-pipeline`, `threejs-fundamentals`, `threejs-geometry`, `threejs-interaction`, `threejs-lighting`, `threejs-loaders`, `threejs-materials`, `threejs-performance`, `threejs-postprocessing`, `threejs-react-three-fiber`, `threejs-shaders`, `threejs-textures`) → installed in `.agents/skills/`.

## 2. Purpose & Design
Up-to-date Three.js `r186` (`three@0.186`), React Three Fiber 9.8 + drei 10.7, and `gltf-transform` 4.5 technical skill library covering scenes, cameras, PBR materials, HDR lighting/shadows, GLTF asset loading, skeletal/keyframe animation, custom GLSL/TSL shaders, and post-processing (Bloom, DOF/bokeh).

## 3. Capabilities & Practical Use Cases
- Real-time 3D scene construction with `@remotion/three` (`<ThreeCanvas>`) or HyperFrames Three.js adapter.
- PBR textures, shadow-casting directional lights, environment maps (`HDRLoader`), atmospheric fog, Depth of Field (`EffectComposer` / `postprocessing`), and GLTF/GLB 3D character & prop loading (`threejs-loaders`, `threejs-animation`).

## 4. Limitations (What It Cannot Do)
- Does not generate 3D `.glb` meshes from scratch (needs CC0 Kenney/PolyHaven assets or `3d-asset-generation` / Blender).
- Does not include audio, captions, or video encoding by itself.

## 5. Strengths & Weaknesses
- **Strengths:** Directly bridges the biggest gap between our flat 2D output and `rank1 animation reference video.mp4` (3D cameras, depth of field, atmospheric haze, cast shadows, PBR terrain/props). Prevents outdated Three.js API mistakes.
- **Weaknesses:** WebGL in headless Chromium requires testing GPU/SwiftShader rendering performance in Remotion (`--gl=angle` / `--gl=swiftshader`).

## 6. Dependencies & Requirements
- `npm install three @types/three @react-three/fiber @react-three/drei @remotion/three` (not yet installed in `render/subitizing-video/`).

## 7. How to Invoke / Use Correctly
- Read `threejs-react-three-fiber`, `threejs-lighting`, `threejs-materials`, `threejs-loaders`, and `threejs-postprocessing` when building 3D scenes inside Remotion `<ThreeCanvas>` (with `frame`-driven camera & animations, NOT `useFrame` delta timers!).

## 8. Compatibility with Antigravity & Remotion Workflow
- **Antigravity:** All 13 skills auto-discovered in `.agents/skills/` (note `OpenMontage-main` also bundled 10 of these 13 skills, while `threejs-skills-main` adds `threejs-asset-pipeline`, `threejs-performance`, and `threejs-react-three-fiber`!).
- **Remotion:** **Natively compatible** via `@remotion/three` (`<ThreeCanvas>`) and React Three Fiber.

## 9. Overlaps & Conflicts
- Overlaps with `OpenMontage-main`'s 10 `threejs-*` skills; `threejs-skills-main` is the superset (13 skills, includes `threejs-react-three-fiber` needed by Remotion!).

## 10. How It Could Improve Our Pipeline
- Enables real 3D environments, dynamic camera fly-throughs, lighting, cast shadows, fog, and bokeh depth-of-field inside Remotion — closing the gap toward `rank1` reference quality.

## 11. When to Use
- Any 3D scene, camera orbit/fly-through, GLB prop animation, volumetric lighting, or DOF post-processing in Remotion or HyperFrames.

## 12. When NOT to Use
- Pure 2D typography/caption cards where 3D adds unnecessary render time.
