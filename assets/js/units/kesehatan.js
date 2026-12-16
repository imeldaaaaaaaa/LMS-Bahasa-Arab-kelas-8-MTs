export default {
  id: "kesehatan",
  objectives: {
    tp: [
      "Mengenali kosakata dan ungkapan tentang kesehatan (الصِّحَّة) dalam bahasa Arab.",
      "Memahami dialog dan teks tentang kebiasaan hidup sehat: bangun pagi, beribadah, berolahraga, makan sehat dan bergizi, gemar belajar, bermasyarakat, serta tidur cepat.",
      "Menyusun kalimat sederhana tentang pengalaman menjaga kesehatan dengan الْفِعْلُ الْمَاضِي (fi'il māḍī).",
      "Menulis teks deskripsi sederhana tentang kebiasaan sehat seorang teman."
    ],
    iktp: [
      "Menyebutkan dan menerjemahkan kosakata kebiasaan sehat seperti الِاسْتِيْقَاظُ مُبَكِّرًا dan مُمَارَسَةُ الرِّيَاضَةِ.",
      "Menjawab pertanyaan tentang dialog dan teks bacaan (kebiasaan favorit dan alasannya).",
      "Menjelaskan pengertian fi'il māḍī serta akhir katanya (sukun, ḍammah, fatḥah) menurut ḍamīr yang menempel.",
      "Mengubah dan melengkapi kalimat dengan fi'il māḍī yang sesuai ḍamīr.",
      "Menulis teks deskripsi minimal 3 kalimat tentang teman yang sakit dan kebiasaan sehat yang disukainya."
    ],
    kbc: "Cinta Allah dan Rasul-Nya serta Cinta Diri dan Sesama Manusia. Menjaga kesehatan dengan niat ikhlas adalah ibadah dan wujud syukur atas amanah tubuh dari Allah, sekaligus wujud cinta diri dan sesama."
  },
  conceptMap: {
    center: "الصِّحَّةُ",
    branches: [
      { label: "Kebiasaan sehat", items: ["الِاسْتِيْقَاظُ مُبَكِّرًا", "أَدَاءُ الْعِبَادَةِ", "مُمَارَسَةُ الرِّيَاضَةِ", "تَنَاوُلُ الطَّعَامِ الصِّحِّيِّ وَالْمُغَذِّي", "حُبُّ التَّعَلُّمِ", "الْمُشَارَكَةُ فِي الْمُجْتَمَعِ", "النَّوْمُ مُبَكِّرًا"] },
      { label: "Tata bahasa", items: ["الْفِعْلُ الْمَاضِي"] }
    ]
  },
  keywords: [
    { ar: "الصِّحَّةُ", id: "kesehatan" },
    { ar: "الِاسْتِيْقَاظُ مُبَكِّرًا", id: "bangun lebih awal" },
    { ar: "أَدَاءُ الْعِبَادَةِ", id: "melaksanakan ibadah" },
    { ar: "مُمَارَسَةُ الرِّيَاضَةِ", id: "berolahraga" },
    { ar: "تَنَاوُلُ الطَّعَامِ الصِّحِّيِّ وَالْمُغَذِّي", id: "mengonsumsi makanan sehat dan bergizi" },
    { ar: "حُبُّ التَّعَلُّمِ", id: "mencintai kegiatan belajar" },
    { ar: "الْمُشَارَكَةُ فِي الْمُجْتَمَعِ", id: "berpartisipasi dalam masyarakat" },
    { ar: "النَّوْمُ مُبَكِّرًا", id: "tidur lebih awal" },
    { ar: "الْفِعْلُ الْمَاضِي", id: "kata kerja lampau (fi'il māḍī)" }
  ],
  hiwar: [
    {
      title: "الْحِوَارُ الْأَوَّلُ: أَحْمَدُ وَعُمَرُ",
      subtitle: "Dialog 1 (hlm. 92): kebiasaan favorit untuk menjaga kesehatan, yaitu bangun lebih awal.",
      lines: [
        { speaker: "أَحْمَدُ", arabic: "السَّلَامُ عَلَيْكُمْ يَا عُمَرُ، كَيْفَ حَالُكَ؟", meaning: "Assalamu'alaikum, Umar. Apa kabarmu?" },
        { speaker: "عُمَرُ", arabic: "وَعَلَيْكُمُ السَّلَامُ. أَنَا بِخَيْرٍ وَالْحَمْدُ لِلَّهِ.", meaning: "Wa'alaikumussalam. Aku baik, alhamdulillah." },
        { speaker: "أَحْمَدُ", arabic: "مَا الْعَادَاتُ الْمُفَضَّلَةُ لِتُحَافِظَ صِحَّتَكَ؟", meaning: "Apa kebiasaan favoritmu untuk menjaga kesehatan?" },
        { speaker: "عُمَرُ", arabic: "أَنَا اسْتَيْقَظْتُ مُبَكِّرًا قَبْلَ الْفَجْرِ، وَشَكَرْتُ اللَّهَ عَلَى نِعْمَةِ الْحَيَاةِ.", meaning: "Aku bangun lebih awal sebelum fajar dan bersyukur kepada Allah atas nikmat kehidupan." },
        { speaker: "أَحْمَدُ", arabic: "لِمَاذَا عَادَةُ الِاسْتِيْقَاظِ مُبَكِّرًا؟", meaning: "Mengapa bangun pagi menjadi kebiasaan favoritmu?" },
        { speaker: "عُمَرُ", arabic: "لِأَنَّنِي حِيْنَ اسْتَيْقَظْتُ وَتَوَضَّأْتُ وَصَلَّيْتُ الْفَجْرَ شَعَرْتُ بِالسَّكِيْنَةِ وَالنَّشَاطِ.", meaning: "Karena ketika aku bangun, berwudu, dan salat Subuh, aku merasa tenang dan bersemangat." },
        { speaker: "أَحْمَدُ", arabic: "أَنَا أَيْضًا صَلَّيْتُ وَدَعَوْتُ اللَّهَ بِالْخَيْرِ لِنَفْسِي وَلِلنَّاسِ.", meaning: "Aku juga salat dan berdoa untuk kebaikan diriku dan orang lain." },
        { speaker: "عُمَرُ", arabic: "ثُمَّ قَرَأْتُ الْقُرْآنَ، وَبَعْدَ ذٰلِكَ أَكَلْتُ طَعَامًا صِحِّيًّا، فَشَعَرْتُ بِالْقُوَّةِ.", meaning: "Kemudian aku membaca Al-Qur'an dan makan makanan sehat, lalu aku merasa kuat." }
      ],
      notes: [
        "Pola tanya: مَا الْعَادَاتُ الْمُفَضَّلَةُ ...؟ (apa kebiasaan favorit ...?) dan لِمَاذَا ...؟ (mengapa ...?). Pola jawab: لِأَنَّ ... (karena ...).",
        "Semua kata kerja pengalaman memakai fi'il māḍī: اسْتَيْقَظْتُ، تَوَضَّأْتُ، صَلَّيْتُ، شَعَرْتُ، قَرَأْتُ، أَكَلْتُ."
      ]
    },
    {
      title: "الْحِوَارُ الثَّانِي: سَلْمَى وَفَاطِمَةُ",
      subtitle: "Dialog 2 (hlm. 93): kebiasaan favorit menjaga ibadah (salat) agar sehat jasmani dan rohani.",
      lines: [
        { speaker: "سَلْمَى", arabic: "السَّلَامُ عَلَيْكُمْ يَا فَاطِمَةُ، كَيْفَ حَالُكِ؟", meaning: "Assalamu'alaikum, Fatimah. Apa kabarmu?" },
        { speaker: "فَاطِمَةُ", arabic: "وَعَلَيْكُمُ السَّلَامُ يَا سَلْمَى، أَنَا بِخَيْرٍ وَالْحَمْدُ لِلَّهِ.", meaning: "Wa'alaikumussalam, Salma. Aku baik, alhamdulillah." },
        { speaker: "سَلْمَى", arabic: "مَا الْعَادَاتُ الْمُفَضَّلَةُ لِتُحَافِظِي صِحَّتَكِ؟", meaning: "Apa kebiasaan favoritmu untuk menjaga kesehatanmu?" },
        { speaker: "فَاطِمَةُ", arabic: "أَنَا أُحَافِظُ عَلَى الصَّلَاةِ فِي أَوْقَاتِهَا.", meaning: "Aku menjaga salat pada waktunya." },
        { speaker: "سَلْمَى", arabic: "لِمَاذَا هٰذِهِ الْعَادَةُ الْمُفَضَّلَةُ؟", meaning: "Mengapa itu menjadi kebiasaan favoritmu?" },
        { speaker: "فَاطِمَةُ", arabic: "لِأَنَّ الصَّلَاةَ تُعْطِيْنِي سَكِيْنَةً فِي الْقَلْبِ وَطَاقَةً فِي الْجَسَدِ.", meaning: "Karena salat memberiku ketenangan di hati dan tenaga pada tubuh." },
        { speaker: "سَلْمَى", arabic: "أَنَا أَيْضًا أَدْعُو اللَّهَ دَائِمًا وَأَسْتَغْفِرُهُ بَعْدَ كُلِّ صَلَاةٍ.", meaning: "Aku juga selalu berdoa kepada Allah dan memohon ampun kepada-Nya setelah setiap salat." }
      ],
      notes: ["Teks dialog ini dipulihkan dari PDF yang rusak; urutan ujaran dan beberapa kata penutup dicatat di sourceNotes."]
    },
    {
      title: "الْحِوَارُ الثَّالِثُ: أَحْمَدُ وَأَصْدِقَاؤُهُ",
      subtitle: "Dialog 3 (hlm. 94): makan makanan sehat dan bergizi setiap hari.",
      lines: [
        { speaker: "أَحْمَدُ", arabic: "السَّلَامُ عَلَيْكُمْ يَا أَصْدِقَائِي.", meaning: "Assalamu'alaikum, teman-temanku." },
        { speaker: "عُمَرُ", arabic: "وَعَلَيْكُمُ السَّلَامُ يَا أَحْمَدُ، كَيْفَ أَنْتُمْ؟", meaning: "Wa'alaikumussalam, Ahmad. Apa kabar kalian?" },
        { speaker: "خَالِدٌ", arabic: "نَحْنُ بِخَيْرٍ وَالْحَمْدُ لِلَّهِ.", meaning: "Kami baik, alhamdulillah." },
        { speaker: "أَحْمَدُ", arabic: "أُفَضِّلُ أَنْ آكُلَ طَعَامًا صِحِّيًّا وَمُغَذِّيًا كُلَّ يَوْمٍ.", meaning: "Aku lebih suka makan makanan sehat dan bergizi setiap hari." },
        { speaker: "خَالِدٌ", arabic: "لِمَاذَا هٰذِهِ الْعَادَةُ الْمُفَضَّلَةُ؟", meaning: "Mengapa itu menjadi kebiasaan favoritmu?" },
        { speaker: "أَحْمَدُ", arabic: "لِأَنَّهُ يُقَوِّي جِسْمِي وَيُعِيْنُنِي عَلَى الدِّرَاسَةِ وَالْعِبَادَةِ.", meaning: "Karena itu menguatkan tubuhku dan membantuku belajar dan beribadah." },
        { speaker: "عُمَرُ", arabic: "أَنَا أَيْضًا آكُلُ الْفَوَاكِهَ وَأَشْرَبُ الْمَاءَ الْكَثِيْرَ.", meaning: "Aku juga makan buah-buahan dan minum banyak air." }
      ],
      notes: ["Perhatikan fi'il muḍāri' (آكُلُ، أَشْرَبُ) untuk kebiasaan sehari-hari, berbeda dengan fi'il māḍī untuk kejadian yang telah lewat."]
    },
    {
      title: "الْحِوَارُ الرَّابِعُ: فَاطِمَةُ وَأَصْدِقَاؤُهَا",
      subtitle: "Dialog 4 (hlm. 95): berolahraga secara teratur agar badan kuat.",
      lines: [
        { speaker: "فَاطِمَةُ", arabic: "السَّلَامُ عَلَيْكُمْ يَا أَصْدِقَائِي.", meaning: "Assalamu'alaikum, teman-temanku." },
        { speaker: "عَائِشَةُ", arabic: "وَعَلَيْكُمُ السَّلَامُ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ، كَيْفَ أَنْتُمْ؟", meaning: "Wa'alaikumussalam warahmatullahi wabarakatuh. Apa kabar kalian?" },
        { speaker: "زَيْنَبُ", arabic: "نَحْنُ بِخَيْرٍ وَالْحَمْدُ لِلَّهِ.", meaning: "Kami baik, alhamdulillah." },
        { speaker: "مَرْيَمُ", arabic: "مَا الْعَادَاتُ الْمُفَضَّلَةُ لِتُحَافِظِي صِحَّتَكِ يَا فَاطِمَةُ؟", meaning: "Apa kebiasaan favoritmu untuk menjaga kesehatanmu, Fatimah?" },
        { speaker: "فَاطِمَةُ", arabic: "أُوَاظِبُ عَلَى مُمَارَسَةِ الرِّيَاضَةِ.", meaning: "Aku rutin berolahraga." },
        { speaker: "مَرْيَمُ", arabic: "لِمَاذَا مُمَارَسَةُ الرِّيَاضَةِ؟", meaning: "Mengapa berolahraga?" },
        { speaker: "فَاطِمَةُ", arabic: "لِأَنَّهَا تُقَوِّي بَدَنِي وَتُحَافِظُ عَلَى نَشَاطِي.", meaning: "Karena olahraga menguatkan badanku dan menjaga kebugaranku." }
      ],
      notes: ["Perhatikan ḍamīr muttaṣil pada تُقَوِّي بَدَنِي (ـي = milikku) dan نَشَاطِي."]
    },
    {
      title: "الْحِوَارُ الْخَامِسُ: أَحْمَدُ وَالْمُدَرِّسُ",
      subtitle: "Dialog 5 (hlm. 96): mencintai kegiatan belajar sebagai kebiasaan sehat.",
      lines: [
        { speaker: "الْمُدَرِّسُ", arabic: "السَّلَامُ عَلَيْكُمْ يَا أَحْمَدُ، كَيْفَ حَالُكَ؟", meaning: "Assalamu'alaikum, Ahmad. Apa kabarmu?" },
        { speaker: "أَحْمَدُ", arabic: "وَعَلَيْكُمُ السَّلَامُ يَا أُسْتَاذُ، أَنَا بِخَيْرٍ وَالْحَمْدُ لِلَّهِ.", meaning: "Wa'alaikumussalam, Pak Guru. Aku baik, alhamdulillah." },
        { speaker: "الْمُدَرِّسُ", arabic: "مَا الْعَادَاتُ الْمُفَضَّلَةُ لِتُحَافِظَ صِحَّتَكَ؟", meaning: "Apa kebiasaan favoritmu untuk menjaga kesehatanmu?" },
        { speaker: "أَحْمَدُ", arabic: "أُفَضِّلُ أَنْ أُحَافِظَ عَلَى حُبِّ التَّعَلُّمِ كُلَّ يَوْمٍ.", meaning: "Aku lebih suka menjaga kecintaan belajar setiap hari." },
        { speaker: "الْمُدَرِّسُ", arabic: "لِمَاذَا هٰذِهِ الْعَادَةُ الْمُفَضَّلَةُ؟", meaning: "Mengapa itu kebiasaan favoritmu?" },
        { speaker: "أَحْمَدُ", arabic: "لِأَنَّ مَنْ تَعَلَّمَ أَصْبَحَ قَوِيًّا فِي الْعَقْلِ وَالْإِيْمَانِ، وَالْعِلْمُ نُوْرٌ.", meaning: "Karena siapa yang belajar akan menjadi kuat akalnya dan imannya, dan ilmu adalah cahaya." },
        { speaker: "الْمُدَرِّسُ", arabic: "الطَّالِبُ الْمُجْتَهِدُ يَنْفَعُ نَفْسَهُ وَيَنْفَعُ الْمُجْتَمَعَ. صَحِيْحٌ.", meaning: "Siswa yang rajin bermanfaat bagi dirinya dan masyarakat. Benar." },
        { speaker: "أَحْمَدُ", arabic: "نَشْكُرُ اللَّهَ عَلَى الْعَقْلِ، وَنَسْتَعْمِلُهُ فِي الْخَيْرِ.", meaning: "Kita bersyukur kepada Allah atas akal, dan memakainya untuk kebaikan." }
      ],
      notes: ["Ungkapan الْعِلْمُ نُوْرٌ (ilmu adalah cahaya) dikaitkan dengan حُبُّ التَّعَلُّمِ."]
    },
    {
      title: "الْحِوَارُ السَّادِسُ: الْمُدَرِّسَةُ وَفَاطِمَةُ",
      subtitle: "Dialog 6 (hlm. 97): berpartisipasi dalam masyarakat.",
      lines: [
        { speaker: "الْمُدَرِّسَةُ", arabic: "السَّلَامُ عَلَيْكِ يَا فَاطِمَةُ، كَيْفَ حَالُكِ؟", meaning: "Assalamu'alaikum, Fatimah. Apa kabarmu?" },
        { speaker: "فَاطِمَةُ", arabic: "وَعَلَيْكُمُ السَّلَامُ يَا أُسْتَاذَةُ، أَنَا بِخَيْرٍ وَالْحَمْدُ لِلَّهِ.", meaning: "Wa'alaikumussalam, Bu Guru. Aku baik, alhamdulillah." },
        { speaker: "الْمُدَرِّسَةُ", arabic: "مَا الْعَادَاتُ الْمُفَضَّلَةُ لِتُحَافِظِي صِحَّتَكِ؟", meaning: "Apa kebiasaan favoritmu untuk menjaga kesehatanmu?" },
        { speaker: "فَاطِمَةُ", arabic: "أُفَضِّلُ أَنْ أُسَاعِدَ النَّاسَ بِالْمُشَارَكَةِ فِي الْمُجْتَمَعِ.", meaning: "Aku lebih suka membantu orang lain dengan berpartisipasi di masyarakat." },
        { speaker: "الْمُدَرِّسَةُ", arabic: "لِمَاذَا هٰذِهِ الْعَادَةُ الْمُفَضَّلَةُ؟", meaning: "Mengapa itu kebiasaan favoritmu?" },
        { speaker: "فَاطِمَةُ", arabic: "لِأَنَّهَا تُعَلِّمُنِي التَّعَاوُنَ وَالْمَحَبَّةَ وَتُقَوِّي الْأُخُوَّةَ.", meaning: "Karena itu mengajariku kerja sama dan kasih sayang serta menguatkan persaudaraan." },
        { speaker: "الْمُدَرِّسَةُ", arabic: "الطَّالِبَةُ النَّشِيْطَةُ تُفِيْدُ نَفْسَهَا وَتُسَاعِدُ غَيْرَهَا أَيْضًا.", meaning: "Siswi yang aktif bermanfaat bagi dirinya dan juga membantu orang lain." }
      ],
      notes: ["Dialog ini menunjukkan bahwa kesehatan sosial (persaudaraan, kerja sama) juga bagian dari hidup sehat."]
    },
    {
      title: "الْحِوَارُ السَّابِعُ: الْأَخُ الصَّغِيرُ وَالْأَخُ الْكَبِيرُ",
      subtitle: "Dialog 7 (hlm. 98): tidur lebih awal dan bangun segar.",
      lines: [
        { speaker: "الْأَخُ الصَّغِيرُ", arabic: "السَّلَامُ عَلَيْكُمْ يَا أَخِي، كَيْفَ يَوْمُكَ الْيَوْمَ؟", meaning: "Assalamu'alaikum, Kak. Bagaimana harimu hari ini?" },
        { speaker: "الْأَخُ الْكَبِيرُ", arabic: "وَعَلَيْكُمُ السَّلَامُ، يَوْمِي جَمِيْلٌ لِأَنِّي نِمْتُ مُبَكِّرًا.", meaning: "Wa'alaikumussalam. Hariku menyenangkan karena aku tidur lebih awal." },
        { speaker: "الْأَخُ الصَّغِيرُ", arabic: "أَحْسَنْتَ! فَاسْتَيْقَظْتَ نَشِيْطًا مُبَكِّرًا.", meaning: "Bagus! Jadi kamu bangun dengan segar dan lebih awal." },
        { speaker: "الْأَخُ الْكَبِيرُ", arabic: "نَعَمْ، اسْتَيْقَظْتُ قَبْلَ الْفَجْرِ وَصَلَّيْتُ، ثُمَّ أَكَلْتُ خُبْزًا وَحَلِيْبًا، فَشَعَرْتُ بِالْقُوَّةِ.", meaning: "Ya, aku bangun sebelum fajar dan salat, lalu makan roti dan susu sehingga merasa kuat." }
      ],
      notes: ["Dialog ini dipulihkan sebagian; lihat sourceNotes."]
    }
  ],
  mufradat: [
    {
      title: "Tujuh kebiasaan sehat",
      note: "Kata kunci unit (hlm. 91, 99).",
      items: [
        { ar: "الِاسْتِيْقَاظُ مُبَكِّرًا", id: "bangun lebih awal", ex: { ar: "أَنَا اسْتَيْقَظْتُ مُبَكِّرًا قَبْلَ الْفَجْرِ.", id: "Aku bangun lebih awal sebelum fajar." } },
        { ar: "أَدَاءُ الْعِبَادَةِ", id: "melaksanakan ibadah" },
        { ar: "مُمَارَسَةُ الرِّيَاضَةِ", id: "berolahraga", ex: { ar: "أُوَاظِبُ عَلَى مُمَارَسَةِ الرِّيَاضَةِ.", id: "Aku rutin berolahraga." } },
        { ar: "تَنَاوُلُ الطَّعَامِ الصِّحِّيِّ وَالْمُغَذِّي", id: "mengonsumsi makanan sehat dan bergizi" },
        { ar: "حُبُّ التَّعَلُّمِ", id: "mencintai kegiatan belajar" },
        { ar: "الْمُشَارَكَةُ فِي الْمُجْتَمَعِ", id: "berpartisipasi dalam masyarakat" },
        { ar: "النَّوْمُ مُبَكِّرًا", id: "tidur lebih awal" }
      ]
    },
    {
      title: "Kata kerja māḍī dalam dialog dan bacaan",
      items: [
        { ar: "اسْتَيْقَظَ", id: "bangun", ex: { ar: "اسْتَيْقَظَ حَسَنٌ مُبَكِّرًا.", id: "Hasan bangun lebih awal." } },
        { ar: "تَوَضَّأَ", id: "berwudu" },
        { ar: "صَلَّى", id: "salat", ex: { ar: "صَلَّيْتُ الْفَجْرَ.", id: "Aku salat Subuh." } },
        { ar: "دَعَا", id: "berdoa", ex: { ar: "دَعَوْتُ اللَّهَ بِالْخَيْرِ.", id: "Aku berdoa kepada Allah untuk kebaikan." } },
        { ar: "شَكَرَ", id: "bersyukur, berterima kasih", ex: { ar: "شَكَرْتُ اللَّهَ.", id: "Aku bersyukur kepada Allah." } },
        { ar: "شَعَرَ", id: "merasa", ex: { ar: "شَعَرْتُ بِالْقُوَّةِ.", id: "Aku merasa kuat." } },
        { ar: "قَرَأَ", id: "membaca", ex: { ar: "قَرَأْتُ الْقُرْآنَ.", id: "Aku membaca Al-Qur'an." } },
        { ar: "أَكَلَ", id: "makan", ex: { ar: "أَكَلْتُ طَعَامًا صِحِّيًّا.", id: "Aku makan makanan sehat." } },
        { ar: "شَرِبَ", id: "minum" },
        { ar: "ذَهَبَ", id: "pergi", ex: { ar: "ذَهَبَ إِلَى الْمَدْرَسَةِ.", id: "Ia pergi ke sekolah." } },
        { ar: "لَعِبَ", id: "bermain" },
        { ar: "تَمَرَّنَ", id: "berlatih" },
        { ar: "تَكَلَّمَ", id: "berbicara" },
        { ar: "كَتَبَ", id: "menulis" },
        { ar: "نَامَ", id: "tidur" },
        { ar: "طَلَبَ", id: "meminta, memesan" },
        { ar: "فَحَصَ", id: "memeriksa" },
        { ar: "حَافَظَ عَلَى", id: "menjaga, memelihara" }
      ]
    },
    {
      title: "Kata benda dan sifat terkait kesehatan",
      items: [
        { ar: "الصِّحَّةُ", id: "kesehatan" },
        { ar: "نِعْمَةٌ", id: "nikmat", ex: { ar: "الصِّحَّةُ نِعْمَةٌ.", id: "Kesehatan adalah nikmat." } },
        { ar: "الْعَادَةُ الْمُفَضَّلَةُ", id: "kebiasaan favorit" },
        { ar: "طَعَامٌ صِحِّيٌّ", id: "makanan sehat" },
        { ar: "الْفَجْرُ", id: "fajar, waktu Subuh" },
        { ar: "السَّكِيْنَةُ", id: "ketenangan" },
        { ar: "النَّشَاطُ", id: "semangat, kebugaran" },
        { ar: "الْقُوَّةُ", id: "kekuatan" },
        { ar: "نَشِيْطٌ", id: "aktif, segar" },
        { ar: "مُبَكِّرًا", id: "lebih awal, pagi-pagi" },
        { ar: "الْجِسْمُ", id: "tubuh" },
        { ar: "الْقَلْبُ", id: "hati" },
        { ar: "الْعَقْلُ", id: "akal" },
        { ar: "الْمُجْتَمَعُ", id: "masyarakat" },
        { ar: "الْفَاكِهَةُ", id: "buah-buahan" },
        { ar: "الْخُبْزُ", id: "roti" },
        { ar: "الْحَلِيْبُ", id: "susu" },
        { ar: "الْوَاجِبُ", id: "tugas, pekerjaan rumah" },
        { ar: "الْمَلْعَبُ", id: "lapangan" },
        { ar: "الْمَدْرَسَةُ الْمُتَوَسِّطَةُ الْإِسْلَامِيَّةُ", id: "madrasah tsanawiyah" }
      ]
    }
  ],
  tarkib: {
    title: "الْفِعْلُ الْمَاضِي",
    intro: "Fi'il māḍī (kata kerja lampau) menunjukkan kejadian pada masa lampau. Bab ini membahas pengertian, bentuk akhir katanya menurut ḍamīr yang menempel, dan tabel taṣrīf sederhana (hlm. 104–106).",
    sections: [
      {
        heading: "Pengertian fi'il māḍī",
        body: [
          "Fi'il māḍī (الْفِعْلُ الْمَاضِي) adalah kata kerja yang menunjukkan kejadian di masa lampau.",
          "Fi'il māḍī selalu dibentuk mabnī (مَبْنِيٌّ), yaitu tetap dalam keadaan tertentu. Bentuk akhirnya ditentukan oleh huruf terakhir dan ḍamīr (kata ganti) yang menempel padanya."
        ],
        rules: ["Fi'il māḍī = kata kerja lampau, mabnī (akhir katanya tetap menurut keadaan).", "Akhir katanya bisa sukun, ḍammah, atau fatḥah, tergantung ḍamīr yang melekat."],
        table: null,
        examples: [{ ar: "شَكَرَ", id: "Ia (lk) telah bersyukur." }, { ar: "أَكَلَتْ", id: "Ia (pr) telah makan." }]
      },
      {
        heading: "1. Akhir fi'il sukun (ـْ)",
        body: ["Huruf terakhir fi'il menjadi sukun (tidak berharakat) jika bersambung dengan:", "a. tā' al-fā'il (تَاءُ الْفَاعِلِ), b. nā al-fā'ilīn (نَا الْفَاعِلِيْنَ), c. nūn an-niswah (نُوْنُ النِّسْوَةِ)."],
        rules: ["Bersambung dengan tā' al-fā'il: sukun.", "Bersambung dengan nā al-fā'ilīn: sukun.", "Bersambung dengan nūn an-niswah: sukun."],
        table: { caption: "Fi'il māḍī berakhir sukun", headers: ["Ḍamīr yang menempel", "Contoh"], rows: [["تَاءُ الْفَاعِلِ", "فَعَلْتُ، فَعَلْتَ، فَعَلْتِ، فَعَلْتُمَا، فَعَلْتُمْ، فَعَلْتُنَّ"], ["نَا الْفَاعِلِيْنَ", "فَعَلْنَا"], ["نُوْنُ النِّسْوَةِ", "فَعَلْنَ"]] },
        examples: [{ ar: "فَعَلْتُ", id: "Aku telah melakukan." }, { ar: "فَعَلْنَا", id: "Kami telah melakukan." }, { ar: "فَعَلْنَ", id: "Mereka (pr) telah melakukan." }]
      },
      {
        heading: "2. Akhir fi'il ḍammah (ـُ)",
        body: ["Huruf terakhir fi'il berharakat ḍammah jika bersambung dengan wāw al-jamā'ah (وَاوُ الْجَمَاعَةِ)."],
        rules: ["Bersambung dengan wāw al-jamā'ah: akhir fi'il ḍammah (diikuti alif tak dibaca)."],
        table: null,
        examples: [{ ar: "فَعَلُوا", id: "Mereka (lk) telah melakukan." }, { ar: "شَكَرُوا", id: "Mereka telah bersyukur." }]
      },
      {
        heading: "3. Akhir fi'il fatḥah (ـَ)",
        body: ["Huruf terakhir fi'il berharakat fatḥah jika:", "a. bersambung dengan tā' at-ta'nīts (تَاءُ التَّأْنِيْثِ) atau alif al-itsnain (أَلِفُ الِاثْنَيْنِ);", "b. bersambung dengan ḍamīr muttaṣil manṣūb (kata ganti objek): yā' mutakallim (aku), nā (kami), kāf (kamu lk/pr), hā' (dia pr), dan sebagainya; atau", "c. tidak bersambung dengan ḍamīr apa pun (fi'il untuk هُوَ)."],
        rules: ["Dengan tā' ta'nīts atau alif itsnain: fatḥah (فَعَلَتْ، فَعَلَا، فَعَلَتَا).", "Dengan ḍamīr objek (ي، نَا، كَ، كِ، هُ، هَا): fatḥah."],
        table: { caption: "Fi'il māḍī berakhir fatḥah", headers: ["Keadaan", "Contoh"], rows: [["Tanpa ḍamīr (هُوَ)", "فَعَلَ"], ["Tā' ta'nīts (هِيَ)", "فَعَلَتْ"], ["Alif itsnain (هُمَا)", "فَعَلَا، فَعَلَتَا"], ["Dengan ḍamīr objek", "فَعَلَنِي، فَعَلَنَا، فَعَلَكَ، فَعَلَكِ، فَعَلَهُ، فَعَلَهَا، فَعَلَهُمَا، فَعَلَكُمَا، فَعَلَكُنَّ، فَعَلَهُنَّ، فَعَلَكُمْ، فَعَلَهُمْ"]] },
        examples: [{ ar: "فَعَلَ", id: "Ia (lk) telah melakukan." }, { ar: "فَعَلَتْ", id: "Ia (pr) telah melakukan." }, { ar: "فَعَلَا", id: "Mereka berdua (lk) telah melakukan." }]
      },
      {
        heading: "Tabel taṣrīf fi'il māḍī sederhana",
        body: ["Perhatikan tabel taṣrīf (hlm. 105) dengan lima fi'il: أَكَلَ (makan), شَعَرَ (merasa), طَلَبَ (meminta), فَحَصَ (memeriksa), dan شَكَرَ (bersyukur). Latihan melengkapi tabel ada pada hlm. 106."],
        rules: ["Hafalkan perubahan akhir fi'il menurut empat belas ḍamīr: هُوَ ... نَحْنُ."],
        table: {
          caption: "Taṣrīf fi'il māḍī (hlm. 105)",
          headers: ["No", "Ḍamīr", "أَكَلَ", "شَعَرَ", "طَلَبَ", "فَحَصَ", "شَكَرَ"],
          rows: [
            ["١", "هُوَ", "أَكَلَ", "شَعَرَ", "طَلَبَ", "فَحَصَ", "شَكَرَ"],
            ["٢", "هُمَا", "أَكَلَا", "شَعَرَا", "طَلَبَا", "فَحَصَا", "شَكَرَا"],
            ["٣", "هُمْ", "أَكَلُوا", "شَعَرُوا", "طَلَبُوا", "فَحَصُوا", "شَكَرُوا"],
            ["٤", "هِيَ", "أَكَلَتْ", "شَعَرَتْ", "طَلَبَتْ", "فَحَصَتْ", "شَكَرَتْ"],
            ["٥", "هُمَا (مؤنث)", "أَكَلَتَا", "شَعَرَتَا", "طَلَبَتَا", "فَحَصَتَا", "شَكَرَتَا"],
            ["٦", "هُنَّ", "أَكَلْنَ", "شَعَرْنَ", "طَلَبْنَ", "فَحَصْنَ", "شَكَرْنَ"],
            ["٧", "أَنْتَ", "أَكَلْتَ", "شَعَرْتَ", "طَلَبْتَ", "فَحَصْتَ", "شَكَرْتَ"],
            ["٨", "أَنْتُمَا", "أَكَلْتُمَا", "شَعَرْتُمَا", "طَلَبْتُمَا", "فَحَصْتُمَا", "شَكَرْتُمَا"],
            ["٩", "أَنْتُمْ", "أَكَلْتُمْ", "شَعَرْتُمْ", "طَلَبْتُمْ", "فَحَصْتُمْ", "شَكَرْتُمْ"],
            ["١٠", "أَنْتِ", "أَكَلْتِ", "شَعَرْتِ", "طَلَبْتِ", "فَحَصْتِ", "شَكَرْتِ"],
            ["١١", "أَنْتُمَا (مؤنث)", "أَكَلْتُمَا", "شَعَرْتُمَا", "طَلَبْتُمَا", "فَحَصْتُمَا", "شَكَرْتُمَا"],
            ["١٢", "أَنْتُنَّ", "أَكَلْتُنَّ", "شَعَرْتُنَّ", "طَلَبْتُنَّ", "فَحَصْتُنَّ", "شَكَرْتُنَّ"],
            ["١٣", "أَنَا", "أَكَلْتُ", "شَعَرْتُ", "طَلَبْتُ", "فَحَصْتُ", "شَكَرْتُ"],
            ["١٤", "نَحْنُ", "أَكَلْنَا", "شَعَرْنَا", "طَلَبْنَا", "فَحَصْنَا", "شَكَرْنَا"]
          ]
        },
        examples: [{ ar: "أَكَلَتْ فَاطِمَةُ الْفَاكِهَةَ.", id: "Fatimah telah makan buah." }, { ar: "شَكَرْنَا الْمُعَلِّمَ.", id: "Kami berterima kasih kepada guru." }]
      },
      {
        heading: "Pengayaan: cara memilih bentuk fi'il māḍī",
        extra: true,
        body: ["Tentukan dulu pelakunya, lalu lihat ḍamīr: tunggal laki-laki (هُوَ) tanpa tambahan; tunggal perempuan (هِيَ) tambah تْ; jamak laki-laki (هُمْ) tambah وا; akhiran تُ/تَ/تِ untuk orang pertama/kedua tunggal; نَا untuk kami."],
        rules: ["هُوَ: فَعَلَ، هِيَ: فَعَلَتْ، هُمْ: فَعَلُوا، هُنَّ: فَعَلْنَ، أَنَا: فَعَلْتُ، نَحْنُ: فَعَلْنَا."],
        table: null,
        examples: [{ ar: "ذَهَبَ أَحْمَدُ إِلَى الْمَدْرَسَةِ.", id: "Ahmad pergi ke sekolah.", extra: true }, { ar: "ذَهَبَتْ فَاطِمَةُ إِلَى الْمَدْرَسَةِ.", id: "Fatimah pergi ke sekolah.", extra: true }, { ar: "ذَهَبُوا إِلَى الْمَدْرَسَةِ.", id: "Mereka pergi ke sekolah.", extra: true }],
        tip: "Dalam kalimat verbal, fi'il biasanya di depan fa'il: صَلَّتْ مَرْيَمُ."
      }
    ],
    memory: "Akhir fi'il māḍī: sukun bila bertemu tā' fā'il, nā, atau nūn niswah; ḍammah bila bertemu wāw jamā'ah; selain itu fatḥah."
  },
  qiraah: [
    {
      title: "النَّجَاحُ بِسَبْعِ الْعَادَاتِ الْجَيِّدَةِ",
      genre: "Teks bacaan (hlm. 108-109)",
      paragraphs: [
        { ar: "إِنَّ الطِّفْلَ الْإِنْدُونِيْسِيَّ الْعَظِيْمَ يَحْتَاجُ إِلَى عَادَاتٍ جَيِّدَةٍ فِي حَيَاتِهِ الْيَوْمِيَّةِ.", id: "Anak Indonesia yang hebat memerlukan kebiasaan-kebiasaan baik dalam kehidupan sehari-harinya." },
        { ar: "قَالَ النَّبِيُّ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ: الْمُؤْمِنُ الْقَوِيُّ خَيْرٌ وَأَحَبُّ إِلَى اللهِ مِنَ الْمُؤْمِنِ الضَّعِيْفِ.", id: "Nabi bersabda: Mukmin yang kuat lebih baik dan lebih dicintai Allah daripada mukmin yang lemah." },
        { ar: "اِسْتَيْقَظَ حَسَنٌ فِي السَّاعَةِ الرَّابِعَةِ وَالنِّصْفِ، تَوَضَّأَ وَصَلَّى صَلَاةَ الْفَجْرِ، ثُمَّ ذَهَبَ إِلَى الْمَدْرَسَةِ فِي السَّاعَةِ السَّادِسَةِ وَالنِّصْفِ.", id: "Hasan bangun pukul 04.30, berwudu dan salat Subuh, lalu pergi ke sekolah pukul 06.30." },
        { ar: "وَصَلَّتْ مَرْيَمُ الصَّلَوَاتِ الْخَمْسَةَ فِي وَقْتِهَا.", id: "Maryam salat lima waktu pada waktunya." },
        { ar: "وَلَعِبَ سَعِيْدٌ كُرَةَ الْقَدَمِ مَعَ أَصْدِقَائِهِ فِي الْمَلْعَبِ.", id: "Sa'id bermain sepak bola bersama teman-temannya di lapangan." },
        { ar: "وَأَكَلَتْ فَاطِمَةُ فِي الْبَيْتِ الْخُبْزَ وَطَعَامًا صِحِّيًّا وَالْفَاكِهَةَ، وَشَرِبَتِ الْحَلِيْبَ.", id: "Fatimah makan roti, makanan sehat, dan buah di rumah, serta minum susu." },
        { ar: "وَقَرَأَ يُوْسُفُ الدُّرُوْسَ فِي الْبَيْتِ وَكَتَبَ الْوَاجِبَاتِ بِاجْتِهَادٍ.", id: "Yusuf membaca pelajaran di rumah dan mengerjakan tugas dengan tekun." },
        { ar: "وَتَكَلَّمَتْ زَكِيَّةُ مَعَ صَدِيْقَاتِهَا بِكَلِمَاتٍ لَطِيْفَةٍ.", id: "Zakiyyah berbicara dengan teman-teman perempuannya dengan kata-kata yang lembut." },
        { ar: "وَنَامَ أَحْمَدُ فِي السَّاعَةِ التَّاسِعَةِ لَيْلًا لِيَسْتَيْقِظَ نَشِيْطًا مُبَكِّرًا فِي الْغَدِ.", id: "Ahmad tidur pukul 21.00 agar bangun segar lebih awal esok hari." }
      ],
      questions: [
        { q: "Apa kebiasaan baik Hasan?", a: "Bangun pagi (pukul 04.30), berwudu, salat Subuh, lalu berangkat ke sekolah." },
        { q: "Apa kebiasaan baik Maryam?", a: "Salat lima waktu tepat pada waktunya." },
        { q: "Apa kebiasaan baik Sa'id?", a: "Berolahraga, yaitu bermain sepak bola dengan teman." },
        { q: "Apa kebiasaan baik Fatimah?", a: "Makan makanan sehat (roti, buah) dan minum susu." },
        { q: "Apa kebiasaan baik Yusuf?", a: "Belajar membaca pelajaran dan mengerjakan tugas di rumah." },
        { q: "Apa kebiasaan baik Zakiyyah?", a: "Berinteraksi baik dengan teman dengan kata-kata yang lembut." },
        { q: "Apa kebiasaan baik Ahmad?", a: "Tidur lebih awal agar bangun segar esok harinya." },
        { q: "Sebutkan tujuh kebiasaan baik dalam teks!", a: "Bangun pagi, beribadah, berolahraga, makan sehat, belajar, bermasyarakat, tidur cepat." }
      ]
    },
    {
      title: "هٰذَا فَهْمِي",
      genre: "Teks Deskripsi (contoh, hlm. 109)",
      paragraphs: [
        { ar: "هٰذَا فَهْمِي. هُوَ تِلْمِيْذٌ مِنَ الصَّفِّ الثَّامِنِ فِي الْمَدْرَسَةِ الْمُتَوَسِّطَةِ الْإِسْلَامِيَّةِ.", id: "Ini Fahmi. Ia siswa kelas VIII di madrasah tsanawiyah. (Deskripsi umum)" },
        { ar: "عَادَتُهُ الْمُفَضَّلَةُ مِنْ سَبْعِ الْعَادَاتِ الْجَيِّدَةِ هِيَ الِاسْتِيْقَاظُ مُبَكِّرًا، لِأَنَّ الِاسْتِيْقَاظَ مُبَكِّرًا يُنَشِّطُ الْجِسْمَ وَيُحَافِظُ عَلَى الصِّحَّةِ.", id: "Kebiasaan favoritnya dari tujuh kebiasaan baik adalah bangun lebih awal, karena bangun lebih awal menyegarkan tubuh dan menjaga kesehatan. (Deskripsi khusus)" }
      ],
      questions: [
        { q: "Siapa yang dideskripsikan teks?", a: "Fahmi, siswa kelas VIII madrasah tsanawiyah." },
        { q: "Apa kebiasaan favorit Fahmi dan alasannya?", a: "Bangun lebih awal, karena menyegarkan tubuh dan menjaga kesehatan." }
      ]
    }
  ],
  produksi: {
    title: "Menulis Teks Deskripsi tentang Kesehatan",
    instructions: [
      "Tulislah teks deskripsi dalam bahasa Arab tentang temanmu yang tidak hadir karena sakit.",
      "Sebutkan nama siswa/siswi madrasahmu yang tidak hadir dan jenis sakitnya.",
      "Jelaskan kebiasaan sehat yang paling ia sukai dan alasan memilihnya.",
      "Gunakan kosakata yang sesuai dan struktur gramatikal yang benar.",
      "Teks minimal 3 kalimat; tulis dengan rapi dan jelas."
    ],
    format: [
      { label: "Menyebutkan nama temanmu", template: "هٰذَا ... (nama temanmu). هُوَ تِلْمِيْذٌ مِنَ الصَّفِّ الثَّامِنِ فِي الْمَدْرَسَةِ الْمُتَوَسِّطَةِ الْإِسْلَامِيَّةِ." },
      { label: "Menyebutkan kebiasaan sehat yang disukai", template: "عَادَتُهُ الْمُفَضَّلَةُ مِنَ الْعَادَاتِ الْجَيِّدَةِ هِيَ ... (sebutkan kebiasaan sehat)" },
      { label: "Menjelaskan alasan pilihan", template: "لِأَنَّ ... (penjelasan manfaat kebiasaan sehat tersebut untuk kesehatan)" }
    ],
    sample: { ar: "هٰذَا فَهْمِي. هُوَ تِلْمِيْذٌ مِنَ الصَّفِّ الثَّامِنِ فِي الْمَدْرَسَةِ الْمُتَوَسِّطَةِ الْإِسْلَامِيَّةِ. عَادَتُهُ الْمُفَضَّلَةُ مِنْ سَبْعِ الْعَادَاتِ الْجَيِّدَةِ هِيَ الِاسْتِيْقَاظُ مُبَكِّرًا، لِأَنَّ الِاسْتِيْقَاظَ مُبَكِّرًا يُنَشِّطُ الْجِسْمَ وَيُحَافِظُ عَلَى الصِّحَّةِ.", id: "Ini Fahmi. Ia siswa kelas VIII di madrasah tsanawiyah. Kebiasaan favoritnya dari tujuh kebiasaan baik adalah bangun lebih awal, karena itu menyegarkan tubuh dan menjaga kesehatan." }
  },
  latihan: [
    {
      title: "Asesmen Formatif: menentukan ḍamīr fi'il māḍī (hlm. 107)",
      instruction: "Pilih ḍamīr (subjek) yang tepat untuk fi'il māḍī yang digarisbawahi atau disebut.",
      source: "buku",
      items: [
        { q: "أَكَلَ أَحْمَدُ طَعَامًا صِحِّيًّا. Fi'il أَكَلَ cocok dengan ḍamīr ...", choices: ["أَنَا", "هُوَ", "نَحْنُ", "هِيَ"], a: 1, why: "أَكَلَ tanpa tambahan akhiran adalah bentuk هُوَ (dia laki-laki), sesuai subjek أَحْمَدُ." },
        { q: "شَكَرْتُ الْمُعَلِّمَةَ عَلَى نَصِيْحَتِهَا. Ḍamīr fi'il شَكَرْتُ adalah ...", choices: ["هُمْ", "أَنْتَ", "هِيَ", "أَنَا"], a: 3, why: "Akhiran تُ (tā' al-fā'il) menunjukkan أَنَا." },
        { q: "أَكَلَتْ فَاطِمَةُ الْفَاكِهَةَ. Fi'il أَكَلَتْ cocok dengan ḍamīr ...", choices: ["هِيَ", "هُوَ", "أَنْتِ", "نَحْنُ"], a: 0, why: "Akhiran تْ (tā' ta'nīts) menunjukkan هِيَ, sesuai subjek فَاطِمَةُ." },
        { q: "طَلَبْتَ نُسْخَةً مِنَ الْكِتَابِ مِنَ الْمَكْتَبَةِ. Ḍamīr fi'il طَلَبْتَ adalah ...", choices: ["أَنَا", "أَنْتِ", "نَحْنُ", "أَنْتَ"], a: 3, why: "Akhiran تَ (fatḥah) menunjukkan أَنْتَ (kamu laki-laki)." }
      ]
    },
    {
      title: "Asesmen Formatif: melengkapi dengan fi'il māḍī (hlm. 112)",
      instruction: "Pilih bentuk fi'il māḍī yang sesuai dengan ḍamīr dalam kurung.",
      source: "buku",
      items: [
        { q: "(هُنَّ) ... الصَّلَوَاتِ الْخَمْسَ فِي وَقْتِهَا.", choices: ["صَلَّى", "صَلَّيْنَ", "صَلَّوْا", "صَلَّيْتُ"], a: 1, why: "Untuk هُنَّ (mereka perempuan) fi'il berakhiran نَ: صَلَّيْنَ." },
        { q: "(أَنْتِ) ... طَعَامًا صِحِّيًّا.", choices: ["أَكَلْتُ", "أَكَلْنَا", "أَكَلْتِ", "أَكَلَتْ"], a: 2, why: "Untuk أَنْتِ (kamu perempuan) akhiran تِ: أَكَلْتِ." },
        { q: "(أَنَا) ... مَعَ صَدِيْقَاتِي بِكَلِمَاتٍ لَطِيْفَةٍ.", choices: ["تَكَلَّمَتْ", "تَكَلَّمْتُ", "تَكَلَّمُوا", "تَكَلَّمْنَا"], a: 1, why: "Untuk أَنَا akhiran تُ: تَكَلَّمْتُ." },
        { q: "(نَحْنُ) ... فِي السَّاعَةِ التَّاسِعَةِ لَيْلًا.", choices: ["نَامُوا", "نِمْتُ", "نِمْنَا", "نَامَتْ"], a: 2, why: "Untuk نَحْنُ akhiran نَا: نِمْنَا." },
        { q: "(أَنْتُمْ) ... كُرَةَ الْقَدَمِ.", choices: ["لَعِبَ", "لَعِبْتُمْ", "لَعِبُوا", "لَعِبْتِ"], a: 1, why: "Untuk أَنْتُمْ akhiran تُمْ: لَعِبْتُمْ." },
        { q: "(هُمْ) ... إِلَى الْمَدْرَسَةِ.", choices: ["ذَهَبْنَ", "ذَهَبَتْ", "ذَهَبُوا", "ذَهَبْتُمْ"], a: 2, why: "Untuk هُمْ akhiran وا (wāw jamā'ah): ذَهَبُوا." }
      ]
    },
    {
      title: "Asesmen Formatif: menyusun kata menjadi kalimat (hlm. 113)",
      instruction: "Pilih susunan kata yang membentuk kalimat Arab yang benar (fi'il di depan).",
      source: "buku",
      items: [
        { q: "حَسَنٌ – تَوَضَّأَ – ثُمَّ – صَلَّى – صَلَاةَ – الْفَجْرِ", choices: ["صَلَاةَ ثُمَّ تَوَضَّأَ حَسَنٌ صَلَّى الْفَجْرِ", "تَوَضَّأَ حَسَنٌ ثُمَّ صَلَّى صَلَاةَ الْفَجْرِ", "حَسَنٌ الْفَجْرِ صَلَّى ثُمَّ تَوَضَّأَ صَلَاةَ", "ثُمَّ صَلَاةَ حَسَنٌ تَوَضَّأَ الْفَجْرِ صَلَّى"], a: 1, why: "Fi'il تَوَضَّأَ lalu fā'il حَسَنٌ, kemudian ثُمَّ dan fi'il berikutnya." },
        { q: "مَرْيَمُ – صَلَّتْ – فِي – وَقْتِهَا – الصَّلَوَاتِ – الْخَمْسَ", choices: ["مَرْيَمُ فِي وَقْتِهَا صَلَّتْ الْخَمْسَ الصَّلَوَاتِ", "فِي وَقْتِهَا الصَّلَوَاتِ صَلَّتْ مَرْيَمُ الْخَمْسَ", "الْخَمْسَ مَرْيَمُ صَلَّتْ الصَّلَوَاتِ فِي وَقْتِهَا", "صَلَّتْ مَرْيَمُ الصَّلَوَاتِ الْخَمْسَ فِي وَقْتِهَا"], a: 3, why: "Fi'il + fā'il + maf'ūl bih + keterangan." },
        { q: "سَعِيْدٌ – لَعِبَ – كُرَةَ – الْقَدَمِ – مَعَ – أَصْدِقَائِهِ", choices: ["لَعِبَ سَعِيْدٌ كُرَةَ الْقَدَمِ مَعَ أَصْدِقَائِهِ", "سَعِيْدٌ مَعَ أَصْدِقَائِهِ كُرَةَ لَعِبَ الْقَدَمِ", "كُرَةَ لَعِبَ سَعِيْدٌ مَعَ الْقَدَمِ أَصْدِقَائِهِ", "أَصْدِقَائِهِ مَعَ لَعِبَ الْقَدَمِ سَعِيْدٌ كُرَةَ"], a: 0, why: "Urutan wajar: لَعِبَ + سَعِيْدٌ + كُرَةَ الْقَدَمِ + مَعَ أَصْدِقَائِهِ." },
        { q: "فَاطِمَةُ – أَكَلَتْ – الْخُبْزَ – فِي – الْبَيْتِ", choices: ["الْخُبْزَ فَاطِمَةُ فِي أَكَلَتْ الْبَيْتِ", "فِي الْبَيْتِ أَكَلَتْ الْخُبْزَ فَاطِمَةُ", "فَاطِمَةُ الْبَيْتِ أَكَلَتْ فِي الْخُبْزَ", "أَكَلَتْ فَاطِمَةُ الْخُبْزَ فِي الْبَيْتِ"], a: 3, why: "أَكَلَتْ (fi'il) + فَاطِمَةُ (fā'il) + الْخُبْزَ (objek) + فِي الْبَيْتِ." },
        { q: "يُوْسُفُ – قَرَأَ – الدُّرُوْسَ – فِي – الْبَيْتِ", choices: ["الدُّرُوْسَ يُوْسُفُ قَرَأَ فِي الْبَيْتِ", "قَرَأَ يُوْسُفُ الدُّرُوْسَ فِي الْبَيْتِ", "فِي الْبَيْتِ الدُّرُوْسَ قَرَأَ يُوْسُفُ", "يُوْسُفُ الْبَيْتِ قَرَأَ فِي الدُّرُوْسَ"], a: 1, why: "قَرَأَ يُوْسُفُ الدُّرُوْسَ فِي الْبَيْتِ." },
        { q: "أَحْمَدُ – نَامَ – فِي – السَّاعَةِ – التَّاسِعَةِ", choices: ["أَحْمَدُ فِي نَامَ التَّاسِعَةِ السَّاعَةِ", "نَامَ فِي أَحْمَدُ السَّاعَةِ التَّاسِعَةِ", "التَّاسِعَةِ السَّاعَةِ نَامَ فِي أَحْمَدُ", "نَامَ أَحْمَدُ فِي السَّاعَةِ التَّاسِعَةِ"], a: 3, why: "نَامَ أَحْمَدُ فِي السَّاعَةِ التَّاسِعَةِ." }
      ]
    },
    {
      title: "Pengayaan: kosakata kesehatan",
      instruction: "Pilih arti yang tepat.",
      source: "pengayaan",
      items: [
        { q: "مُمَارَسَةُ الرِّيَاضَةِ berarti ...", choices: ["tidur lebih awal", "berolahraga", "makan sehat", "membaca Al-Qur'an"], a: 1, why: "الرِّيَاضَةُ = olahraga." },
        { q: "حُبُّ التَّعَلُّمِ berarti ...", choices: ["mencintai kegiatan belajar", "mencintai olahraga", "bangun pagi", "membantu orang"], a: 0, why: "حُبٌّ = cinta, التَّعَلُّمُ = belajar." },
        { q: "Bahasa Arab untuk 'tidur lebih awal' adalah ...", choices: ["الِاسْتِيْقَاظُ مُبَكِّرًا", "أَدَاءُ الْعِبَادَةِ", "الْمُشَارَكَةُ فِي الْمُجْتَمَعِ", "النَّوْمُ مُبَكِّرًا"], a: 3, why: "النَّوْمُ = tidur, مُبَكِّرًا = lebih awal." },
        { q: "الْمُشَارَكَةُ فِي الْمُجْتَمَعِ berarti ...", choices: ["menjaga kebersihan", "berpartisipasi dalam masyarakat", "makan bergizi", "berdoa"], a: 1, why: "الْمُجْتَمَعُ = masyarakat." },
        { q: "Arti شَعَرْتُ بِالْقُوَّةِ adalah ...", choices: ["Aku merasa kuat", "Aku membaca kuat", "Aku makan banyak", "Aku bersyukur"], a: 0, why: "شَعَرَ = merasa, الْقُوَّةُ = kekuatan." },
        { q: "Lawan kata dari الْجِسْمُ (tubuh) dalam pasangan jasmani–rohani yang disebut dialog 2 adalah ...", choices: ["الْقَلْبُ", "الْخُبْزُ", "الْمَلْعَبُ", "الْفَجْرُ"], a: 0, why: "Dialog 2: سَكِيْنَةٌ فِي الْقَلْبِ وَطَاقَةٌ فِي الْجَسَدِ (hati dan tubuh)." }
      ]
    },
    {
      title: "Pengayaan: fi'il māḍī dan ḍamīr",
      instruction: "Jawablah sesuai kaidah fi'il māḍī.",
      source: "pengayaan",
      items: [
        { q: "Fi'il māḍī untuk هِيَ dari شَكَرَ adalah ...", choices: ["شَكَرَتْ", "شَكَرْتُ", "شَكَرُوا", "شَكَرْنَ"], a: 0, why: "Untuk هِيَ ditambah تْ pada akhir fi'il." },
        { q: "Akhir fi'il māḍī menjadi ḍammah jika bersambung dengan ...", choices: ["tā' al-fā'il", "wāw al-jamā'ah", "nūn an-niswah", "nā al-fā'ilīn"], a: 1, why: "Contoh: فَعَلُوا." },
        { q: "Akhir fi'il māḍī sukun pada bentuk ...", choices: ["فَعَلَ", "فَعَلُوا", "فَعَلْنَا", "فَعَلَتْ"], a: 2, why: "Bersambung dengan nā al-fā'ilīn menjadikan akhir sukun." },
        { q: "أَكَلْنَ adalah fi'il māḍī untuk ḍamīr ...", choices: ["نَحْنُ", "أَنْتُمْ", "هُمْ", "هُنَّ"], a: 3, why: "Akhiran نَ (nūn an-niswah) untuk هُنَّ." },
        { q: "Bentuk fi'il māḍī untuk نَحْنُ dari طَلَبَ adalah ...", choices: ["طَلَبْتُ", "طَلَبْنَا", "طَلَبُوا", "طَلَبْتِ"], a: 1, why: "Akhiran نَا untuk نَحْنُ." },
        { q: "Fi'il māḍī menunjukkan kejadian pada ...", choices: ["masa depan", "masa kini saja", "masa lampau", "perintah"], a: 2, why: "Fi'il māḍī = kata kerja lampau." }
      ]
    },
    {
      title: "Pengayaan: dialog dan bacaan",
      instruction: "Jawablah berdasarkan dialog dan teks unit ini.",
      source: "pengayaan",
      items: [
        { q: "Di dialog 1, apa yang dirasakan Umar setelah makan makanan sehat?", choices: ["Lelah", "Kuat", "Mengantuk", "Sedih"], a: 1, why: "Umar berkata: فَشَعَرْتُ بِالْقُوَّةِ." },
        { q: "Di dialog 1, apa yang Umar lakukan sebelum salat Subuh?", choices: ["Berwudu", "Makan", "Berolahraga", "Pergi ke pasar"], a: 0, why: "اسْتَيْقَظْتُ وَتَوَضَّأْتُ وَصَلَّيْتُ الْفَجْرَ." },
        { q: "Menurut teks bacaan, kapan Hasan pergi ke sekolah?", choices: ["pukul 04.30", "pukul 09.00", "pukul 06.30", "pukul 12.00"], a: 2, why: "ذَهَبَ إِلَى الْمَدْرَسَةِ فِي السَّاعَةِ السَّادِسَةِ وَالنِّصْفِ." },
        { q: "Kebiasaan baik Maryam dalam teks adalah ...", choices: ["tidur lebih awal", "bermain bola", "salat lima waktu tepat waktu", "membaca pelajaran"], a: 2, why: "صَلَّتْ مَرْيَمُ الصَّلَوَاتِ الْخَمْسَةَ فِي وَقْتِهَا." },
        { q: "Struktur teks deskripsi terdiri dari ...", choices: ["deskripsi umum dan deskripsi khusus", "pendahuluan dan kesimpulan", "dialog dan monolog", "judul dan penutup"], a: 0, why: "Hlm. 109: struktur teks deskripsi adalah deskripsi umum dan deskripsi khusus." },
        { q: "Dalam teks Fahmi, alasan bangun lebih awal adalah ...", choices: ["supaya tidak terlambat makan", "karena menyegarkan tubuh dan menjaga kesehatan", "karena diminta guru", "supaya bermain lebih lama"], a: 1, why: "يُنَشِّطُ الْجِسْمَ وَيُحَافِظُ عَلَى الصِّحَّةِ." }
      ]
    }
  ],
  istima: [
    { q: "Kapan Umar bangun untuk menjaga kesehatannya?", choices: ["Setelah matahari terbit", "Sebelum fajar", "Tengah malam", "Setelah pulang sekolah"], a: 1, why: "Umar mengatakan ia bangun lebih awal sebelum fajar (قَبْلَ الْفَجْرِ)." },
    { q: "Apa yang dilakukan Umar setelah bangun?", choices: ["Berwudu dan salat Subuh", "Bermain sepak bola", "Pergi ke pasar", "Menonton televisi"], a: 0, why: "Umar menyebut berwudu dan salat Subuh." },
    { q: "Apa yang dimakan Umar setelah membaca Al-Qur'an?", choices: ["Makanan cepat saji", "Permen", "Makanan sehat", "Hanya roti"], a: 2, why: "Umar makan طَعَامًا صِحِّيًّا (makanan sehat)." },
    { q: "Apa yang Umar rasakan setelah berwudu dan salat Subuh?", choices: ["Tenang dan bersemangat", "Takut", "Lapar", "Mengantuk"], a: 0, why: "Umar: شَعَرْتُ بِالسَّكِيْنَةِ وَالنَّشَاطِ." },
    { q: "Apa yang Ahmad lakukan selain salat?", choices: ["Berolahraga", "Berdoa untuk kebaikan diri dan orang lain", "Tidur lagi", "Membaca koran"], a: 1, why: "Ahmad: دَعَوْتُ اللَّهَ بِالْخَيْرِ لِنَفْسِي وَلِلنَّاسِ." },
    { q: "Dalam dialog 2, mengapa Fatimah menyukai salat tepat waktu?", choices: ["Karena disuruh ibu", "Karena memberi ketenangan hati dan tenaga", "Karena singkat", "Karena mendapat hadiah"], a: 1, why: "Salat memberi سَكِيْنَةً فِي الْقَلْبِ وَطَاقَةً فِي الْجَسَدِ." }
  ],
  refleksi: {
    statements: [
      "Saya memahami bahwa menjaga kesehatan adalah bagian dari rasa syukur atas nikmat Allah dan wujud tanggung jawab sebagai hamba-Nya.",
      "Saya ingin lebih tahu tentang cara menjaga kesehatan jasmani dan rohani melalui pola makan seimbang, tidur cukup, dan olahraga teratur.",
      "Saya mendapatkan banyak manfaat, di antaranya memahami pentingnya menjaga tubuh agar tetap bugar, berpikir positif saat sakit, serta berusaha berobat dan tidak menyusahkan orang lain.",
      "Saya juga memperoleh pengetahuan baru dalam bahasa Arab, seperti kosakata tentang anggota tubuh, makanan sehat, dan kegiatan olahraga, serta mampu menyusun kalimat sederhana untuk mendeskripsikan kegiatan menjaga kesehatan.",
      "Saya akan berusaha menjaga kesehatan secara menyeluruh, baik fisik maupun mental, serta menjadikannya sebagai bentuk rasa syukur dan amanah dari Allah agar dapat menjadi pribadi yang kuat dan bermanfaat bagi sesama."
    ],
    prompts: [
      "Kebiasaan sehat apa yang sudah kamu lakukan secara rutin?",
      "Kebiasaan apa yang ingin kamu perbaiki?",
      "Dapatkah kamu menceritakan kegiatan kemarin menggunakan fi'il māḍī?",
      "Bagaimana menjaga kesehatan dapat menjadi bentuk syukur?"
    ]
  },
  sourceNotes: [
    "Hlm. 90-91: teks pengantar dan TP terbaca; bagian A (TP/IKTP/KBC) tidak terbaca utuh, sehingga TP/IKTP disusun dari teks pengantar bab (hlm. 90-91). Peta konsep (hlm. 91) hanya terbaca sebagian; isinya disusun dari tujuh kebiasaan dan fi'il māḍī.",
    "Hlm. 92 (dialog 1): sesuai baseline data.js; beberapa baris penutup dialog tidak terbaca dan dilewati.",
    "Hlm. 93-98 (dialog 2-7): teks Arab sangat acak. Kalimat disusun ulang dengan keyakinan sedang; keyakinan RENDAH untuk: baris penutup dialog 2 (hlm. 93), pembagian pembicara pada dialog 3 dan 4 (hlm. 94-95), baris keempat dialog 5, dan seluruh dialog 7 (hlm. 98). Baris penutup dialog 2-7 yang tak terbaca dilewati.",
    "Hlm. 99-103 (Asesmen Formatif 1/2): soal bergambar dan tabel menjodohkan tidak terbaca; set latihan buku dibuat hanya dari soal yang bisa dipulihkan (hlm. 107, 112, 113).",
    "Hlm. 104-106 (fi'il māḍī): tabel taṣrīf hlm. 105 dipulihkan dengan pengetahuan kaidah; isian tabel hlm. 106 tidak ditampilkan (berupa latihan).",
    "Hlm. 108-109 (bacaan): kalimat Arab disusun ulang; kutipan hadis dan ayat (QS. Al-A'raf: 31) terbaca sebagian sehingga hanya hadis yang dimuat. Paragraf penutup bacaan tidak terpulihkan. Jawaban pertanyaan hlm. 110 ditulis berdasarkan isi bacaan.",
    "Hlm. 114 (penugasan): format dan contoh teks terbaca; sampel produksi memakai teks Fahmi hlm. 109.",
    "Mufradat kelompok 2 dan 3 sebagian dipulihkan dari dialog/bacaan dan sebagian dari kata yang dilengkapi tabel (hlm. 105); beberapa arti ditambahkan sebagai pelengkap.",
    "Hlm. 115 (refleksi): terbaca lengkap."
  ]
};
