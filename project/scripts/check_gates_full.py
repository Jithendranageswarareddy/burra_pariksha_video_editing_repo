import json
import os
import subprocess
import sys
import cv2
import numpy as np
from rapidocr_onnxruntime import RapidOCR
from scipy.io import wavfile

import check_g12_frustum

ocr_engine = RapidOCR()

with open(r"project\storyboard.json", encoding="utf-8") as f:
    sb = json.load(f)
with open(r"project\reference_metrics.json", encoding="utf-8") as f:
    ref = json.load(f)
with open(r"project\words_tenglish.json", encoding="utf-8") as f:
    wdata = json.load(f)
with open(r"project\input\video.json", encoding="utf-8") as f:
    vmeta = json.load(f)

beats = wdata["beats"]
shots = sb["shots"]
qa_dir = r"project\qa_frames"
os.makedirs(qa_dir, exist_ok=True)
ffm = r"render\subitizing-video\node_modules\@remotion\compositor-win32-x64-msvc\ffmpeg.exe"
ffp = r"render\subitizing-video\node_modules\@remotion\compositor-win32-x64-msvc\ffprobe.exe"


def main(video_path: str = r"project\output\final_video.mp4") -> int:
    # 0. Container, resolution, fps, duration vs voiceover
    probe = subprocess.run(
        [ffp, "-v", "error", "-show_entries", "format=duration:stream=codec_name,width,height,r_frame_rate", "-of", "json", video_path],
        capture_output=True, text=True, check=True,
    )
    pinfo = json.loads(probe.stdout)
    dur = float(pinfo["format"]["duration"])
    vo_dur = float(subprocess.run(
        [ffp, "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", vmeta["voiceover"]],
        capture_output=True, text=True, check=True,
    ).stdout.strip())
    dur_ok = abs(dur - vo_dur) <= 0.3
    print(f"CONTAINER: duration={dur:.3f}s vs voiceover={vo_dur:.3f}s (diff={dur - vo_dur:+.3f}s, ok={dur_ok}) streams={pinfo['streams']}")

    cap = cv2.VideoCapture(video_path)
    fps = cap.get(cv2.CAP_PROP_FPS) or 30.0
    total = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))

    def read_sec(t_sec: float):
        idx = max(0, min(total - 1, int(round(t_sec * fps))))
        cap.set(cv2.CAP_PROP_POS_FRAMES, idx)
        ok, frm = cap.read()
        assert ok, f"Read failed at {t_sec:.3f}s (frame {idx})"
        return frm

    # G6 Motion
    g6 = []
    for s in shots:
        t0 = max(0.1, s["t_start"] + 0.25)
        t1 = min(dur - 0.1, t0 + 0.5)
        f0 = cv2.cvtColor(read_sec(t0), cv2.COLOR_BGR2GRAY).astype(np.float32)
        f1 = cv2.cvtColor(read_sec(t1), cv2.COLOR_BGR2GRAY).astype(np.float32)
        mad = float(np.mean(np.abs(f1 - f0)))
        g6.append((s["id"], round(mad, 3), mad >= 0.8))
    g6_pass = all(x[2] for x in g6)

    # G7 Pacing & Crowd
    lens = [s["t_end"] - s["t_start"] for s in shots]
    avg_len = sum(lens) / len(lens)
    crowd_pct = 100.0 * sum(1 for s in shots if s["characters"].get("instanced_crowd")) / len(shots)
    g7_pass = (
        abs(avg_len - ref["avg_shot_length_sec"]) / ref["avg_shot_length_sec"] <= 0.25
        and abs(crowd_pct - ref["pct_shots_with_crowd_20plus"]) / ref["pct_shots_with_crowd_20plus"] <= 0.25
    )

    # G8 Look + save middle frame per shot (shot_01.png .. shot_28.png)
    g8 = []
    for s in shots:
        t_mid = max(0.1, min(dur - 0.1, 0.5 * (s["t_start"] + s["t_end"])))
        bgr = read_sec(t_mid)
        cv2.imwrite(os.path.join(qa_dir, f"shot_{s['id']:02d}.png"), bgr)
        gray = cv2.cvtColor(bgr, cv2.COLOR_BGR2GRAY)
        lap_var = float(cv2.Laplacian(gray, cv2.CV_64F).var())
        h, w = gray.shape
        center_mean = float(np.mean(gray[int(h * 0.25):int(h * 0.65), int(w * 0.25):int(w * 0.75)]))
        corner_mean = float(np.mean([
            np.mean(gray[:80, :80]), np.mean(gray[:80, -80:]),
            np.mean(gray[-80:, :80]), np.mean(gray[-80:, -80:]),
        ]))
        ok = lap_var > 8.0 and float(np.std(gray)) > 12.0 and (center_mean > corner_mean + 3.0)
        g8.append((s["id"], round(lap_var, 1), round(center_mean - corner_mean, 1), ok))
    g8_fail_pct = 100.0 * sum(1 for x in g8 if not x[3]) / len(g8)
    g8_pass = g8_fail_pct <= 10.0

    # G9 RapidOCR across all 52 beats
    g9_results = []
    for b in beats:
        t_mid = min(dur - 0.1, 0.5 * (b["start"] + b["end"]))
        bgr = read_sec(t_mid)
        sub_crop = bgr[1380:1760, 40:1040]
        res, _ = ocr_engine(sub_crop)
        ocr_text = " ".join([r[1] for r in res]) if res else ""
        no_telugu = not any(0x0C00 <= ord(c) <= 0x0C7F for c in ocr_text)
        b_ch, g_ch, r_ch = sub_crop[:, :, 0], sub_crop[:, :, 1], sub_crop[:, :, 2]
        orange_px = int(np.sum((r_ch > 210) & (g_ch > 90) & (g_ch < 160) & (b_ch < 45)))
        outside_orange = int(np.sum((bgr[1705:, :, 2] > 210) & (bgr[1705:, :, 0] < 45)))
        expected_words = [w.strip(".,?!").lower() for w in b["words"]]
        ocr_lower = ocr_text.lower()
        hits = sum(1 for ew in expected_words if ew[:4] in ocr_lower)
        ok = no_telugu and (orange_px > 20) and (outside_orange == 0) and (hits >= max(1, len(expected_words) - 1))
        g9_results.append((b["beat"], b["words"], ocr_text, orange_px, ok))
    g9_pass = all(x[4] for x in g9_results)

    # G10 Audio
    wav_tmp = os.path.join(qa_dir, "final_video_audio.wav")
    subprocess.run([ffm, "-y", "-i", video_path, "-ar", "16000", "-ac", "1", wav_tmp], capture_output=True, check=True)
    sr, aud = wavfile.read(wav_tmp)
    ax = aud.astype(np.float32) / 32768.0
    rms_all = float(np.sqrt(np.mean(ax ** 2)))
    peak_db = 20.0 * np.log10(max(1e-6, float(np.max(np.abs(ax)))))
    sfx_evts = []
    for s in shots:
        for evt in s.get("sfx", []):
            tsfx = float(evt["t"])
            i0 = max(0, int((tsfx - 0.05) * sr))
            i1 = min(len(ax), int((tsfx + 0.25) * sr))
            ev_rms = round(float(np.sqrt(np.mean(ax[i0:i1] ** 2))), 4)
            sfx_evts.append((s["id"], tsfx, evt["name"], ev_rms, ev_rms > 0.02))
    g10_pass = peak_db <= -0.5 and rms_all > 0.02 and all(e[4] for e in sfx_evts)

    # G12 Frustum
    g12_code = check_g12_frustum.main()
    g12_pass = g12_code == 0

    print("\n=== FULL VIDEO GATE REPORT ===")
    print("G6_MOTION:", "PASS" if g6_pass else "FAIL", [x for x in g6 if not x[2]] or f"all {len(g6)} shots >= 0.8 MAD")
    print("G7_PACING_CROWD:", "PASS" if g7_pass else "FAIL", f"avg_len={avg_len:.2f}s crowd={crowd_pct:.1f}%")
    print("G8_LOOK:", "PASS" if g8_pass else "FAIL", f"fail_pct={g8_fail_pct:.1f}%", [x for x in g8 if not x[3]])
    print("G9_SUBTITLES_RAPIDOCR:", "PASS" if g9_pass else "FAIL", f"passed={sum(1 for x in g9_results if x[4])}/{len(g9_results)}", [x for x in g9_results if not x[4]])
    print("G10_AUDIO:", "PASS" if g10_pass else "FAIL", f"rms={rms_all:.4f} peak_dBFS={peak_db:.2f} failed_sfx={[e for e in sfx_evts if not e[4]]}")
    print("G12_FRUSTUM:", "PASS" if g12_pass else "FAIL")

    # Save structured JSON summary for qa_report.md generation
    summary = {
        "duration_sec": dur,
        "voiceover_sec": vo_dur,
        "duration_ok": dur_ok,
        "g6": g6,
        "g6_pass": g6_pass,
        "g7": {"avg_len": avg_len, "crowd_pct": crowd_pct, "pass": g7_pass},
        "g8": g8,
        "g8_fail_pct": g8_fail_pct,
        "g8_pass": g8_pass,
        "g9": g9_results,
        "g9_pass": g9_pass,
        "g10": {"rms": rms_all, "peak_dbfs": peak_db, "sfx": sfx_evts, "pass": g10_pass},
        "g12_pass": g12_pass,
    }
    with open(os.path.join(qa_dir, "full_qa_summary.json"), "w", encoding="utf-8") as f:
        json.dump(summary, f, indent=2)

    all_ok = dur_ok and g6_pass and g7_pass and g8_pass and g9_pass and g10_pass and g12_pass
    return 0 if all_ok else 1


if __name__ == "__main__":
    sys.exit(main(sys.argv[1] if len(sys.argv) > 1 else r"project\output\final_video.mp4"))
