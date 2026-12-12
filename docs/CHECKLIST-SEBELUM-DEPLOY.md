# Checklist sebelum deploy

- [ ] Buka project di VS Code.
- [ ] Jalankan `npm run dev` dan cek semua halaman.
- [ ] Coba satu unit: Hiwar, Istima' (suara/MP3), Mufradat, Tarkib, Qira'ah, latihan, dan refleksi.
- [ ] Pastikan progres tersimpan setelah browser di-refresh.
- [ ] Hubungkan repository GitHub ke Vercel.
- [ ] Jika memakai Google Sheets, deploy Apps Script dan atur `APPS_SCRIPT_URL` serta `APPS_SCRIPT_SECRET` di Vercel.
- [ ] Siapkan akun guru melalui Script Properties (`TEACHER_EMAIL`, `TEACHER_PASSWORD_SETUP`), lalu jalankan `configureTeacherAccount()`.
- [ ] Uji login Portal Guru dan pastikan dashboard guru terpisah dari dashboard siswa.
- [ ] Jika perangkat tidak memiliki suara Arab, tambahkan rekaman MP3 ke folder `audio/` dengan nama sesuai README.
- [ ] Ubah `useCloudApi` menjadi `true` setelah API siap.
- [ ] Uji sinkronisasi dengan kode siswa percobaan.
- [ ] Ingat: profil siswa pada versi ini belum merupakan login siswa terverifikasi; jangan gunakan sebagai sistem nilai resmi sebelum autentikasi siswa dan kontrol akses data ditambahkan.
