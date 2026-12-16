// Unit 1: الْهِوَايَةُ (Hobi) - Buku Siswa Bahasa Arab MTs Kelas VIII, Kemenag RI 2025, hlm. 1-25
// Soal هٰذَا / هٰذِهِ: pilihan benar diletakkan pada indeks pos, tiga pengecoh memakai kombinasi jenis yang salah.
const hw = (female, name, hobby, pos) => {
  const dem = female ? "هٰذِهِ" : "هٰذَا", pr = female ? "هِوَايَتُهَا" : "هِوَايَتُهُ";
  const wd = female ? "هٰذَا" : "هٰذِهِ", wp = female ? "هِوَايَتُهُ" : "هِوَايَتُهَا";
  const s = (d, p) => `${d} ${name}، ${p} ${hobby}.`;
  const wrong = [s(wd, wp), s(dem, wp), s(wd, pr)];
  const choices = [];
  for (let i = 0, w = 0; i < 4; i++) choices.push(i === pos ? s(dem, pr) : wrong[w++]);
  return {
    q: `${name} / ${hobby}`,
    choices,
    a: pos,
    why: female
      ? `${name} adalah nama perempuan, jadi memakai هٰذِهِ (ini, muannats) dan هِوَايَتُهَا (hobinya, muannats).`
      : `${name} adalah nama laki-laki, jadi memakai هٰذَا (ini, mudzakkar) dan هِوَايَتُهُ (hobinya, mudzakkar).`
  };
};

export default {
  id: "hobi",
  objectives: {
    tp: [
      "Memahami bahwa hobi bukan sekadar aktivitas mengisi waktu luang, tetapi juga sarana mengembangkan potensi diri dan meningkatkan keterampilan.",
      "Mengenali berbagai jenis hobi dalam bahasa Arab dan memahami manfaat memiliki hobi yang positif.",
      "Menyusun kalimat sederhana dan berkomunikasi tentang hobi dengan pola jumlah fi'liyyah, misalnya: ذَهَبَ مَحْمُودٌ إِلَى الْمَدْرَسَةِ.",
      "Mendeskripsikan hobi yang ditekuni sebagai wujud cinta diri dan sesama manusia."
    ],
    iktp: [
      "Menyebutkan nama-nama hobi dalam bahasa Arab (membaca, menulis, menggambar, fotografi, memasak, jurnalistik, olahraga, rekreasi, bersepeda, bercocok tanam).",
      "Memahami dan menirukan dialog tentang hobi favorit beserta alasan dan waktu melakukannya.",
      "Menjelaskan ciri jumlah fi'liyyah: fi'il harus mufrad, fa'il harus rafa', dan fi'il serta fa'il harus sama jenis.",
      "Membaca dan memahami teks deskripsi tentang hobi seseorang.",
      "Menulis teks deskripsi pendek (minimal 3 kalimat) tentang hobi teman, secara terbimbing dan mandiri."
    ],
    kbc: "Cinta Diri dan Sesama Manusia"
  },
  conceptMap: {
    center: "الْهِوَايَةُ",
    branches: [
      { label: "Jenis hobi", items: ["الْقِرَاءَةُ", "الْكِتَابَةُ", "الرَّسْمُ", "التَّصْوِيرُ", "الطَّبْخُ", "الصِّحَافَةُ", "الرِّيَاضَةُ", "النُّزْهَةُ", "رُكُوبُ الدَّرَّاجَةِ", "الزِّرَاعَةُ"] },
      { label: "Kaidah", items: ["الْجُمْلَةُ الْفِعْلِيَّةُ", "الْفِعْلُ", "الْفَاعِلُ"] },
      { label: "Jenis teks", items: ["النَّصُّ الْوَصْفِيُّ"] }
    ]
  },
  keywords: [
    { ar: "الْهِوَايَةُ", id: "hobi" },
    { ar: "الْهِوَايَةُ الْمُفَضَّلَةُ", id: "hobi favorit" },
    { ar: "الْقِرَاءَةُ", id: "membaca" },
    { ar: "الْكِتَابَةُ", id: "menulis" },
    { ar: "الرَّسْمُ", id: "menggambar" },
    { ar: "التَّصْوِيرُ", id: "fotografi" },
    { ar: "الطَّبْخُ", id: "memasak" },
    { ar: "الصِّحَافَةُ", id: "jurnalistik" },
    { ar: "الرِّيَاضَةُ", id: "olahraga" },
    { ar: "النُّزْهَةُ", id: "rekreasi, jalan-jalan" },
    { ar: "رُكُوبُ الدَّرَّاجَةِ", id: "bersepeda" },
    { ar: "الزِّرَاعَةُ", id: "bercocok tanam" },
    { ar: "الْجُمْلَةُ الْفِعْلِيَّةُ", id: "kalimat verbal (diawali fi'il)" }
  ],
  hiwar: [
    {
      title: "الْحِوَارُ الْأَوَّلُ: الْهِوَايَةُ",
      subtitle: "Dialog 1 (hlm. 3): Ahmad dan Umar membicarakan hobi favorit.",
      lines: [
        { speaker: "عُمَرُ", arabic: "السَّلَامُ عَلَيْكُمْ يَا أَحْمَدُ.", meaning: "Assalamu'alaikum, Ahmad." },
        { speaker: "أَحْمَدُ", arabic: "وَعَلَيْكُمُ السَّلَامُ يَا عُمَرُ. كَيْفَ حَالُكَ؟", meaning: "Wa'alaikumussalam, Umar. Apa kabarmu?" },
        { speaker: "عُمَرُ", arabic: "أَنَا بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ. مَا هِوَايَتُكَ الْمُفَضَّلَةُ؟", meaning: "Aku baik, alhamdulillah. Apa hobi favoritmu?" },
        { speaker: "أَحْمَدُ", arabic: "هِوَايَتِي الْمُفَضَّلَةُ هِيَ الْقِرَاءَةُ.", meaning: "Hobi favoritku adalah membaca." },
        { speaker: "عُمَرُ", arabic: "لِمَاذَا تُحِبُّ الْقِرَاءَةَ؟", meaning: "Mengapa kamu suka membaca?" },
        { speaker: "أَحْمَدُ", arabic: "لِأَنَّهَا تَزِيدُنِي مَعْرِفَةً وَتُوَسِّعُ أُفُقِي. وَمَا هِوَايَتُكَ الْمُفَضَّلَةُ يَا عُمَرُ؟", meaning: "Karena membaca menambah pengetahuan dan memperluas wawasanku. Bagaimana dengan hobimu, Umar?" },
        { speaker: "عُمَرُ", arabic: "أَنَا أُحِبُّ الرَّسْمَ.", meaning: "Aku suka menggambar." },
        { speaker: "أَحْمَدُ", arabic: "هَلْ تَرْسُمُ كُلَّ يَوْمٍ؟", meaning: "Apakah kamu menggambar setiap hari?" },
        { speaker: "عُمَرُ", arabic: "لَا، أَرْسُمُ فِي يَوْمِ السَّبْتِ وَالْأَحَدِ. شُكْرًا يَا أَحْمَدُ.", meaning: "Tidak, aku menggambar pada hari Sabtu dan Ahad. Terima kasih, Ahmad." },
        { speaker: "أَحْمَدُ", arabic: "عَفْوًا يَا عُمَرُ.", meaning: "Sama-sama, Umar." }
      ],
      notes: [
        "Pola tanya hobi: مَا هِوَايَتُكَ الْمُفَضَّلَةُ؟ (untuk laki-laki) dan مَا هِوَايَتُكِ الْمُفَضَّلَةُ؟ (untuk perempuan).",
        "Pola alasan: لِمَاذَا تُحِبُّ ...؟ dijawab dengan لِأَنَّ ... (karena ...).",
        "Pola frekuensi: هَلْ ... كُلَّ يَوْمٍ؟ dijawab dengan نَعَمْ atau لَا."
      ]
    },
    {
      title: "الْحِوَارُ الثَّانِي: فَاطِمَةُ وَسَلْمَى",
      subtitle: "Dialog 2 (hlm. 4): Dua teman perempuan, Salma dan Fatimah, saling bertanya tentang hobi (memasak dan menulis).",
      lines: [
        { speaker: "سَلْمَى", arabic: "السَّلَامُ عَلَيْكُمْ يَا فَاطِمَةُ. كَيْفَ حَالُكِ؟", meaning: "Assalamu'alaikum, Fatimah. Apa kabarmu?" },
        { speaker: "فَاطِمَةُ", arabic: "وَعَلَيْكُمُ السَّلَامُ يَا سَلْمَى. أَنَا بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ. مَا هِوَايَتُكِ الْمُفَضَّلَةُ؟", meaning: "Wa'alaikumussalam, Salma. Aku baik, alhamdulillah. Apa hobi favoritmu?" },
        { speaker: "سَلْمَى", arabic: "هِوَايَتِي الْمُفَضَّلَةُ هِيَ الطَّبْخُ.", meaning: "Hobi favoritku adalah memasak." },
        { speaker: "فَاطِمَةُ", arabic: "لِمَاذَا تُحِبِّينَ الطَّبْخَ؟", meaning: "Mengapa kamu suka memasak?" },
        { speaker: "سَلْمَى", arabic: "لِأَنَّنِي أُحِبُّ تَجْرِبَةَ أَطْعِمَةٍ جَدِيدَةٍ وَنَكَهَاتٍ مُخْتَلِفَةٍ. وَمَا هِوَايَتُكِ يَا فَاطِمَةُ؟", meaning: "Karena aku suka mencoba makanan baru dan cita rasa yang berbeda-beda. Dan apa hobimu, Fatimah?" },
        { speaker: "فَاطِمَةُ", arabic: "أَنَا أُحِبُّ الْكِتَابَةَ.", meaning: "Aku suka menulis." },
        { speaker: "سَلْمَى", arabic: "هَلْ تَكْتُبِينَ كُلَّ يَوْمٍ؟", meaning: "Apakah kamu menulis setiap hari?" },
        { speaker: "فَاطِمَةُ", arabic: "نَعَمْ، أَكْتُبُ كُلَّ يَوْمٍ فِي اللَّيْلِ. شُكْرًا يَا سَلْمَى.", meaning: "Ya, aku menulis setiap hari pada malam hari. Terima kasih, Salma." },
        { speaker: "سَلْمَى", arabic: "عَفْوًا يَا فَاطِمَةُ.", meaning: "Sama-sama, Fatimah." }
      ],
      notes: [
        "Kata kerja untuk lawan bicara perempuan memakai akhiran ـِينَ: تُحِبِّينَ (kamu [perempuan] suka), تَكْتُبِينَ (kamu [perempuan] menulis).",
        "Susunan baris dialog ini direkonstruksi dari teks yang rusak; lihat catatan sumber."
      ]
    },
    {
      title: "الْحِوَارُ الثَّالِثُ: حَمِيدٌ وَالْمُدَرِّسُ",
      subtitle: "Dialog 3 (hlm. 5): Hamid berbincang dengan guru laki-lakinya tentang hobi bersepeda.",
      lines: [
        { speaker: "الْمُدَرِّسُ", arabic: "السَّلَامُ عَلَيْكُمْ يَا حَمِيدُ. كَيْفَ حَالُكَ الْيَوْمَ؟", meaning: "Assalamu'alaikum, Hamid. Bagaimana kabarmu hari ini?" },
        { speaker: "حَمِيدٌ", arabic: "وَعَلَيْكُمُ السَّلَامُ يَا أُسْتَاذُ. أَنَا بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ.", meaning: "Wa'alaikumussalam, Ustaz. Aku baik, alhamdulillah." },
        { speaker: "الْمُدَرِّسُ", arabic: "مَا هِوَايَتُكَ الْمُفَضَّلَةُ؟", meaning: "Apa hobi favoritmu?" },
        { speaker: "حَمِيدٌ", arabic: "هِوَايَتِي الْمُفَضَّلَةُ هِيَ رُكُوبُ الدَّرَّاجَةِ.", meaning: "Hobi favoritku adalah bersepeda." },
        { speaker: "الْمُدَرِّسُ", arabic: "لِمَاذَا تُحِبُّ رُكُوبَ الدَّرَّاجَةِ؟", meaning: "Mengapa kamu suka bersepeda?" },
        { speaker: "حَمِيدٌ", arabic: "لِأَنَّهُ يُقَوِّي جِسْمِي وَيُحَافِظُ عَلَى صِحَّتِي.", meaning: "Karena bersepeda menguatkan tubuhku dan menjaga kesehatanku." },
        { speaker: "الْمُدَرِّسُ", arabic: "هَلْ تَرْكَبُ الدَّرَّاجَةَ كُلَّ يَوْمٍ؟", meaning: "Apakah kamu bersepeda setiap hari?" },
        { speaker: "حَمِيدٌ", arabic: "لَا، أَرْكَبُ الدَّرَّاجَةَ فِي يَوْمِ الْجُمُعَةِ وَالسَّبْتِ. وَأَنْتَ يَا أُسْتَاذُ، مَا هِوَايَتُكَ الْمُفَضَّلَةُ؟", meaning: "Tidak, aku bersepeda pada hari Jumat dan Sabtu. Dan Anda, Ustaz, apa hobi favorit Anda?" },
        { speaker: "الْمُدَرِّسُ", arabic: "هِوَايَتِي الْمُفَضَّلَةُ هِيَ الْقِرَاءَةُ؛ لِأَنَّهَا تَزِيدُنِي عِلْمًا وَفَهْمًا.", meaning: "Hobi favoritku adalah membaca, karena membaca menambah ilmu dan pemahamanku." },
        { speaker: "حَمِيدٌ", arabic: "شُكْرًا يَا أُسْتَاذُ.", meaning: "Terima kasih, Ustaz." },
        { speaker: "الْمُدَرِّسُ", arabic: "عَفْوًا يَا حَمِيدُ.", meaning: "Sama-sama, Hamid." }
      ],
      notes: [
        "أُسْتَاذٌ dipakai untuk guru laki-laki; أُسْتَاذَةٌ untuk guru perempuan.",
        "Kata يُحَافِظُ عَلَى berarti menjaga/memelihara."
      ]
    },
    {
      title: "الْحِوَارُ الرَّابِعُ: شَفِيقَةُ وَالْمُدَرِّسَةُ",
      subtitle: "Dialog 4 (hlm. 6): Syafiqah berbincang dengan guru perempuannya tentang fotografi.",
      lines: [
        { speaker: "الْمُدَرِّسَةُ", arabic: "السَّلَامُ عَلَيْكُمْ يَا شَفِيقَةُ. كَيْفَ حَالُكِ الْيَوْمَ؟", meaning: "Assalamu'alaikum, Syafiqah. Bagaimana kabarmu hari ini?" },
        { speaker: "شَفِيقَةُ", arabic: "وَعَلَيْكُمُ السَّلَامُ يَا أُسْتَاذَةُ. أَنَا بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ.", meaning: "Wa'alaikumussalam, Ustazah. Aku baik, alhamdulillah." },
        { speaker: "الْمُدَرِّسَةُ", arabic: "مَا هِوَايَتُكِ الْمُفَضَّلَةُ؟", meaning: "Apa hobi favoritmu?" },
        { speaker: "شَفِيقَةُ", arabic: "هِوَايَتِي الْمُفَضَّلَةُ هِيَ التَّصْوِيرُ.", meaning: "Hobi favoritku adalah fotografi." },
        { speaker: "الْمُدَرِّسَةُ", arabic: "لِمَاذَا تُحِبِّينَ التَّصْوِيرَ؟", meaning: "Mengapa kamu suka fotografi?" },
        { speaker: "شَفِيقَةُ", arabic: "لِأَنَّهُ يُعَلِّمُنِي مَهَارَةً جَدِيدَةً، وَيُمَكِّنُنِي مِنْ حِفْظِ الذِّكْرَيَاتِ.", meaning: "Karena fotografi mengajariku keterampilan baru dan memungkinkanku menyimpan kenangan." },
        { speaker: "الْمُدَرِّسَةُ", arabic: "هَلْ تُصَوِّرِينَ كُلَّ يَوْمٍ؟", meaning: "Apakah kamu memotret setiap hari?" },
        { speaker: "شَفِيقَةُ", arabic: "لَا، أُصَوِّرُ فِي يَوْمِ الْأَحَدِ وَالْجُمُعَةِ. وَأَنْتِ يَا أُسْتَاذَةُ، مَا هِوَايَتُكِ الْمُفَضَّلَةُ؟", meaning: "Tidak, aku memotret pada hari Ahad dan Jumat. Dan Anda, Ustazah, apa hobi favorit Anda?" },
        { speaker: "الْمُدَرِّسَةُ", arabic: "هِوَايَتِي الْمُفَضَّلَةُ هِيَ الطَّبْخُ؛ لِأَنَّهُ يُسَاعِدُنِي عَلَى صُنْعِ أَطْعِمَةٍ جَدِيدَةٍ.", meaning: "Hobi favoritku adalah memasak, karena memasak membantuku membuat makanan baru." },
        { speaker: "شَفِيقَةُ", arabic: "شُكْرًا يَا أُسْتَاذَةُ.", meaning: "Terima kasih, Ustazah." },
        { speaker: "الْمُدَرِّسَةُ", arabic: "عَفْوًا يَا شَفِيقَةُ.", meaning: "Sama-sama, Syafiqah." }
      ],
      notes: [
        "Perhatikan perbedaan kata ganti lawan bicara: أَنْتَ (laki-laki) dan أَنْتِ (perempuan).",
        "Kata ganti kepunyaan: هِوَايَتُكَ (hobimu, laki-laki) dan هِوَايَتُكِ (hobimu, perempuan)."
      ]
    },
    {
      title: "الْحِوَارُ الْخَامِسُ: أَصْدِقَاءُ الْمَدْرَسَةِ",
      subtitle: "Dialog 5 (hlm. 7): Ahmad, Jamil, Khalid, dan Fatimah (juga Aisyah) saling menanyakan hobi. Hanya bagian yang dapat dipulihkan yang dimuat.",
      lines: [
        { speaker: "أَحْمَدُ", arabic: "السَّلَامُ عَلَيْكُمْ يَا أَصْدِقَائِي. كَيْفَ حَالُكُمْ؟", meaning: "Assalamu'alaikum, teman-temanku. Apa kabar kalian?" },
        { speaker: "جَمِيلٌ", arabic: "وَعَلَيْكُمُ السَّلَامُ. نَحْنُ بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ.", meaning: "Wa'alaikumussalam. Kami baik, alhamdulillah." },
        { speaker: "خَالِدٌ", arabic: "مَا هِوَايَتُكَ الْمُفَضَّلَةُ يَا أَحْمَدُ؟", meaning: "Apa hobi favoritmu, Ahmad?" },
        { speaker: "أَحْمَدُ", arabic: "هِوَايَتِي الْمُفَضَّلَةُ هِيَ الصِّحَافَةُ؛ لِأَنَّهَا تُسَاعِدُنِي فِي نَقْلِ الْأَخْبَارِ وَخِدْمَةِ النَّاسِ.", meaning: "Hobi favoritku adalah jurnalistik, karena jurnalistik membantuku menyampaikan berita dan melayani masyarakat." },
        { speaker: "فَاطِمَةُ", arabic: "وَأَنْتَ يَا خَالِدُ، مَا هِوَايَتُكَ؟", meaning: "Dan kamu, Khalid, apa hobimu?" },
        { speaker: "خَالِدٌ", arabic: "هِوَايَتِي الرِّيَاضَةُ، خَاصَّةً كُرَةُ الْقَدَمِ؛ لِأَنَّهَا تُقَوِّي جِسْمِي وَتُعَلِّمُنِي التَّعَاوُنَ مَعَ الْفَرِيقِ.", meaning: "Hobiku olahraga, khususnya sepak bola, karena olahraga menguatkan tubuhku dan mengajariku bekerja sama dengan tim." },
        { speaker: "عَائِشَةُ", arabic: "أَنَا أُحِبُّ الْكِتَابَةَ.", meaning: "Aku suka menulis." },
        { speaker: "أَحْمَدُ", arabic: "شُكْرًا يَا أَصْدِقَائِي.", meaning: "Terima kasih, teman-temanku." },
        { speaker: "جَمِيلٌ", arabic: "عَفْوًا يَا أَحْمَدُ.", meaning: "Sama-sama, Ahmad." }
      ],
      notes: [
        "Dialog ini memuat banyak penutur; urutan ucapannya direkonstruksi dari teks yang rusak.",
        "نَحْنُ berarti kami/kita; أَصْدِقَاءُ adalah jamak dari صَدِيقٌ (teman)."
      ]
    }
  ],
  mufradat: [
    {
      title: "Jenis hobi",
      note: "Sepuluh hobi utama yang dipelajari pada bab ini (hlm. 2-3, 8-10).",
      items: [
        { ar: "الْقِرَاءَةُ", id: "membaca", ex: { ar: "هِوَايَتِي الْمُفَضَّلَةُ هِيَ الْقِرَاءَةُ.", id: "Hobi favoritku adalah membaca." } },
        { ar: "الْكِتَابَةُ", id: "menulis", ex: { ar: "أَنَا أُحِبُّ الْكِتَابَةَ.", id: "Aku suka menulis." } },
        { ar: "الرَّسْمُ", id: "menggambar", ex: { ar: "أَنَا أُحِبُّ الرَّسْمَ.", id: "Aku suka menggambar." } },
        { ar: "التَّصْوِيرُ", id: "fotografi, memotret", ex: { ar: "هِوَايَتِي الْمُفَضَّلَةُ هِيَ التَّصْوِيرُ.", id: "Hobi favoritku adalah fotografi." } },
        { ar: "الطَّبْخُ", id: "memasak", ex: { ar: "هِوَايَتِي الْمُفَضَّلَةُ هِيَ الطَّبْخُ.", id: "Hobi favoritku adalah memasak." } },
        { ar: "الصِّحَافَةُ", id: "jurnalistik, pers", ex: { ar: "هِوَايَتِي الْمُفَضَّلَةُ هِيَ الصِّحَافَةُ.", id: "Hobi favoritku adalah jurnalistik." } },
        { ar: "الرِّيَاضَةُ", id: "olahraga", ex: { ar: "هِوَايَتِي الرِّيَاضَةُ.", id: "Hobiku olahraga." } },
        { ar: "النُّزْهَةُ", id: "rekreasi, jalan-jalan" },
        { ar: "رُكُوبُ الدَّرَّاجَةِ", id: "bersepeda, mengendarai sepeda", ex: { ar: "هِوَايَتِي الْمُفَضَّلَةُ هِيَ رُكُوبُ الدَّرَّاجَةِ.", id: "Hobi favoritku adalah bersepeda." } },
        { ar: "الزِّرَاعَةُ", id: "bercocok tanam, pertanian" },
        { ar: "كُرَةُ الْقَدَمِ", id: "sepak bola", ex: { ar: "هِوَايَتِي الرِّيَاضَةُ، خَاصَّةً كُرَةُ الْقَدَمِ.", id: "Hobiku olahraga, khususnya sepak bola." } }
      ]
    },
    {
      title: "Hobi dan ungkapan tentang hobi",
      items: [
        { ar: "الْهِوَايَةُ", id: "hobi", ex: { ar: "مَا هِوَايَتُكَ الْمُفَضَّلَةُ؟", id: "Apa hobi favoritmu?" } },
        { ar: "الْمُفَضَّلَةُ", id: "favorit, yang paling disukai" },
        { ar: "هِوَايَتِي", id: "hobiku" },
        { ar: "هِوَايَتُكَ / هِوَايَتُكِ", id: "hobimu (laki-laki / perempuan)" },
        { ar: "هِوَايَتُهُ / هِوَايَتُهَا", id: "hobinya (laki-laki / perempuan)" },
        { ar: "لَدَيْهِ / لَدَيْهَا", id: "ia (lk / pr) memiliki" },
        { ar: "مُخْتَلِفَةٌ", id: "berbeda-beda, beragam" },
        { ar: "الْمَعْرِفَةُ", id: "pengetahuan", ex: { ar: "لِأَنَّهَا تَزِيدُنِي مَعْرِفَةً.", id: "Karena membaca menambah pengetahuanku." } },
        { ar: "الْأُفُقُ", id: "wawasan, cakrawala", ex: { ar: "وَتُوَسِّعُ أُفُقِي.", id: "Dan memperluas wawasanku." } },
        { ar: "الْمَهَارَةُ", id: "keterampilan", ex: { ar: "يُعَلِّمُنِي مَهَارَةً جَدِيدَةً.", id: "Ia mengajariku keterampilan baru." } },
        { ar: "الذِّكْرَيَاتُ", id: "kenangan" },
        { ar: "التَّعَاوُنُ", id: "kerja sama" },
        { ar: "الْفَرِيقُ", id: "tim, kelompok" },
        { ar: "الْأَخْبَارُ", id: "berita" },
        { ar: "الْأَطْعِمَةُ", id: "makanan-makanan" }
      ]
    },
    {
      title: "Kata kerja (fi'il) dalam dialog dan teks",
      note: "Bentuk mudhari' (kata kerja sekarang/akan datang) yang dipakai buku dalam kalimat tentang hobi.",
      items: [
        { ar: "يُحِبُّ", id: "ia (lk) suka", ex: { ar: "لِمَاذَا تُحِبُّ الْقِرَاءَةَ؟", id: "Mengapa kamu suka membaca?" } },
        { ar: "يَقْرَأُ", id: "ia (lk) membaca" },
        { ar: "يَكْتُبُ", id: "ia (lk) menulis", ex: { ar: "يَكْتُبُ فَقِيهٌ الرِّسَالَةَ.", id: "Faqih sedang menulis surat." } },
        { ar: "يَرْسُمُ", id: "ia (lk) menggambar", ex: { ar: "هَلْ تَرْسُمُ كُلَّ يَوْمٍ؟", id: "Apakah kamu menggambar setiap hari?" } },
        { ar: "يُصَوِّرُ", id: "ia (lk) memotret", ex: { ar: "أُصَوِّرُ فِي يَوْمِ الْأَحَدِ.", id: "Aku memotret pada hari Ahad." } },
        { ar: "يَرْكَبُ", id: "ia (lk) menaiki, mengendarai", ex: { ar: "يَرْكَبُ أَبِي الدَّرَّاجَةَ.", id: "Ayahku mengendarai sepeda." } },
        { ar: "يَزِيدُ", id: "ia (lk) menambah" },
        { ar: "يُوَسِّعُ", id: "ia (lk) memperluas" },
        { ar: "يُسَاعِدُ", id: "ia (lk) membantu", ex: { ar: "الْكِتَابَةُ تُسَاعِدُهُ عَلَى التَّعْبِيرِ عَنْ أَفْكَارِهِ.", id: "Menulis membantunya mengungkapkan gagasannya." } },
        { ar: "يُعَلِّمُ", id: "ia (lk) mengajarkan" },
        { ar: "يُقَوِّي", id: "ia (lk) menguatkan" },
        { ar: "يُحَافِظُ عَلَى", id: "ia (lk) menjaga" },
        { ar: "يُمَارِسُ", id: "ia (lk) menjalankan, melakukan (olahraga)" },
        { ar: "يَطْبُخُ", id: "ia (lk) memasak" }
      ]
    },
    {
      title: "Kata tanya dan ungkapan dialog",
      items: [
        { ar: "مَا", id: "apa", ex: { ar: "مَا هِوَايَتُكَ؟", id: "Apa hobimu?" } },
        { ar: "لِمَاذَا", id: "mengapa" },
        { ar: "هَلْ", id: "apakah (kata tanya ya/tidak)" },
        { ar: "كَيْفَ", id: "bagaimana", ex: { ar: "كَيْفَ حَالُكَ؟", id: "Apa kabarmu?" } },
        { ar: "كَمْ", id: "berapa" },
        { ar: "لِأَنَّ", id: "karena" },
        { ar: "أَنَا بِخَيْرٍ", id: "aku baik-baik saja" },
        { ar: "الْحَمْدُ لِلَّهِ", id: "segala puji bagi Allah" },
        { ar: "شُكْرًا", id: "terima kasih" },
        { ar: "عَفْوًا", id: "sama-sama; maaf" },
        { ar: "نَعَمْ", id: "ya" },
        { ar: "لَا", id: "tidak" },
        { ar: "أُسْتَاذٌ / أُسْتَاذَةٌ", id: "guru (lk / pr)" },
        { ar: "الصَّدِيقُ / الصَّدِيقَةُ", id: "teman (lk / pr)" }
      ]
    },
    {
      title: "Kosakata teks bacaan",
      items: [
        { ar: "التِّلْمِيذُ", id: "siswa", ex: { ar: "هُوَ تِلْمِيذٌ فِي الصَّفِّ الثَّامِنِ.", id: "Ia siswa kelas delapan." } },
        { ar: "الصَّفُّ الثَّامِنُ", id: "kelas delapan" },
        { ar: "الْمَدْرَسَةُ الْمُتَوَسِّطَةُ", id: "madrasah/sekolah menengah pertama" },
        { ar: "مَجَلَّةُ الْمَدْرَسَةِ", id: "majalah sekolah" },
        { ar: "الشَّهْرُ", id: "bulan", ex: { ar: "يَكْتُبُ فِي مَجَلَّةِ الْمَدْرَسَةِ كُلَّ شَهْرٍ.", id: "Ia menulis di majalah sekolah setiap bulan." } },
        { ar: "الْفِكْرَةُ (الْأَفْكَارُ)", id: "gagasan" },
        { ar: "التَّعْبِيرُ", id: "pengungkapan, ekspresi" },
        { ar: "بِوُضُوحٍ", id: "dengan jelas" },
        { ar: "الْإِبْدَاعُ", id: "kreativitas" },
        { ar: "النَّشَاطُ (الْأَنْشِطَةُ)", id: "kegiatan" },
        { ar: "الْفَرَحُ", id: "kegembiraan" }
      ]
    },
    {
      title: "Hari dan waktu",
      note: "Kata-kata ini muncul dalam jawaban dialog tentang kapan hobi dilakukan.",
      items: [
        { ar: "كُلَّ يَوْمٍ", id: "setiap hari" },
        { ar: "فِي اللَّيْلِ", id: "pada malam hari" },
        { ar: "يَوْمُ الْأَحَدِ", id: "hari Ahad (Minggu)" },
        { ar: "يَوْمُ الِاثْنَيْنِ", id: "hari Senin" },
        { ar: "يَوْمُ الْأَرْبِعَاءِ", id: "hari Rabu" },
        { ar: "يَوْمُ الْخَمِيسِ", id: "hari Kamis" },
        { ar: "يَوْمُ الْجُمُعَةِ", id: "hari Jumat" },
        { ar: "يَوْمُ السَّبْتِ", id: "hari Sabtu" }
      ]
    }
  ],
  tarkib: {
    title: "الْجُمْلَةُ الْفِعْلِيَّةُ",
    intro: "Jumlah fi'liyyah (kalimat verbal) adalah kalimat yang diawali oleh fi'il (kata kerja). Buku menjelaskan tiga ketentuan utama yang diringkas dengan rumus pengingat “FIRA dan FARA itu MANIS”.",
    sections: [
      {
        heading: "Pengertian jumlah fi'liyyah",
        body: [
          "Jumlah fi'liyyah adalah kalimat yang diawali oleh fi'il (kata kerja) dalam susunan kalimatnya.",
          "Pada contoh يَكْتُبُ فَقِيهٌ الرِّسَالَةَ (Faqih sedang menulis surat), kata kerja (fi'il) adalah يَكْتُبُ dan subjek (fa'il) adalah فَقِيهٌ."
        ],
        rules: ["Kalimat dimulai dengan fi'il, lalu fa'il (pelaku)."],
        table: {
          caption: "Unsur kalimat يَكْتُبُ فَقِيهٌ الرِّسَالَةَ",
          headers: ["Unsur", "Kata", "Arti"],
          rows: [
            ["Fi'il (kata kerja)", "يَكْتُبُ", "menulis"],
            ["Fa'il (pelaku)", "فَقِيهٌ", "Faqih"]
          ]
        },
        examples: [
          { ar: "يَكْتُبُ فَقِيهٌ الرِّسَالَةَ.", id: "Faqih sedang menulis surat." },
          { ar: "يَرْكَبُ أَبِي الدَّرَّاجَةَ.", id: "Ayahku mengendarai sepeda." },
          { ar: "تَرْكَبُ زَكِيَّةُ الدَّرَّاجَةَ.", id: "Zakiyah mengendarai sepeda." }
        ]
      },
      {
        heading: "Rumus sakti: “FIRA dan FARA itu MANIS”",
        body: [
          "Agar mudah memahami ketentuan jumlah fi'liyyah, hafalkan rumus: “FIRA dan FARA itu MANIS”.",
          "FI'il harus mufRAd, FA'il harus RAfa', fi'il dan fa'il itu harus saMA jeNIS. (Sumber rumus dalam buku: Abu Razin dan Ummu Razin, Ilmu Sharaf untuk Pemula, cetakan III, Maktabah BISA, 2017.)"
        ],
        rules: [
          "FIRA: FI'il harus mufRAd.",
          "FARA: FA'il harus RAfa'.",
          "MANIS: fi'il dan fa'il saMA jeNIS (sama-sama mudzakkar atau sama-sama muannats)."
        ],
        table: null,
        examples: []
      },
      {
        heading: "1. Fi'il harus mufrad",
        body: [
          "Ketentuan ini berlaku baik untuk fa'il yang mufrad, mutsanna, maupun jamak. Sekalipun fa'ilnya mutsanna atau jamak, fi'il tetap wajib dalam keadaan mufrad.",
          "Perhatikan tabel: baik fa'ilnya mufrad, mutsanna, maupun jamak, fi'il yang digunakan tetap fi'il untuk yang mufrad."
        ],
        rules: [
          "Fi'il tetap mufrad untuk fa'il mufrad, mutsanna, dan jamak.",
          "Tidak dikatakan يَقْرَآنِ الْمُسْلِمَانِ dan تَقْرَآنِ الْمُسْلِمَتَانِ.",
          "Tidak dikatakan يَقْرَءُونَ الْمُسْلِمُونَ dan تَقْرَأْنَ الْمُسْلِمَاتُ."
        ],
        table: {
          caption: "Fi'il tetap mufrad (fa'il digarisbawahi pada buku)",
          headers: ["Keadaan fa'il", "Mudzakkar", "Muannats"],
          rows: [
            ["Mufrad", "يَقْرَأُ الْمُسْلِمُ الْقُرْآنَ", "تَقْرَأُ الْمُسْلِمَةُ الْقُرْآنَ"],
            ["Mutsanna", "يَقْرَأُ الْمُسْلِمَانِ الْقُرْآنَ", "تَقْرَأُ الْمُسْلِمَتَانِ الْقُرْآنَ"],
            ["Jamak", "يَقْرَأُ الْمُسْلِمُونَ الْقُرْآنَ", "تَقْرَأُ الْمُسْلِمَاتُ الْقُرْآنَ"]
          ]
        },
        examples: [
          { ar: "يَقْرَأُ الْمُسْلِمَانِ الْقُرْآنَ.", id: "Dua Muslim (laki-laki) membaca Al-Qur'an." },
          { ar: "تَقْرَأُ الْمُسْلِمَاتُ الْقُرْآنَ.", id: "Para Muslimah membaca Al-Qur'an." }
        ],
        tip: "Dalam bahasa Arab fi'il yang mendahului fa'il tidak menyesuaikan jumlah (mufrad, mutsanna, jamak); hanya jenisnya (mudzakkar/muannats) yang disesuaikan."
      },
      {
        heading: "2. Fa'il harus rafa'",
        body: [
          "Fa'il selalu dalam keadaan rafa'. Tanda rafa' berbeda menurut jenis katanya: dhammah untuk mufrad, alif untuk mutsanna, dan waw untuk jamak mudzakkar salim."
        ],
        rules: [
          "Mufrad: rafa' dengan dhammah.",
          "Mutsanna: rafa' dengan alif (bukan ya').",
          "Jamak mudzakkar salim: rafa' dengan waw (bukan ya')."
        ],
        table: {
          caption: "Tanda rafa' pada fa'il",
          headers: ["Jenis kata", "Tanda rafa'", "Contoh", "Keterangan"],
          rows: [
            ["Mufrad", "Dhammah (ـُ)", "يَرْسُمُ الطَّالِبُ الْمَنْظَرَ", "Fa'il mufrad ditandai dhammah."],
            ["Mutsanna", "Alif (ا)", "يَرْسُمُ الطَّالِبَانِ الْمَنْظَرَ", "Bukan: يَرْسُمُ الطَّالِبَيْنِ الْمَنْظَرَ."],
            ["Jamak (misal jamak mudzakkar salim)", "Waw (و)", "يَرْسُمُ الطَّالِبُونَ الْمَنْظَرَ", "Bukan: يَرْسُمُ الطَّالِبِينَ الْمَنْظَرَ."]
          ]
        },
        examples: [
          { ar: "يَرْسُمُ الطَّالِبُ الْمَنْظَرَ.", id: "Siswa itu menggambar pemandangan." },
          { ar: "يَرْسُمُ الطَّالِبَانِ الْمَنْظَرَ.", id: "Dua siswa itu menggambar pemandangan." },
          { ar: "يَرْسُمُ الطَّالِبُونَ الْمَنْظَرَ.", id: "Para siswa itu menggambar pemandangan." }
        ]
      },
      {
        heading: "3. Fi'il dan fa'il harus sama jenis",
        body: [
          "Jika fa'ilnya mudzakkar, maka fi'ilnya wajib mudzakkar. Sebaliknya, jika fa'ilnya muannats, maka fi'ilnya wajib muannats.",
          "Tanda fi'il muannats pada mudhari' adalah awalan تـ, sedangkan fi'il mudzakkar berawalan يـ."
        ],
        rules: [
          "Fa'il mudzakkar: fi'il mudzakkar (يَرْكَبُ).",
          "Fa'il muannats: fi'il muannats (تَرْكَبُ)."
        ],
        table: {
          caption: "Kesesuaian jenis fi'il dan fa'il",
          headers: ["Mudzakkar", "Muannats"],
          rows: [
            ["يَرْكَبُ أَبِي الدَّرَّاجَةَ", "تَرْكَبُ زَكِيَّةُ الدَّرَّاجَةَ"],
            ["يَكْتُبُ فَقِيهٌ الرِّسَالَةَ", "تَكْتُبُ الْمُسْلِمَةُ الرِّسَالَةَ"]
          ]
        },
        examples: [
          { ar: "يَرْكَبُ أَبِي الدَّرَّاجَةَ.", id: "Ayahku mengendarai sepeda." },
          { ar: "تَرْكَبُ زَكِيَّةُ الدَّرَّاجَةَ.", id: "Zakiyah mengendarai sepeda." }
        ]
      },
      {
        heading: "Pengayaan: pola dasar dan maf'ul bih",
        extra: true,
        body: [
          "Pola paling sederhana jumlah fi'liyyah ialah: fi'il + fa'il (+ maf'ul bih). Maf'ul bih adalah objek yang dikenai pekerjaan dan berharakat nashab (fathah di akhir kata, misalnya الرِّسَالَةَ)."
        ],
        rules: [
          "Urutan: الْفِعْلُ ثُمَّ الْفَاعِلُ ثُمَّ الْمَفْعُولُ بِهِ.",
          "Fa'il marfu' (الطَّالِبُ), maf'ul bih manshub (الرِّسَالَةَ)."
        ],
        table: {
          caption: "Pengayaan: menguraikan satu kalimat",
          headers: ["Fi'il", "Fa'il (rafa')", "Maf'ul bih (nashab)"],
          rows: [["يَكْتُبُ", "الطَّالِبُ", "الرِّسَالَةَ"], ["تَقْرَأُ", "فَاطِمَةُ", "الْكِتَابَ"]]
        },
        examples: [
          { ar: "يَكْتُبُ الطَّالِبُ الرِّسَالَةَ.", id: "Siswa itu menulis surat.", extra: true },
          { ar: "تَقْرَأُ فَاطِمَةُ الْكِتَابَ.", id: "Fatimah membaca buku.", extra: true },
          { ar: "تَرْسُمُ عَائِشَةُ الْمَنْظَرَ.", id: "Aisyah menggambar pemandangan.", extra: true }
        ]
      }
    ],
    memory: "“FIRA dan FARA itu MANIS”: FI'il harus mufRAd, FA'il harus RAfa', dan fi'il serta fa'il harus saMA jeNIS."
  },
  qiraah: [
    {
      title: "هِوَايَةُ فَقِيهٍ وَأَصْدِقَائِهِ",
      genre: "Teks Deskripsi (hlm. 18-19)",
      paragraphs: [
        { ar: "هٰذَا مُحَمَّدٌ فَقِيهٌ. هُوَ تِلْمِيذٌ فِي الصَّفِّ الثَّامِنِ مِنَ الْمَدْرَسَةِ الْمُتَوَسِّطَةِ الْإِسْلَامِيَّةِ.", id: "Ini Muhammad Faqih. Ia siswa kelas delapan di madrasah tsanawiyah (sekolah menengah pertama Islam)." },
        { ar: "هِوَايَةُ فَقِيهٍ التَّصْوِيرُ وَالرَّسْمُ وَالْكِتَابَةُ، وَلٰكِنَّ هِوَايَتَهُ الْمُفَضَّلَةَ هِيَ الْكِتَابَةُ؛ لِأَنَّ الْكِتَابَةَ تُسَاعِدُهُ عَلَى التَّعْبِيرِ عَنْ أَفْكَارِهِ بِوُضُوحٍ.", id: "Hobi Faqih adalah fotografi, menggambar, dan menulis, tetapi hobi favoritnya adalah menulis, karena menulis membantunya mengungkapkan gagasannya dengan jelas." },
        { ar: "يَكْتُبُ فَقِيهٌ فِي مَجَلَّةِ الْمَدْرَسَةِ كُلَّ شَهْرٍ.", id: "Faqih menulis di majalah sekolah setiap bulan." }
      ],
      questions: [
        { q: "Siapa tokoh dalam teks dan di kelas berapa ia belajar?", a: "Muhammad Faqih, siswa kelas delapan madrasah tsanawiyah (SMP Islam)." },
        { q: "Sebutkan tiga hobi Faqih.", a: "Fotografi (التَّصْوِيرُ), menggambar (الرَّسْمُ), dan menulis (الْكِتَابَةُ)." },
        { q: "Apa hobi favorit Faqih dan mengapa?", a: "Menulis, karena menulis membantunya mengungkapkan gagasan dengan jelas." },
        { q: "Seberapa sering Faqih menulis di majalah sekolah?", a: "Setiap bulan (كُلَّ شَهْرٍ)." }
      ]
    },
    {
      title: "هٰذَا مُحَمَّدٌ فَقِيهٌ (نَمُوذَجُ النَّصِّ الْوَصْفِيِّ)",
      genre: "Teks Deskripsi: struktur deskripsi umum dan deskripsi khusus (hlm. 21)",
      paragraphs: [
        { ar: "هٰذَا مُحَمَّدٌ فَقِيهٌ مِنَ الصَّفِّ الثَّامِنِ. هُوَ تِلْمِيذٌ فِي الْمَدْرَسَةِ الْمُتَوَسِّطَةِ.", id: "Deskripsi umum: memperkenalkan tokoh, yaitu Muhammad Faqih, siswa kelas delapan madrasah tsanawiyah." },
        { ar: "لَدَيْهِ هِوَايَاتٌ مُخْتَلِفَةٌ. هِوَايَتُهُ الْمُفَضَّلَةُ هِيَ الْكِتَابَةُ.", id: "Deskripsi khusus: menjelaskan hobi-hobinya yang beragam, dengan hobi favoritnya adalah menulis." }
      ],
      questions: [
        { q: "Apa yang dimaksud teks deskripsi?", a: "Teks yang memberikan informasi tentang sesuatu atau seseorang, untuk menggambarkan benda atau orang dengan sifat yang melekat padanya." },
        { q: "Apa saja struktur teks deskripsi?", a: "Deskripsi umum (definisi/identifikasi/klasifikasi yang menetapkan identitas) dan deskripsi khusus (gambaran bagian-bagian atau rincian)." },
        { q: "Bagian mana dari teks di atas yang termasuk deskripsi khusus?", a: "Kalimat tentang hobi-hobi Faqih (لَدَيْهِ هِوَايَاتٌ مُخْتَلِفَةٌ ...)." }
      ]
    }
  ],
  produksi: {
    title: "Menulis Teks Deskripsi tentang Hobi",
    instructions: [
      "Memproduksi teks secara terbimbing (hlm. 22-23): susunlah kata-kata yang acak menjadi kalimat Arab yang benar, lalu perhatikan kecocokan fi'il dan fa'il.",
      "Memproduksi teks secara mandiri (hlm. 24): tulislah teks deskripsi dalam bahasa Arab tentang hobi seseorang.",
      "Gunakan format seperti contoh: sebutkan nama tokoh dan identitas singkatnya; sebutkan beberapa hobi yang dimilikinya; jelaskan hobi yang paling disukai dan alasan memilihnya.",
      "Gunakan kosakata yang sesuai dan struktur kalimat yang benar.",
      "Teks minimal 3 kalimat.",
      "Tulis dengan rapi dan jelas. Selamat menulis dan semangat berkreasi dengan bahasa Arab!"
    ],
    format: [
      { label: "Menyebutkan nama temanmu", template: "هٰذَا / هٰذِهِ (nama temanmu). هُوَ / هِيَ تِلْمِيذٌ / تِلْمِيذَةٌ فِي (nama madrasah temanmu)." },
      { label: "Menyebutkan hobi", template: "لَدَى (nama temanmu) / لَدَيْهِ / لَدَيْهَا هِوَايَاتٌ مِثْلُ ... (hobi yang diminati temanmu)." },
      { label: "Menjelaskan hobi favorit dan alasan", template: "هِوَايَتُهُ / هِوَايَتُهَا الْمُفَضَّلَةُ هِيَ ... (hobi favorit)، لِأَنَّ ... (alasan)." }
    ],
    sample: {
      ar: "هٰذِهِ فَاطِمَةُ. هِيَ تِلْمِيذَةٌ فِي الصَّفِّ الثَّامِنِ. لَدَيْهَا هِوَايَاتٌ مِثْلُ الْقِرَاءَةِ وَالطَّبْخِ. هِوَايَتُهَا الْمُفَضَّلَةُ هِيَ الْقِرَاءَةُ؛ لِأَنَّهَا تَزِيدُهَا مَعْرِفَةً.",
      id: "Ini Fatimah. Ia siswi kelas delapan. Ia memiliki hobi seperti membaca dan memasak. Hobi favoritnya membaca, karena membaca menambah pengetahuannya. (Contoh pengayaan; bukan dari buku.)"
    }
  },
  latihan: [
    {
      title: "Asesmen Formatif 2 (hlm. 9): هٰذَا atau هٰذِهِ",
      instruction: "Pilih kalimat yang benar untuk memperkenalkan temanmu dan hobinya (mudzakkar memakai هٰذَا/هِوَايَتُهُ, muannats memakai هٰذِهِ/هِوَايَتُهَا).",
      source: "buku",
      items: [
        hw(true, "خَدِيجَةُ", "النُّزْهَةُ", 0),
        hw(true, "عَائِشَةُ", "التَّصْوِيرُ", 2),
        hw(false, "عَلِيٌّ", "الصِّحَافَةُ", 1),
        hw(false, "رَاشِدٌ", "الْقِرَاءَةُ", 3),
        hw(false, "فَهْمِيٌّ", "الرَّسْمُ", 0),
        hw(true, "زَكِيَّةُ", "رُكُوبُ الدَّرَّاجَةِ", 2),
        hw(true, "زَيْنَبُ", "الطَّبْخُ", 1)
      ]
    },
    {
      title: "Asesmen Formatif 1-2 (hlm. 17): fi'il yang sesuai dengan fa'il",
      instruction: "Pilih fi'il yang tepat untuk melengkapi kalimat. Ingat: fi'il mufrad dan sama jenis dengan fa'il.",
      source: "buku",
      items: [
        { q: "___ الطَّالِبَانِ الرِّسَالَةَ.", choices: ["يَكْتُبَانِ", "يَكْتُبُونَ", "تَكْتُبُ", "يَكْتُبُ"], a: 3, why: "Fa'il mutsanna mudzakkar. Fi'il tetap mufrad mudzakkar: يَكْتُبُ." },
        { q: "___ الطُّلَّابُ الرِّسَالَةَ.", choices: ["يَكْتُبُونَ", "يَكْتُبُ", "تَكْتُبُ", "يَكْتُبَانِ"], a: 1, why: "Fa'il jamak mudzakkar, fi'il tetap mufrad mudzakkar: يَكْتُبُ." },
        { q: "___ الطَّالِبَةُ الرِّسَالَةَ.", choices: ["يَكْتُبُ", "يَكْتُبْنَ", "تَكْتُبُ", "يَكْتُبَانِ"], a: 2, why: "Fa'il muannats mufrad, fi'il harus muannats mufrad: تَكْتُبُ." },
        { q: "___ الطَّالِبَتَانِ الرِّسَالَةَ.", choices: ["تَكْتُبَانِ", "تَكْتُبُ", "يَكْتُبُ", "يَكْتُبَانِ"], a: 1, why: "Fa'il mutsanna muannats, fi'il tetap mufrad muannats: تَكْتُبُ." },
        { q: "___ الْمُسْلِمَةُ الْقُرْآنَ.", choices: ["يَقْرَأُ", "يَقْرَآنِ", "تَقْرَآنِ", "تَقْرَأُ"], a: 3, why: "Fa'il muannats mufrad, maka fi'il تَقْرَأُ." },
        { q: "___ الْمُسْلِمُونَ الْقُرْآنَ.", choices: ["يَقْرَءُونَ", "تَقْرَأُ", "يَقْرَأُ", "يَقْرَآنِ"], a: 2, why: "Fa'il jamak mudzakkar, fi'il tetap mufrad mudzakkar: يَقْرَأُ." }
      ]
    },
    {
      title: "Asesmen Formatif 1-2 (hlm. 19-20): teks tentang Faqih",
      instruction: "Bacalah teks هِوَايَةُ فَقِيهٍ وَأَصْدِقَائِهِ lalu pilih jawaban yang tepat.",
      source: "buku",
      items: [
        { q: "Faqih duduk di kelas berapa?", choices: ["Kelas tujuh", "Kelas delapan", "Kelas sembilan", "Kelas enam"], a: 1, why: "Teks menyebut Faqih siswa الصَّفِّ الثَّامِنِ (kelas delapan)." },
        { q: "مَا هِوَايَةُ فَقِيهٍ الْمُفَضَّلَةُ؟", choices: ["الرَّسْمُ", "التَّصْوِيرُ", "الْكِتَابَةُ", "الطَّبْخُ"], a: 2, why: "Hobi favorit Faqih adalah الْكِتَابَةُ (menulis)." },
        { q: "Mengapa Faqih suka menulis?", choices: ["Karena menulis membantunya mengungkapkan gagasan dengan jelas", "Karena menulis murah", "Karena menulis dilakukan bersama keluarga", "Karena ingin menjadi dokter"], a: 0, why: "Menurut teks, الْكِتَابَةُ membantunya mengungkapkan gagasan dengan jelas." },
        { q: "كَمْ مَرَّةً يَكْتُبُ فَقِيهٌ فِي مَجَلَّةِ الْمَدْرَسَةِ؟", choices: ["Setiap hari", "Setiap minggu", "Setiap bulan", "Setiap tahun"], a: 2, why: "Teks menyebut كُلَّ شَهْرٍ, yaitu setiap bulan." },
        { q: "Manakah yang bukan hobi Faqih menurut teks?", choices: ["Bersepeda", "Menulis", "Menggambar", "Fotografi"], a: 0, why: "Hobi Faqih adalah التَّصْوِيرُ, الرَّسْمُ, dan الْكِتَابَةُ; bersepeda tidak disebut." },
        { q: "Teks deskripsi tersusun atas ...", choices: ["Pendahuluan dan kesimpulan", "Orientasi dan komplikasi", "Tesis dan argumentasi", "Deskripsi umum dan deskripsi khusus"], a: 3, why: "Menurut buku (hlm. 21), struktur teks deskripsi adalah deskripsi umum dan deskripsi khusus." }
      ]
    },
    {
      title: "Latihan kosakata hobi",
      instruction: "Pilih arti atau padanan kata yang tepat.",
      source: "pengayaan",
      items: [
        { q: "Apa arti الرَّسْمُ?", choices: ["Menulis", "Menggambar", "Memasak", "Membaca"], a: 1, why: "الرَّسْمُ berarti menggambar." },
        { q: "Apa arti الطَّبْخُ?", choices: ["Memasak", "Bersepeda", "Olahraga", "Jurnalistik"], a: 0, why: "الطَّبْخُ berarti memasak." },
        { q: "Bahasa Arab dari bercocok tanam adalah ...", choices: ["النُّزْهَةُ", "الصِّحَافَةُ", "التَّصْوِيرُ", "الزِّرَاعَةُ"], a: 3, why: "الزِّرَاعَةُ berarti bercocok tanam atau pertanian." },
        { q: "Apa arti لِمَاذَا?", choices: ["Kapan", "Di mana", "Mengapa", "Siapa"], a: 2, why: "لِمَاذَا adalah kata tanya untuk menanyakan alasan: mengapa." },
        { q: "Bahasa Arab dari fotografi adalah ...", choices: ["الْقِرَاءَةُ", "التَّصْوِيرُ", "الرِّيَاضَةُ", "الْكِتَابَةُ"], a: 1, why: "التَّصْوِيرُ berarti fotografi atau memotret." },
        { q: "Apa arti كُلَّ يَوْمٍ?", choices: ["setiap bulan", "setiap malam", "hari Jumat", "setiap hari"], a: 3, why: "كُلَّ يَوْمٍ berarti setiap hari." },
        { q: "Manakah yang bukan nama hobi?", choices: ["الرَّسْمُ", "الْكِتَابَةُ", "الْقِرَاءَةُ", "الْجُمُعَةُ"], a: 3, why: "الْجُمُعَةُ adalah nama hari (Jumat); tiga lainnya nama hobi." },
        { q: "Apa arti الْمُفَضَّلَةُ dalam الْهِوَايَةُ الْمُفَضَّلَةُ?", choices: ["baru", "jauh", "favorit", "jelas"], a: 2, why: "الْمُفَضَّلَةُ berarti yang paling disukai atau favorit." }
      ]
    },
    {
      title: "Latihan jumlah fi'liyyah (FIRA dan FARA itu MANIS)",
      instruction: "Terapkan ketentuan: fi'il mufrad, fa'il rafa', dan fi'il serta fa'il sama jenis.",
      source: "pengayaan",
      items: [
        { q: "Manakah yang termasuk jumlah fi'liyyah?", choices: ["الطَّالِبُ يَكْتُبُ الرِّسَالَةَ", "يَكْتُبُ الطَّالِبُ الرِّسَالَةَ", "الرِّسَالَةُ جَدِيدَةٌ", "هٰذَا كِتَابٌ"], a: 1, why: "Jumlah fi'liyyah diawali fi'il. Hanya يَكْتُبُ الطَّالِبُ الرِّسَالَةَ yang diawali fi'il." },
        { q: "Fi'il dalam kalimat تَقْرَأُ فَاطِمَةُ الْكِتَابَ adalah ...", choices: ["فَاطِمَةُ", "تَقْرَأُ", "الْكِتَابَ", "تَقْرَأُ فَاطِمَةُ"], a: 1, why: "تَقْرَأُ adalah kata kerja (membaca) yang mengawali kalimat." },
        { q: "Fa'il dalam kalimat يَرْسُمُ عُمَرُ الْمَنْظَرَ adalah ...", choices: ["يَرْسُمُ", "الْمَنْظَرَ", "يَرْسُمُ عُمَرُ", "عُمَرُ"], a: 3, why: "عُمَرُ adalah pelaku (fa'il) dalam keadaan rafa' (dhammah)." },
        { q: "___ الطَّالِبَتَانِ الدَّرْسَ.", choices: ["يَقْرَأُ", "يَقْرَآنِ", "تَقْرَأُ", "تَقْرَأْنَ"], a: 2, why: "Fa'il muannats, sehingga fi'il muannats; dan tetap mufrad meski fa'il mutsanna: تَقْرَأُ." },
        { q: "___ الطُّلَّابُ الْقُرْآنَ.", choices: ["يَقْرَءُونَ", "تَقْرَأُ", "يَقْرَآنِ", "يَقْرَأُ"], a: 3, why: "Fa'il jamak mudzakkar, fi'il tetap mufrad mudzakkar: يَقْرَأُ." },
        { q: "Kalimat yang benar adalah ...", choices: ["يَكْتُبُونَ الطُّلَّابُ الرِّسَالَةَ", "يَكْتُبُ الطُّلَّابُ الرِّسَالَةَ", "تَكْتُبُ الطُّلَّابُ الرِّسَالَةَ", "يَكْتُبَانِ الطُّلَّابُ الرِّسَالَةَ"], a: 1, why: "Fi'il harus mufrad dan mudzakkar karena fa'il الطُّلَّابُ jamak mudzakkar." },
        { q: "يَرْسُمُ ___ الْمَنْظَرَ (dua siswa laki-laki).", choices: ["الطَّالِبَيْنِ", "الطَّالِبِينَ", "الطَّالِبَانِ", "الطَّالِبِ"], a: 2, why: "Fa'il mutsanna dirafa' dengan alif: الطَّالِبَانِ." },
        { q: "Huruf MA-NIS pada rumus “FIRA dan FARA itu MANIS” berarti ...", choices: ["Fi'il harus mufrad", "Fa'il harus rafa'", "Fi'il dan fa'il harus sama jenis", "Maf'ul harus manshub"], a: 2, why: "MANIS singkatan saMA jeNIS: fi'il dan fa'il sama jenis (mudzakkar atau muannats)." }
      ]
    },
    {
      title: "Latihan dialog dan bahasa hobi",
      instruction: "Jawablah berdasarkan dialog-dialog unit ini.",
      source: "pengayaan",
      items: [
        { q: "Mengapa Hamid suka bersepeda?", choices: ["Menguatkan tubuh dan menjaga kesehatan", "Menambah pengetahuan", "Bisa mencoba makanan baru", "Untuk menyimpan kenangan"], a: 0, why: "Hamid berkata bersepeda يُقَوِّي جِسْمِي وَيُحَافِظُ عَلَى صِحَّتِي." },
        { q: "Apa hobi favorit Syafiqah?", choices: ["الطَّبْخُ", "الرَّسْمُ", "التَّصْوِيرُ", "الْقِرَاءَةُ"], a: 2, why: "Syafiqah menjawab هِوَايَتِي الْمُفَضَّلَةُ هِيَ التَّصْوِيرُ." },
        { q: "Mengapa Salma suka memasak?", choices: ["Menguatkan tubuh", "Mengajarkan kerja sama tim", "Menambah wawasan lewat membaca", "Suka mencoba makanan baru dan cita rasa berbeda"], a: 3, why: "Salma menyukai memasak karena senang mencoba makanan baru dan cita rasa yang berbeda." },
        { q: "Apa hobi Khalid?", choices: ["Jurnalistik", "Olahraga, khususnya sepak bola", "Fotografi", "Bercocok tanam"], a: 1, why: "Khalid menyebut الرِّيَاضَةُ خَاصَّةً كُرَةُ الْقَدَمِ." },
        { q: "Jawaban tepat untuk مَا هِوَايَتُكِ الْمُفَضَّلَةُ؟ dari seorang siswi adalah ...", choices: ["هِوَايَتِي الْمُفَضَّلَةُ هِيَ الرَّسْمُ.", "أَنَا بِخَيْرٍ.", "شُكْرًا يَا أُسْتَاذُ.", "لِأَنَّهُ جَدِيدٌ."], a: 0, why: "Pertanyaan menanyakan hobi, jadi dijawab dengan menyebut hobi." },
        { q: "Kata tanya untuk menanyakan alasan adalah ...", choices: ["كَيْفَ", "هَلْ", "لِمَاذَا", "مَا"], a: 2, why: "لِمَاذَا berarti mengapa dan dijawab dengan لِأَنَّ (karena)." }
      ]
    }
  ],
  istima: [
    { q: "Apa hobi favorit Ahmad dalam dialog?", choices: ["Menggambar", "Membaca", "Memasak", "Bersepeda"], a: 1, why: "Ahmad mengatakan bahwa hobi favoritnya adalah الْقِرَاءَةُ (membaca)." },
    { q: "Mengapa Ahmad menyukai membaca?", choices: ["Menambah pengetahuan dan wawasan", "Karena dilakukan setiap malam", "Karena tidak membutuhkan waktu", "Karena diajarkan Umar"], a: 0, why: "Ahmad menyebut membaca menambah pengetahuan dan memperluas wawasan." },
    { q: "Kapan Umar menggambar?", choices: ["Setiap hari", "Hari Senin dan Selasa", "Hari Sabtu dan Ahad", "Hanya saat liburan"], a: 2, why: "Umar mengatakan ia menggambar pada hari Sabtu dan Ahad." },
    { q: "Apa hobi favorit Hamid dalam dialog dengan gurunya?", choices: ["Memasak", "Bersepeda", "Fotografi", "Membaca"], a: 1, why: "Hamid berkata هِوَايَتِي الْمُفَضَّلَةُ هِيَ رُكُوبُ الدَّرَّاجَةِ (bersepeda)." },
    { q: "Mengapa Syafiqah menyukai fotografi?", choices: ["Karena menguatkan tubuh", "Karena mengajarkan keterampilan baru dan membantu menyimpan kenangan", "Karena bisa mencoba makanan baru", "Karena menambah teman"], a: 1, why: "Syafiqah menyebut fotografi mengajarinya keterampilan baru dan memungkinkannya menyimpan kenangan." },
    { q: "Apa hobi favorit guru laki-laki dalam dialog Hamid?", choices: ["Memasak", "Menggambar", "Membaca", "Olahraga"], a: 2, why: "Sang guru menjawab hobinya الْقِرَاءَةُ karena menambah ilmu dan pemahaman." }
  ],
  refleksi: {
    statements: [
      "Saya memahami bahwa hobi bukan sekadar aktivitas mengisi waktu luang, tetapi juga sarana untuk mengembangkan potensi diri dan meningkatkan keterampilan.",
      "Saya ingin lebih tahu tentang bagaimana menjadikan hobi sebagai kegiatan yang bermanfaat bagi diri sendiri dan orang lain.",
      "Saya mendapatkan banyak manfaat, di antaranya mampu mengenali berbagai jenis hobi dalam bahasa Arab, memahami manfaatnya, serta berkomunikasi dengan kalimat sederhana.",
      "Saya akan berusaha mengembangkan hobiku dengan cara yang positif dan menjadikannya wujud cinta diri dan sesama manusia."
    ],
    prompts: [
      "Renungkan dan tuliskan jawabanmu secara jujur: bagaimana hobi menjadi sarana berkembang dan berbuat kebaikan?",
      "Apa kosakata hobi yang paling mudah kamu ingat?",
      "Kalimat bahasa Arab apa yang sudah dapat kamu susun?",
      "Bagaimana kamu akan mengembangkan hobimu dengan niat yang baik?"
    ]
  },
  sourceNotes: [
    "Teks seluruh halaman hasil ekstraksi PDF yang rusak; hanya bagian Indonesia yang andal. Bagian A (TP, IKTP, KBC) tidak terbaca; objectives.tp diambil dari paragraf pengantar bab (hlm. 2) dan iktp disusun dari isi bab (kesimpulan penyusun, bukan salinan buku). Tema KBC (Cinta Diri dan Sesama Manusia) dari baseline dan paragraf pengantar.",
    "Peta konsep (hlm. 2) tidak terbaca utuh; isi conceptMap dan kata kunci disusun dari daftar hobi yang pulih dan baseline, urutan cabang dibuat penyusun.",
    "Dialog 1 (hlm. 3) mengikuti baseline yang terverifikasi. Dialog 2-5 (hlm. 4-7) direkonstruksi dari teks Arab yang acak; urutan penutur dan kalimat berkeyakinan sedang. Keyakinan rendah: dialog 2 baris alasan memasak (nakhaat/makanan baru) dan baris menulis tiap hari; dialog 3 hari bersepeda (Jumat dan Sabtu) dan jawaban guru; dialog 4 hari memotret dan jawaban guru (memasak); dialog 5 hampir seluruh urutan ucapan, jawaban Khalid dan Aisyah. Bagian dialog 5 yang tidak bisa dipulihkan dilewati.",
    "Gambar, tabel, dan Scan Media (hlm. 3-7, 10-13, 18-19) tidak ada dalam teks. Asesmen Formatif 1 hlm. 8 (soal wawancara/menjodohkan hobi), hlm. 11-12 (soal bergambar) dan hlm. 13-14 (kuis media) tidak terbaca dan tidak dimuat.",
    "Asesmen Formatif 2 hlm. 9 (هٰذَا/هٰذِهِ): daftar nama-hobi sebagian terbaca (khadijah, aisyah, ali, rasyid, fahmi, zakiyah, zainab); pasangan nama-hobi dan butir 1 serta 6 direkonstruksi/dipilih penyusun; soal dijadikan pilihan ganda.",
    "Hlm. 15-17 (kaidah): penjelasan Indonesia andal. Tabel contoh (mufrad/mutsanna/jamak; contoh fa'il rafa') direkonstruksi dari kata Arab yang acak; contoh kalimat tabel fa'il rafa' (الطَّالِبُ الْمَنْظَرَ) berkeyakinan sedang. Contoh mudzakkar/muannats hlm. 16 memakai contoh baseline (أَبِي / زَكِيَّةُ) karena nama pada tabel buku rusak. Bagian pengayaan ditandai extra:true.",
    "Asesmen Formatif hlm. 17 (soal fi'il) dan hlm. 19-20 (benar/salah dan pertanyaan bacaan) hanya sebagian terbaca; butir soal disusun ulang oleh penyusun mengikuti pola dan isi teks, dijadikan pilihan ganda (source:buku bersifat adaptasi).",
    "Teks bacaan (hlm. 18-19): paragraf 1-2 dan kalimat majalah sekolah cukup andal (baseline); bagian tentang teman-teman Faqih (Kamil, Fatimah, dsb.) tidak dapat dipulihkan dan dilewati. Teks contoh deskripsi (hlm. 21) direkonstruksi sebagian, keyakinan sedang.",
    "Produksi (hlm. 22-24): petunjuk Indonesia andal; latihan menyusun kata (hlm. 23) acak dan tidak dimuat; format Arab direkonstruksi; sample adalah contoh pengayaan penyusun, bukan dari buku.",
    "Soal latihan source:pengayaan dan 3 soal istima (nomor 4-6) disusun penyusun dari dialog dan kaidah unit ini."
  ]
};
