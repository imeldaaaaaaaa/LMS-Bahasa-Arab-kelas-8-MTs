# Panduan Gambar 3D

Website sudah siap memakai gambar 3D. **Tanpa gambar pun tetap tampil** (memakai emoji sebagai cadangan). Begitu file gambar diletakkan di folder `assets/img/3d/` dengan nama yang tepat, gambar otomatis muncul menggantikan emoji — tanpa mengubah kode.

## Daftar file (nama harus persis, huruf kecil)
| File | Dipakai di | Ukuran saran | Latar |
|---|---|---|---|
| `hero-boy.png` | Beranda (siswa laki-laki) | tinggi ±800 px | **transparan** |
| `hero-girl.png` | Beranda (siswi berhijab) | tinggi ±800 px | **transparan** |
| `unit-hobi.png` | Kartu & banner Unit 1 | 400×400 | transparan |
| `unit-olahraga.png` | Unit 2 | 400×400 | transparan |
| `unit-profesi.png` | Unit 3 | 400×400 | transparan |
| `unit-kesehatan.png` | Unit 4 | 400×400 | transparan |
| `game-susun.png` | Kartu game Susun Kata | 300×300 | transparan |
| `game-memori.png` | Pasangan Memori | 300×300 | transparan |
| `game-dengar.png` | Dengar & Tebak | 300×300 | transparan |
| `game-kilat.png` | Kilat 60 Detik | 300×300 | transparan |
| `daily-trophy.png` | Tantangan Hari Ini | 300×300 | transparan |

Format `.webp` dengan nama sama juga dikenali (dicoba kalau `.png` tidak ada). Usahakan tiap file < 300 KB (kompres di squoosh.app atau tinypng.com).

## Prompt untuk Gemini (gaya seragam)
Awali SEMUA prompt dengan gaya ini supaya konsisten:

> "3D rendered illustration, cute Pixar-style, soft glossy plastic look, rounded friendly shapes, soft studio lighting, vibrant colors, isolated on a plain solid white background, no text, no watermark, centered, full object visible"

**hero-boy:** + "a cheerful Indonesian Islamic junior high school boy (MTs) wearing a black peci cap and white shirt with navy trousers, holding an Arabic language textbook, waving, full body"
**hero-girl:** + "a cheerful Indonesian Islamic junior high school girl wearing a white hijab, white shirt and navy skirt, holding a textbook and a pencil, smiling, full body"
**unit-hobi:** + "a painter's palette with brush, a camera and a book, small cluster"
**unit-olahraga:** + "a football, a basketball and a whistle, small cluster"
**unit-profesi:** + "a doctor's stethoscope, a briefcase and a chef hat, small cluster"
**unit-kesehatan:** + "a red heart with a pulse line, a first aid kit and an apple, small cluster"
**game-susun:** + "colorful jigsaw puzzle pieces joined together"
**game-memori:** + "two playing cards with a star, one face-up one face-down"
**game-dengar:** + "big glossy headphones"
**game-kilat:** + "a glossy lightning bolt with a stopwatch"
**daily-trophy:** + "a golden trophy cup with a star"

## Latar transparan
Gemini biasanya menghasilkan latar putih. Hapus latarnya (gratis): remove.bg, Canva (Background Remover), atau Photoroom, lalu simpan sebagai **PNG**. Untuk ikon unit/game, latar putih polos akan terlihat seperti kotak putih di atas kartu berwarna — jadi sebaiknya tetap dihapus.

## Cara mengunggah ke GitHub
Repository → folder `assets/img/3d/` (sudah ada) → **Add file → Upload files** → tarik semua gambar → Commit. Vercel akan deploy otomatis; tekan Ctrl+Shift+R.
