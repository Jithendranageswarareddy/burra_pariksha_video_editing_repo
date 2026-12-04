import json, os, sys, numpy as np
from scipy.io import wavfile

path = os.path.join("project", "words_tenglish.json")
assert os.path.exists(path), f"Missing {path}"

with open(path, encoding="utf-8") as f:
    data = json.load(f)

words = data["words"]
beats = data["beats"]
assert len(words) > 0, "Empty words list"
assert len(beats) > 0, "Empty beats list"

# 1. Zero characters in Telugu Unicode block (U+0C00..U+0C7F)
for idx, w in enumerate(words):
    for ch in w["word"]:
        if 0x0C00 <= ord(ch) <= 0x0C7F:
            raise AssertionError(f"Telugu Unicode char {ch} found in word {idx}: {w}")
    assert "start" in w and "end" in w and w["end"] > w["start"], f"Bad timestamps at {idx}: {w}"

# 2. Check beat constraints: 2-4 words and exactly 1 valid key_word
for b in beats:
    assert 2 <= len(b["words"]) <= 4, f"Beat {b['beat']} has {len(b['words'])} words"
    assert b["key_word"] in b["words"], f"Beat {b['beat']} missing key_word {b['key_word']}"

# 3. Check gaps > 0.4s correspond to real audio pause in voiceover
wav = r"C:\Users\jithendra\.gemini\antigravity\brain\5fea3745-6dfe-42f3-a3af-c9a2506674d1\scratch\voiceover_16k.wav"
sr, audio = wavfile.read(wav)
samples = audio.astype(np.float32) / 32768.0

gaps_checked = 0
for i in range(len(words) - 1):
    gap = round(words[i + 1]["start"] - words[i]["end"], 3)
    if gap > 0.4:
        s0 = int(words[i]["end"] * sr)
        s1 = int(words[i + 1]["start"] * sr)
        seg = samples[s0:s1]
        rms = float(np.sqrt(np.mean(seg ** 2))) if len(seg) > 0 else 0.0
        assert rms < 0.02, f"Unexplained gap {gap}s between {words[i]['word']} and {words[i+1]['word']} (RMS={rms:.4f})"
        gaps_checked += 1

print(f"G2 PASS (words={len(words)}, beats={len(beats)}, audio_pause_gaps_verified={gaps_checked}, telugu_chars=0)")
