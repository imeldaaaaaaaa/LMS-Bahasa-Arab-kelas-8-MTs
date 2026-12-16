export default {
  id: "profesi",
  objectives: {
    tp: [
      "Mengenali berbagai jenis profesi dan kata kerja (fi'il muḍāri') yang berkaitan dengannya dalam bahasa Arab.",
      "Memahami dialog dan teks deskripsi tentang profesi serta cita-cita.",
      "Mengenali maṣdar ṣarīḥ sebagai bentuk kata benda dari kegiatan dan menggunakannya dalam kalimat tentang profesi.",
      "Menyusun kalimat sederhana tentang profesi dengan pola أُرِيدُ أَنْ ... dan menulis teks deskripsi tentang profesi yang diminati."
    ],
    iktp: [
      "Menyebutkan nama-nama profesi dalam bahasa Arab beserta kegiatannya.",
      "Mengubah kata kerja profesi menjadi maṣdar ṣarīḥ dengan pola yang sesuai (فِعَالَةٌ، تَفْعِيلٌ، فَعْلٌ).",
      "Menggunakan maṣdar ṣarīḥ dalam kalimat tentang kegiatan profesi.",
      "Menjawab pertanyaan tentang isi dialog dan teks deskripsi.",
      "Menulis teks deskripsi tentang profesi yang paling diminati beserta alasannya."
    ],
    kbc: "Cinta Diri dan Sesama Manusia serta Cinta Tanah Air"
  },
  conceptMap: {
    center: "الْمِهْنَةُ",
    branches: [
      { label: "Jenis profesi", items: ["الْفَلَّاحُ", "الْمُدَرِّسُ", "الطَّبِيبُ", "الطَّبَّاخُ", "الْمُهَنْدِسُ", "الشُّرْطِيُّ", "التَّاجِرُ", "الْخَيَّاطُ", "الطَّيَّارُ", "الْجُنْدِيُّ"] },
      { label: "Kaidah bahasa", items: ["الْمَصْدَرُ الصَّرِيحُ", "الْفِعْلُ الْمُضَارِعُ"] }
    ]
  },
  keywords: [
    { ar: "الْمِهْنَةُ", id: "profesi, pekerjaan" },
    { ar: "الْفَلَّاحُ", id: "petani" },
    { ar: "الْمُدَرِّسُ", id: "guru" },
    { ar: "الطَّبِيبُ", id: "dokter" },
    { ar: "الطَّبَّاخُ", id: "koki" },
    { ar: "الْمُهَنْدِسُ", id: "insinyur/arsitek" },
    { ar: "الشُّرْطِيُّ", id: "polisi" },
    { ar: "التَّاجِرُ", id: "pedagang" },
    { ar: "الْخَيَّاطُ", id: "penjahit" },
    { ar: "الطَّيَّارُ", id: "pilot" },
    { ar: "الْجُنْدِيُّ", id: "tentara" },
    { ar: "الْمَصْدَرُ الصَّرِيحُ", id: "maṣdar ṣarīḥ (kata benda kegiatan)" }
  ],
  hiwar: [
    {
      title: "الْحِوَارُ الْأَوَّلُ: أَحْمَدُ وَخَالِدٌ",
      subtitle: "Dialog 1 (hlm. 62): Dua sahabat bercerita tentang pekerjaan ayah dan cita-cita mereka",
      lines: [
        { speaker: "أَحْمَدُ", arabic: "السَّلَامُ عَلَيْكُمْ يَا خَالِدُ، كَيْفَ حَالُكَ؟", meaning: "Assalamu'alaikum, Khalid. Apa kabarmu?" },
        { speaker: "خَالِدٌ", arabic: "وَعَلَيْكُمُ السَّلَامُ يَا أَحْمَدُ. أَنَا بِخَيْرٍ وَالْحَمْدُ لِلَّهِ. وَأَنْتَ؟", meaning: "Wa'alaikumussalam, Ahmad. Aku baik, alhamdulillah. Bagaimana denganmu?" },
        { speaker: "أَحْمَدُ", arabic: "أَنَا بِخَيْرٍ وَالْحَمْدُ لِلَّهِ. مَا مِهْنَةُ أَبِيكَ يَا خَالِدُ؟", meaning: "Aku baik, alhamdulillah. Apa pekerjaan ayahmu, Khalid?" },
        { speaker: "خَالِدٌ", arabic: "مِهْنَةُ أَبِي فَلَّاحٌ، هُوَ يَزْرَعُ الرُّزَّ وَالذُّرَّةَ فِي الْمَزْرَعَةِ.", meaning: "Pekerjaan ayahku petani. Ia menanam padi dan jagung di sawah." },
        { speaker: "خَالِدٌ", arabic: "وَمَا مِهْنَةُ أَبِيكَ يَا أَحْمَدُ؟", meaning: "Dan apa pekerjaan ayahmu, Ahmad?" },
        { speaker: "أَحْمَدُ", arabic: "مِهْنَةُ أَبِي طَبِيبٌ، يُعَالِجُ الْمَرْضَى فِي الْمُسْتَشْفَى.", meaning: "Pekerjaan ayahku dokter. Ia mengobati pasien di rumah sakit." },
        { speaker: "أَحْمَدُ", arabic: "فَمَاذَا تُرِيدُ أَنْ تَكُونَ فِي الْمُسْتَقْبَلِ؟", meaning: "Lalu, kamu ingin menjadi apa pada masa depan?" },
        { speaker: "خَالِدٌ", arabic: "أُرِيدُ أَنْ أَكُونَ مُهَنْدِسًا، لِأَبْنِيَ الْمَبَانِيَ وَأُسَاعِدَ فِي تَطْوِيرِ الْمُدُنِ. وَأَنْتَ؟", meaning: "Aku ingin menjadi insinyur untuk membangun gedung dan membantu mengembangkan kota. Bagaimana denganmu?" },
        { speaker: "أَحْمَدُ", arabic: "أُحِبُّ أَنْ أَكُونَ جُنْدِيًّا، لِأُدَافِعَ عَنْ بِلَادِي وَأَحْمِيَ أَهْلِي.", meaning: "Aku ingin menjadi tentara untuk membela negaraku dan melindungi keluargaku." },
        { speaker: "خَالِدٌ", arabic: "نَعَمْ، وَنَسْأَلُ اللهَ التَّوْفِيقَ وَالنَّجَاحَ فِي الدُّنْيَا وَالْآخِرَةِ.", meaning: "Ya, dan kita memohon kepada Allah taufik dan kesuksesan di dunia dan akhirat." },
        { speaker: "أَحْمَدُ", arabic: "آمِينَ.", meaning: "Amin." }
      ],
      notes: [
        "Pola kunci: مِهْنَةُ + (ayah/ibu) + nama profesi; هُوَ يَزْرَعُ ... (ia menanam ...); أُرِيدُ أَنْ أَكُونَ ... (aku ingin menjadi ...).",
        "Setelah أَنْ, fi'il muḍāri' dinashabkan (أَكُونَ), dan khabar kāna juga manṣūb (مُهَنْدِسًا، جُنْدِيًّا)."
      ]
    },
    {
      title: "الْحِوَارُ الثَّانِي: زَيْنَبُ وَفَاطِمَةُ",
      subtitle: "Dialog 2 (hlm. 63): Dua siswi membicarakan pekerjaan ibu dan cita-cita",
      lines: [
        { speaker: "فَاطِمَةُ", arabic: "السَّلَامُ عَلَيْكُمْ يَا زَيْنَبُ، كَيْفَ حَالُكِ؟", meaning: "Assalamu'alaikum, Zainab. Apa kabarmu?" },
        { speaker: "زَيْنَبُ", arabic: "وَعَلَيْكُمُ السَّلَامُ يَا فَاطِمَةُ. أَنَا بِخَيْرٍ وَالْحَمْدُ لِلَّهِ. وَأَنْتِ؟", meaning: "Wa'alaikumussalam, Fatimah. Aku baik, alhamdulillah. Bagaimana denganmu?" },
        { speaker: "فَاطِمَةُ", arabic: "أَنَا بِخَيْرٍ وَالْحَمْدُ لِلَّهِ. مَا مِهْنَةُ أُمِّكِ يَا زَيْنَبُ؟", meaning: "Aku baik, alhamdulillah. Apa pekerjaan ibumu, Zainab?" },
        { speaker: "زَيْنَبُ", arabic: "مِهْنَةُ أُمِّي جُنْدِيَّةٌ، تَتَدَرَّبُ لِلدِّفَاعِ عَنِ الْبِلَادِ فِي الْمَيْدَانِ. وَمَا مِهْنَةُ أُمِّكِ يَا فَاطِمَةُ؟", meaning: "Pekerjaan ibuku tentara. Ia berlatih untuk membela negara di lapangan. Dan apa pekerjaan ibumu, Fatimah?" },
        { speaker: "فَاطِمَةُ", arabic: "مِهْنَةُ أُمِّي مُهَنْدِسَةٌ، تَبْنِي الْمَبَانِيَ فِي الْمَدِينَةِ.", meaning: "Pekerjaan ibuku insinyur. Ia membangun gedung-gedung di kota." },
        { speaker: "زَيْنَبُ", arabic: "فَمَاذَا تُرِيدِينَ أَنْ تَكُونِي فِي الْمُسْتَقْبَلِ؟", meaning: "Lalu, kamu ingin menjadi apa pada masa depan?" },
        { speaker: "فَاطِمَةُ", arabic: "أُرِيدُ أَنْ أَكُونَ طَيَّارَةً، لِأَقُودَ الطَّائِرَةَ بَيْنَ السَّمَاءِ وَالْأَرْضِ. وَأَنْتِ؟", meaning: "Aku ingin menjadi pilot untuk menerbangkan pesawat di antara langit dan bumi. Bagaimana denganmu?" },
        { speaker: "زَيْنَبُ", arabic: "أُحِبُّ أَنْ أَكُونَ طَبَّاخَةً، لِأَطْبُخَ الطَّعَامَ وَأُعَلِّمَ الطَّبْخَ الصِّحِّيَّ.", meaning: "Aku ingin menjadi koki untuk memasak makanan dan mengajarkan memasak yang sehat." },
        { speaker: "فَاطِمَةُ", arabic: "نَعَمْ، وَنَسْأَلُ اللهَ التَّوْفِيقَ وَالنَّجَاحَ فِي الدُّنْيَا وَالْآخِرَةِ.", meaning: "Ya, dan kita memohon kepada Allah taufik dan kesuksesan di dunia dan akhirat." },
        { speaker: "زَيْنَبُ", arabic: "آمِينَ.", meaning: "Amin." }
      ],
      notes: [
        "Untuk perempuan, kata profesi memakai tā' marbūṭah: مُهَنْدِسَةٌ، طَيَّارَةٌ، طَبَّاخَةٌ، جُنْدِيَّةٌ.",
        "Kepada lawan bicara perempuan: كَيْفَ حَالُكِ؟، وَأَنْتِ؟، تُرِيدِينَ أَنْ تَكُونِي ...؟"
      ]
    },
    {
      title: "الْحِوَارُ الثَّالِثُ: الْمُدَرِّسُ وَعَلِيٌّ",
      subtitle: "Dialog 3 (hlm. 64): Guru bertanya kepada Ali tentang pekerjaan orang tua dan cita-citanya",
      lines: [
        { speaker: "الْمُدَرِّسُ", arabic: "السَّلَامُ عَلَيْكُمْ يَا عَلِيُّ، كَيْفَ حَالُكَ؟", meaning: "Assalamu'alaikum, Ali. Apa kabarmu?" },
        { speaker: "عَلِيٌّ", arabic: "وَعَلَيْكُمُ السَّلَامُ وَرَحْمَةُ اللهِ يَا أُسْتَاذُ. أَنَا بِخَيْرٍ وَالْحَمْدُ لِلَّهِ.", meaning: "Wa'alaikumussalam warahmatullah, Ustaz. Aku baik, alhamdulillah." },
        { speaker: "الْمُدَرِّسُ", arabic: "مَا مِهْنَةُ أَبِيكَ يَا عَلِيُّ؟", meaning: "Apa pekerjaan ayahmu, Ali?" },
        { speaker: "عَلِيٌّ", arabic: "مِهْنَةُ أَبِي تَاجِرٌ، يَبِيعُ الْبَضَائِعَ فِي السُّوقِ.", meaning: "Pekerjaan ayahku pedagang. Ia menjual barang dagangan di pasar." },
        { speaker: "الْمُدَرِّسُ", arabic: "وَمَا مِهْنَةُ أُمِّكَ؟", meaning: "Dan apa pekerjaan ibumu?" },
        { speaker: "عَلِيٌّ", arabic: "مِهْنَةُ أُمِّي خَيَّاطَةٌ، تَخِيطُ الثِّيَابَ فِي الْبَيْتِ.", meaning: "Pekerjaan ibuku penjahit. Ia menjahit pakaian di rumah." },
        { speaker: "الْمُدَرِّسُ", arabic: "فَمَاذَا تُرِيدُ أَنْ تَكُونَ فِي الْمُسْتَقْبَلِ؟", meaning: "Lalu, kamu ingin menjadi apa pada masa depan?" },
        { speaker: "عَلِيٌّ", arabic: "أُرِيدُ أَنْ أَكُونَ طَيَّارًا، لِقِيَادَةِ الطَّائِرَةِ بَيْنَ السَّمَاءِ وَالْأَرْضِ.", meaning: "Aku ingin menjadi pilot untuk menerbangkan pesawat di antara langit dan bumi." },
        { speaker: "الْمُدَرِّسُ", arabic: "قَالَ النَّبِيُّ ﷺ: «خَيْرُ النَّاسِ أَنْفَعُهُمْ لِلنَّاسِ».", meaning: "Nabi saw. bersabda: \"Sebaik-baik manusia adalah yang paling bermanfaat bagi manusia.\"" },
        { speaker: "عَلِيٌّ", arabic: "صَدَقْتَ يَا أُسْتَاذُ. نَسْأَلُ اللهَ التَّوْفِيقَ وَالنَّجَاحَ.", meaning: "Benar, Ustaz. Kita memohon kepada Allah taufik dan kesuksesan." },
        { speaker: "الْمُدَرِّسُ", arabic: "آمِينَ.", meaning: "Amin." }
      ],
      notes: [
        "Hadis \"خَيْرُ النَّاسِ أَنْفَعُهُمْ لِلنَّاسِ\" mengingatkan bahwa profesi yang baik adalah yang memberi manfaat bagi orang lain."
      ]
    },
    {
      title: "الْحِوَارُ الرَّابِعُ: الْمُدَرِّسَةُ وَفَاطِمَةُ",
      subtitle: "Dialog 4 (hlm. 65): Guru perempuan bertanya kepada Fatimah",
      lines: [
        { speaker: "الْمُدَرِّسَةُ", arabic: "السَّلَامُ عَلَيْكُمْ يَا فَاطِمَةُ، كَيْفَ حَالُكِ؟", meaning: "Assalamu'alaikum, Fatimah. Apa kabarmu?" },
        { speaker: "فَاطِمَةُ", arabic: "وَعَلَيْكُمُ السَّلَامُ وَرَحْمَةُ اللهِ يَا أُسْتَاذَةُ. أَنَا بِخَيْرٍ وَالْحَمْدُ لِلَّهِ.", meaning: "Wa'alaikumussalam warahmatullah, Ustazah. Aku baik, alhamdulillah." },
        { speaker: "الْمُدَرِّسَةُ", arabic: "مَا مِهْنَةُ أَبِيكِ يَا فَاطِمَةُ؟", meaning: "Apa pekerjaan ayahmu, Fatimah?" },
        { speaker: "فَاطِمَةُ", arabic: "مِهْنَةُ أَبِي طَبِيبٌ، يُعَالِجُ الْمَرْضَى فِي الْمُسْتَشْفَى.", meaning: "Pekerjaan ayahku dokter. Ia mengobati pasien di rumah sakit." },
        { speaker: "الْمُدَرِّسَةُ", arabic: "وَمَا مِهْنَةُ أُمِّكِ؟", meaning: "Dan apa pekerjaan ibumu?" },
        { speaker: "فَاطِمَةُ", arabic: "مِهْنَةُ أُمِّي مُدَرِّسَةٌ، تُعَلِّمُ الطُّلَّابَ فِي الْمَدْرَسَةِ.", meaning: "Pekerjaan ibuku guru. Ia mengajar murid-murid di sekolah." },
        { speaker: "الْمُدَرِّسَةُ", arabic: "فَمَاذَا تُرِيدِينَ أَنْ تَكُونِي فِي الْمُسْتَقْبَلِ؟", meaning: "Lalu, kamu ingin menjadi apa pada masa depan?" },
        { speaker: "فَاطِمَةُ", arabic: "أُرِيدُ أَنْ أَكُونَ مُهَنْدِسَةً، لِأُسَاعِدَ فِي تَطْوِيرِ الْمَدِينَةِ وَبِنَاءِ الْمَبَانِي.", meaning: "Aku ingin menjadi insinyur untuk membantu mengembangkan kota dan membangun gedung-gedung." },
        { speaker: "الْمُدَرِّسَةُ", arabic: "مَا شَاءَ اللهُ! قَالَ النَّبِيُّ ﷺ: «خَيْرُ النَّاسِ أَنْفَعُهُمْ لِلنَّاسِ».", meaning: "Masya Allah! Nabi saw. bersabda: \"Sebaik-baik manusia adalah yang paling bermanfaat bagi manusia.\"" },
        { speaker: "فَاطِمَةُ", arabic: "صَدَقْتِ يَا أُسْتَاذَةُ. نَسْأَلُ اللهَ التَّوْفِيقَ وَالنَّجَاحَ.", meaning: "Benar, Ustazah. Kita memohon kepada Allah taufik dan kesuksesan." }
      ],
      notes: [
        "Perhatikan kata ganti untuk perempuan: أَبِيكِ، أُمِّكِ، تُرِيدِينَ، تَكُونِي."
      ]
    },
    {
      title: "الْحِوَارُ الْخَامِسُ: يُوسُفُ وَأَصْدِقَاؤُهُ",
      subtitle: "Dialog 5 (hlm. 66): Yusuf dan teman-temannya membicarakan cita-cita",
      lines: [
        { speaker: "يُوسُفُ", arabic: "السَّلَامُ عَلَيْكُمْ يَا أَصْدِقَائِي، كَيْفَ حَالُكُمْ؟", meaning: "Assalamu'alaikum, teman-temanku. Apa kabar kalian?" },
        { speaker: "الْأَصْدِقَاءُ", arabic: "وَعَلَيْكُمُ السَّلَامُ. نَحْنُ بِخَيْرٍ وَالْحَمْدُ لِلَّهِ.", meaning: "Wa'alaikumussalam. Kami baik, alhamdulillah." },
        { speaker: "يُوسُفُ", arabic: "مَا مِهْنَتُكَ الْمُفَضَّلَةُ يَا زَيْدُ؟", meaning: "Apa profesi favoritmu, Zaid?" },
        { speaker: "زَيْدٌ", arabic: "أُرِيدُ أَنْ أَكُونَ شُرْطِيًّا نَشِيطًا، لِأُنَظِّمَ الْمُرُورَ فِي الشَّارِعِ وَأَحْفَظَ الْأَمَانَ لِلنَّاسِ.", meaning: "Aku ingin menjadi polisi yang aktif untuk mengatur lalu lintas di jalan dan menjaga keamanan bagi masyarakat." },
        { speaker: "يُوسُفُ", arabic: "وَمَا مِهْنَتُكِ الْمُفَضَّلَةُ يَا مَرْيَمُ؟", meaning: "Dan apa profesi favoritmu, Maryam?" },
        { speaker: "مَرْيَمُ", arabic: "أُحِبُّ أَنْ أَكُونَ خَيَّاطَةً، لِأَنَّ الْخِيَاطَةَ تُعَلِّمُ الصَّبْرَ وَالدِّقَّةَ.", meaning: "Aku ingin menjadi penjahit karena menjahit mengajarkan kesabaran dan ketelitian." },
        { speaker: "يُوسُفُ", arabic: "وَمَا مِهْنَتُكِ الْمُفَضَّلَةُ يَا سَلْمَى؟", meaning: "Dan apa profesi favoritmu, Salma?" },
        { speaker: "سَلْمَى", arabic: "أُرِيدُ أَنْ أَكُونَ طَبِيبَةً، لِأُعَالِجَ الْمَرْضَى فِي الْمُسْتَشْفَى.", meaning: "Aku ingin menjadi dokter untuk mengobati pasien di rumah sakit." },
        { speaker: "الْأَصْدِقَاءُ", arabic: "شُكْرًا يَا صَدِيقِي.", meaning: "Terima kasih, temanku." },
        { speaker: "يُوسُفُ", arabic: "عَفْوًا.", meaning: "Sama-sama." }
      ],
      notes: [
        "Kata kerja dengan lam alasan: لِأُنَظِّمَ، لِأُعَالِجَ, yaitu لِـ + fi'il muḍāri' manṣūb (arti: untuk ...)."
      ]
    }
  ],
  mufradat: [
    {
      title: "Profesi (pelaku)",
      note: "Daftar profesi dari tabel hlm. 76 dan dialog hlm. 62–66.",
      items: [
        { ar: "الْفَلَّاحُ", id: "petani", ex: { ar: "الْفَلَّاحُ يَزْرَعُ الرُّزَّ وَالذُّرَّةَ فِي الْمَزْرَعَةِ.", id: "Petani menanam padi dan jagung di sawah." } },
        { ar: "الْمُدَرِّسُ", id: "guru", ex: { ar: "الْمُدَرِّسُ يُعَلِّمُ الطُّلَّابَ فِي الْفَصْلِ.", id: "Guru mengajar murid-murid di kelas." } },
        { ar: "الطَّبِيبُ", id: "dokter", ex: { ar: "الطَّبِيبُ يُعَالِجُ الْمَرْضَى فِي الْمُسْتَشْفَى.", id: "Dokter mengobati pasien di rumah sakit." } },
        { ar: "الطَّبَّاخُ", id: "koki", ex: { ar: "الطَّبَّاخُ يَطْبُخُ الطَّعَامَ فِي الْمَطْبَخِ.", id: "Koki memasak makanan di dapur." } },
        { ar: "الْمُهَنْدِسُ", id: "insinyur/arsitek", ex: { ar: "الْمُهَنْدِسُ يَبْنِي الْمَبَانِيَ فِي الْمَدِينَةِ.", id: "Insinyur membangun gedung-gedung di kota." } },
        { ar: "الشُّرْطِيُّ", id: "polisi", ex: { ar: "الشُّرْطِيُّ يُنَظِّمُ الْمُرُورَ فِي الشَّارِعِ.", id: "Polisi mengatur lalu lintas di jalan." } },
        { ar: "التَّاجِرُ", id: "pedagang", ex: { ar: "التَّاجِرُ يَبِيعُ الْبَضَائِعَ فِي السُّوقِ.", id: "Pedagang menjual barang dagangan di pasar." } },
        { ar: "الْخَيَّاطُ", id: "penjahit", ex: { ar: "الْخَيَّاطُ يَخِيطُ الثِّيَابَ.", id: "Penjahit menjahit pakaian." } },
        { ar: "الطَّيَّارُ", id: "pilot", ex: { ar: "الطَّيَّارُ يَقُودُ الطَّائِرَةَ بَيْنَ السَّمَاءِ وَالْأَرْضِ.", id: "Pilot menerbangkan pesawat di antara langit dan bumi." } },
        { ar: "الْجُنْدِيُّ", id: "tentara", ex: { ar: "الْجُنْدِيُّ يَتَدَرَّبُ لِلدِّفَاعِ عَنِ الْبِلَادِ.", id: "Tentara berlatih untuk membela negara." } },
        { ar: "الْمِهْنَةُ", id: "profesi, pekerjaan", ex: { ar: "مَا مِهْنَةُ أَبِيكَ؟", id: "Apa pekerjaan ayahmu?" } }
      ]
    },
    {
      title: "Kata kerja (fi'il muḍāri') kegiatan profesi",
      note: "Dari tabel \"F: Fokus ke Kata Kerja\" hlm. 76.",
      items: [
        { ar: "يَزْرَعُ", id: "menanam" },
        { ar: "يُعَلِّمُ", id: "mengajar" },
        { ar: "يُعَالِجُ", id: "mengobati, memeriksa" },
        { ar: "يَطْبُخُ", id: "memasak" },
        { ar: "يَبْنِي", id: "membangun" },
        { ar: "يُنَظِّمُ", id: "mengatur" },
        { ar: "يَبِيعُ", id: "menjual" },
        { ar: "يَخِيطُ", id: "menjahit" },
        { ar: "يَقُودُ", id: "mengemudikan, menerbangkan" },
        { ar: "يَتَدَرَّبُ", id: "berlatih" }
      ]
    },
    {
      title: "Maṣdar ṣarīḥ dari kata kerja profesi",
      note: "Dari tabel \"A: Ambil bentuk kata benda\" hlm. 77.",
      items: [
        { ar: "زِرَاعَةٌ", id: "penanaman, bercocok tanam" },
        { ar: "تَعْلِيمٌ", id: "pengajaran" },
        { ar: "مُعَالَجَةٌ", id: "pengobatan" },
        { ar: "طَبْخٌ", id: "memasak, masakan" },
        { ar: "بِنَاءٌ", id: "pembangunan" },
        { ar: "تَنْظِيمٌ", id: "pengaturan" },
        { ar: "بَيْعٌ", id: "penjualan" },
        { ar: "خِيَاطَةٌ", id: "menjahit, jahitan" },
        { ar: "قِيَادَةٌ", id: "pengemudian, penerbangan" },
        { ar: "تَدْرِيبٌ", id: "latihan" }
      ]
    },
    {
      title: "Tempat dan benda terkait profesi",
      items: [
        { ar: "الْمَزْرَعَةُ", id: "sawah, ladang", ex: { ar: "هُوَ يَزْرَعُ الرُّزَّ فِي الْمَزْرَعَةِ.", id: "Ia menanam padi di sawah." } },
        { ar: "الْمُسْتَشْفَى", id: "rumah sakit" },
        { ar: "الْمَرْضَى", id: "para pasien" },
        { ar: "الْمَطْبَخُ", id: "dapur" },
        { ar: "الْأَطْعِمَةُ", id: "makanan-makanan" },
        { ar: "الطَّعَامُ", id: "makanan" },
        { ar: "الْمَبَانِي", id: "gedung-gedung" },
        { ar: "الْمَدِينَةُ", id: "kota" },
        { ar: "الْمُرُورُ", id: "lalu lintas" },
        { ar: "الشَّارِعُ", id: "jalan" },
        { ar: "السُّوقُ", id: "pasar" },
        { ar: "الْبَضَائِعُ", id: "barang dagangan" },
        { ar: "الثِّيَابُ", id: "pakaian" },
        { ar: "الطَّائِرَةُ", id: "pesawat" },
        { ar: "السَّمَاءُ", id: "langit" },
        { ar: "الْأَرْضُ", id: "bumi" },
        { ar: "الْمَيْدَانُ", id: "lapangan" },
        { ar: "الْبِلَادُ", id: "negara" },
        { ar: "الْفَصْلُ", id: "kelas" },
        { ar: "الرُّزُّ", id: "padi, beras" },
        { ar: "الذُّرَّةُ", id: "jagung" }
      ]
    },
    {
      title: "Sifat dan keterangan kegiatan",
      note: "Dipakai bersama maṣdar manṣūb pada kalimat contoh hlm. 78–79.",
      items: [
        { ar: "نَاجِحَةٌ", id: "berhasil" },
        { ar: "مُفِيدٌ", id: "bermanfaat" },
        { ar: "جَيِّدَةٌ", id: "baik" },
        { ar: "لَذِيذٌ", id: "lezat" },
        { ar: "مَتِينٌ", id: "kokoh" },
        { ar: "دَقِيقٌ", id: "teliti, rapi" },
        { ar: "رَابِحٌ", id: "menguntungkan" },
        { ar: "مُتْقَنَةٌ", id: "rapi, sempurna" },
        { ar: "مَاهِرَةٌ", id: "mahir" },
        { ar: "شَاقٌّ", id: "berat, keras" }
      ]
    },
    {
      title: "Ungkapan cita-cita dan doa",
      items: [
        { ar: "أُرِيدُ أَنْ أَكُونَ ...", id: "aku ingin menjadi ...", ex: { ar: "أُرِيدُ أَنْ أَكُونَ مُهَنْدِسًا.", id: "Aku ingin menjadi insinyur." } },
        { ar: "أُحِبُّ أَنْ أَكُونَ ...", id: "aku suka/ingin menjadi ...", ex: { ar: "أُحِبُّ أَنْ أَكُونَ جُنْدِيًّا.", id: "Aku ingin menjadi tentara." } },
        { ar: "فِي الْمُسْتَقْبَلِ", id: "pada masa depan" },
        { ar: "نَسْأَلُ اللهَ التَّوْفِيقَ", id: "kita memohon taufik kepada Allah" },
        { ar: "التَّوْفِيقُ وَالنَّجَاحُ", id: "taufik dan kesuksesan" },
        { ar: "الدُّنْيَا وَالْآخِرَةُ", id: "dunia dan akhirat" },
        { ar: "آمِينَ", id: "amin" }
      ]
    }
  ],
  tarkib: {
    title: "الْمَصْدَرُ الصَّرِيحُ",
    intro: "Dalam bahasa Arab, kata kerja (الْفِعْلُ) memiliki bentuk kata benda yang disebut الْمَصْدَرُ الصَّرِيحُ (maṣdar ṣarīḥ). Maṣdar ini digunakan untuk menunjukkan suatu kegiatan atau aktivitas secara umum, tanpa terikat pada waktu tertentu. Pada tema profesi ini, maṣdar ṣarīḥ dipakai untuk mengungkapkan informasi tentang profesi beserta aktivitas tertentunya.",
    sections: [
      {
        heading: "Apa itu maṣdar ṣarīḥ?",
        body: [
          "Maṣdar ṣarīḥ adalah kata benda yang berasal dari kata kerja dan menunjukkan kegiatan secara umum, tanpa terikat waktu (tidak menunjukkan lampau, sekarang, atau akan datang).",
          "Contoh dari buku: يَزْرَعُ (menanam) menjadi زِرَاعَةٌ (penanaman); يُعَلِّمُ (mengajar) menjadi تَعْلِيمٌ (pengajaran)."
        ],
        rules: [
          "Fi'il (kata kerja) menunjukkan peristiwa pada waktu tertentu; maṣdar menunjukkan kegiatannya saja.",
          "Maṣdar diambil dari fi'il muḍāri' tentang profesi, lalu diubah ke pola yang sesuai."
        ],
        table: {
          caption: "Contoh fi'il dan maṣdar-nya (hlm. 75)",
          headers: ["Fi'il muḍāri'", "Maṣdar ṣarīḥ", "Arti"],
          rows: [
            ["يَزْرَعُ", "زِرَاعَةٌ", "menanam, penanaman"],
            ["يُعَلِّمُ", "تَعْلِيمٌ", "mengajar, pengajaran"]
          ]
        },
        examples: [
          { ar: "يَزْرَعُ ← زِرَاعَةٌ", id: "menanam, penanaman" },
          { ar: "يُعَلِّمُ ← تَعْلِيمٌ", id: "mengajar, pengajaran" }
        ]
      },
      {
        heading: "Rumus sakti FAKTA",
        body: [
          "Untuk mengenali dan menerapkan maṣdar ṣarīḥ, buku memberi rumus sakti \"FAKTA\" yang terdiri dari lima langkah."
        ],
        rules: [
          "F (Fokus ke kata kerja): cari kata kerja dasar (fi'il muḍāri') tentang profesi (lihat mufradat).",
          "A (Ambil bentuk kata benda): ubah kata kerja menjadi maṣdar ṣarīḥ dengan pola yang sesuai, seperti فِعَالَةٌ، تَفْعِيلٌ، atau فَعْلٌ.",
          "K (Kunci di kalimat): gunakan maṣdar ṣarīḥ dalam kalimat.",
          "T (Temukan pola cepat): kenali ciri-ciri maṣdar ṣarīḥ, seperti awalan تَـ, akhiran ـةٌ, dan pola فَعْلٌ.",
          "A (Aplikasikan pada kalimat): aplikasikan maṣdar ṣarīḥ tentang profesi pada kalimat agar mudah dipahami."
        ],
        table: {
          caption: "Rumus FAKTA (hlm. 75)",
          headers: ["Huruf", "Langkah", "Penjelasan"],
          rows: [
            ["F", "Fokus ke Kata Kerja", "Cari fi'il muḍāri' dasar tentang profesi."],
            ["A", "Ambil Bentuk Kata Benda", "Ubah fi'il menjadi maṣdar ṣarīḥ dengan pola yang sesuai."],
            ["K", "Kunci di Kalimat", "Gunakan maṣdar ṣarīḥ dalam kalimat."],
            ["T", "Temukan Pola Cepat", "Kenali ciri: awalan تَـ، akhiran ـةٌ، pola فَعْلٌ."],
            ["A", "Aplikasikan pada Kalimat", "Terapkan maṣdar pada kalimat tentang profesi."]
          ]
        },
        examples: []
      },
      {
        heading: "F: Fokus ke kata kerja",
        body: ["Daftar kata kerja tentang profesi dan pelakunya (hlm. 76)."],
        rules: [],
        table: {
          caption: "Kata kerja dan profesi",
          headers: ["Fi'il muḍāri'", "Arti", "Profesi", "Arti"],
          rows: [
            ["يَزْرَعُ", "menanam", "الْفَلَّاحُ", "petani"],
            ["يُعَلِّمُ", "mengajar", "الْمُدَرِّسُ", "guru"],
            ["يُعَالِجُ", "memeriksa/mengobati", "الطَّبِيبُ", "dokter"],
            ["يَطْبُخُ", "memasak", "الطَّبَّاخُ", "koki"],
            ["يَبْنِي", "membangun", "الْمُهَنْدِسُ", "arsitek/insinyur"],
            ["يُنَظِّمُ", "mengatur", "الشُّرْطِيُّ", "polisi"],
            ["يَبِيعُ", "menjual", "التَّاجِرُ", "pedagang"],
            ["يَخِيطُ", "menjahit", "الْخَيَّاطُ", "penjahit"],
            ["يَقُودُ", "mengemudikan", "الطَّيَّارُ", "pilot"],
            ["يَتَدَرَّبُ", "berlatih", "الْجُنْدِيُّ", "tentara"]
          ]
        },
        examples: []
      },
      {
        heading: "A: Ambil bentuk kata benda (maṣdar ṣarīḥ)",
        body: ["Ubah kata kerja di atas menjadi maṣdar ṣarīḥ sesuai pola yang berlaku (hlm. 77)."],
        rules: [],
        table: {
          caption: "Fi'il muḍāri' dan maṣdar ṣarīḥ",
          headers: ["Fi'il muḍāri'", "Maṣdar ṣarīḥ", "Arti"],
          rows: [
            ["يَزْرَعُ", "زِرَاعَةٌ", "menanam"],
            ["يُعَلِّمُ", "تَعْلِيمٌ", "mengajar"],
            ["يُعَالِجُ", "مُعَالَجَةٌ", "memeriksa/mengobati"],
            ["يَطْبُخُ", "طَبْخٌ", "memasak"],
            ["يَبْنِي", "بِنَاءٌ", "membangun"],
            ["يُنَظِّمُ", "تَنْظِيمٌ", "mengatur"],
            ["يَبِيعُ", "بَيْعٌ", "menjual"],
            ["يَخِيطُ", "خِيَاطَةٌ", "menjahit"],
            ["يَقُودُ", "قِيَادَةٌ", "menerbangkan/mengemudikan"],
            ["يَتَدَرَّبُ", "تَدْرِيبٌ", "melatih/berlatih"]
          ]
        },
        examples: []
      },
      {
        heading: "K: Kunci di kalimat",
        body: [
          "Gunakan maṣdar ṣarīḥ dalam berbagai struktur kalimat. Pada contoh buku, maṣdar disebut setelah fi'il dan objeknya, diikuti sifat (hlm. 78)."
        ],
        rules: [
          "Susunan umum: pelaku (profesi) + fi'il + objek + maṣdar (tanwin fatḥah) + sifat."
        ],
        table: null,
        examples: [
          { ar: "الْفَلَّاحُ يَزْرَعُ الرُّزَّ وَالذُّرَّةَ زِرَاعَةً نَاجِحَةً.", id: "Petani menanam padi dan jagung dengan penanaman yang berhasil." },
          { ar: "الْمُدَرِّسُ يُعَلِّمُ الطُّلَّابَ تَعْلِيمًا مُفِيدًا.", id: "Guru mengajar murid-murid dengan pembelajaran yang bermanfaat." },
          { ar: "الطَّبِيبُ يُعَالِجُ الْمَرْضَى مُعَالَجَةً جَيِّدَةً.", id: "Dokter mengobati pasien dengan pengobatan yang baik." },
          { ar: "الطَّبَّاخُ يَطْبُخُ الطَّعَامَ طَبْخًا لَذِيذًا.", id: "Koki memasak makanan dengan masakan yang lezat." },
          { ar: "الْمُهَنْدِسُ يَبْنِي الْمَبَانِيَ بِنَاءً مَتِينًا.", id: "Arsitek membangun gedung-gedung dengan pembangunan yang kokoh." },
          { ar: "الشُّرْطِيُّ يُنَظِّمُ الْمُرُورَ تَنْظِيمًا دَقِيقًا.", id: "Polisi mengatur lalu lintas dengan pengaturan yang rapi." },
          { ar: "التَّاجِرُ يَبِيعُ الْبَضَائِعَ بَيْعًا رَابِحًا.", id: "Pedagang menjual barang dagangan dengan penjualan yang menguntungkan." },
          { ar: "الْخَيَّاطُ يَخِيطُ الثِّيَابَ خِيَاطَةً مُتْقَنَةً.", id: "Penjahit menjahit pakaian dengan jahitan yang rapi." },
          { ar: "الطَّيَّارُ يَقُودُ الطَّائِرَةَ قِيَادَةً مَاهِرَةً.", id: "Pilot menerbangkan pesawat dengan pengendalian yang mahir." },
          { ar: "الْجُنْدِيُّ يَتَدَرَّبُ لِلدِّفَاعِ عَنِ الْبِلَادِ تَدْرِيبًا شَاقًّا.", id: "Tentara berlatih untuk membela negara dengan latihan yang keras." }
        ]
      },
      {
        heading: "T: Temukan pola cepat",
        body: ["Kenali maṣdar ṣarīḥ dengan ciri khas berikut (hlm. 78)."],
        rules: [
          "Awalan تَـ: تَدْرِيبٌ، تَنْظِيمٌ (juga تَعْلِيمٌ).",
          "Akhiran ـةٌ (tā' marbūṭah): قِيَادَةٌ، خِيَاطَةٌ، زِرَاعَةٌ.",
          "Pola فَعْلٌ: بَيْعٌ، طَبْخٌ، (dan بِنَاءٌ pada pola فِعَالٌ)."
        ],
        table: {
          caption: "Ciri-ciri maṣdar ṣarīḥ",
          headers: ["Ciri", "Contoh"],
          rows: [
            ["Awalan تَـ", "تَدْرِيبٌ، تَنْظِيمٌ"],
            ["Akhiran ـةٌ", "قِيَادَةٌ، خِيَاطَةٌ، زِرَاعَةٌ"],
            ["Pola فَعْلٌ", "بَيْعٌ، طَبْخٌ، بِنَاءٌ"]
          ]
        },
        examples: []
      },
      {
        heading: "A: Aplikasikan di profesi",
        body: ["Gunakan maṣdar ṣarīḥ dalam konteks profesi sehari-hari. Beberapa contoh buku pada hlm. 79."],
        rules: [],
        table: null,
        examples: [
          { ar: "الطَّبِيبُ يُعَالِجُ الْمَرْضَى مُعَالَجَةً جَيِّدَةً.", id: "Dokter mengobati pasien dengan pengobatan yang baik." },
          { ar: "الْمُهَنْدِسُ يَبْنِي الْمَبَانِيَ بِنَاءً مَتِينًا.", id: "Arsitek membangun gedung dengan pembangunan yang kokoh." },
          { ar: "الْجُنْدِيُّ يَتَدَرَّبُ لِلدِّفَاعِ عَنِ الْبِلَادِ تَدْرِيبًا شَاقًّا.", id: "Tentara sedang berlatih untuk membela negara dengan latihan yang keras." }
        ]
      },
      {
        heading: "Kenapa maṣdar berharakat tanwin fatḥah? (pengayaan)",
        extra: true,
        body: [
          "Pada kalimat seperti يَزْرَعُ الرُّزَّ زِرَاعَةً نَاجِحَةً, maṣdar زِرَاعَةً berstatus manṣūb karena menjadi maf'ūl muṭlaq, yaitu maṣdar yang disebut setelah fi'il untuk menjelaskan jenis atau cara kegiatan. Sifat sesudahnya (نَاجِحَةً) mengikuti maṣdar dan ikut manṣūb."
        ],
        rules: [
          "Maṣdar yang menjelaskan cara/jenis kegiatan berharakat fatḥatain (ـًا) dan diikuti sifat yang juga manṣūb.",
          "Jika maṣdar dipakai sebagai subjek atau khabar mubtada', ia marfū' (misalnya التَّعْلِيمُ مُهِمٌّ)."
        ],
        table: null,
        examples: [
          { ar: "التَّعْلِيمُ مُهِمٌّ.", id: "Pengajaran itu penting.", extra: true },
          { ar: "أُحِبُّ الطَّبْخَ.", id: "Aku suka memasak.", extra: true }
        ]
      },
      {
        heading: "Pola أُرِيدُ أَنْ ... (pengayaan)",
        extra: true,
        body: [
          "Bab ini juga mengajak siswa menyusun kalimat sederhana tentang cita-cita. Polanya: أُرِيدُ / تُرِيدُ / يُرِيدُ + أَنْ + fi'il muḍāri' manṣūb. Fi'il sesudah أَنْ dinashabkan (diberi fatḥah di akhir), dan khabar كَانَ/يَكُونُ juga manṣūb.",
          "Alasan atau tujuan dapat dinyatakan dengan لِـ + fi'il muḍāri' manṣūb, misalnya لِأُعَالِجَ (untuk mengobati)."
        ],
        rules: [
          "أُرِيدُ أَنْ أَكُونَ + profesi (manṣūb): aku ingin menjadi ....",
          "Untuk perempuan: أُرِيدُ أَنْ أَكُونَ طَبِيبَةً; kepada lawan bicara perempuan: تُرِيدِينَ أَنْ تَكُونِي.",
          "لِـ + fi'il manṣūb menyatakan tujuan: لِأَبْنِيَ الْمَبَانِيَ (untuk membangun gedung)."
        ],
        table: {
          caption: "Contoh pola cita-cita",
          headers: ["Kalimat", "Arti"],
          rows: [
            ["أُرِيدُ أَنْ أَكُونَ مُهَنْدِسًا.", "Aku ingin menjadi insinyur."],
            ["يُرِيدُ أَحْمَدُ أَنْ يَكُونَ جُنْدِيًّا.", "Ahmad ingin menjadi tentara."],
            ["تُرِيدُ فَاطِمَةُ أَنْ تَكُونَ طَيَّارَةً.", "Fatimah ingin menjadi pilot."]
          ],
          extra: true
        },
        examples: [
          { ar: "أُرِيدُ أَنْ أَكُونَ طَبِيبًا لِأُعَالِجَ الْمَرْضَى.", id: "Aku ingin menjadi dokter untuk mengobati pasien.", extra: true },
          { ar: "تُرِيدُ زَيْنَبُ أَنْ تَكُونَ طَبَّاخَةً.", id: "Zainab ingin menjadi koki.", extra: true }
        ]
      }
    ],
    memory: "Rumus FAKTA: Fokus ke kata kerja, Ambil bentuk kata benda (maṣdar), Kunci di kalimat, Temukan pola cepat (awalan تَـ، akhiran ـةٌ، pola فَعْلٌ), Aplikasikan pada kalimat."
  },
  qiraah: [
    {
      title: "الْمِهْنَةُ عِبَادَةٌ",
      genre: "Teks Deskripsi (hlm. 82–83)",
      paragraphs: [
        { ar: "هٰذِهِ سَلْمَى. هِيَ تِلْمِيذَةٌ فِي الصَّفِّ الثَّامِنِ مِنَ الْمَدْرَسَةِ الْمُتَوَسِّطَةِ الْإِسْلَامِيَّةِ.", id: "Ini Salma. Ia siswi kelas VIII Madrasah Tsanawiyah (MTs) Islam. (Deskripsi umum)" },
        { ar: "فِي دَرْسِ اللُّغَةِ الْعَرَبِيَّةِ، قَرَأَتْ نَصًّا عَنِ «الْمِهْنَةِ»، وَفَهِمَتْ أَنَّ كُلَّ وَاحِدٍ مِنَّا يُمْكِنُ أَنْ يَخْدِمَ الْمُجْتَمَعَ مِنْ خِلَالِ عَمَلِهِ.", id: "Pada pelajaran bahasa Arab, ia membaca teks tentang \"profesi\" dan memahami bahwa setiap orang dari kita dapat melayani masyarakat melalui pekerjaannya. (Deskripsi khusus)" },
        { ar: "أَبُوهَا فَلَّاحٌ، يَزْرَعُ الرُّزَّ وَالذُّرَّةَ زِرَاعَةً نَاجِحَةً فِي الْمَزْرَعَةِ، وَأُمُّهَا مُدَرِّسَةٌ، تُعَلِّمُ الطُّلَّابَ تَعْلِيمًا مُفِيدًا فِي الْمَدْرَسَةِ.", id: "Ayahnya petani, ia menanam padi dan jagung dengan penanaman yang berhasil di sawah, dan ibunya guru, ia mengajar murid-murid dengan pengajaran yang bermanfaat di sekolah." }
      ],
      questions: [
        { q: "Siapa tokoh dalam teks dan di kelas berapa ia belajar?", a: "Tokohnya Salma, siswi kelas VIII Madrasah Tsanawiyah Islam." },
        { q: "Apa pekerjaan ayah Salma dan apa yang ia tanam?", a: "Ayah Salma petani; ia menanam padi dan jagung." },
        { q: "Apa pekerjaan ibu Salma?", a: "Ibu Salma guru yang mengajar murid-murid." },
        { q: "Apa yang dipahami Salma dari teks tentang profesi?", a: "Setiap orang dapat melayani masyarakat melalui pekerjaannya." },
        { q: "Sebutkan struktur teks deskripsi menurut buku!", a: "Deskripsi umum (identifikasi/klasifikasi tokoh) dan deskripsi khusus (gambaran bagian-bagiannya)." }
      ]
    },
    {
      title: "مِهْنَتِي الْمُفَضَّلَةُ",
      genre: "Teks Deskripsi (hlm. 82)",
      paragraphs: [
        { ar: "يُرِيدُ أَحْمَدُ أَنْ يَكُونَ طَبَّاخًا، لِأَنَّهُ يُحِبُّ الطَّبْخَ، وَيَطْبُخُ مَعَ أُمِّهِ طَعَامًا لَذِيذًا فِي الْعُطْلَةِ.", id: "Ahmad ingin menjadi koki karena ia suka memasak, dan ia memasak bersama ibunya makanan yang lezat pada hari libur." },
        { ar: "أَمَّا صَدِيقَتُهُ نُورُ الْجَنَّةِ، فَتُرِيدُ أَنْ تَكُونَ مُهَنْدِسَةً، وَتُصَمِّمَ بُيُوتًا جَمِيلَةً، وَتُسَاعِدَ فِي بِنَاءِ الْوَطَنِ.", id: "Adapun temannya, Nurul Jannah, ia ingin menjadi insinyur, merancang rumah-rumah yang indah, dan membantu membangun tanah air." }
      ],
      questions: [
        { q: "Ahmad ingin menjadi apa dan mengapa?", a: "Ahmad ingin menjadi koki karena ia suka memasak." },
        { q: "Nurul Jannah ingin menjadi apa?", a: "Ia ingin menjadi insinyur yang merancang rumah-rumah indah." }
      ]
    }
  ],
  produksi: {
    title: "Menulis Teks Deskripsi tentang Profesi (hlm. 86–88)",
    instructions: [
      "Tulislah teks deskripsi dalam bahasa Arab tentang profesi seseorang.",
      "Sebutkan nama tokoh dan identitas singkatnya.",
      "Sebutkan beberapa profesi yang sudah dipelajari pada materi ini.",
      "Jelaskan profesi yang paling disukai dan alasan memilih profesi tersebut.",
      "Gunakan kosakata yang sesuai dan struktur gramatikal yang benar.",
      "Teks minimal 3 kalimat; tulis dengan rapi dan jelas."
    ],
    format: [
      { label: "Menyebutkan nama temanmu", template: "هٰذَا / هٰذِهِ (nama temanmu). هُوَ / هِيَ تِلْمِيذٌ / تِلْمِيذَةٌ فِي (nama madrasah temanmu)." },
      { label: "Menyebutkan profesi yang sudah dipelajari", template: "تَعَرَّفَ / تَعَرَّفَتْ (nama temanmu) عَلَى مِهَنٍ كَثِيرَةٍ، مِثْلِ: (sebutkan beberapa profesi)." },
      { label: "Menjelaskan profesi yang paling diminati dan alasannya", template: "يُحِبُّ / تُحِبُّ (nama temanmu) مِهْنَةَ (profesi yang paling diminati). هُوَ / هِيَ يُرِيدُ / تُرِيدُ أَنْ ... لِأَنَّ ... (alasan memilih profesi) فِي الْمُسْتَقْبَلِ." }
    ],
    sample: {
      ar: "هٰذِهِ سَلْمَى. هِيَ تِلْمِيذَةٌ فِي الصَّفِّ الثَّامِنِ مِنَ الْمَدْرَسَةِ الْمُتَوَسِّطَةِ الْإِسْلَامِيَّةِ. تَعَرَّفَتْ عَلَى مِهَنٍ كَثِيرَةٍ، مِثْلِ: الْهِنْدَسَةِ وَالطِّبِّ وَالطَّبْخِ وَالزِّرَاعَةِ. تُحِبُّ سَلْمَى مِهْنَةَ التَّدْرِيسِ. تُرِيدُ أَنْ تُعَلِّمَ الْأَطْفَالَ فِي الْمُسْتَقْبَلِ.",
      id: "Ini Salma. Ia siswi kelas VIII Madrasah Tsanawiyah Islam. Ia mengenal banyak profesi, seperti teknik, kedokteran, memasak, dan pertanian. Salma menyukai profesi mengajar. Ia ingin mengajar anak-anak pada masa depan."
    }
  },
  latihan: [
    {
      title: "Asesmen Formatif 1: Menentukan maṣdar dalam kalimat",
      instruction: "Pilih kata yang merupakan maṣdar ṣarīḥ pada kalimat berikut (diadaptasi dari hlm. 80).",
      source: "buku",
      items: [
        { q: "الْفَلَّاحُ يُرِيدُ زِرَاعَةً نَاجِحَةً. Manakah maṣdar-nya?", choices: ["الْفَلَّاحُ", "يُرِيدُ", "زِرَاعَةً", "نَاجِحَةً"], a: 2, why: "زِرَاعَةً adalah maṣdar dari يَزْرَعُ (menanam). Pelakunya الْفَلَّاحُ, fi'ilnya يُرِيدُ, dan نَاجِحَةً adalah sifat." },
        { q: "الْمُدَرِّسُ يُعَلِّمُ تَعْلِيمًا مُفِيدًا. Manakah maṣdar-nya?", choices: ["مُفِيدًا", "تَعْلِيمًا", "يُعَلِّمُ", "الْمُدَرِّسُ"], a: 1, why: "تَعْلِيمًا adalah maṣdar dari يُعَلِّمُ (mengajar) dengan pola تَفْعِيلٌ." },
        { q: "الطَّبِيبُ يُعَالِجُ الْمَرِيضَ مُعَالَجَةً جَيِّدَةً. Manakah maṣdar-nya?", choices: ["يُعَالِجُ", "الطَّبِيبُ", "جَيِّدَةً", "مُعَالَجَةً"], a: 3, why: "مُعَالَجَةً adalah maṣdar dari يُعَالِجُ (mengobati)." },
        { q: "الطَّبَّاخُ يَطْبُخُ طَبْخًا لَذِيذًا. Manakah maṣdar-nya?", choices: ["طَبْخًا", "الطَّبَّاخُ", "لَذِيذًا", "يَطْبُخُ"], a: 0, why: "طَبْخًا (pola فَعْلٌ) adalah maṣdar dari يَطْبُخُ (memasak)." },
        { q: "الْمُهَنْدِسُ يَبْنِي الْمَبَانِيَ بِنَاءً مَتِينًا. Manakah maṣdar-nya?", choices: ["الْمُهَنْدِسُ", "الْمَبَانِيَ", "بِنَاءً", "مَتِينًا"], a: 2, why: "بِنَاءً adalah maṣdar dari يَبْنِي (membangun); مَتِينًا adalah sifatnya." },
        { q: "الْجُنْدِيُّ يَتَدَرَّبُ تَدْرِيبًا شَاقًّا. Manakah maṣdar-nya?", choices: ["شَاقًّا", "يَتَدَرَّبُ", "الْجُنْدِيُّ", "تَدْرِيبًا"], a: 3, why: "تَدْرِيبًا dengan awalan تَـ adalah maṣdar dari يَتَدَرَّبُ (berlatih)." }
      ]
    },
    {
      title: "Arti kalimat contoh maṣdar",
      instruction: "Pilih terjemahan yang tepat untuk kalimat contoh buku (hlm. 78–79).",
      source: "buku",
      items: [
        { q: "الْفَلَّاحُ يَزْرَعُ الرُّزَّ وَالذُّرَّةَ زِرَاعَةً نَاجِحَةً.", choices: ["Petani menjual padi dan jagung dengan harga murah.", "Petani menanam padi dan jagung dengan penanaman yang berhasil.", "Petani memasak padi dan jagung dengan masakan lezat.", "Petani mengajar menanam padi dan jagung."], a: 1, why: "يَزْرَعُ berarti menanam dan زِرَاعَةً نَاجِحَةً berarti penanaman yang berhasil." },
        { q: "الشُّرْطِيُّ يُنَظِّمُ الْمُرُورَ تَنْظِيمًا دَقِيقًا.", choices: ["Pilot menerbangkan pesawat dengan mahir.", "Polisi mengatur lalu lintas dengan pengaturan yang rapi.", "Polisi menjaga keamanan di pasar.", "Dokter mengatur jadwal pasien dengan rapi."], a: 1, why: "الشُّرْطِيُّ polisi, يُنَظِّمُ mengatur, الْمُرُورَ lalu lintas, تَنْظِيمًا دَقِيقًا pengaturan yang rapi." },
        { q: "الطَّيَّارُ يَقُودُ الطَّائِرَةَ قِيَادَةً مَاهِرَةً.", choices: ["Tentara berlatih dengan latihan yang keras.", "Penjahit menjahit pakaian dengan rapi.", "Koki memasak makanan lezat.", "Pilot menerbangkan pesawat dengan pengendalian yang mahir."], a: 3, why: "الطَّيَّارُ pilot, يَقُودُ الطَّائِرَةَ menerbangkan pesawat, قِيَادَةً مَاهِرَةً pengendalian yang mahir." },
        { q: "التَّاجِرُ يَبِيعُ الْبَضَائِعَ بَيْعًا رَابِحًا.", choices: ["Pedagang menjual barang dagangan dengan penjualan yang menguntungkan.", "Pedagang membeli pakaian di pasar.", "Pedagang membangun toko yang kokoh.", "Penjahit menjual pakaian dengan murah."], a: 0, why: "يَبِيعُ menjual, بَيْعًا رَابِحًا penjualan yang menguntungkan." },
        { q: "الْمُهَنْدِسُ يَبْنِي الْمَبَانِيَ بِنَاءً مَتِينًا.", choices: ["Insinyur merancang rumah yang indah.", "Petani membangun lumbung padi.", "Arsitek membangun gedung-gedung dengan pembangunan yang kokoh.", "Polisi membangun pos jaga."], a: 2, why: "يَبْنِي membangun, الْمَبَانِيَ gedung-gedung, بِنَاءً مَتِينًا pembangunan yang kokoh." },
        { q: "الْجُنْدِيُّ يَتَدَرَّبُ لِلدِّفَاعِ عَنِ الْبِلَادِ تَدْرِيبًا شَاقًّا.", choices: ["Tentara berlatih untuk membela negara dengan latihan yang keras.", "Tentara menjual senjata kepada negara.", "Guru melatih murid untuk membela negara.", "Pilot berlatih menerbangkan pesawat tempur."], a: 0, why: "يَتَدَرَّبُ berlatih, لِلدِّفَاعِ عَنِ الْبِلَادِ untuk membela negara, تَدْرِيبًا شَاقًّا latihan yang keras." }
      ]
    },
    {
      title: "Asesmen Formatif 2: Isi teks Salma",
      instruction: "Tentukan kalimat yang sesuai dengan teks الْمِهْنَةُ عِبَادَةٌ (diadaptasi dari soal benar/salah hlm. 85).",
      source: "buku",
      items: [
        { q: "Kalimat \"أَبُو سَلْمَى يُعَالِجُ الْمَرْضَى فِي الْمُسْتَشْفَى\" menurut teks adalah ...", choices: ["Benar, ayah Salma dokter", "Benar, ayah Salma petani", "Salah, ayah Salma guru", "Salah, ayah Salma petani"], a: 3, why: "Menurut teks, ayah Salma adalah petani (فَلَّاحٌ), bukan dokter, sehingga kalimat itu salah." },
        { q: "Kalimat \"أُمُّ سَلْمَى مُدَرِّسَةٌ\" menurut teks adalah ...", choices: ["Salah, ibu Salma petani", "Benar, ibu Salma guru", "Salah, ibu Salma koki", "Benar, ibu Salma dokter"], a: 1, why: "Teks menyebut ibu Salma sebagai guru yang mengajar murid." },
        { q: "Kalimat \"سَلْمَى تِلْمِيذَةٌ فِي الصَّفِّ الثَّامِنِ\" menurut teks adalah ...", choices: ["Salah, Salma guru", "Salah, Salma di kelas VII", "Benar, Salma siswi kelas VIII", "Salah, Salma pilot"], a: 2, why: "Teks menyatakan Salma siswi kelas VIII (الصَّفِّ الثَّامِنِ)." },
        { q: "Kalimat \"يَزْرَعُ أَبُو سَلْمَى الرُّزَّ وَالذُّرَّةَ\" menurut teks adalah ...", choices: ["Benar, ayah Salma menanam padi dan jagung", "Salah, ayah Salma menjual padi", "Salah, ayah Salma memasak jagung", "Benar, ibu Salma menanam padi"], a: 0, why: "Ayah Salma petani yang menanam padi dan jagung." },
        { q: "Pesan utama teks الْمِهْنَةُ عِبَادَةٌ adalah ...", choices: ["Profesi hanya untuk mencari uang", "Hanya dokter yang melayani masyarakat", "Profesi tidak perlu niat baik", "Setiap orang dapat melayani masyarakat melalui pekerjaannya"], a: 3, why: "Salma memahami bahwa setiap orang dapat melayani masyarakat lewat pekerjaan, dan niat baik menjadikannya ibadah." }
      ]
    },
    {
      title: "Pola maṣdar ṣarīḥ",
      instruction: "Pilih maṣdar atau pola yang tepat.",
      source: "pengayaan",
      items: [
        { q: "Maṣdar dari يَبِيعُ adalah ...", choices: ["بَيْعٌ", "بَائِعٌ", "مَبِيعٌ", "بِيَاعَةٌ"], a: 0, why: "يَبِيعُ (menjual) maṣdar-nya بَيْعٌ (pola فَعْلٌ)." },
        { q: "Maṣdar dari يَقُودُ adalah ...", choices: ["قَائِدٌ", "قَوْدٌ", "مَقُودٌ", "قِيَادَةٌ"], a: 3, why: "Buku mencontohkan يَقُودُ menjadi قِيَادَةٌ (pola فِعَالَةٌ)." },
        { q: "Maṣdar dari يَخِيطُ adalah ...", choices: ["خَيَّاطٌ", "خِيَاطَةٌ", "مَخِيطٌ", "خَائِطٌ"], a: 1, why: "يَخِيطُ (menjahit) maṣdar-nya خِيَاطَةٌ; خَيَّاطٌ adalah penjahit (pelaku)." },
        { q: "Maṣdar dari يَبْنِي adalah ...", choices: ["بَانٍ", "بَنَّاءٌ", "بِنَاءٌ", "مَبْنًى"], a: 2, why: "يَبْنِي (membangun) maṣdar-nya بِنَاءٌ; بَنَّاءٌ berarti tukang bangunan." },
        { q: "Maṣdar yang berpola فِعَالَةٌ dan berakhiran tā' marbūṭah adalah ...", choices: ["تَعْلِيمٌ", "زِرَاعَةٌ", "طَبْخٌ", "بَيْعٌ"], a: 1, why: "زِرَاعَةٌ berpola فِعَالَةٌ dengan akhiran ـةٌ; yang lain berpola تَفْعِيلٌ atau فَعْلٌ." },
        { q: "Maṣdar yang diawali tā' (تَـ) dari يُنَظِّمُ adalah ...", choices: ["نَظْمٌ", "مُنَظِّمٌ", "نِظَامَةٌ", "تَنْظِيمٌ"], a: 3, why: "يُنَظِّمُ (mengatur) maṣdar-nya تَنْظِيمٌ dengan pola تَفْعِيلٌ." }
      ]
    },
    {
      title: "Kosakata profesi",
      instruction: "Pilih arti atau profesi yang tepat.",
      source: "pengayaan",
      items: [
        { q: "Apa arti الطَّبَّاخُ?", choices: ["Pedagang", "Penjahit", "Koki", "Polisi"], a: 2, why: "الطَّبَّاخُ berarti koki (pelaku yang memasak, يَطْبُخُ)." },
        { q: "Siapa yang يَقُودُ الطَّائِرَةَ?", choices: ["الطَّيَّارُ", "الْفَلَّاحُ", "الْمُدَرِّسُ", "الْخَيَّاطُ"], a: 0, why: "الطَّيَّارُ (pilot) yang menerbangkan pesawat." },
        { q: "Apa arti يَزْرَعُ?", choices: ["Menjual", "Menjahit", "Mengatur", "Menanam"], a: 3, why: "يَزْرَعُ berarti menanam; pelakunya الْفَلَّاحُ." },
        { q: "Profesi yang يُنَظِّمُ الْمُرُورَ adalah ...", choices: ["الْجُنْدِيُّ", "الشُّرْطِيُّ", "التَّاجِرُ", "الطَّبِيبُ"], a: 1, why: "الشُّرْطِيُّ (polisi) mengatur lalu lintas." },
        { q: "Apa arti الْمُسْتَشْفَى?", choices: ["Pasar", "Dapur", "Rumah sakit", "Sawah"], a: 2, why: "الْمُسْتَشْفَى berarti rumah sakit, tempat الطَّبِيبُ يُعَالِجُ الْمَرْضَى." },
        { q: "Pasangan profesi dan kegiatan yang benar adalah ...", choices: ["الْخَيَّاطُ - يَقُودُ", "التَّاجِرُ - يَبِيعُ", "الْمُدَرِّسُ - يَطْبُخُ", "الْجُنْدِيُّ - يَزْرَعُ"], a: 1, why: "التَّاجِرُ (pedagang) kegiatannya يَبِيعُ (menjual). Pasangan lain tidak sesuai." }
      ]
    },
    {
      title: "Pola أُرِيدُ أَنْ dan isi dialog",
      instruction: "Lengkapi kalimat atau jawab pertanyaan dialog.",
      source: "pengayaan",
      items: [
        { q: "Lengkapi: أُرِيدُ أَنْ ____ طَبِيبًا.", choices: ["أَكُونُ", "أَكُونَ", "كُنْتُ", "يَكُونُ"], a: 1, why: "Setelah أَنْ, fi'il muḍāri' dinashabkan: أَكُونَ (untuk pembicara أَنَا)." },
        { q: "Lengkapi: يُرِيدُ أَحْمَدُ أَنْ ____ طَبَّاخًا.", choices: ["يَكُونُ", "تَكُونَ", "يَكُونَ", "كَانَ"], a: 2, why: "Subjeknya Ahmad (huwa), sehingga يَكُونَ dengan fatḥah karena didahului أَنْ." },
        { q: "Lengkapi: تُرِيدُ فَاطِمَةُ أَنْ ____ طَيَّارَةً.", choices: ["يَكُونَ", "تَكُونَ", "تَكُونُ", "أَكُونُ"], a: 1, why: "Subjeknya Fatimah (hiya): تَكُونَ, manṣūb setelah أَنْ." },
        { q: "Pada أُرِيدُ أَنْ أَكُونَ مُهَنْدِسًا, kata مُهَنْدِسًا berharakat fatḥatain karena ...", choices: ["Ia khabar kāna yang manṣūb", "Ia fā'il yang marfū'", "Ia majrūr oleh huruf jar", "Ia mudhāf ilaih"], a: 0, why: "Setelah يَكُونُ/أَكُونَ, khabarnya manṣūb: مُهَنْدِسًا." },
        { q: "Dalam dialog 1, apa pekerjaan ayah Ahmad?", choices: ["Petani", "Insinyur", "Tentara", "Dokter"], a: 3, why: "Ahmad berkata مِهْنَةُ أَبِي طَبِيبٌ, yaitu ayahnya dokter." },
        { q: "Kata لِأُعَالِجَ pada kalimat لِأُعَالِجَ الْمَرْضَى berarti ...", choices: ["karena aku mengobati", "untuk mengobati", "apakah aku mengobati", "setelah mengobati"], a: 1, why: "لِـ + fi'il muḍāri' manṣūb menyatakan tujuan: untuk mengobati." }
      ]
    }
  ],
  istima: [
    { q: "Apa pekerjaan ayah Khalid yang disebutkan dalam dialog?", choices: ["Petani", "Dokter", "Guru", "Insinyur"], a: 0, why: "Khalid menyebut ayahnya seorang فَلَّاحٌ (petani)." },
    { q: "Tanaman apa yang ditanam ayah Khalid?", choices: ["Kopi dan teh", "Padi dan jagung", "Sayur dan buah", "Gandum dan kurma"], a: 1, why: "Dialog menyebut padi dan jagung sebagai tanaman yang ditanam." },
    { q: "Khalid ingin menjadi apa?", choices: ["Tentara", "Dokter", "Insinyur", "Pilot"], a: 2, why: "Khalid menyatakan ingin menjadi مُهَنْدِسًا (insinyur)." },
    { q: "Ahmad ingin menjadi apa agar dapat membela negaranya?", choices: ["Polisi", "Tentara", "Pilot", "Dokter"], a: 1, why: "Ahmad berkata أُحِبُّ أَنْ أَكُونَ جُنْدِيًّا لِأُدَافِعَ عَنْ بِلَادِي." },
    { q: "Pada dialog 4, apa pekerjaan ayah Fatimah?", choices: ["Petani", "Pedagang", "Dokter", "Guru"], a: 2, why: "Fatimah berkata مِهْنَةُ أَبِي طَبِيبٌ, ayahnya dokter yang mengobati pasien." },
    { q: "Pada dialog 4, apa pekerjaan ibu Fatimah?", choices: ["Guru", "Koki", "Penjahit", "Insinyur"], a: 0, why: "Fatimah berkata مِهْنَةُ أُمِّي مُدَرِّسَةٌ, ibunya guru yang mengajar murid." }
  ],
  refleksi: {
    statements: [
      "Saya memahami bahwa profesi bukan sekadar pekerjaan, tetapi juga sarana untuk berkontribusi kepada masyarakat, mengembangkan keterampilan, dan mencapai cita-cita.",
      "Saya ingin lebih tahu tentang bagaimana menjadikan profesi sebagai jalan untuk menjaga martabat diri, menebar manfaat, dan mempererat persaudaraan.",
      "Saya mendapatkan banyak manfaat, di antaranya mampu mengenali berbagai jenis profesi dalam bahasa Arab, memahami pentingnya bekerja dengan niat yang baik, serta menyusun kalimat sederhana tentang profesi.",
      "Saya akan berusaha menanamkan nilai tanggung jawab, kerja keras, dan keikhlasan dalam setiap aktivitas, serta menjadikan profesi sebagai wujud Cinta Diri dan Sesama Manusia sekaligus Cinta Tanah Air."
    ],
    prompts: [
      "Profesi apa yang ingin kamu tekuni pada masa depan, dan apa alasanmu?",
      "Apa manfaat profesi tersebut bagi masyarakat dan bangsa?",
      "Sebutkan tiga contoh perubahan fi'il menjadi maṣdar yang sudah kamu pahami!",
      "Bagaimana kamu menerapkan tanggung jawab dan keikhlasan dalam belajar sehari-hari?"
    ]
  },
  sourceNotes: [
    "Halaman 59–60 (pengantar bab) dan 61 (TP, IKTP, Peta Konsep): TP/IKTP disusun dari paragraf \"Pada bab ini, kamu akan ...\" karena teks bagian A tidak terbaca; Peta Konsep hanya dapat dipulihkan daftar profesinya, jadi cabang kedua (kaidah) disusun dari isi bab.",
    "Pola kalimat yang disebut di hlm. 61 (selain أُرِيدُ) tidak terbaca utuh di teks sumber; buku menyebut pola dengan huruf jar/إِلَى yang tidak dapat dipulihkan dengan yakin, sehingga tidak dimasukkan sebagai bagian dari buku. Bagian أُرِيدُ أَنْ ... pada tarkib ditandai pengayaan.",
    "Dialog 1 (hlm. 62): urutan penutur pada pertanyaan tentang ayah Ahmad direkonstruksi secara logis (Khalid bertanya, Ahmad menjawab ayahnya dokter). Baseline data.js menempatkannya pada Khalid. Beberapa baris penutup (pujian/hadis) tidak terbaca sehingga dilewati.",
    "Dialog 2 (hlm. 63): pembagian penutur dan baris penutup direkonstruksi dari teks yang bergeser; keyakinan sedang. Baris Zainab tentang cita-cita koki (طَبَّاخَةً ... الطَّبْخَ الصِّحِّيَّ) keyakinan rendah. Kutipan hadis \"إِنَّ اللهَ يُحِبُّ إِذَا عَمِلَ أَحَدُكُمْ عَمَلًا أَنْ يُتْقِنَهُ\" terlihat di sumber tetapi tidak dimasukkan karena penuturnya tidak pasti.",
    "Dialog 3–4 (hlm. 64–65): urutan dan sebagian redaksi (ibu Ali penjahit, alasan cita-cita, baris penutup) keyakinan sedang-rendah; alasan memilih profesi yang panjang (menyebut Ali menyukai langit/perjalanan dan Fatimah menyukai kreativitas/perencanaan/pertanian) tidak dapat dipulihkan utuh dan dilewati. Ejaan الْبَضَائِعَ pada dialog 3 keyakinan rendah.",
    "Dialog 5 (hlm. 66): sebagian besar kalimat keyakinan rendah-sedang (cita-cita Zaid, Maryam, Salma). Nama penutur dan jawaban akhir (شُكْرًا/عَفْوًا) diambil dari fragmen yang terbaca.",
    "Hlm. 67–74: soal Asesmen Formatif bergambar/tabel (jawaban singkat dialog, mencocokkan profesi dengan gambar, menyusun kalimat dari gambar, tabel nomor 1–10) tidak dapat dipulihkan karena bergantung gambar. Latihan buku pada set 1–3 disusun ulang dari soal teks hlm. 80–81 dan 85, diubah menjadi pilihan ganda.",
    "Hlm. 82–83: teks bacaan pertama (Salma) direkonstruksi dengan keyakinan sedang dan dicocokkan dengan baseline; teks kedua (Ahmad dan Nurul Jannah) keyakinan rendah, redaksinya disusun dari fragmen dan soal hlm. 84–85. Pertanyaan hlm. 84 hanya sebagian yang terbaca sehingga pertanyaan bacaan disusun ulang secara ringkas.",
    "Hlm. 86–87: instruksi menulis kalimat berpetunjuk (menyusun kata acak) tidak dapat dipulihkan karena urutan kata acak; tidak dimasukkan.",
    "Hlm. 88: format penugasan dan contoh teks deskripsi direkonstruksi dengan keyakinan sedang; contoh teks memakai kalimat yang terbaca (nama Salma, kelas VIII, profesi, cita-cita mengajar). Daftar profesi pada contoh keyakinan rendah.",
    "Contoh pada tarkib hlm. 78–79 tabel kalimat bernomor: kalimat No. 8 pada buku menyebut penjahit \"menenun\" (terjemahan buku); di sini diterjemahkan \"menjahit\" karena fi'ilnya يَخِيطُ. Fi'il يَبْنِي dipulihkan dari bentuk garble يَبْيِ بَْ.",
    "Bagian tarkib bertanda pengayaan (maf'ūl muṭlaq, pola أُرِيدُ أَنْ ...) ditambahkan oleh penyusun, bukan salinan buku."
  ]
};
