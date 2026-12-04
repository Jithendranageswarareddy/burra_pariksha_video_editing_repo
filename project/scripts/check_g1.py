import json, os, sys

md_path = os.path.join("project", "reference_analysis.md")
json_path = os.path.join("project", "reference_metrics.json")

assert os.path.exists(md_path), f"Missing {md_path}"
assert os.path.exists(json_path), f"Missing {json_path}"

with open(md_path, "r", encoding="utf-8") as f:
    lines = [l.strip() for l in f if l.strip().startswith("|")]

# Skip header and divider
rows = lines[2:]
assert len(rows) >= 50, f"Expected >= 50 rows, got {len(rows)}"
for idx, r in enumerate(rows):
    cols = [c.strip() for c in r.strip("|").split("|")]
    assert len(cols) == 6 and all(cols), f"Row {idx+1} missing fields: {cols}"

with open(json_path, "r", encoding="utf-8") as f:
    metrics = json.load(f)

for key in (
    "avg_shot_length_sec",
    "pct_shots_with_crowd_20plus",
    "pct_shots_with_visible_light_shaft",
    "avg_camera_displacement_m_per_sec_target",
):
    assert key in metrics, f"Missing {key} in metrics"

print(f"G1 PASS ({len(rows)} rows validated, metrics={json_path})")
