# Diffusion Studio Editor (`editor-main`)

## 1. Repository Identity
- **Archive:** `skills/editor-main.zip`
- **Original GitHub Repository:** `https://github.com/diffusionstudio/editor` (companion skills referenced in `README.md`: `npx skills add diffusionstudio/skills`).
- **SKILL.md Count:** `0` (`SKILL.md` is not included inside this archive; it is the full editor monorepo).

## 2. Purpose & Design
A full TypeScript/Electron desktop and web NLE (non-linear video editor) with an integrated **MCP server** and **CLI** (`apps/cli`, `apps/desktop`, `apps/web`, `packages/runtime`, `packages/encoder`, `packages/sam2`, `packages/dapi`), allowing AI coding agents to edit timelines, cut clips, add subtitles, color-correct, run SAM2 segmentation, and render videos via MCP.

## 3. Capabilities & Practical Use Cases
- Multi-track timeline editing in code + visual NLE refinement (`apps/desktop`, `apps/web`).
- Headless rendering & WebCodecs/encoder pipeline (`packages/encoder`, `packages/runtime`).
- Video segmentation (`packages/sam2`) and agent chat/MCP proxy (`apps/cli/src/mcp-proxy.ts`).

## 4. Limitations (What It Cannot Do)
- Cannot be used directly as an Antigravity skill because **no `SKILL.md` exists** in this archive and the Diffusion Studio desktop app / MCP server is not installed/configured here.
- Requires building a multi-workspace monorepo (`apps/*`, `packages/*`) or installing the external Diffusion Studio desktop binary.

## 5. Strengths & Weaknesses
- **Strengths:** Bridges programmatic agent editing with a visual NLE GUI and WebCodecs hardware acceleration.
- **Weaknesses:** Heavy monorepo (`editor-main` has 0 `SKILL.md` files); overlaps heavily with Remotion Studio and HyperFrames Studio.

## 6. Dependencies & Requirements
- Node.js, npm workspaces, Electron/native build toolchain (`scripts/build-native.mjs`), or Diffusion Studio Desktop installer.

## 7. How to Invoke / Use Correctly
- Would require downloading Diffusion Studio Desktop (which registers its MCP server) or running `npx skills add diffusionstudio/skills` — not currently active in our workspace.

## 8. Compatibility with Antigravity & Remotion Workflow
- **Antigravity:** **Not discovered** (0 `SKILL.md` files).
- **Remotion:** **Alternative NLE/engine** rather than a Remotion add-on.

## 9. Overlaps & Conflicts
- Directly overlaps with `remotion-main` (Studio + encoder) and `hyperframes-main` (Studio + CLI).

## 10. How It Could Improve Our Pipeline
- Could serve as a visual timeline editor if we wanted GUI NLE refinement, though Remotion Studio already ships with `@remotion/cli`.

## 11. When to Use
- If you install Diffusion Studio Desktop and want MCP-driven NLE footage editing.

## 12. When NOT to Use
- In the current workspace without the desktop app/MCP server, or when building React/Remotion compositions.
