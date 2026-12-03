# MotionClone (`MotionClone-main`)

## 1. Repository Identity
- **Archive:** `skills/MotionClone-main.zip`
- **Original GitHub Repository:** `https://github.com/Bujiazi/MotionClone` (paper: arXiv:2406.05338).
- **SKILL.md Count:** `0` (PyTorch academic ML research repo, not an Antigravity skill).

## 2. Purpose & Design
Training-free AI diffusion video generation framework (`AnimateDiff` + `SparseCtrl` + `diffusers==0.16.0`) that extracts sparse temporal-attention weights from a reference video to clone camera or object motion into text-to-video (`t2v_video_sample.py`) or image-to-video (`i2v_video_sample.py`) outputs.

## 3. Capabilities & Practical Use Cases
- Camera motion transfer (pan, zoom, translation) and local object motion transfer from a reference `.mp4` clip using Stable Diffusion / AnimateDiff checkpoints.

## 4. Limitations (What It Cannot Do)
- **Zero `SKILL.md` files**; cannot be discovered or invoked as an Antigravity skill.
- Requires an NVIDIA CUDA GPU (`pytorch-cuda=11.8`, `xformers`, `triton`), Conda environment (`environment.yaml`), and multi-GB pretrained model weights (`models/`), **none of which are installed locally**.
- Generates short ~16-frame diffusion clips, not 74-second narrated Telugu educational videos with crisp typography or multi-scene storytelling.

## 5. Strengths & Weaknesses
- **Strengths:** Research-grade motion transfer from reference video clips without fine-tuning.
- **Weaknesses:** Heavy Linux/CUDA ML stack (`triton` is Linux-only without custom Windows ports), incompatible with our Windows CPU/Node/Remotion environment.

## 6. Dependencies & Requirements
- Python 3.11.3, PyTorch 2.0.1 + CUDA 11.8, `diffusers==0.16.0`, `xformers`, `triton`, `decord`, downloaded SD1.5 + AnimateDiff + SparseCtrl weights.

## 7. How to Invoke / Use Correctly
- Can only run via Conda/Linux/CUDA GPU CLI (`python t2v_video_sample.py` / `i2v_video_sample.py`) outside Antigravity/Remotion.

## 8. Compatibility with Antigravity & Remotion Workflow
- **Antigravity:** **Not discovered** (0 `SKILL.md` files).
- **Remotion:** Could only serve as an external pre-rendered B-roll clip generator on a dedicated CUDA machine.

## 9. Overlaps & Conflicts
- Overlaps conceptually with cloud AI video generators documented in `OpenMontage-main` (`ltx2`, `kling-official`, `seedance-2-5`, `minimax-h3`, `comfyui`).

## 10. How It Could Improve Our Pipeline
- Not practical in the current Windows workstation setup; cloud video APIs (`OpenMontage-main`) or Blender/Three.js 3D rendering are far more reliable for narrative 3D scenes.

## 11. When to Use
- Dedicated CUDA research setups transferring motion from short reference clips to diffusion B-roll.

## 12. When NOT to Use
- Windows CPU workstations, Remotion motion graphics, Telugu captioning, or multi-scene educational explainers.
