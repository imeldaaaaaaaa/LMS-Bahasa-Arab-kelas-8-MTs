# Bahasa Arab MTs Kelas VIII — Media Pembelajaran Interaktif

Project website pembelajaran Bahasa Arab untuk MTs kelas VIII. Tampilan dibuat mengikuti konsep visual yang disepakati: hijau-teal, krem, aksen emas, kartu materi, progres, dan aktivitas interaktif.

Konten inti merujuk pada **Buku Siswa Bahasa Arab MTs Kelas VIII**, Kementerian Agama RI (2025). Unit yang tersedia:

1. **الهواية — Hobi** (halaman tercetak 1–25)
2. **الرياضة — Olahraga** (halaman tercetak 26–52)
3. **المهنة — Profesi** (halaman tercetak 59–88)
4. **الصحة — Kesehatan** (halaman tercetak 89–114)

Dalam setiap unit tersedia Hiwar, Istima', Mufradat, Tarkib, Qira'ah, Latihan Formatif, dan Refleksi. Materi pada website merupakan ringkasan/contoh pembelajaran, bukan salinan lengkap seluruh buku.

## Fitur yang sudah berfungsi

- Beranda dan dashboard siswa yang responsif.
- Empat unit pembelajaran mengikuti urutan buku.
- Dialog Arab dan arti bahasa Indonesia.
- Bagian Istima' per unit: pemutar dialog, kontrol jeda/lanjut/berhenti, transkrip opsional, dan soal pemahaman menyimak.
- Audio menggunakan suara Arab perangkat (Web Speech API) jika tersedia; project juga mendukung rekaman MP3 guru di `audio/`.
- Flashcard kosakata dan tabel mufradat.
- Ringkasan kaidah tata bahasa dan contoh.
- Bacaan Arab, ringkasan, serta pertanyaan pemahaman.
- Latihan pilihan ganda dengan pemeriksaan jawaban dan pembahasan.
- Refleksi siswa.
- XP, streak, progres unit, riwayat kuis, dan badge sederhana.
- Penyimpanan progres lokal menggunakan `localStorage`.
- Cache aset inti untuk membantu membuka materi saat koneksi terputus setelah kunjungan pertama (Progress tetap tersimpan lokal).
- Portal guru dengan halaman login terpisah dan sesi 8 jam (autentikasi server melalui Apps Script).
- Opsi sinkronisasi progres ke Google Sheets melalui Google Apps Script dan Vercel API proxy.

## Teknologi

- HTML, CSS, dan JavaScript ES Modules (tanpa framework dan tanpa dependensi npm eksternal).
- Vercel untuk hosting website dan serverless API.
- Google Apps Script untuk backend.
- Google Sheets sebagai penyimpanan progres dan hasil kuis.

## 1. Menjalankan di komputer

Pastikan Node.js sudah terpasang. Buka folder project di VS Code, lalu jalankan:

```bash
npm run dev
```

Buka alamat yang muncul di terminal, biasanya:

```text
http://localhost:4173
```

Pada mode ini website menggunakan `localStorage`. Endpoint cloud belum berjalan pada server lokal sederhana. Untuk menguji endpoint Vercel secara lokal, gunakan Vercel CLI dan perintah `vercel dev` setelah konfigurasi environment variable.

## 2. Upload ke GitHub

Buat repository baru, kemudian dari terminal di folder project:

```bash
git init
git add .
git commit -m "Initial interactive Arabic learning website"
git branch -M main
git remote add origin https://github.com/USERNAME/NAMA-REPOSITORY.git
git push -u origin main
```

Ganti `USERNAME` dan `NAMA-REPOSITORY` dengan repository milikmu.

## 3. Deploy ke Vercel

1. Login ke Vercel dan pilih **Add New → Project**.
2. Import repository GitHub yang baru dibuat.
3. Framework Preset: **Other**.
4. Build Command: kosongkan (tidak diperlukan).
5. Output Directory: `.` (root project).
6. Klik Deploy.

Setiap push baru ke branch utama akan memicu deployment baru.

## 4. Mengaktifkan Google Sheets + Apps Script

Integrasi cloud bersifat opsional. Tanpa langkah ini, website tetap dapat digunakan dan progres tersimpan di browser masing-masing.

### A. Buat backend Apps Script

1. Buka [script.google.com](https://script.google.com) dan buat project baru.
2. Salin seluruh isi `apps-script/Code.gs` ke editor Apps Script.
3. Buka **Project Settings → Script Properties**.
4. Tambahkan property `APP_SECRET` dengan nilai rahasia yang panjang dan unik. Simpan nilai yang sama untuk Vercel nanti.
5. (Opsional) Tambahkan `SPREADSHEET_ID` jika ingin memakai Google Spreadsheet yang sudah ada. Jika dikosongkan, spreadsheet akan dibuat otomatis pada permintaan pertama.
6. Klik **Deploy → New deployment → Web app**.
7. Execute as: **Me**.
8. Who has access: pilih opsi yang sesuai kebijakan akun/organisasi. Untuk pola proxy ini endpoint perlu dapat dijangkau server Vercel; secret tetap diverifikasi di Apps Script.
9. Deploy dan salin URL berakhiran `/exec`.

### B. Simpan konfigurasi rahasia di Vercel

Di Vercel Project → **Settings → Environment Variables**, tambahkan:

- `APPS_SCRIPT_URL` = URL Web App Apps Script berakhiran `/exec`.
- `APPS_SCRIPT_SECRET` = nilai yang sama dengan Script Property `APP_SECRET`.

Jangan memasukkan secret ke `assets/js/config.js`, HTML, atau repository GitHub.

### C. Aktifkan mode cloud pada frontend

Buka `assets/js/config.js`, ubah:

```js
useCloudApi: false,
```

menjadi:

```js
useCloudApi: true,
```

Commit dan push perubahan. Setelah deployment Vercel selesai, aplikasi akan menggunakan endpoint `/api/progress` yang meneruskan permintaan ke Apps Script. Secret hanya berada di server Vercel.

Apps Script akan membuat sheet `Students` dan `QuizResults` secara otomatis ketika pertama kali dipanggil.

## 5. Login guru dan keamanan

Portal guru memiliki halaman login dan dashboard yang terpisah dari dashboard siswa. Autentikasi guru memerlukan integrasi Apps Script + Vercel API aktif.

### Menyiapkan akun guru

1. Di Apps Script, buka **Project Settings → Script Properties**.
2. Tambahkan `TEACHER_EMAIL` dengan email guru.
3. Tambahkan `TEACHER_PASSWORD_SETUP` dengan kata sandi kuat minimal 12 karakter.
4. Pastikan `APP_SECRET` juga sudah diisi.
5. Dari editor Apps Script, pilih fungsi `configureTeacherAccount` lalu klik **Run** satu kali dan berikan izin yang diminta. Fungsi ini membuat salt + hash kata sandi, lalu menghapus property kata sandi sementara.
6. Jangan masukkan kata sandi atau `APP_SECRET` ke GitHub maupun file frontend.
7. Deploy ulang Apps Script sebagai Web App jika project sudah pernah di-deploy, lalu pastikan `APPS_SCRIPT_URL` dan `APPS_SCRIPT_SECRET` pada Vercel sudah benar.
8. Pastikan `useCloudApi: true` pada `assets/js/config.js`, commit, push, dan deploy ulang Vercel.
9. Buka menu **Portal Guru** di website dan login dengan email serta kata sandi yang sudah dikonfigurasi.

Sesi guru berlaku maksimal 8 jam dan disimpan di `sessionStorage` browser. Server Apps Script memverifikasi tanda tangan sesi saat halaman dimuat ulang. Endpoint login membatasi percobaan gagal sementara. Untuk beberapa guru, autentikasi multi-akun dan manajemen pengguna perlu dikembangkan lebih lanjut.

**Penting:** form profil siswa pada versi ini masih berupa identitas lokal/kode penyimpanan, bukan login siswa terverifikasi. Jangan gunakan kode tersebut sebagai pengamanan data nilai resmi. Data siswa belum memiliki pembatasan akses per akun.

## 6. Suara pada bagian Istima'

PDF yang diberikan memuat teks dialog, tetapi tidak menyertakan file rekaman audio tertanam. Karena itu, website menggunakan Web Speech API untuk membacakan teks Arab. Sistem akan memilih Arabic voice jika tersedia; jika tidak, sistem mencoba suara bawaan browser dengan pemberitahuan bahwa pelafalannya mungkin kurang tepat. Hasil suara tetap bergantung pada dukungan browser dan suara yang terpasang di perangkat.

Untuk suara yang konsisten pada semua perangkat, guru dapat menambahkan rekaman MP3 ke folder `audio/` dengan nama berikut:

- `hobi-istima.mp3`
- `olahraga-istima.mp3`
- `profesi-istima.mp3`
- `kesehatan-istima.mp3`

Jika file MP3 ditemukan, pemutar audio akan menampilkan rekaman tersebut. Jika tidak, website mencoba memakai Web Speech API. Jika suara tetap tidak terdengar, periksa volume/output audio browser atau gunakan MP3 rekaman guru. Perubahan versi service worker juga membantu browser mengambil file aplikasi terbaru setelah deploy.

## 7. Catatan penyimpanan siswa

- Kode siswa bukan bukti identitas; siswa dapat mengetik kode orang lain. Jangan gunakan versi ini sebagai sistem nilai resmi atau untuk menyimpan data sensitif.
- Secret Apps Script tidak dikirim dari browser; Vercel API menjadi proxy server-side.
- Mode lokal menyimpan data di browser/perangkat yang sama. Jika cache/site data dihapus atau siswa pindah perangkat, progres lokal tidak otomatis ikut pindah.
- Untuk penggunaan sekolah lebih luas, tambahkan autentikasi siswa (misalnya Supabase Auth), peran guru/siswa, validasi kepemilikan data, dan aturan akses yang lebih ketat.

## 8. Tentang file PDF buku

PDF asli tidak disertakan ke dalam ZIP ini. Materi website mengambil contoh dan ringkasan dari buku yang kamu unggah, dengan rujukan halaman tercetak pada tiap unit. Jika ingin menampilkan tombol baca buku PDF di website, tambahkan file yang memang boleh kamu distribusikan ke folder `public/` dan buat tautan khusus ke file tersebut.

## Struktur folder

```text
bahasa-arab-interaktif/
├── index.html
├── package.json
├── vercel.json
├── .env.example
├── assets/
│   ├── css/style.css
│   ├── js/app.js
│   ├── js/api.js
│   ├── js/config.js
│   ├── js/data.js
│   ├── js/storage.js
│   └── logo.svg
├── api/progress.js
├── apps-script/Code.gs
├── audio/ (opsional: rekaman MP3 Istima')
├── docs/
│   ├── referensi-beranda.png
│   └── referensi-dashboard.png
└── tools/dev-server.mjs
```

## Referensi visual

Mockup beranda dan dashboard yang dibuat pada tahap perancangan disimpan di folder `docs/` sebagai referensi desain.
