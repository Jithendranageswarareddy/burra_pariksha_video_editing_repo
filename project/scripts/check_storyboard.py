import json, math, os

path = os.path.join("project", "storyboard.json")
assert os.path.exists(path), f"Missing {path}"

with open(path, encoding="utf-8") as f:
    sb = json.load(f)

shots = sb["shots"]
assert len(shots) >= 20, f"Too few shots: {len(shots)}"

def norm_vec(p, l):
    v = [l[k] - p[k] for k in range(3)]
    m = math.sqrt(sum(c * c for c in v)) or 1.0
    return [c / m for c in v]

crowd_shots = 0
shaft_shots = 0
lengths = []
g6b_min_angle = 999.0

for i, s in enumerate(shots):
    for req in ("id", "t_start", "t_end", "shot_type", "camera", "light", "characters", "expected_count", "animation", "subtitle", "sfx"):
        assert req in s, f"Shot {i} missing {req}"
    dur = s["t_end"] - s["t_start"]
    assert 1.5 <= dur <= 4.0, f"Shot {s['id']} duration {dur:.2f}s out of [1.5, 4.0]s"
    lengths.append(dur)

    cam = s["camera"]
    for ck in ("type", "pos_start", "pos_end", "lookat_start", "lookat_end", "fov_start", "fov_end"):
        assert ck in cam, f"Shot {s['id']} camera missing {ck}"
    if i > 0:
        prev_cam = shots[i - 1]["camera"]
        assert cam["type"] != prev_cam["type"], f"Consecutive same camera.type at shot {s['id']}: {cam['type']}"
        # G6b: consecutive shots must differ in camera angle by >=25 deg OR in focal length by >=30%
        v0 = norm_vec(prev_cam["pos_end"], prev_cam["lookat_end"])
        v1 = norm_vec(cam["pos_start"], cam["lookat_start"])
        dot = max(-1.0, min(1.0, sum(a * b for a, b in zip(v0, v1))))
        angle_deg = math.degrees(math.acos(dot))
        f0 = 1.0 / math.tan(math.radians(prev_cam["fov_end"] / 2.0))
        f1 = 1.0 / math.tan(math.radians(cam["fov_start"] / 2.0))
        focal_pct = abs(f1 - f0) / f0
        g6b_min_angle = min(g6b_min_angle, angle_deg)
        assert angle_deg >= 25.0 or focal_pct >= 0.30, (
            f"G6b FAIL at shot {shots[i-1]['id']}->{s['id']}: angle={angle_deg:.1f}deg (<25), focal_delta={focal_pct*100:.1f}% (<30%)"
        )

    path_len = math.sqrt(sum((b - a) ** 2 for a, b in zip(cam["pos_start"], cam["pos_end"])))
    fov_delta = abs(cam["fov_end"] - cam["fov_start"])
    assert path_len >= 0.8 or fov_delta >= 8.0, f"Shot {s['id']} static camera: path={path_len:.2f}m fov_delta={fov_delta}"

    if s["characters"].get("count", 0) >= 30 and s["characters"].get("instanced_crowd"):
        crowd_shots += 1
    if s["light"].get("visible_light_shaft"):
        shaft_shots += 1

    for ch in s["subtitle"]["words"]:
        if 0x0C00 <= ord(ch) <= 0x0C7F:
            raise AssertionError(f"Telugu Unicode found in shot {s['id']} subtitle")

crowd_pct = 100.0 * crowd_shots / len(shots)
assert crowd_pct >= 40.0, f"Crowd shots (30+) {crowd_pct:.1f}% < 40%"
assert shaft_shots >= 3, f"Light shaft shots {shaft_shots} < 3"

print(
    f"G4 + G6b PASS (shots={len(shots)}, avg_len={sum(lengths)/len(lengths):.2f}s, "
    f"crowd_30plus={crowd_pct:.1f}% [{crowd_shots}/{len(shots)}], light_shafts={shaft_shots})"
)
