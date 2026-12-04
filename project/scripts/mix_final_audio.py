import json
import os
import subprocess
import numpy as np
from scipy.io import wavfile

SR = 48000
FFM = r"render\subitizing-video\node_modules\@remotion\compositor-win32-x64-msvc\ffmpeg.exe"
SFX_DIR = r"render\subitizing-video\public\audio\sfx"


def load_audio_48k_stereo(path: str) -> np.ndarray:
    tmp = path + ".tmp48k.wav"
    subprocess.run([FFM, "-y", "-i", path, "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s16le", tmp], capture_output=True, check=True)
    _, data = wavfile.read(tmp)
    os.remove(tmp)
    return data.astype(np.float32) / 32768.0


def main():
    with open(r"project\storyboard.json", encoding="utf-8") as f:
        sb = json.load(f)
    with open(r"render\subitizing-video\production\11_sound_design.json", encoding="utf-8") as f:
        sd = json.load(f)

    nar_path = os.path.join("render", "subitizing-video", "public", sd["narration"]["path"])
    bgm_path = os.path.join("render", "subitizing-video", "public", sd["bgm"]["path"])

    nar = load_audio_48k_stereo(nar_path) * float(sd["narration"].get("volume", 1.0))
    n_samples = len(nar)

    bgm_raw = load_audio_48k_stereo(bgm_path)
    # Tile or trim BGM to match narration length
    reps = int(np.ceil(n_samples / len(bgm_raw)))
    bgm = np.tile(bgm_raw, (reps, 1))[:n_samples]

    # Sidechain envelope: duck BGM -18 dB (0.125x) whenever voice is active, smooth 80ms release
    nar_mono = np.abs(nar).mean(axis=1)
    win = int(0.08 * SR)
    env = np.convolve(nar_mono, np.ones(win, dtype=np.float32) / win, mode="same")
    is_speech = np.clip(env / 0.015, 0.0, 1.0)
    bgm_gain = 0.22 * (1.0 - is_speech) + 0.125 * is_speech
    # 1s fade in, 2s fade out
    fade_in = np.minimum(1.0, np.arange(n_samples, dtype=np.float32) / SR)
    fade_out = np.minimum(1.0, np.arange(n_samples - 1, -1, -1, dtype=np.float32) / (2.0 * SR))
    bgm *= (bgm_gain * fade_in * fade_out)[:, None]

    mix = nar + bgm

    # Preload SFX clips and trim lead-in for impact/whoosh
    sfx_cache = {}
    for fname in os.listdir(SFX_DIR):
        if fname.endswith(".ogg"):
            name = fname[:-4]
            arr = load_audio_48k_stereo(os.path.join(SFX_DIR, fname))
            # Find first sample above 15% of clip peak so transient lands right on t_sfx
            peak = float(np.max(np.abs(arr)))
            idx_hit = np.argmax(np.max(np.abs(arr), axis=1) > 0.15 * peak)
            arr = arr[max(0, int(idx_hit) - int(0.02 * SR)):]
            sfx_cache[name] = arr

    new_sd_sfx = []
    for s in sb["shots"]:
        for evt in s.get("sfx", []):
            tsfx = float(evt["t"])
            sname = evt["name"]
            clip = sfx_cache[sname]
            # Normalize each SFX clip to peak 0.48 so every event has a clear audible jump without clipping
            c_peak = max(1e-5, float(np.max(np.abs(clip))))
            scaled = clip * (0.48 / c_peak)
            i0 = int(round(tsfx * SR))
            i1 = min(n_samples, i0 + len(scaled))
            if i1 > i0:
                mix[i0:i1] += scaled[: i1 - i0]
            new_sd_sfx.append({
                "id": f"shot_{s['id']:02d}_{sname}",
                "path": f"audio/sfx/{sname}.ogg",
                "frame": int(round(tsfx * 30)),
                "volume": 0.45,
                "reason": f"Storyboard shot {s['id']} {sname}",
            })

    # Update 11_sound_design.json to stay synchronized with storyboard.json
    sd["sfx"] = new_sd_sfx
    with open(r"render\subitizing-video\production\11_sound_design.json", "w", encoding="utf-8") as f:
        json.dump(sd, f, indent=2)

    # Soft peak limit to -1.5 dBFS
    max_amp = float(np.max(np.abs(mix)))
    target_peak = 10 ** (-1.5 / 20.0)
    if max_amp > target_peak:
        mix *= target_peak / max_amp

    mix_wav = r"project\output\final_audio_mix.wav"
    wavfile.write(mix_wav, SR, np.clip(mix * 32767.0, -32768, 32767).astype(np.int16))

    # Mux clean video + new audio mix into final_video.mp4
    tmp_vid = r"project\output\final_video_tmp.mp4"
    subprocess.run([
        FFM, "-y",
        "-i", r"project\output\final_video.mp4",
        "-i", mix_wav,
        "-map", "0:v:0", "-map", "1:a:0",
        "-c:v", "copy", "-c:a", "aac", "-b:a", "192k",
        "-shortest", "-movflags", "+faststart",
        tmp_vid,
    ], check=True)
    os.replace(tmp_vid, r"project\output\final_video.mp4")
    print(f"Muxed {len(new_sd_sfx)} storyboard SFX events into project/output/final_video.mp4")


if __name__ == "__main__":
    main()
