# Checklist sebelum deploy

- [ ] Buka project di VS Code.
- [ ] Jalankan `npm run dev` dan cek semua halaman.
- [ ] Coba satu unit: dialog, flashcard, tata bahasa, bacaan, kuis, dan refleksi.
- [ ] Pastikan progres tersimpan setelah browser di-refresh.
- [ ] Hubungkan repository GitHub ke Vercel.
- [ ] Jika memakai Google Sheets, deploy Apps Script dan atur `APPS_SCRIPT_URL` serta `APPS_SCRIPT_SECRET` di Vercel.
- [ ] Ubah `useCloudApi` menjadi `true` setelah API siap.
- [ ] Uji sinkronisasi dengan kode siswa percobaan.
- [ ] Jangan gunakan sebagai sistem nilai resmi sebelum autentikasi dan kontrol akses ditambahkan.
