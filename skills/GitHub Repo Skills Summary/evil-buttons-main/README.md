# Evil Buttons (`evil-buttons-main`)

## 1. Repository Identity
- **Archive:** `skills/evil-buttons-main.zip`
- **Original GitHub Repository:** Not explicitly printed as a `github.com/<owner>/<repo>` URL in `README.md` or `package.json` (domain: `evilbuttons.com` / `gpui.evilbuttons.com`, backed by `shadcn-labs.com`).
- **SKILL.md Installed:** 4 skills (`evil-button-docs`, `grill-me`, `improve`, `bklit-ui`) → installed in `.agents/skills/`.

## 2. Purpose & Design
A Next.js / shadcn/ui component registry of stylized, physics-animated interactive UI buttons (and Rust GPUI port), plus 4 internal repo skills (`evil-button-docs` for registry docs, `bklit-ui` for shadcn charts, `grill-me` for interview planning, `improve` for code review).

## 3. Capabilities & Practical Use Cases
- Reusable interactive React button/chart components (`motion`, `matter-js`, `@visx/*`, `canvas-confetti`).
- `grill-me` skill: structured requirement-clarification interview before executing complex plans.
- `bklit-ui` skill: shadcn chart composition.

## 4. Limitations (What It Cannot Do)
- Not a video production framework; has no audio sync, timeline, FFmpeg export, or 3D scene rendering.
- `evil-button-docs` is specific to maintaining the Evil Buttons Next.js registry repo.

## 5. Strengths & Weaknesses
- **Strengths:** `grill-me` is useful for pre-production brief clarification; physics/motion UI inspiration (`matter-js`, `motion`).
- **Weaknesses:** Mostly unrelated to Telugu educational video production; `evil-button-docs` adds noise to `.agents/skills/`.

## 6. Dependencies & Requirements
- Next.js 16+, `pnpm@11.5.0`, `fumadocs`, `motion`, `matter-js`, `@visx/*`.

## 7. How to Invoke / Use Correctly
- Invoke `grill-me` before major architecture designs; ignore `evil-button-docs` unless developing UI registry components.

## 8. Compatibility with Antigravity & Remotion Workflow
- **Antigravity:** Auto-discovered (`evil-button-docs`, `grill-me`, `improve`, `bklit-ui`).
- **Remotion:** Only useful if borrowing visual button/chart components (must convert any `motion` CSS/WAAPI timing to `useCurrentFrame()`).

## 9. Overlaps & Conflicts
- `bklit-ui` overlaps with `d3-viz` (`OpenMontage-main`) for data visualization; `grill-me` overlaps with `/grill-me` slash command.

## 10. How It Could Improve Our Pipeline
- Use `grill-me` during creative-brief intake when requirements are ambiguous.

## 11. When to Use
- Interactive UI design systems or running a design-decision interview (`grill-me`).

## 12. When NOT to Use
- Rendering MP4 videos, captions, 3D worlds, or audio workflows.
