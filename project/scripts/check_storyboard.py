import json, math, os

path = os.path.join("project", "storyboard.json")
assert os.path.exists(path), f"Missing {path}"

with open(path, encoding="utf-8") as f:
    sb = json.load(f)

shots = sb["shots"]
assert len(shots) >= 20, f"Too few shots: {len(shots)}"

crowd_shots = 0
shaft_shots = 0
lengths = []

for i, s in enumerate(shots):
    for req in ("id", "t_start", "t_end", "shot_type", "camera", "light", "characters", "animation", "subtitle", "sfx"):
        assert req in s, f"Shot {i} missing {req}"
    dur = s["t_end"] - s["t_start"]
    assert 1.5 <= dur <= 4.0, f"Shot {s['id']} duration {dur:.2f}s out of [1.5, 4.0]s"
    lengths.append(dur)

    cam = s["camera"]
    for ck in ("type", "pos_start", "pos_end", "lookat_start", "lookat_end", "fov_start", "fov_end"):
        assert ck in cam, f"Shot {s['id']} camera missing {ck}"
    if i > 0:
        assert cam["type"] != shots[i - 1]["camera"]["type"], f"Consecutive same camera.type at shot {s['id']}: {cam['type']}"

    path_len = math.sqrt(sum((b - a) ** 2 for a, b in zip(cam["pos_start"], cam["pos_end"])))
    fov_delta = abs(cam["fov_end"] - cam["fov_start"])
    assert path_len >= 0.8 or fov_delta >= 8.0, f"Shot {s['id']} static camera: path={path_len:.2f}m fov_delta={fov_delta}"

    if s["characters"].get("count", 0) >= 20 and s["characters"].get("instanced_crowd"):
        crowd_shots += 1
    if s["light"].get("visible_light_shaft"):
        shaft_shots += 1

    # No Telugu Unicode in storyboard subtitles
    for ch in s["subtitle"]["words"]:
        if 0x0C00 <= ord(ch) <= 0x0C7F:
            raise AssertionError(f"Telugu Unicode found in shot {s['id']} subtitle")

crowd_pct = 100.0 * crowd_shots / len(shots)
assert crowd_pct >= 40.0, f"Crowd shots {crowd_pct:.1f}% < 40%"
assert shaft_shots >= 3, f"Light shaft shots {shaft_shots} < 3"

print(
    f"G4 PASS (shots={len(shots)}, avg_len={sum(lengths)/len(lengths):.2f}s, "
    f"crowd_pct={crowd_pct:.1f}% [{crowd_shots}/{len(shots)}], light_shafts={shaft_shots})"
)
