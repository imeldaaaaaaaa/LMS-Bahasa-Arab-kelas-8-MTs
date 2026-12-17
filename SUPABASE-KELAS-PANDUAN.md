# Panduan Kelas, Progres, dan Nilai Siswa (Supabase)

## A. Pengaturan sekali saja (±5 menit)
1. Buka Supabase → **SQL Editor** → New query. Pastikan `supabase/migrations/001_auth_profile_trigger.sql` sudah pernah dijalankan.
2. Salin seluruh isi `supabase/migrations/002_kelas_progres_nilai.sql` → **Run**. Aman dijalankan ulang.
3. **Authentication → Sign In / Providers → aktifkan "Allow anonymous sign-ins"** → Save. (Dipakai agar siswa bisa bergabung tanpa email/sandi.)
4. Upload file website yang berubah ke GitHub (Vercel otomatis deploy), lalu buka situs dan tekan Ctrl+Shift+R.

## B. Alur guru
1. Portal Guru → Daftar (email diverifikasi) atau Login.
2. Tab **Kelas** → isi nama kelas (mis. "VIII A") → **Buat kelas**. Muncul kode 6 karakter; tombol salin tersedia.
3. Bagikan kode ke siswa.
4. Tab **Progres Siswa** dan **Nilai Siswa** menampilkan data per kelas/unit; klik baris untuk rincian. Unduh CSV (rekap/detail) untuk Excel.

## C. Alur siswa
Klik nama profil → isi nama, **Kode kelas** → Simpan Profil. Setelah itu progres dan nilai latihan/Istima' terkirim otomatis.

## D. Batasan
- Identitas siswa terikat ke browser/perangkat. Jika data browser dihapus atau ganti perangkat, siswa harus bergabung lagi (masuk sebagai entri baru; guru bisa menghapus entri lama di tab Kelas).
- Login guru dan siswa tidak bisa bersamaan di satu browser (berbagi penyimpanan sesi). Gunakan jendela/profil browser berbeda.
- Pendaftaran guru bersifat publik; batasi dengan mematikan "Allow new users to sign up" di Supabase setelah guru terdaftar.
- Jangan pernah menaruh `service_role`/`sb_secret_...` di repo. Jalur Google Apps Script (`useCloudApi`) tetap nonaktif.

## E. Halaman Masuk Siswa
Menu **Masuk Siswa** (atau tombol "Masuk dengan kode kelas" di beranda) → isi nama + kode kelas. Setelah masuk, menu berubah jadi **Kelasku** dan ada tombol "Keluar dari kelas ini".

## F. Kamus & Mini Game
Menu **Kamus** (semua kosakata, bisa dicari Arab/Indonesia) dan tab **Kamus** di tiap unit. Menu **Game**: Susun Kata (10 level), Pasangan Memori, Dengar & Tebak, Kilat 60 Detik. XP dan skor terbaik tersimpan di perangkat (state.games).
