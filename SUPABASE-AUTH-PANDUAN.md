# Autentikasi Guru — Tahap 2

## Yang sudah disiapkan pada website
- Portal guru memiliki form daftar dan login Supabase Auth.
- Pendaftaran memakai nama lengkap, email, dan password.
- Metadata pendaftaran meminta role `teacher`.
- Login memeriksa baris `profiles` dan hanya mengizinkan role `teacher` atau `admin` masuk ke dashboard guru.
- Keluar mengakhiri sesi Supabase Auth.
- Materi, audio, dan alur belajar lama tidak diubah.

## Langkah wajib di Supabase (sekali saja)
1. Buka project `LMS-Bahasa-Arab-MTs`.
2. Buka **SQL Editor** → **New query**.
3. Buka file `supabase/migrations/001_auth_profile_trigger.sql` dari ZIP ini.
4. Salin seluruh isinya ke SQL Editor, lalu tekan **Run**.
5. Pastikan muncul pesan sukses.

Trigger ini membuat profil secara otomatis saat akun Auth baru didaftarkan. Role `teacher` hanya diberikan saat pendaftaran guru melalui portal guru. Akun baru lain mendapat role `student`.

## Mengatur verifikasi email
Di Supabase, pastikan Email provider aktif dan **Confirm email** aktif. Guru harus mengklik tautan verifikasi dari email sebelum login.

## Batas tahap ini
- Fitur pendaftaran/login guru sudah disiapkan.
- Login siswa dengan username tanpa email belum diaktifkan. Itu memerlukan endpoint server/Edge Function yang aman; jangan menyelesaikannya dengan menaruh secret key di browser.
- Pembuatan akun siswa dan pengaitan kelas akan dibuat pada tahap berikutnya.
- Jangan mengaktifkan `useCloudApi`; itu jalur Google Apps Script lama.
