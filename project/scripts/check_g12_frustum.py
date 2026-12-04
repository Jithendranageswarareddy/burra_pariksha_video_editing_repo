import json
import math
import sys
from pathlib import Path
import numpy as np

ROOT = Path(r"c:\Users\jithendra\OneDrive\Desktop\burra pariksha video editing folder")
STORYBOARD_PATH = ROOT / "project" / "storyboard.json"
ASPECT = 1080.0 / 1920.0  # 0.5625


def look_at_matrix(eye: np.ndarray, target: np.ndarray, up: np.ndarray = np.array([0.0, 1.0, 0.0])) -> np.ndarray:
    """Right-handed camera view matrix matching Three.js Matrix4.lookAt + inverse."""
    z_axis = eye - target
    z_axis = z_axis / np.linalg.norm(z_axis)
    x_axis = np.cross(up, z_axis)
    if np.linalg.norm(x_axis) < 1e-6:
        # Handle straight-down top_down camera
        x_axis = np.array([1.0, 0.0, 0.0])
    else:
        x_axis = x_axis / np.linalg.norm(x_axis)
    y_axis = np.cross(z_axis, x_axis)

    # View matrix transforms world -> camera space
    view = np.eye(4, dtype=np.float64)
    view[0, :3] = x_axis
    view[1, :3] = y_axis
    view[2, :3] = z_axis
    view[0, 3] = -np.dot(x_axis, eye)
    view[1, 3] = -np.dot(y_axis, eye)
    view[2, 3] = -np.dot(z_axis, eye)
    return view


def perspective_matrix(fov_deg: float, aspect: float, near: float = 0.1, far: float = 1000.0) -> np.ndarray:
    f = 1.0 / math.tan(math.radians(fov_deg) / 2.0)
    proj = np.zeros((4, 4), dtype=np.float64)
    proj[0, 0] = f / aspect
    proj[1, 1] = f
    proj[2, 2] = (far + near) / (near - far)
    proj[2, 3] = (2.0 * far * near) / (near - far)
    proj[3, 2] = -1.0
    return proj


def project_ndc(pt: np.ndarray, view: np.ndarray, proj: np.ndarray):
    v4 = np.array([pt[0], pt[1], pt[2], 1.0], dtype=np.float64)
    cam_pt = view @ v4
    clip = proj @ cam_pt
    if clip[3] <= 1e-6:
        return None
    ndc = clip[:3] / clip[3]
    return float(ndc[0]), float(ndc[1]), float(ndc[2]), float(-cam_pt[2])


def get_expected_object_positions(shot: dict) -> list[list[float]]:
    t_mid = 0.5 * (shot["t_start"] + shot["t_end"])
    exp = shot["expected_count"]

    if t_mid < 18.167:
        # World01
        if exp == 0:
            return []
        if exp == 3:
            xs = [-1.2, 0.0, 1.2]
            return [[bx, 5.45 + 0.025 * bx * bx + 0.31, 0.0] for bx in xs]
        if exp == 8:
            xs = [-1.54, -1.1, -0.66, -0.22, 0.22, 0.66, 1.1, 1.54]
            return [[bx, 4.0 + 0.028 * bx * bx + 0.23, 0.25] for bx in xs]
        return []
    elif t_mid < 41.1:
        # World02
        four = [
            [-0.75, 0.35, -0.55],
            [0.75, 0.35, -0.55],
            [-0.75, 0.35, 0.55],
            [0.75, 0.35, 0.55],
        ]
        if exp == 4:
            return four
        if exp == 5:
            return [[cx * 1.35, 0.35, cz * 1.35] for cx, _, cz in four] + [[0.0, 0.4, 0.0]]
        if exp == 6:
            xs = [-2.0, -1.2, -0.4, 0.4, 1.2, 2.0]
            return [[cx, 0.3, 0.0] for cx in xs]
        return []
    else:
        # World03
        if t_mid >= 61.2:
            xs = [-0.68, -0.34, 0.0, 0.34, 0.68][:exp]
            return [[px, 1.13, 0.12 if i % 2 == 0 else -0.12] for i, px in enumerate(xs)]
        left_xs = [-1.55, -1.25, -0.95]
        right_xs = [0.6, 0.9, 1.2, 1.5, 1.8, 1.05, 1.45]
        pts = []
        if exp in (2, 3):
            for i, lx in enumerate(left_xs[:exp]):
                pts.append([lx, 1.15, -0.25 if i == 1 else 0.15])
        elif exp in (6, 7):
            for i, rx in enumerate(right_xs[:exp]):
                pts.append([rx, 1.15, -0.22 if i % 2 == 0 else 0.22])
        return pts


def main() -> int:
    sb = json.loads(STORYBOARD_PATH.read_text(encoding="utf-8"))
    shots = sb["shots"]
    failures = []
    details = []

    for s in shots:
        sid = s["id"]
        cam = s["camera"]
        exp = s["expected_count"]
        # Mid-frame progress=0.5 (quad inOut(0.5)=0.5)
        pos = 0.5 * (np.array(cam["pos_start"], dtype=np.float64) + np.array(cam["pos_end"], dtype=np.float64))
        tgt = 0.5 * (np.array(cam["lookat_start"], dtype=np.float64) + np.array(cam["lookat_end"], dtype=np.float64))
        fov = 0.5 * (float(cam["fov_start"]) + float(cam["fov_end"]))

        view = look_at_matrix(pos, tgt)
        proj = perspective_matrix(fov, ASPECT)
        objs = get_expected_object_positions(s)

        inside = 0
        out_info = []
        for idx, pt in enumerate(objs):
            res = project_ndc(np.array(pt, dtype=np.float64), view, proj)
            if res is None:
                out_info.append((idx, pt, "behind_cam"))
                continue
            x_ndc, y_ndc, z_ndc, dist = res
            if -1.0 <= x_ndc <= 1.0 and -1.0 <= y_ndc <= 1.0 and -1.0 <= z_ndc <= 1.0 and dist > 0.1:
                inside += 1
            else:
                out_info.append((idx, pt, f"ndc=({x_ndc:.2f},{y_ndc:.2f},{z_ndc:.2f})"))

        ok = inside == exp
        details.append((sid, exp, inside, out_info))
        if not ok:
            failures.append(f"Shot {sid}: expected {exp} inside frustum, got {inside} | outside={out_info}")

    if failures:
        print("G12 FRUSTUM FAIL:")
        for f in failures:
            print(" -", f)
        return 1

    print(f"G12_FRUSTUM PASS (shots={len(shots)}, all expected_count objects inside camera frustum at mid-frame)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
