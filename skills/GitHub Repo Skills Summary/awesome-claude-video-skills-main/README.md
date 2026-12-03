# Awesome Claude Video Skills (`awesome-claude-video-skills-main`)

## 1. Repository Identity
- **Archive:** `skills/awesome-claude-video-skills-main.zip` (extracted at `skills/_extracted/awesome-claude-video-skills-main/awesome-claude-video-skills-main/`)
- **Original GitHub Repository:** Not explicitly listed as a `repository` field in the archive root; companion site cited in `README.md`: `https://agentskillshub.top/best/claude-video-skills/` (cannot verify exact owner/repo slug from archive alone).
- **SKILL.md Count:** `0` (`SKILL.md` is not present; this is a curated directory/benchmark repository).

## 2. Purpose & Design
A curated catalog and benchmark of 582 open-source AI video skills and toolkits for coding agents (Claude Code, Codex, etc.), categorized into Frameworks & Toolkits, Promo & Demos, Explainers, Editing, and Shorts & Social. Includes `skills.json`, `data/`, `previews/`, and benchmark notes comparing 16 end-to-end test runs.

## 3. Capabilities & Practical Use Cases
- **Skill Discovery:** Reference index (`README.md`, `skills.json`, `data/`) listing 582 video-related repositories with security grading and category tags.
- **Benchmark Insights:** Documents real-world timing/quality trade-offs (e.g., `explainroo`, `onetake`, `remotion-dev/skills`, `hyperframes`, `motion-graphics`).

## 4. Limitations (What It Cannot Do)
- Contains **no executable `SKILL.md`**, no rendering engine, no CLI, and no Remotion/FFmpeg pipeline code.
- Cannot directly generate, edit, transcribe, or render any video.

## 5. Strengths & Weaknesses
- **Strengths:** Helpful meta-index for choosing among external video skill ecosystems and understanding speed vs. quality trade-offs.
- **Weaknesses:** Purely informational; zero runtime utility inside `.agents/skills/`.

## 6. Dependencies & Requirements
- None required to read `README.md` or `skills.json`.

## 7. How to Invoke / Use Correctly
- Read `skills/_extracted/awesome-claude-video-skills-main/awesome-claude-video-skills-main/README.md` or query `skills.json` as a reference catalog during architecture planning. Do not treat it as an invocable Antigravity skill.

## 8. Compatibility with Antigravity & Remotion Workflow
- **Antigravity:** Not auto-discovered (0 `SKILL.md` files).
- **Remotion:** Reference-only; highlights `remotion-dev/skills` as reliable (~4.5 min benchmark) but needing explicit design direction.

## 9. Overlaps & Conflicts
- Overlaps conceptually with `motion-skills-master` (another catalog/showcase repo) and `OpenMontage-main`'s internal `INDEX.md`, without functional conflict.

## 10. How It Could Improve Our Pipeline
- Serves as a reference benchmark when selecting which rendering/motion skills to pair for a given brief (e.g., continuous single-element motion vs. Remotion structured scenes).

## 11. When to Use
- Evaluating external skills or benchmarking runtime vs. visual distinctiveness before adopting a new tool.

## 12. When NOT to Use
- During actual script-to-video execution or automated rendering.
