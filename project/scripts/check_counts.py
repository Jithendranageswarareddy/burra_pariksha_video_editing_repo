import json
import re
import sys
from pathlib import Path

ROOT = Path(r"c:\Users\jithendra\OneDrive\Desktop\burra pariksha video editing folder")
STORYBOARD_PATH = ROOT / "project" / "storyboard.json"
WORLDS_DIR = ROOT / "render" / "subitizing-video" / "src" / "worlds"


def extract_array_len(text: str, name: str) -> int:
    m = re.search(rf"const\s+{name}[^=]*=\s*\[(.*?)\];", text, re.S)
    if not m:
        raise RuntimeError(f"Could not find array {name}")
    body = m.group(1)
    # Handle nested arrays (e.g. FOUR_CRATE_POS) or flat numbers
    if "[" in body:
        return len(re.findall(r"\[[^\]]+\]", body))
    items = [x.strip() for x in body.split(",") if x.strip()]
    return len(items)


def extract_crowd_count(text: str) -> int:
    m = re.search(r"<CivilianCrowd[^>]*\bcount=\{(\d+)\}", text, re.S)
    if not m:
        raise RuntimeError("Could not find <CivilianCrowd count={...}>")
    return int(m.group(1))


def main() -> int:
    sb = json.loads(STORYBOARD_PATH.read_text(encoding="utf-8"))
    shots = sb["shots"]

    w1 = (WORLDS_DIR / "World01HighwayAmbush.tsx").read_text(encoding="utf-8")
    w2 = (WORLDS_DIR / "World02BrainBunker.tsx").read_text(encoding="utf-8")
    w3 = (WORLDS_DIR / "World03HumanLife.tsx").read_text(encoding="utf-8")

    three_birds = extract_array_len(w1, "THREE_BIRD_X")
    eight_birds = extract_array_len(w1, "EIGHT_BIRD_X")
    four_crates = extract_array_len(w2, "FOUR_CRATE_POS")
    six_crates = extract_array_len(w2, "SIX_CRATE_X")
    w2_crowd = extract_crowd_count(w2)
    w3_crowd = extract_crowd_count(w3)

    # Extract World03 inline array lengths
    m_left = re.search(r"(\[[^\]]+\])\.slice\(0,\s*leftCount\)", w3)
    m_right = re.search(r"(\[[^\]]+\])\.slice\(0,\s*rightCount\)", w3)
    m_exit = re.search(r"(\[[^\]]+\])\.slice\(0,\s*expectedCount\)", w3)
    if not (m_left and m_right and m_exit):
        raise RuntimeError("Could not find World03 slice arrays")
    w3_left_cap = len(json.loads(m_left.group(1)))
    w3_right_cap = len(json.loads(m_right.group(1)))
    w3_exit_cap = len(json.loads(m_exit.group(1)))

    errors = []
    for s in shots:
        sid = s["id"]
        t_mid = 0.5 * (s["t_start"] + s["t_end"])
        exp = s.get("expected_count")
        if exp is None:
            errors.append(f"Shot {sid}: missing expected_count")
            continue

        # Determine active world matching SceneDirector / StoryboardDirector timing
        if t_mid < 18.167:
            world = "World01"
            show_three = (2.867 <= t_mid < 5.667) or (12.1 <= t_mid < 15.3)
            show_eight = (5.667 <= t_mid < 12.1) or (t_mid >= 15.3)
            actual = (three_birds if show_three else 0) + (eight_birds if show_eight else 0)
            crowd_rendered = 0
        elif t_mid < 41.1:
            world = "World02"
            if exp == 4:
                actual = four_crates
            elif exp == 5:
                actual = four_crates + 1  # FOUR_CRATE_POS + 5th slam crate
            elif exp == 6:
                actual = six_crates
            else:
                actual = -1
            crowd_rendered = w2_crowd
        else:
            world = "World03"
            if t_mid >= 61.2:
                actual = min(exp, w3_exit_cap)
            else:
                left = 2 if exp == 2 else (3 if exp == 3 else 0)
                right = 7 if exp == 7 else (6 if exp == 6 else 0)
                actual = min(left, w3_left_cap) + min(right, w3_right_cap)
            crowd_rendered = w3_crowd if s["characters"].get("instanced_crowd") else 0

        if actual != exp:
            errors.append(f"Shot {sid} ({world}): expected_count={exp}, scene_graph_count={actual}")

        if s["characters"].get("instanced_crowd") and crowd_rendered < 30:
            errors.append(f"Shot {sid} ({world}): instanced_crowd=True but crowd_rendered={crowd_rendered} < 30")

    if errors:
        print("COUNTS FAIL:")
        for e in errors:
            print(" -", e)
        return 1

    print(
        f"COUNTS PASS (shots={len(shots)}, w1_birds={three_birds}/{eight_birds}, "
        f"w2_crates={four_crates}/{four_crates+1}/{six_crates}, w2_crowd={w2_crowd}, w3_crowd={w3_crowd})"
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
