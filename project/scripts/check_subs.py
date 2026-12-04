import json, os, numpy as np
from scipy.io import wavfile

path = os.path.join("project", "words_tenglish.json")
assert os.path.exists(path), f"Missing {path}"

with open(path, encoding="utf-8") as f:
    data = json.load(f)

assert data.get("method") == "torchaudio.pipelines.MMS_FA", f"Unexpected alignment method: {data.get('method')}"
words = data["words"]
beats = data["beats"]
assert len(words) == 153, f"Expected 153 words, got {len(words)}"
assert len(beats) >= 51, f"Expected >= 51 beats, got {len(beats)}"

# 1. Zero characters in Telugu Unicode block (U+0C00..U+0C7F)
for idx, w in enumerate(words):
    for ch in w["word"]:
        if 0x0C00 <= ord(ch) <= 0x0C7F:
            raise AssertionError(f"Telugu Unicode char {ch} found in word {idx}: {w}")
    assert "start" in w and "end" in w and w["end"] > w["start"], f"Bad timestamps at {idx}: {w}"

# 2. Every beat has 2-4 words and exactly 1 key_word
for b in beats:
    assert 2 <= len(b["words"]) <= 4, f"Beat {b['beat']} has {len(b['words'])} words"
    assert b["key_word"] in b["words"], f"Beat {b['beat']} missing key_word {b['key_word']}"

# 3. Every word timestamp must fall inside detected speech in voiceover audio
wav_path = r"C:\Users\jithendra\.gemini\antigravity\brain\5fea3745-6dfe-42f3-a3af-c9a2506674d1\scratch\voiceover_16k.wav"
sr, audio = wavfile.read(wav_path)
samples = audio.astype(np.float32) / 32768.0

low_speech_words = []
for idx, w in enumerate(words):
    s0 = max(0, int(w["start"] * sr))
    s1 = min(len(samples), int(w["end"] * sr))
    seg = samples[s0:s1]
    peak = float(np.max(np.abs(seg))) if len(seg) > 0 else 0.0
    rms = float(np.sqrt(np.mean(seg ** 2))) if len(seg) > 0 else 0.0
    if rms < 0.015 or peak < 0.04:
        low_speech_words.append((idx, w["word"], round(rms, 4), round(peak, 4)))
assert not low_speech_words, f"Words falling outside detected speech: {low_speech_words}"

# 4. No gap > 0.4s between consecutive words unless real audio silence
gaps_checked = 0
for i in range(len(words) - 1):
    gap = round(words[i + 1]["start"] - words[i]["end"], 3)
    if gap > 0.4:
        s0 = int((words[i]["end"] + 0.08) * sr)
        s1 = int((words[i + 1]["start"] - 0.08) * sr)
        seg = samples[s0:s1]
        rms = float(np.sqrt(np.mean(seg ** 2))) if len(seg) > 0 else 0.0
        assert rms < 0.02, f"Unexplained gap {gap}s between {words[i]['word']} and {words[i+1]['word']} (RMS={rms:.4f})"
        gaps_checked += 1

# 5. Manual 10-word spot check against independently measured acoustic speech onsets (max drift <= 0.15s)
SPOT_CHECK_10 = [
    (0, "Highway", 0.200),
    (6, "Akkada", 3.130),
    (12, "Kaanii", 5.930),
    (37, "Dheeni", 18.590),
    (69, "Mana", 32.930),
    (90, "Platelo", 44.070),
    (104, "Traylo", 50.920),
    (119, "parallel", 57.080),
    (139, "Comment", 67.830),
    (148, "Burra", 72.320),
]

max_drift = 0.0
for idx, label, ref_onset in SPOT_CHECK_10:
    w = words[idx]
    assert w["word"] == label, f"Mismatch at {idx}: {w['word']} != {label}"
    drift = round(abs(w["start"] - ref_onset), 3)
    max_drift = max(max_drift, drift)
    assert drift <= 0.15, f"Spot check drift too large for {label}: {drift}s > 0.15s"

print(f"G2 PASS (method=MMS_FA, words={len(words)}, beats={len(beats)}, all_in_speech=True, gaps_verified={gaps_checked}, spot_check_max_drift={max_drift:.3f}s)")
