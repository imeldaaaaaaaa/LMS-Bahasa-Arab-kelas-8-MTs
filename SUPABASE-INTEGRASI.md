# Integrasi Supabase

Project URL dan publishable key dikonfigurasi di `assets/js/config.js`. Klien Supabase berada di `assets/js/supabase-client.js`.

## Tahap 1
Koneksi klien Supabase disiapkan tanpa mengubah materi, audio, atau penyimpanan lokal lama.

## Tahap 2 — Autentikasi guru
Lihat `SUPABASE-AUTH-PANDUAN.md`. Jalankan SQL `supabase/migrations/001_auth_profile_trigger.sql` satu kali di Supabase SQL Editor sebelum pendaftaran guru pertama.

## Keamanan
- Publishable key boleh berada di frontend dengan RLS aktif.
- Jangan pernah memasukkan `sb_secret_...` atau `service_role` ke file frontend/repository.
- Login siswa berbasis username memerlukan Edge Function/backend, bukan query Auth dengan secret dari browser.
