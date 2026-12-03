# Social Media Skills (`skills-main`)

## 1. Repository Identity
- **Archive:** `skills/skills-main.zip`
- **Original GitHub Repository:** `https://github.com/social-media-skills/skills`
- **SKILL.md Installed:** **106 skills** under `skills/*` → installed in `.agents/skills/` (covering strategy, hooks, scripting, YouTube Shorts, TikTok, Reels, AI video prompt guides for `veo-3`, `kling`, `runway`, `luma`, `suno`, `flux`, `nano-banana`, `capcut`, `opus-clip`, `thumbnail-design`, etc.).

## 2. Purpose & Design
A 106-skill marketing & content-creation playbook suite covering the full social media lifecycle: brand profile, audience research, hook writing (`hook-writer`), short-form scripting (`short-form-video-script`, `reels-script`, `youtube-shorts`, `scripting-and-storyboarding`), prompting external AI tools (`veo-3`, `kling`, `suno`, `flux`), captioning, and publishing.

## 3. Capabilities & Practical Use Cases
- **Pre-production & Retention:** `hook-writer`, `scripting-and-storyboarding`, `short-form-video-script`, `youtube-shorts`, `viral-reverse-engineering`, `platform-specs-and-validation`.
- **Visual/Audio Prompt Craft:** Prompt engineering guides for `veo-3`, `kling`, `runway`, `luma`, `suno`, `flux`, `ideogram`, `image-prompt`.

## 4. Limitations (What It Cannot Do)
- **Purely instructional markdown playbooks** — ships almost zero executable rendering scripts, no Remotion code, no FFmpeg pipeline, and no API clients.
- Cannot directly transcribe audio, generate animations, or render MP4 files.

## 5. Strengths & Weaknesses
- **Strengths:** Strong hook/pacing/retention strategy (`youtube-shorts`, `scripting-and-storyboarding`, `hook-writer`) and safe-zone/platform spec references (`platform-specs-and-validation`).
- **Weaknesses:** **106 skills flood `.agents/skills/`**, causing context budget overflow (many were excluded from the prompt due to context budget limits!). Most social-media skills (LinkedIn, Pinterest, Reddit, X, email newsletters) are irrelevant to Burra Pariksha video rendering.

## 6. Dependencies & Requirements
- None (markdown playbooks); external SaaS subscriptions if following guides for Runway, Veo 3, Suno, Canva, etc.

## 7. How to Invoke / Use Correctly
- Selectively keep only relevant creative/video skills (`youtube-shorts`, `hook-writer`, `scripting-and-storyboarding`, `platform-specs-and-validation`, `thumbnail-design`) and remove irrelevant text-marketing skills (`linkedin-*`, `pinterest-*`, `reddit-*`, `email-*`) from `.agents/skills/`.

## 8. Compatibility with Antigravity & Remotion Workflow
- **Antigravity:** Auto-discovered, **but** its 106 skills caused Antigravity's `<skills>` context budget to overflow and truncate!
- **Remotion:** Compatible as pre-production scripting/storyboarding/safe-zone guidance before coding Remotion scenes.

## 9. Overlaps & Conflicts
- Overlaps with `OpenMontage-main`'s `ai-video-gen`, `kling-official`, `ltx2`, `music` (which actually have provider integration, unlike `skills-main`'s prompt guides).

## 10. How It Could Improve Our Pipeline
- Use `youtube-shorts`, `hook-writer`, and `platform-specs-and-validation` to enforce 9:16 YouTube Shorts / Reels safe areas and 3-second visual hooks.

## 11. When to Use
- Auditing hooks, retention pacing, or platform UI safe zones during storyboarding.

## 12. When NOT to Use
- Installing all 106 skills blindly into `.agents/skills/` (wastes skill discovery budget) or expecting executable rendering tools.
