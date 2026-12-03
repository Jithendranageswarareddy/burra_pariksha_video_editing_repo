# Shadercn (`shadercn-main`)

## 1. Repository Identity
- **Archive:** `skills/shadercn-main.zip`
- **Original GitHub Repository:** `https://github.com/shadcn-labs/shadercn` (`https://shaderscn.vercel.app`)
- **SKILL.md Installed:** 2 skills (`launch-shadcn-registry`, `typegpu`) → installed in `.agents/skills/`.

## 2. Purpose & Design
Open-source collection of WebGPU / TypeGPU shader components (`vgpu`, `typegpu`) packaged as a Next.js + `shadcn/ui` registry, plus two agent skills: `typegpu` (writing TypeGPU WGSL/TS shaders) and `launch-shadcn-registry` (publishing shadcn component registries).

## 3. Capabilities & Practical Use Cases
- GPU-accelerated animated shader orbs, hero backgrounds, and procedural WebGPU visual effects for React (`typegpu`).

## 4. Limitations (What It Cannot Do)
- WebGPU (`typegpu`) is unreliable or unsupported in headless Chromium software rendering (`chromium-headless-shell` without hardware WebGPU flags), making it risky inside Remotion MP4 renders compared to WebGL/Three.js (`@remotion/three`) or GLSL shaders.
- `launch-shadcn-registry` is unrelated to video production.

## 5. Strengths & Weaknesses
- **Strengths:** Modern TypeScript-typed GPU shader authoring (`typegpu`).
- **Weaknesses:** WebGPU headless rendering compatibility issues; minimal direct utility for Telugu educational Shorts.

## 6. Dependencies & Requirements
- Next.js 16, `typegpu`, WebGPU-capable browser, `pnpm`.

## 7. How to Invoke / Use Correctly
- Use `typegpu` only if authoring custom WebGPU shaders for live web apps or HyperFrames WebGPU experiments.

## 8. Compatibility with Antigravity & Remotion Workflow
- **Antigravity:** Auto-discovered (`launch-shadcn-registry`, `typegpu`).
- **Remotion:** **Low compatibility** — Remotion's Three.js/GLSL WebGL pipeline (`threejs-shaders`) is much safer in headless Chromium than WebGPU.

## 9. Overlaps & Conflicts
- Overlaps with `threejs-shaders` (`threejs-skills-main`) for GPU shader backgrounds.

## 10. How It Could Improve Our Pipeline
- Minimal; GLSL shaders in Three.js or `@remotion/light-leaks` are better suited for deterministic MP4 renders.

## 11. When to Use
- Building WebGPU interactive React web components or shadcn registries.

## 12. When NOT to Use
- Headless Remotion MP4 video rendering or 3D character storytelling.
