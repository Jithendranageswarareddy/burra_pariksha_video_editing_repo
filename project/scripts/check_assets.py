import json, os

with open(r"project\storyboard.json", encoding="utf-8") as f:
    sb = json.load(f)
with open(r"project\manifest.json", encoding="utf-8") as f:
    mf = json.load(f)

manifest_paths = {a["local_path"] for a in mf["assets"]}
checked = set()

for s in sb["shots"]:
    for ap in s["characters"]["assets"]:
        assert os.path.exists(ap), f"Missing asset on disk for shot {s['id']}: {ap}"
        assert ap in manifest_paths, f"Asset not in manifest.json: {ap}"
        if os.path.isdir(ap):
            files = os.listdir(ap)
            assert any("albedo" in fn for fn in files) and any("normal" in fn for fn in files), f"Incomplete PBR set in {ap}: {files}"
        else:
            assert os.path.getsize(ap) > 1000, f"Suspiciously small asset {ap}"
        checked.add(ap)

# Verify true non-empty licenses recorded for every asset
for a in mf["assets"]:
    assert a.get("license") and a.get("source_url") and a.get("file_size_bytes", 0) > 0, f"Incomplete manifest record: {a}"

print(f"G5 PASS (verified={len(checked)} unique storyboard asset paths, manifest_total={len(mf['assets'])})")
