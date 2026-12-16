#!/usr/bin/env python3
"""Membuat versi suara perempuan untuk baris dialog penutur perempuan.
Suara dasar (kareem) digeser nada & formant-nya dengan ffmpeg (filter rubberband).
Pakai:  node tools/collect-female.mjs > audio/texts-female.json && python3 tools/make-female-audio.py
Klip tersimpan sebagai audio/clips/f_<nama>.mp3 dan didaftarkan di manifest dengan kunci "f|<teks>".
"""
import json, os, subprocess, sys
base = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
mpath = os.path.join(base, "audio", "manifest.json")
manifest = json.load(open(mpath, encoding="utf-8"))
texts = json.load(open(os.path.join(base, "audio", "texts-female.json"), encoding="utf-8"))
PITCH, FORMANT = 1.52, 1.10   # nada naik ±9 semiton (≈185 Hz), formant naik ±10%
for i, t in enumerate(texts, 1):
    src = manifest.get(t)
    if not src:
        print("lewati (tidak ada klip dasar):", t[:30]); continue
    name = "f_" + src
    dest = os.path.join(base, "audio", "clips", name)
    if not os.path.exists(dest):
        af = (f"rubberband=pitch={PITCH}:formant=preserved,"
              f"asetrate=22050*{FORMANT},aresample=22050,atempo={1/FORMANT:.5f}")
        subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", os.path.join(base, "audio", "clips", src),
                        "-af", af, "-ac", "1", "-ar", "22050", "-codec:a", "libmp3lame", "-b:a", "40k", dest], check=True)
    manifest["f|" + t] = name
json.dump(manifest, open(mpath, "w", encoding="utf-8"), ensure_ascii=False, indent=0)
print("klip perempuan:", sum(1 for k in manifest if k.startswith("f|")))
