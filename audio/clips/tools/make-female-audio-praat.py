#!/usr/bin/env python3
"""Suara perempuan versi 2: memakai algoritma 'Change gender' dari Praat (parselmouth),
yang menggeser nada DAN bentuk saluran suara (formant) secara terpisah sehingga hasilnya
lebih alami daripada sekadar menaikkan nada.
Pakai:  pip install praat-parselmouth && python3 tools/make-female-audio-praat.py [median_hz] [formant_ratio] [folder_keluaran]
"""
import json, os, subprocess, sys, tempfile
import parselmouth
from parselmouth.praat import call
base = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MEDIAN = float(sys.argv[1]) if len(sys.argv) > 1 else 205.0
RANGE = float(sys.argv[4]) if len(sys.argv) > 4 else 1.0
RATIO = float(sys.argv[2]) if len(sys.argv) > 2 else 1.15
out_dir = sys.argv[3] if len(sys.argv) > 3 else os.path.join(base, "audio", "clips")
os.makedirs(out_dir, exist_ok=True)
manifest = json.load(open(os.path.join(base, "audio", "manifest.json"), encoding="utf-8"))
female = {k[2:]: v for k, v in manifest.items() if k.startswith("f|")}
tmp = tempfile.mkdtemp()
for i, (text, fname) in enumerate(female.items(), 1):
    male = manifest.get(text)
    src = os.path.join(base, "audio", "clips", male)
    wav = os.path.join(tmp, "in.wav"); wav2 = os.path.join(tmp, "out.wav")
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", src, "-ac", "1", "-ar", "22050", wav], check=True)
    snd = parselmouth.Sound(wav)
    out = call(snd, "Change gender", 75, 450, RATIO, MEDIAN, RANGE, 1.0)
    out.save(wav2, "WAV")
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", wav2, "-af", "loudnorm=I=-18:TP=-2", "-ac", "1", "-ar", "22050",
                    "-codec:a", "libmp3lame", "-b:a", "48k", os.path.join(out_dir, fname)], check=True)
print("selesai:", len(female), "klip ->", out_dir, f"(median {MEDIAN} Hz, formant x{RATIO})")
