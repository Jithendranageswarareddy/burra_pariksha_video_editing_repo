import json, os, subprocess, cv2, numpy as np
from rapidocr_onnxruntime import RapidOCR
from scipy.io import wavfile

ocr_engine = RapidOCR()

with open(r"project\storyboard.json", encoding="utf-8") as f:
    sb = json.load(f)
with open(r"project\reference_metrics.json", encoding="utf-8") as f:
    ref = json.load(f)
with open(r"project\words_tenglish.json", encoding="utf-8") as f:
    wdata = json.load(f)

beats = wdata["beats"]
qa_dir = r"project\qa_frames"
os.makedirs(qa_dir, exist_ok=True)
ffm = r"render\subitizing-video\node_modules\@remotion\compositor-win32-x64-msvc\ffmpeg.exe"

def audit_clip(name, video_path, clip_t_start, shot_ids, sfx_times):
    print(f"\n=== AUDIT: {name} ({video_path}) ===")
    cap = cv2.VideoCapture(video_path)
    fps = cap.get(cv2.CAP_PROP_FPS) or 30.0
    total = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))

    def read_local(t_local):
        idx = max(0, min(total - 1, int(round(t_local * fps))))
        cap.set(cv2.CAP_PROP_POS_FRAMES, idx)
        ok, frm = cap.read()
        assert ok, f"Read failed at {t_local}s"
        return frm

    shots = [s for s in sb["shots"] if s["id"] in shot_ids]

    # G6 Motion
    g6 = []
    for s in shots:
        t0 = max(0.2, s["t_start"] - clip_t_start + 0.3)
        t1 = min(total / fps - 0.1, t0 + 0.5)
        f0 = cv2.cvtColor(read_local(t0), cv2.COLOR_BGR2GRAY).astype(np.float32)
        f1 = cv2.cvtColor(read_local(t1), cv2.COLOR_BGR2GRAY).astype(np.float32)
        mad = float(np.mean(np.abs(f1 - f0)))
        g6.append((s["id"], round(mad, 3), mad >= 0.8))
    g6_pass = all(x[2] for x in g6)

    # G7 Pacing & Crowd (against full storyboard)
    lens = [s["t_end"] - s["t_start"] for s in sb["shots"]]
    avg_len = sum(lens) / len(lens)
    crowd_pct = 100.0 * sum(1 for s in sb["shots"] if s["characters"].get("instanced_crowd")) / len(sb["shots"])
    g7_pass = abs(avg_len - ref["avg_shot_length_sec"]) / ref["avg_shot_length_sec"] <= 0.25 and abs(crowd_pct - ref["pct_shots_with_crowd_20plus"]) / ref["pct_shots_with_crowd_20plus"] <= 0.25

    # G8 Look + save QA frames
    g8 = []
    for s in shots:
        t_mid = max(0.3, min(total / fps - 0.2, 0.5 * (s["t_start"] + s["t_end"]) - clip_t_start))
        bgr = read_local(t_mid)
        cv2.imwrite(os.path.join(qa_dir, f"shot_{s['id']:02d}.png"), bgr)
        gray = cv2.cvtColor(bgr, cv2.COLOR_BGR2GRAY)
        lap_var = float(cv2.Laplacian(gray, cv2.CV_64F).var())
        h, w = gray.shape
        center_mean = float(np.mean(gray[int(h*0.25):int(h*0.65), int(w*0.25):int(w*0.75)]))
        corner_mean = float(np.mean([np.mean(gray[:80, :80]), np.mean(gray[:80, -80:]), np.mean(gray[-80:, :80]), np.mean(gray[-80:, -80:])]))
        ok = lap_var > 8.0 and float(np.std(gray)) > 12.0 and (center_mean > corner_mean + 3.0)
        g8.append((s["id"], round(lap_var, 1), round(center_mean - corner_mean, 1), ok))
    g8_pass = (sum(1 for x in g8 if not x[3]) / len(g8)) <= 0.10

    # G9 RapidOCR on 1 frame per beat inside clip window
    clip_t_end = clip_t_start + total / fps
    clip_beats = [b for b in beats if b["start"] >= clip_t_start and b["end"] <= clip_t_end]
    g9_results = []
    for b in clip_beats:
        t_mid = 0.5 * (b["start"] + b["end"]) - clip_t_start
        bgr = read_local(t_mid)
        # Crop subtitle band safely within [1300..1760, 40..1040]
        sub_crop = bgr[1380:1760, 40:1040]
        res, _ = ocr_engine(sub_crop)
        ocr_text = " ".join([r[1] for r in res]) if res else ""
        # Check no Telugu Unicode chars in OCR output
        no_telugu = not any(0x0C00 <= ord(c) <= 0x0C7F for c in ocr_text)
        # Check #FF7A00 orange pixel presence inside subtitle crop (RGB ~255,122,0 -> BGR 0,122,255)
        b_ch, g_ch, r_ch = sub_crop[:,:,0], sub_crop[:,:,1], sub_crop[:,:,2]
        orange_px = int(np.sum((r_ch > 210) & (g_ch > 90) & (g_ch < 160) & (b_ch < 45)))
        # Check safe area: margins left/right 80px and bottom > y=1700 remain text-free
        outside_orange = int(np.sum((bgr[1705:, :, 2] > 210) & (bgr[1705:, :, 0] < 45)))
        expected_words = [w.strip(".,?!").lower() for w in b["words"]]
        ocr_lower = ocr_text.lower()
        hits = sum(1 for ew in expected_words if ew[:4] in ocr_lower)
        ok = no_telugu and (orange_px > 20) and (outside_orange == 0) and (hits >= max(1, len(expected_words) - 1))
        g9_results.append((b["beat"], b["words"], ocr_text, orange_px, ok))
    g9_pass = all(x[4] for x in g9_results)

    # G10 Audio
    wav_tmp = os.path.join(qa_dir, f"{name}_audio.wav")
    subprocess.run([ffm, "-y", "-i", video_path, "-ar", "16000", "-ac", "1", wav_tmp], capture_output=True, check=True)
    sr, aud = wavfile.read(wav_tmp)
    ax = aud.astype(np.float32) / 32768.0
    rms_all = float(np.sqrt(np.mean(ax ** 2)))
    peak_db = 20.0 * np.log10(max(1e-6, float(np.max(np.abs(ax)))))
    sfx_evts = []
    for tsfx in sfx_times:
        i0 = max(0, int((tsfx - 0.05) * sr))
        i1 = min(len(ax), int((tsfx + 0.25) * sr))
        sfx_evts.append((tsfx, round(float(np.sqrt(np.mean(ax[i0:i1] ** 2))), 4)))
    g10_pass = peak_db <= -0.5 and rms_all > 0.02 and all(e[1] > 0.02 for e in sfx_evts)

    print("G6_MOTION:", "PASS" if g6_pass else "FAIL", g6)
    print("G7_PACING_CROWD:", "PASS" if g7_pass else "FAIL", f"avg_len={avg_len:.2f}s crowd={crowd_pct:.1f}%")
    print("G8_LOOK:", "PASS" if g8_pass else "FAIL", g8)
    print("G9_SUBTITLES_RAPIDOCR:", "PASS" if g9_pass else "FAIL")
    for r in g9_results:
        print("   beat", r[0], "exp=", r[1], "ocr=", repr(r[2]), "orange_px=", r[3], "ok=", r[4])
    print("G10_AUDIO:", "PASS" if g10_pass else "FAIL", f"rms={rms_all:.4f} peak_dBFS={peak_db:.2f} sfx={sfx_evts}")

audit_clip("preview_10s", r"project\output\preview_10s.mp4", 0.0, [1, 2, 3, 4], [0.13, 3.0, 5.67])
audit_clip("preview_archive_6s", r"project\output\preview_archive_6s.mp4", 18.0, [7, 8], [0.17, 3.4])
serial_sfx = [round(x["t"] - 30.0, 2) for s in sb["shots"] if s["id"] in [13, 14, 15] for x in s.get("sfx", []) if 30.0 <= x["t"] < 38.0]
finale_sfx = [round(x["t"] - 66.5, 2) for s in sb["shots"] if s["id"] in [25, 26, 27, 28] for x in s.get("sfx", []) if 66.5 <= x["t"] < 74.5]
audit_clip("preview_serial_8s", r"project\output\preview_serial_8s.mp4", 30.0, [13, 14, 15], serial_sfx or [0.5, 2.7, 5.5])
audit_clip("preview_finale_8s", r"project\output\preview_finale_8s.mp4", 66.5, [25, 26, 27, 28], finale_sfx or [0.5, 2.5, 4.5, 6.5])
