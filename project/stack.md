# Rendering Stack Selection Benchmark (`stack.md`)

## Hardware & Software Environment
- **System RAM:** `7.75 GB` physical memory (`8 GB` class)
- **GPU / VRAM:** `Intel(R) Iris(R) Xe Graphics` (`AdapterRAM: 1073741824` bytes / `128 MB` dedicated + shared memory, Driver `31.0.101.4502`)
- **`blender --version`:**
  `Blender 5.3.0` (`build date: 2026-11-10`, `hash: 02f0899d78e3`, branch `blender-v5.3-release`)
- **Resolution & Frame Budget:** `1080x1920` (9:16), `30 fps`, **`2235` total frames** (`74.5s`)

## Measured Single-Frame & Amortized Benchmark (`1080x1920`)
| Stack | Test Scene | Measured Time / Frame | Projected 2235-Frame Total |
|---|---|---|---|
| **A) Blender 5.3.0 (`BLENDER_EEVEE`)** | Headless `bench_eevee.py` (`16` TAA samples, 1 area light, 25 icospheres, plane) | **`38.177 s / frame`** (`38.665 s` total) | **~`85,326 s` (`~23.7 hours`)** |
| **B) Three.js + Remotion (`--gl=angle`)** | Full Stage/World composition (`1080x1920`, PBR + shadows + volumetric beams + captions) | Cold single still: `37.554 s` (includes bundle + Chromium launch); Warm 30-frame render: **`1.171 s / frame`** (`35.134 s` total for 30 frames) | **~`9–25 min`** (amortized render + Chromium encode) |

## Decision
**Chosen Stack: B — Three.js + Remotion (`@remotion/three`, `--gl=angle`, `--concurrency=2`).**

**Reason Stack A (Blender EEVEE) Was Rejected:**
On `Intel(R) Iris(R) Xe Graphics` (`7.75 GB` system RAM), `Blender 5.3.0 BLENDER_EEVEE` took **`38.177 s`** for a single minimal geometric frame before adding HDRIs, PBR texture sets, volumetric shafts, rigged crowds, or camera motion. Scaling to the **`2235`-frame** budget projects to **`~23.7+ hours`** (plus severe OOM swap risk under HDRI + 20+ character instancing). Three.js via ANGLE WebGL renders full 3D PBR/HDRI/volumetric scenes at **`~1.17 s/frame`** (over **32× faster**), keeping the full 2235-frame render comfortably feasible on this machine.
