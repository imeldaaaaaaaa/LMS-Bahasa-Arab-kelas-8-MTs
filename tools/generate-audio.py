#!/usr/bin/env python3
"""Membuat audio MP3 Arab untuk seluruh teks materi memakai suara neural Piper (offline).

Persiapan (sekali):
  pip install piper-tts
  unduh model: https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/vits-piper-ar_JO-kareem-medium.tar.bz2
  (ekstrak; butuh ar_JO-kareem-medium.onnx dan .onnx.json) dan pasang ffmpeg.
Jalankan dari folder project:
  node tools/collect-arabic.mjs > audio/texts.json
  python3 tools/generate-audio.py --model /jalur/ar_JO-kareem-medium.onnx
File yang sudah ada dilewati; hasil: audio/clips/*.mp3 dan audio/manifest.json.
"""
import argparse, hashlib, io, json, os, subprocess, wave
from piper import PiperVoice, SynthesisConfig

ap = argparse.ArgumentParser()
ap.add_argument("--model", required=True)
ap.add_argument("--texts", default="audio/texts.json")
ap.add_argument("--out", default="audio")
ap.add_argument("--slow", type=float, default=1.12, help="length_scale (>1 = lebih lambat)")
a = ap.parse_args()

texts = json.load(open(a.texts, encoding="utf-8"))
os.makedirs(os.path.join(a.out, "clips"), exist_ok=True)
voice = PiperVoice.load(a.model, config_path=a.model + ".json")
cfg = SynthesisConfig(length_scale=a.slow, noise_scale=0.6, noise_w_scale=0.7)
cfg_short = SynthesisConfig(length_scale=a.slow * 1.35, noise_scale=0.6, noise_w_scale=0.7)
mpath = os.path.join(a.out, "manifest.json")
manifest = json.load(open(mpath, encoding="utf-8")) if os.path.exists(mpath) else {}

for i, t in enumerate(texts, 1):
    name = "a" + hashlib.sha1(t.encode("utf-8")).hexdigest()[:12] + ".mp3"
    dest = os.path.join(a.out, "clips", name)
    if not os.path.exists(dest):
        buf = io.BytesIO()
        with wave.open(buf, "wb") as w:
            short = len(t.split()) <= 2          # kata tunggal terdengar terlalu cepat -> perlambat + jeda akhir
            voice.synthesize_wav(t + " ،" if short else t, w, syn_config=cfg_short if short else cfg)
        subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "wav", "-i", "pipe:0",
                        "-af", "silenceremove=start_periods=1:start_threshold=-45dB,apad=pad_dur=0.15",
                        "-ac", "1", "-ar", "22050", "-codec:a", "libmp3lame", "-b:a", "40k", dest],
                       input=buf.getvalue(), check=True)
    manifest[t] = name
    if i % 50 == 0 or i == len(texts):
        print(f"{i}/{len(texts)}", flush=True)
json.dump(manifest, open(mpath, "w", encoding="utf-8"), ensure_ascii=False, indent=0)
print("selesai:", len(manifest), "klip")
