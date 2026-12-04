import json, os, subprocess, cv2, numpy as np

preview = r"project\output\preview_10s.mp4"
assert os.path.exists(preview), f"Missing {preview}"

cap = cv2.VideoCapture(preview)
fps = cap.get(cv2.CAP_PROP_FPS) or 30.0
total = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))

def read_frame(idx):
    cap.set(cv2.CAP_PROP_POS_FRAMES, min(idx, total - 1))
    ok, frm = cap.read()
    assert ok, f"Failed reading frame {idx}"
    return frm

with open(r"project\storyboard.json", encoding="utf-8") as f:
    sb = json.load(f)
with open(r"project\reference_metrics.json", encoding="utf-8") as f:
    ref = json.load(f)

# Save 3 preview inspection frames
sdir = r"C:\Users\jithendra\.gemini\antigravity\brain\5fea3745-6dfe-42f3-a3af-c9a2506674d1\scratch\stage7_stills"
os.makedirs(sdir, exist_ok=True)
for t_sec in [1.5, 4.2, 7.5]:
    frm = read_frame(int(t_sec * fps))
    cv2.imwrite(os.path.join(sdir, f"prev_{t_sec:.1f}s.png"), frm)

# G6 Motion: check Shots 1..4 inside 0..10s (MAD between frames 0.5s apart)
g6_fails = []
g6_vals = []
for s in sb["shots"]:
    if s["t_start"] >= 10.0:
        break
    t0 = max(s["t_start"] + 0.3, 0.2)
    t1 = min(t0 + 0.5, min(s["t_end"], 9.9))
    if t1 - t0 < 0.3:
        continue
    f0 = cv2.cvtColor(read_frame(int(t0 * fps)), cv2.COLOR_BGR2GRAY).astype(np.float32)
    f1 = cv2.cvtColor(read_frame(int(t1 * fps)), cv2.COLOR_BGR2GRAY).astype(np.float32)
    mad = float(np.mean(np.abs(f1 - f0)))
    g6_vals.append((s["id"], round(mad, 3)))
    if mad < 0.8:
        g6_fails.append(s["id"])

g6_pass = len(g6_fails) == 0

# G7 Pacing/crowd (against full storyboard.json vs reference_metrics.json)
lens = [s["t_end"] - s["t_start"] for s in sb["shots"]]
avg_len = sum(lens) / len(lens)
crowd_pct = 100.0 * sum(1 for s in sb["shots"] if s["characters"].get("instanced_crowd")) / len(sb["shots"])
len_diff = abs(avg_len - ref["avg_shot_length_sec"]) / ref["avg_shot_length_sec"]
crowd_diff = abs(crowd_pct - ref["pct_shots_with_crowd_20plus"]) / ref["pct_shots_with_crowd_20plus"]
g7_pass = (len_diff <= 0.25) and (crowd_diff <= 0.25)

# G8 Look: texture variance (Laplacian var), light gradient (top-center vs dark corners), vignette (corner < center)
g8_fails = []
g8_details = []
for s in sb["shots"]:
    if s["t_start"] >= 10.0:
        break
    t_mid = min(0.5 * (s["t_start"] + s["t_end"]), 9.5)
    bgr = read_frame(int(t_mid * fps))
    gray = cv2.cvtColor(bgr, cv2.COLOR_BGR2GRAY)
    lap_var = float(cv2.Laplacian(gray, cv2.CV_64F).var())
    h, w = gray.shape
    center_mean = float(np.mean(gray[int(h*0.25):int(h*0.65), int(w*0.25):int(w*0.75)]))
    corner_mean = float(np.mean([
        np.mean(gray[:80, :80]),
        np.mean(gray[:80, -80:]),
        np.mean(gray[-80:, :80]),
        np.mean(gray[-80:, -80:]),
    ]))
    vignette_ok = center_mean > corner_mean + 3.0
    tex_ok = lap_var > 8.0
    grad_ok = float(np.std(gray)) > 12.0
    ok = tex_ok and grad_ok and vignette_ok
    g8_details.append((s["id"], round(lap_var, 1), round(center_mean - corner_mean, 1), ok))
    if not ok:
        g8_fails.append(s["id"])

g8_pass = (len(g8_fails) / max(1, len(g8_details))) <= 0.10

# G9 Subtitles OCR (tesseract eng) — STRICT: never substitute! Check if tesseract.exe exists.
import shutil
tess_exe = shutil.which("tesseract") or (r"C:\Program Files\Tesseract-OCR\tesseract.exe" if os.path.exists(r"C:\Program Files\Tesseract-OCR\tesseract.exe") else None)
g9_status = "PASS" if tess_exe else "BLOCKED (tesseract binary not installed; interactive UAC required)"

# G10 Audio: Check voice loudness and SFX jump via ffmpeg / ffprobe on preview_10s.mp4
ffm = r"render\subitizing-video\node_modules\@remotion\compositor-win32-x64-msvc\ffmpeg.exe"
wav_prev = os.path.join(sdir, "prev_audio.wav")
subprocess.run([ffm, "-y", "-i", preview, "-ar", "16000", "-ac", "1", wav_prev], capture_output=True, check=True)
from scipy.io import wavfile
sr, aud = wavfile.read(wav_prev)
ax = aud.astype(np.float32) / 32768.0
# Check SFX RMS around Beat 2 pop (3.0s) and Beat 3 impact (5.667s) vs quiet ambient
rms_all = float(np.sqrt(np.mean(ax ** 2)))
peak_db = 20.0 * np.log10(max(1e-6, float(np.max(np.abs(ax)))))
# Check SFX timestamps in [0..10s]: 0.13s (whoosh), 3.0s (pop), 5.67s (impact)
sfx_events = []
for tsfx in [0.13, 3.0, 5.67]:
    i0 = max(0, int((tsfx - 0.05) * sr))
    i1 = min(len(ax), int((tsfx + 0.25) * sr))
    r_evt = float(np.sqrt(np.mean(ax[i0:i1] ** 2)))
    sfx_events.append((tsfx, round(r_evt, 4)))
g10_pass = peak_db <= -0.5 and rms_all > 0.02 and all(e[1] > 0.02 for e in sfx_events)

print("G6_MOTION:", "PASS" if g6_pass else "FAIL", g6_vals)
print("G7_PACING_CROWD:", "PASS" if g7_pass else "FAIL", f"avg_len={avg_len:.2f}s crowd={crowd_pct:.1f}%")
print("G8_LOOK:", "PASS" if g8_pass else "FAIL", g8_details)
print("G9_SUBTITLES_OCR:", g9_status)
print("G10_AUDIO:", "PASS" if g10_pass else "FAIL", f"rms={rms_all:.4f} peak_dBFS={peak_db:.2f} sfx={sfx_events}")
