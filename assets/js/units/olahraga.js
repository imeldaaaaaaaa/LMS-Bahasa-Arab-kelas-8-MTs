export default {
  id: "olahraga",
  objectives: {
    tp: [
      "Mengenali berbagai jenis olahraga dalam bahasa Arab.",
      "Memahami manfaat memiliki gaya hidup aktif dan olahraga sebagai sarana menjaga kesehatan, meningkatkan disiplin, dan membangun karakter.",
      "Menyusun kalimat sederhana tentang olahraga menggunakan pola أَنْ، لَنْ، dan لِـ + fi'il muḍāri'.",
      "Menulis teks deskripsi sederhana tentang olahraga yang disukai seseorang."
    ],
    iktp: [
      "Menyebutkan nama-nama olahraga dalam bahasa Arab dengan benar.",
      "Memahami dialog dan teks deskripsi tentang olahraga favorit beserta alasannya.",
      "Mengenali perubahan akhir fi'il muḍāri' setelah huruf naṣab أَنْ، لَنْ، dan لِـ.",
      "Menulis minimal tiga kalimat Arab tentang olahraga yang disukai."
    ],
    kbc: "Cinta Ilmu serta Cinta Diri dan Sesama Manusia"
  },
  conceptMap: {
    center: "الرِّيَاضَةُ",
    branches: [
      { label: "Olahraga bola", items: ["كُرَةُ الْقَدَمِ", "كُرَةُ السَّلَّةِ", "الْكُرَةُ الطَّائِرَةُ", "كُرَةُ الرِّيْشَةِ", "كُرَةُ الطَّاوِلَةِ"] },
      { label: "Olahraga lainnya", items: ["الْجُمْبَازُ", "الْجَرْيُ", "الرِّمَايَةُ", "السِّبَاحَةُ", "رُكُوْبُ الْخَيْلِ"] }
    ]
  },
  keywords: [
    { ar: "الرِّيَاضَةُ", id: "olahraga" },
    { ar: "كُرَةُ الْقَدَمِ", id: "sepak bola" },
    { ar: "كُرَةُ السَّلَّةِ", id: "bola basket" },
    { ar: "الْكُرَةُ الطَّائِرَةُ", id: "bola voli" },
    { ar: "كُرَةُ الرِّيْشَةِ", id: "bulu tangkis" },
    { ar: "كُرَةُ الطَّاوِلَةِ", id: "tenis meja" },
    { ar: "الْجُمْبَازُ", id: "senam" },
    { ar: "الْجَرْيُ", id: "berlari" },
    { ar: "الرِّمَايَةُ", id: "panahan" },
    { ar: "السِّبَاحَةُ", id: "berenang" },
    { ar: "رُكُوْبُ الْخَيْلِ", id: "berkuda" },
    { ar: "حُرُوْفُ النَّصْبِ", id: "huruf-huruf naṣab (أَنْ، لَنْ، لِـ)" }
  ],
  hiwar: [
    {
      title: "الْحِوَارُ الْأَوَّلُ",
      subtitle: "Rafiq dan Jamil membicarakan olahraga favorit dan cita-cita (hlm. 28)",
      lines: [
        { speaker: "رَفِيْقٌ", arabic: "السَّلَامُ عَلَيْكُمْ يَا جَمِيْلُ. كَيْفَ حَالُكَ؟", meaning: "Assalamu'alaikum, Jamil. Apa kabarmu?" },
        { speaker: "جَمِيْلٌ", arabic: "وَعَلَيْكُمُ السَّلَامُ يَا رَفِيْقُ. أَنَا بِخَيْرٍ وَالْحَمْدُ لِلَّهِ. وَأَنْتَ؟", meaning: "Wa'alaikumussalam, Rafiq. Aku baik, alhamdulillah. Bagaimana denganmu?" },
        { speaker: "رَفِيْقٌ", arabic: "الْحَمْدُ لِلَّهِ أَنَا بِخَيْرٍ أَيْضًا. مَا رِيَاضَتُكَ الْمُفَضَّلَةُ؟", meaning: "Alhamdulillah, aku juga baik. Apa olahraga favoritmu?" },
        { speaker: "جَمِيْلٌ", arabic: "رِيَاضَتِي الْمُفَضَّلَةُ كُرَةُ السَّلَّةِ، لِأَنَّهَا تُعَلِّمُنِي التَّعَاوُنَ وَالتَّفَاهُمَ. وَأَنْتَ؟", meaning: "Olahraga favoritku bola basket karena mengajarkanku kerja sama dan saling memahami. Bagaimana denganmu?" },
        { speaker: "رَفِيْقٌ", arabic: "رِيَاضَتِي الْمُفَضَّلَةُ الرِّمَايَةُ، لِأَنَّهَا تُعَلِّمُنِي الصَّبْرَ وَالتَّرْكِيْزَ.", meaning: "Olahraga favoritku panahan karena mengajarkanku kesabaran dan konsentrasi." },
        { speaker: "جَمِيْلٌ", arabic: "أُرِيْدُ أَنْ أَكُوْنَ لَاعِبًا مَشْهُوْرًا فِي كُرَةِ السَّلَّةِ فِي الْمُسْتَقْبَلِ. وَأَنْتَ؟", meaning: "Aku ingin menjadi pemain bola basket terkenal pada masa depan. Bagaimana denganmu?" },
        { speaker: "رَفِيْقٌ", arabic: "أُرِيْدُ أَنْ أَكُوْنَ مُدَرِّبًا فِي الرِّمَايَةِ.", meaning: "Aku ingin menjadi pelatih panahan." },
        { speaker: "جَمِيْلٌ", arabic: "لَنْ يَكُوْنَ الْفَرِيْقُ قَوِيًّا إِلَّا بِتَعَاوُنٍ مِنَ اللَّاعِبِيْنَ.", meaning: "Tim tidak akan kuat kecuali dengan kerja sama para pemain." }
      ],
      notes: ["Latihan setelah dialog: perhatikan, dengarkan, dan ulangi (اُنْظُرُوا وَاسْتَمِعُوا وَأَعِيدُوا). Dialog ini ditandai Sumber: www.canva.com (2025)."]
    },
    {
      title: "الْحِوَارُ الثَّانِي",
      subtitle: "Salma dan Simi pergi ke kolam renang (hlm. 29)",
      lines: [
        { speaker: "سَلْمَى", arabic: "السَّلَامُ عَلَيْكِ يَا سِيْمِي. كَيْفَ حَالُكِ؟", meaning: "Assalamu'alaikum, Simi. Apa kabarmu?" },
        { speaker: "سِيْمِي", arabic: "وَعَلَيْكِ السَّلَامُ يَا سَلْمَى. أَنَا بِخَيْرٍ وَالْحَمْدُ لِلَّهِ. وَأَنْتِ؟", meaning: "Wa'alaikumussalam, Salma. Aku baik, alhamdulillah. Bagaimana denganmu?" },
        { speaker: "سَلْمَى", arabic: "أَنَا بِخَيْرٍ أَيْضًا وَالْحَمْدُ لِلَّهِ. إِلَى أَيْنَ تَذْهَبِيْنَ؟", meaning: "Aku juga baik, alhamdulillah. Kamu pergi ke mana?" },
        { speaker: "سِيْمِي", arabic: "أَذْهَبُ إِلَى الْمَسْبَحِ لِأُمَارِسَ السِّبَاحَةَ، لِأَنَّهَا تُقَوِّي الْجِسْمَ وَتُنَشِّطُ الدَّوْرَةَ الدَّمَوِيَّةَ. وَأَنْتِ؟", meaning: "Aku pergi ke kolam renang untuk berlatih berenang, karena renang menguatkan tubuh dan melancarkan peredaran darah. Bagaimana denganmu?" },
        { speaker: "سَلْمَى", arabic: "أُرِيْدُ أَنْ أَكُوْنَ سَبَّاحَةً مَاهِرَةً فِي الْمُسْتَقْبَلِ.", meaning: "Aku ingin menjadi perenang yang mahir pada masa depan." }
      ],
      notes: ["Rekonstruksi dialog ini berkeyakinan sedang; baris-baris akhir dialog tidak terbaca utuh."]
    },
    {
      title: "الْحِوَارُ الثَّالِثُ",
      subtitle: "Pak Guru dan Salman membicarakan olahraga favorit (hlm. 30)",
      lines: [
        { speaker: "الْمُدَرِّسُ", arabic: "السَّلَامُ عَلَيْكُمْ يَا سَلْمَانُ. كَيْفَ حَالُكَ؟", meaning: "Assalamu'alaikum, Salman. Apa kabarmu?" },
        { speaker: "سَلْمَانُ", arabic: "وَعَلَيْكُمُ السَّلَامُ يَا أُسْتَاذُ. أَنَا بِخَيْرٍ. وَأَنْتَ؟", meaning: "Wa'alaikumussalam, Ustaz. Aku baik. Bagaimana dengan Anda?" },
        { speaker: "الْمُدَرِّسُ", arabic: "أَنَا بِخَيْرٍ. مَا الرِّيَاضَةُ الْمُفَضَّلَةُ عِنْدَكَ؟", meaning: "Aku baik. Apa olahraga favoritmu?" },
        { speaker: "سَلْمَانُ", arabic: "رِيَاضَتِي الْمُفَضَّلَةُ كُرَةُ الرِّيْشَةِ، لِأَنَّهَا تُقَوِّي الْجِسْمَ وَهِيَ مُسَلِّيَةٌ.", meaning: "Olahraga favoritku bulu tangkis karena menguatkan tubuh dan menyenangkan." },
        { speaker: "الْمُدَرِّسُ", arabic: "مَتَى تَلْعَبُهَا؟", meaning: "Kapan kamu memainkannya?" },
        { speaker: "سَلْمَانُ", arabic: "أَلْعَبُهَا يَوْمَ السَّبْتِ وَالْجُمُعَةِ.", meaning: "Aku memainkannya pada hari Sabtu dan Jumat." },
        { speaker: "الْمُدَرِّسُ", arabic: "جَيِّدٌ. الرِّيَاضَةُ صِحَّةٌ.", meaning: "Bagus. Olahraga adalah kesehatan." },
        { speaker: "سَلْمَانُ", arabic: "نَعَمْ يَا أُسْتَاذُ. شُكْرًا.", meaning: "Benar, Ustaz. Terima kasih." },
        { speaker: "الْمُدَرِّسُ", arabic: "عَفْوًا.", meaning: "Sama-sama." }
      ],
      notes: ["Perhatikan hari yang disebut dalam dialog, lalu ulangi percakapan bersama teman."]
    },
    {
      title: "الْحِوَارُ الرَّابِعُ",
      subtitle: "Bu Guru dan Sarah membicarakan olahraga favorit (hlm. 31)",
      lines: [
        { speaker: "الْمُدَرِّسَةُ", arabic: "السَّلَامُ عَلَيْكِ يَا سَارَةُ. كَيْفَ حَالُكِ؟", meaning: "Assalamu'alaikum, Sarah. Apa kabarmu?" },
        { speaker: "سَارَةُ", arabic: "وَعَلَيْكُمُ السَّلَامُ يَا أُسْتَاذَةُ. أَنَا بِخَيْرٍ. وَأَنْتِ؟", meaning: "Wa'alaikumussalam, Ustazah. Aku baik. Bagaimana dengan Anda?" },
        { speaker: "الْمُدَرِّسَةُ", arabic: "أَنَا بِخَيْرٍ. مَا الرِّيَاضَةُ الْمُفَضَّلَةُ عِنْدَكِ؟", meaning: "Aku baik. Apa olahraga favoritmu?" },
        { speaker: "سَارَةُ", arabic: "رِيَاضَتِي الْمُفَضَّلَةُ الْجُمْبَازُ، لِأَنَّهُ يُقَوِّي الْجِسْمَ. وَأَنْتِ؟", meaning: "Olahraga favoritku senam karena menguatkan tubuh. Bagaimana denganmu?" },
        { speaker: "الْمُدَرِّسَةُ", arabic: "رِيَاضَتِي الْمُفَضَّلَةُ كُرَةُ الطَّاوِلَةِ، لِأَنَّهَا تُنَشِّطُ الذِّهْنَ.", meaning: "Olahraga favoritku tenis meja karena membuat pikiran aktif." },
        { speaker: "سَارَةُ", arabic: "جَيِّدٌ يَا أُسْتَاذَةُ. شُكْرًا.", meaning: "Bagus, Ustazah. Terima kasih." },
        { speaker: "الْمُدَرِّسَةُ", arabic: "عَفْوًا.", meaning: "Sama-sama." }
      ],
      notes: ["Rekonstruksi dialog ini berkeyakinan rendah-sedang; alasan dan jawaban guru tidak terbaca utuh."]
    },
    {
      title: "الْحِوَارُ الْخَامِسُ",
      subtitle: "Ahmad, Khalid, Fatimah, dan Zainab bersama teman-temannya (hlm. 32)",
      lines: [
        { speaker: "أَحْمَدُ", arabic: "السَّلَامُ عَلَيْكُمْ يَا أَصْدِقَاءُ. كَيْفَ حَالُكُمْ؟", meaning: "Assalamu'alaikum, teman-teman. Apa kabar kalian?" },
        { speaker: "الْأَصْدِقَاءُ", arabic: "وَعَلَيْكُمُ السَّلَامُ. نَحْنُ بِخَيْرٍ وَالْحَمْدُ لِلَّهِ.", meaning: "Wa'alaikumussalam. Kami baik, alhamdulillah." },
        { speaker: "أَحْمَدُ", arabic: "يَا خَالِدُ، مَا رِيَاضَتُكَ الْمُفَضَّلَةُ؟", meaning: "Khalid, apa olahraga favoritmu?" },
        { speaker: "خَالِدٌ", arabic: "رِيَاضَتِي الْمُفَضَّلَةُ كُرَةُ الطَّاوِلَةِ، لِأَنَّهَا تُنَشِّطُ الْعَقْلَ.", meaning: "Olahraga favoritku tenis meja karena membuat akal aktif." },
        { speaker: "أَحْمَدُ", arabic: "وَأَنْتِ يَا فَاطِمَةُ، مَا رِيَاضَتُكِ الْمُفَضَّلَةُ؟", meaning: "Dan kamu, Fatimah, apa olahraga favoritmu?" },
        { speaker: "فَاطِمَةُ", arabic: "الْجُمْبَازُ، لِأَنَّهُ يُقَوِّي الْجِسْمَ وَيُحَافِظُ عَلَى الرَّشَاقَةِ.", meaning: "Senam, karena menguatkan tubuh dan menjaga kelincahan." },
        { speaker: "أَحْمَدُ", arabic: "وَأَنْتِ يَا زَيْنَبُ، مَا رِيَاضَتُكِ الْمُفَضَّلَةُ؟", meaning: "Dan kamu, Zainab, apa olahraga favoritmu?" },
        { speaker: "زَيْنَبُ", arabic: "أُفَضِّلُ الرِّمَايَةَ، لِأَنَّهَا تُعَلِّمُنِي الصَّبْرَ وَالتَّرْكِيْزَ.", meaning: "Aku lebih menyukai panahan karena mengajarkanku kesabaran dan konsentrasi." },
        { speaker: "أَحْمَدُ", arabic: "جَيِّدٌ يَا أَصْدِقَائِي. شُكْرًا.", meaning: "Bagus, teman-temanku. Terima kasih." },
        { speaker: "الْأَصْدِقَاءُ", arabic: "عَفْوًا.", meaning: "Sama-sama." }
      ],
      notes: ["Rekonstruksi dialog ini berkeyakinan rendah; urutan bicara dan pembagian olahraga per tokoh diperkirakan dari pecahan teks."]
    }
  ],
  mufradat: [
    {
      title: "Jenis olahraga (الرِّيَاضَةُ)",
      note: "Kosakata inti halaman 26–35.",
      items: [
        { ar: "كُرَةُ الْقَدَمِ", id: "sepak bola", ex: { ar: "يَلْعَبُ فَقِيْهٌ كُرَةَ الْقَدَمِ.", id: "Faqih bermain sepak bola." } },
        { ar: "كُرَةُ السَّلَّةِ", id: "bola basket", ex: { ar: "رِيَاضَتِي الْمُفَضَّلَةُ كُرَةُ السَّلَّةِ.", id: "Olahraga favoritku bola basket." } },
        { ar: "الْكُرَةُ الطَّائِرَةُ", id: "bola voli" },
        { ar: "كُرَةُ الرِّيْشَةِ", id: "bulu tangkis", ex: { ar: "تَلْعَبُ زَيْنَبُ كُرَةَ الرِّيْشَةِ.", id: "Zainab bermain bulu tangkis." } },
        { ar: "كُرَةُ الطَّاوِلَةِ", id: "tenis meja" },
        { ar: "الْجُمْبَازُ", id: "senam" },
        { ar: "الْجَرْيُ", id: "berlari" },
        { ar: "الرِّمَايَةُ", id: "panahan", ex: { ar: "رِيَاضَتِي الْمُفَضَّلَةُ الرِّمَايَةُ.", id: "Olahraga favoritku panahan." } },
        { ar: "السِّبَاحَةُ", id: "berenang", ex: { ar: "تُحِبُّ فَاطِمَةُ السِّبَاحَةَ.", id: "Fatimah menyukai renang." } },
        { ar: "رُكُوْبُ الْخَيْلِ", id: "berkuda" }
      ]
    },
    {
      title: "Orang dan tempat",
      items: [
        { ar: "لَاعِبٌ", id: "pemain" },
        { ar: "مُدَرِّبٌ", id: "pelatih" },
        { ar: "الْفَرِيْقُ", id: "tim" },
        { ar: "تِلْمِيْذَةٌ", id: "siswi" },
        { ar: "صَدِيْقٌ / أَصْدِقَاءُ", id: "teman / teman-teman" },
        { ar: "الْمَسْبَحُ", id: "kolam renang", ex: { ar: "أَذْهَبُ إِلَى الْمَسْبَحِ لِأُمَارِسَ السِّبَاحَةَ.", id: "Aku pergi ke kolam renang untuk berlatih berenang." } },
        { ar: "الْمَدْرَسَةُ", id: "madrasah/sekolah" },
        { ar: "الْفَصْلُ", id: "kelas (ruangan)" }
      ]
    },
    {
      title: "Kata kerja (fi'il muḍāri')",
      items: [
        { ar: "يَلْعَبُ", id: "bermain" },
        { ar: "يَذْهَبُ", id: "pergi" },
        { ar: "يُرِيْدُ", id: "ingin" },
        { ar: "يُحِبُّ", id: "menyukai" },
        { ar: "يُفَضِّلُ", id: "lebih menyukai" },
        { ar: "يُمَارِسُ", id: "melakukan/berlatih" },
        { ar: "يَتَدَرَّبُ", id: "berlatih" },
        { ar: "يَتَعَلَّمُ", id: "belajar" },
        { ar: "يُقَوِّي", id: "menguatkan" },
        { ar: "يُحَسِّنُ", id: "memperbaiki/meningkatkan" },
        { ar: "يُشَارِكُ", id: "ikut serta" }
      ]
    },
    {
      title: "Sifat dan manfaat",
      items: [
        { ar: "الرِّيَاضَةُ الْمُفَضَّلَةُ", id: "olahraga favorit" },
        { ar: "الصِّحَّةُ", id: "kesehatan" },
        { ar: "الْجِسْمُ", id: "tubuh" },
        { ar: "التَّعَاوُنُ", id: "kerja sama" },
        { ar: "الصَّبْرُ", id: "kesabaran" },
        { ar: "التَّرْكِيْزُ", id: "konsentrasi" },
        { ar: "مَاهِرٌ", id: "mahir/terampil" },
        { ar: "نَشِيْطٌ", id: "aktif/bersemangat" },
        { ar: "قَوِيٌّ", id: "kuat" },
        { ar: "الْمُسْتَقْبَلُ", id: "masa depan" }
      ]
    },
    {
      title: "Huruf naṣab",
      items: [
        { ar: "أَنْ", id: "agar/untuk (ingin ...)", ex: { ar: "أُرِيْدُ أَنْ أَكُوْنَ مُدَرِّبًا.", id: "Aku ingin menjadi pelatih." } },
        { ar: "لَنْ", id: "tidak akan", ex: { ar: "لَنْ يَكُوْنَ الْفَرِيْقُ قَوِيًّا.", id: "Tim tidak akan kuat." } },
        { ar: "لِـ", id: "untuk/agar (tujuan)", ex: { ar: "أَذْهَبُ لِأَلْعَبَ.", id: "Aku pergi untuk bermain." } }
      ]
    }
  ],
  tarkib: {
    title: "أَنْ – لَنْ – لِـ + الْفِعْلُ الْمُضَارِعُ",
    intro: "Beberapa huruf naṣab yang menyebabkan fi'il muḍāri' berubah menjadi manṣūb, di antaranya: أَنْ، لَنْ، dan لِـ. Huruf-huruf tersebut disebut juga حُرُوفُ النَّصْبِ.",
    sections: [
      {
        heading: "1. أَنْ + fi'il muḍāri' (hlm. 38–39)",
        body: [
          "Perhatikan kalimat pada tabel buku. Pada kolom أ, fi'il muḍāri' belum dimasuki huruf naṣab sehingga i'rab-nya masih rafa'. Pada kolom ب, fi'il muḍāri' berubah karena sudah dimasuki huruf naṣab, yaitu أَنْ.",
          "Perhatikan lebih mendalam perubahan harakat akhir fi'il muḍāri' pada tabel berikut: fi'il yang sebelumnya marfū' menjadi manṣūb setelah أَنْ."
        ],
        rules: [
          "Mufrad: ḍammah pada akhir fi'il berubah menjadi fatḥah (يَلْعَبُ menjadi أَنْ يَلْعَبَ).",
          "Muṡanna: nun dibuang (يَلْعَبَانِ menjadi أَنْ يَلْعَبَا).",
          "Jama' mużakkar: nun dibuang (يَلْعَبُوْنَ menjadi أَنْ يَلْعَبُوْا).",
          "Jama' muannaṡ: tidak ada perubahan (يَلْعَبْنَ tetap أَنْ يَلْعَبْنَ)."
        ],
        table: {
          caption: "Perubahan fi'il muḍāri' setelah أَنْ (untuk mużakkar; muannaṡ memakai awalan تـ)",
          headers: ["Jenis bilangan", "Sebelum huruf naṣab", "Setelah dimasuki أَنْ"],
          rows: [
            ["Mufrad", "يَلْعَبُ", "أَنْ يَلْعَبَ"],
            ["Muṡanna", "يَلْعَبَانِ", "أَنْ يَلْعَبَا"],
            ["Jama'", "يَلْعَبُوْنَ", "أَنْ يَلْعَبُوْا"],
            ["Mufrad (muannaṡ)", "تَلْعَبُ", "أَنْ تَلْعَبَ"],
            ["Muṡanna (muannaṡ)", "تَلْعَبَانِ", "أَنْ تَلْعَبَا"],
            ["Jama' (muannaṡ)", "يَلْعَبْنَ", "أَنْ يَلْعَبْنَ"]
          ]
        },
        examples: [
          { ar: "يُرِيْدُ فَقِيْهٌ أَنْ يَلْعَبَ كُرَةَ الْقَدَمِ.", id: "Faqih ingin bermain sepak bola." },
          { ar: "يُرِيْدُ فَقِيْهٌ وَعَلِيٌّ أَنْ يَلْعَبَا كُرَةَ الْقَدَمِ.", id: "Faqih dan Ali ingin bermain sepak bola." },
          { ar: "يُرِيْدُ فَقِيْهٌ وَعَلِيٌّ وَعُمَرُ أَنْ يَلْعَبُوْا كُرَةَ الْقَدَمِ.", id: "Faqih, Ali, dan Umar ingin bermain sepak bola." },
          { ar: "تُرِيْدُ زَيْنَبُ أَنْ تَلْعَبَ كُرَةَ الرِّيْشَةِ.", id: "Zainab ingin bermain bulu tangkis." },
          { ar: "تُرِيْدُ زَيْنَبُ وَفَاطِمَةُ أَنْ تَلْعَبَا كُرَةَ الرِّيْشَةِ.", id: "Zainab dan Fatimah ingin bermain bulu tangkis." },
          { ar: "تُرِيْدُ زَيْنَبُ وَفَاطِمَةُ وَخَدِيْجَةُ أَنْ يَلْعَبْنَ كُرَةَ الرِّيْشَةِ.", id: "Zainab, Fatimah, dan Khadijah ingin bermain bulu tangkis.", extra: true }
        ]
      },
      {
        heading: "2. لَنْ + fi'il muḍāri' (hlm. 40)",
        body: [
          "Pada kolom أ, fi'il muḍāri' belum dimasuki huruf naṣab sehingga i'rab-nya masih rafa'. Pada kolom ب, fi'il muḍāri' berubah karena sudah dimasuki huruf naṣab, yaitu لَنْ. Perubahan akhir fi'il muḍāri' sama seperti pada أَنْ."
        ],
        rules: [
          "لَنْ menafikan perbuatan pada masa yang akan datang (tidak akan).",
          "Mufrad: ḍammah menjadi fatḥah. Muṡanna dan jama' mużakkar: nun dibuang. Jama' muannaṡ: tidak berubah."
        ],
        table: {
          caption: "Perubahan fi'il muḍāri' setelah لَنْ",
          headers: ["Jenis bilangan", "Sebelum huruf naṣab", "Setelah dimasuki لَنْ"],
          rows: [
            ["Mufrad (mużakkar)", "يَلْعَبُ", "لَنْ يَلْعَبَ"],
            ["Muṡanna", "يَلْعَبَانِ", "لَنْ يَلْعَبَا"],
            ["Jama'", "يَلْعَبُوْنَ", "لَنْ يَلْعَبُوْا"],
            ["Mufrad (muannaṡ)", "تَلْعَبُ", "لَنْ تَلْعَبَ"],
            ["Muṡanna", "تَلْعَبَانِ", "لَنْ تَلْعَبَا"],
            ["Jama'", "يَلْعَبْنَ", "لَنْ يَلْعَبْنَ"]
          ]
        },
        examples: [
          { ar: "لَنْ يَلْعَبَ فَقِيْهٌ كُرَةَ الْقَدَمِ فِي الْفَصْلِ.", id: "Faqih tidak akan bermain sepak bola di kelas." },
          { ar: "لَنْ يَلْعَبَا كُرَةَ الْقَدَمِ فِي الْفَصْلِ.", id: "Mereka berdua tidak akan bermain sepak bola di kelas." },
          { ar: "لَنْ يَلْعَبُوْا كُرَةَ الْقَدَمِ فِي الْفَصْلِ.", id: "Mereka tidak akan bermain sepak bola di kelas." },
          { ar: "لَنْ تَلْعَبَ زَيْنَبُ كُرَةَ الرِّيْشَةِ فِي الْمَسْبَحِ.", id: "Zainab tidak akan bermain bulu tangkis di kolam renang." }
        ]
      },
      {
        heading: "3. لِـ + fi'il muḍāri' (hlm. 40–41)",
        body: [
          "Pada kolom أ, fi'il muḍāri' belum dimasuki huruf naṣab sehingga i'rab-nya masih rafa'. Pada kolom ب, fi'il muḍāri' berubah karena sudah dimasuki huruf naṣab, yaitu لِـ (lam yang berharakat kasrah dan bersambung dengan fi'il). Lam ini menyatakan tujuan atau maksud (untuk/agar)."
        ],
        rules: [
          "لِـ ditulis menyambung dengan fi'il muḍāri' (contoh: لِيُمَارِسَ).",
          "Perubahan akhir fi'il sama seperti pada أَنْ dan لَنْ: fatḥah untuk mufrad, nun dibuang untuk muṡanna dan jama' mużakkar, dan jama' muannaṡ tidak berubah."
        ],
        table: {
          caption: "Perubahan fi'il muḍāri' setelah لِـ",
          headers: ["Jenis bilangan", "Sebelum huruf naṣab", "Setelah dimasuki لِـ"],
          rows: [
            ["Mufrad (mużakkar)", "يُمَارِسُ", "لِيُمَارِسَ"],
            ["Muṡanna", "يُمَارِسَانِ", "لِيُمَارِسَا"],
            ["Jama'", "يُمَارِسُوْنَ", "لِيُمَارِسُوْا"],
            ["Mufrad (muannaṡ)", "تُمَارِسُ", "لِتُمَارِسَ"],
            ["Muṡanna", "تُمَارِسَانِ", "لِتُمَارِسَا"],
            ["Jama'", "يُمَارِسْنَ", "لِيُمَارِسْنَ"]
          ]
        },
        examples: [
          { ar: "يَذْهَبُ فَقِيْهٌ إِلَى الْمَسْبَحِ لِيُمَارِسَ السِّبَاحَةَ.", id: "Faqih pergi ke kolam renang untuk berlatih berenang." },
          { ar: "يَذْهَبُ فَقِيْهٌ وَعَلِيٌّ إِلَى الْمَسْبَحِ لِيُمَارِسَا السِّبَاحَةَ.", id: "Faqih dan Ali pergi ke kolam renang untuk berlatih berenang." },
          { ar: "يَذْهَبُ فَقِيْهٌ وَعَلِيٌّ وَعُمَرُ إِلَى الْمَسْبَحِ لِيُمَارِسُوْا السِّبَاحَةَ.", id: "Faqih, Ali, dan Umar pergi ke kolam renang untuk berlatih berenang." },
          { ar: "تَذْهَبُ زَيْنَبُ إِلَى الْمَسْبَحِ لِتُمَارِسَ السِّبَاحَةَ.", id: "Zainab pergi ke kolam renang untuk berlatih berenang." },
          { ar: "تَذْهَبُ زَيْنَبُ وَفَاطِمَةُ إِلَى الْمَسْبَحِ لِتُمَارِسَا السِّبَاحَةَ.", id: "Zainab dan Fatimah pergi ke kolam renang untuk berlatih berenang." },
          { ar: "تَذْهَبُ زَيْنَبُ وَفَاطِمَةُ وَخَدِيْجَةُ إِلَى الْمَسْبَحِ لِيُمَارِسْنَ السِّبَاحَةَ.", id: "Zainab, Fatimah, dan Khadijah pergi ke kolam renang untuk berlatih berenang." }
        ]
      },
      {
        heading: "4. Perubahan berdasarkan ḍamir (hlm. 41–43)",
        body: [
          "Untuk lebih memahami perubahan bentuk fi'il muḍāri' yang dimasuki huruf naṣab (أَنْ – لَنْ – لِـ), perhatikan tabel berikut yang dilengkapi dengan isim ḍamir. Aturan perubahannya dapat dibagi ke dalam 3 poin."
        ],
        rules: [
          "Baris berwarna kuning: jika didahului oleh أَنْ – لَنْ – لِـ, i'rabnya berubah dari asalnya rafa' dengan ḍammah menjadi naṣab dengan fatḥah.",
          "Baris berwarna biru: jika didahului oleh أَنْ – لَنْ – لِـ, i'rabnya berubah dari asalnya memakai nun menjadi membuang nun (ḥażfun nūn).",
          "Baris berwarna hitam: jika didahului oleh أَنْ – لَنْ – لِـ, tidak ada perubahan."
        ],
        table: {
          caption: "Fi'il muḍāri' يَلْعَبُ menurut ḍamir (bentuk أَنْ / لَنْ / لِـ)",
          headers: ["Ḍamir", "Marfū'", "أَنْ", "لَنْ", "لِـ"],
          rows: [
            ["هُوَ", "يَلْعَبُ", "أَنْ يَلْعَبَ", "لَنْ يَلْعَبَ", "لِيَلْعَبَ"],
            ["هُمَا (m)", "يَلْعَبَانِ", "أَنْ يَلْعَبَا", "لَنْ يَلْعَبَا", "لِيَلْعَبَا"],
            ["هُمْ", "يَلْعَبُوْنَ", "أَنْ يَلْعَبُوْا", "لَنْ يَلْعَبُوْا", "لِيَلْعَبُوْا"],
            ["هِيَ", "تَلْعَبُ", "أَنْ تَلْعَبَ", "لَنْ تَلْعَبَ", "لِتَلْعَبَ"],
            ["هُمَا (f)", "تَلْعَبَانِ", "أَنْ تَلْعَبَا", "لَنْ تَلْعَبَا", "لِتَلْعَبَا"],
            ["هُنَّ", "يَلْعَبْنَ", "أَنْ يَلْعَبْنَ", "لَنْ يَلْعَبْنَ", "لِيَلْعَبْنَ"],
            ["أَنْتَ", "تَلْعَبُ", "أَنْ تَلْعَبَ", "لَنْ تَلْعَبَ", "لِتَلْعَبَ"],
            ["أَنْتُمَا", "تَلْعَبَانِ", "أَنْ تَلْعَبَا", "لَنْ تَلْعَبَا", "لِتَلْعَبَا"],
            ["أَنْتُمْ", "تَلْعَبُوْنَ", "أَنْ تَلْعَبُوْا", "لَنْ تَلْعَبُوْا", "لِتَلْعَبُوْا"],
            ["أَنْتِ", "تَلْعَبِيْنَ", "أَنْ تَلْعَبِيْ", "لَنْ تَلْعَبِيْ", "لِتَلْعَبِيْ"],
            ["أَنْتُنَّ", "تَلْعَبْنَ", "أَنْ تَلْعَبْنَ", "لَنْ تَلْعَبْنَ", "لِتَلْعَبْنَ"],
            ["أَنَا", "أَلْعَبُ", "أَنْ أَلْعَبَ", "لَنْ أَلْعَبَ", "لِأَلْعَبَ"],
            ["نَحْنُ", "نَلْعَبُ", "أَنْ نَلْعَبَ", "لَنْ نَلْعَبَ", "لِنَلْعَبَ"]
          ]
        },
        examples: [
          { ar: "أُرِيْدُ أَنْ أَلْعَبَ كُرَةَ السَّلَّةِ.", id: "Aku ingin bermain bola basket.", extra: true },
          { ar: "لَنْ نَلْعَبَ فِي الْفَصْلِ.", id: "Kami tidak akan bermain di kelas.", extra: true },
          { ar: "تَذْهَبِيْنَ إِلَى الْمَسْبَحِ لِتُمَارِسِي السِّبَاحَةَ.", id: "Kamu (perempuan) pergi ke kolam renang untuk berlatih berenang.", extra: true }
        ],
        tip: "Urutan baris pada tabel di atas disusun ulang dari teks buku yang rusak; bentuk-bentuknya mengikuti kaidah baku."
      },
      {
        heading: "Pengayaan: cara menentukan perubahan",
        extra: true,
        body: ["Langkah mudah: (1) lihat bentuk akhir fi'il; (2) jika berakhir ḍammah, ganti dengan fatḥah; (3) jika berakhir ـُوْنَ / ـَانِ / ـِيْنَ, buang nun-nya; (4) jika berakhir ـْنَ (nun niswah), biarkan."],
        rules: [],
        table: null,
        examples: []
      }
    ],
    memory: "Tiga poin dari buku: (1) rafa' ḍammah menjadi naṣab fatḥah; (2) nun dibuang (ḥażfun nūn) pada muṡanna dan jama' mużakkar; (3) jama' muannaṡ tidak berubah."
  },
  qiraah: [
    {
      title: "الرِّيَاضَةُ عِبَادَةٌ: حِفْظُ الصِّحَّةِ وَشُكْرُ نِعْمَةِ اللَّهِ",
      genre: "Teks Deskripsi (hlm. 45)",
      paragraphs: [
        {
          ar: "هٰذِهِ فَاطِمَةُ. هِيَ تِلْمِيْذَةٌ فِي الصَّفِّ الثَّامِنِ. تُحِبُّ فَاطِمَةُ الرِّيَاضَةَ، وَتُفَضِّلُ السِّبَاحَةَ لِأَنَّهَا تَجْعَلُ الْجِسْمَ نَشِيْطًا وَتُحَسِّنُ الصِّحَّةَ. تُرِيْدُ أَنْ تَتَعَلَّمَ السِّبَاحَةَ بِشَكْلٍ أَفْضَلَ، لِذٰلِكَ تَذْهَبُ إِلَى الْمَسْبَحِ لِتَتَدَرَّبَ.",
          id: "Ini Fatimah. Ia siswi kelas delapan. Fatimah menyukai olahraga dan lebih memilih renang karena membuat tubuh aktif dan meningkatkan kesehatan. Ia ingin belajar berenang dengan lebih baik, karena itu ia pergi ke kolam renang untuk berlatih."
        },
        {
          ar: "هٰذِهِ زَيْنَبُ، صَدِيْقَةُ فَاطِمَةَ. تُحِبُّ زَيْنَبُ كُرَةَ السَّلَّةِ، وَتُرِيْدُ أَنْ تُصْبِحَ لَاعِبَةً مَاهِرَةً. لِذٰلِكَ تَذْهَبُ إِلَى الْمَلْعَبِ لِتَتَدَرَّبَ مَعَ الْفَرِيْقِ.",
          id: "Ini Zainab, teman Fatimah. Zainab menyukai bola basket dan ingin menjadi pemain yang mahir. Karena itu ia pergi ke lapangan untuk berlatih bersama tim."
        },
        {
          ar: "وَهٰذِهِ سَعِيْدَةُ. تُحِبُّ سَعِيْدَةُ كُرَةَ الرِّيْشَةِ، وَتُرِيْدُ أَنْ تُشَارِكَ فِي الْمُبَارَاةِ بَيْنَ الْمَدَارِسِ. لَنْ تَتَوَقَّفَ سَعِيْدَةُ عَنِ التَّدْرِيْبِ، لِأَنَّهَا تُرِيْدُ أَنْ تُتْقِنَ الْمَهَارَاتِ.",
          id: "Dan ini Sa'idah. Sa'idah menyukai bulu tangkis dan ingin ikut serta dalam pertandingan antarmadrasah. Sa'idah tidak akan berhenti berlatih karena ingin menguasai keterampilan."
        }
      ],
      questions: [
        { q: "Siapa yang menyukai renang?", a: "Fatimah." },
        { q: "Siapa yang menyukai bola basket?", a: "Zainab." },
        { q: "Siapa yang menyukai bulu tangkis?", a: "Sa'idah." },
        { q: "Mengapa Fatimah pergi ke kolam renang?", a: "Untuk berlatih agar dapat berenang dengan lebih baik." },
        { q: "Apa yang ingin diikuti Sa'idah?", a: "Pertandingan antarmadrasah." }
      ]
    },
    {
      title: "النَّصُّ الْوَصْفِيُّ",
      genre: "Teks Deskripsi: contoh struktur (hlm. 46)",
      paragraphs: [
        {
          ar: "هٰذِهِ فَاطِمَةُ. هِيَ تِلْمِيْذَةٌ مِنَ الصَّفِّ الثَّامِنِ مِنَ الْمَدْرَسَةِ الْمُتَوَسِّطَةِ الْإِسْلَامِيَّةِ.",
          id: "Deskripsi umum: perkenalan tokoh. Ini Fatimah. Ia siswi kelas delapan madrasah tsanawiyah Islam."
        },
        {
          ar: "تُحِبُّ فَاطِمَةُ الرِّيَاضَةَ، وَتُفَضِّلُ السِّبَاحَةَ. تُرِيْدُ أَنْ تَتَعَلَّمَ السِّبَاحَةَ بِشَكْلٍ أَفْضَلَ.",
          id: "Deskripsi khusus: gambaran rinci. Fatimah menyukai olahraga dan lebih memilih renang. Ia ingin belajar berenang dengan lebih baik."
        }
      ],
      questions: [
        { q: "Apa itu teks deskripsi?", a: "Teks yang memberikan informasi tentang sesuatu atau seseorang, menggambarkan benda atau orang dengan sifat yang melekat padanya." },
        { q: "Apa struktur teks deskripsi?", a: "Deskripsi umum (definisi/identifikasi/klasifikasi) dan deskripsi khusus (gambaran bagian-bagian di dalam teks)." }
      ]
    }
  ],
  produksi: {
    title: "Menulis Teks Deskripsi tentang Olahraga",
    instructions: [
      "Tulislah teks deskripsi dalam bahasa Arab tentang olahraga yang disukai seseorang.",
      "Sebutkan nama tokoh dan identitas singkatnya; sebutkan beberapa olahraga yang sering dilakukan; jelaskan olahraga yang paling disukai dan alasan memilihnya.",
      "Gunakan struktur أَنْ – لَنْ – لِـ + الْفِعْلُ الْمُضَارِعُ untuk menjelaskan niat atau keinginan berolahraga.",
      "Gunakan الْجُمْلَةُ الْفِعْلِيَّةُ (kalimat yang diawali fi'il) untuk menceritakan kebiasaan berolahraga.",
      "Teks minimal 3 kalimat. Tulis dengan rapi dan jelas."
    ],
    format: [
      { label: "Menyebutkan nama temanmu", template: "هٰذَا / هٰذِهِ (nama temanmu). هُوَ / هِيَ (siswa/siswi) فِي (nama madrasah temanmu)." },
      { label: "Menyebutkan olahraga yang dilakukan", template: "(nama temanmu) يُمَارِسُ / تُمَارِسُ (olahraga yang dilakukan) فِي (tempat)." },
      { label: "Menjelaskan olahraga favorit dan alasan", template: "رِيَاضَتُهُ / رِيَاضَتُهَا الْمُفَضَّلَةُ (olahraga favorit) لِأَنَّ (alasan)." },
      { label: "Pola kalimat", template: "أَنْ / لَنْ / لِـ + الْفِعْلُ الْمُضَارِعُ" }
    ],
    sample: null
  },
  latihan: [
    {
      title: "Asesmen Formatif: Huruf Naṣab (diadaptasi dari hlm. 43)",
      instruction: "Pilih jawaban yang tepat untuk melengkapi kalimat.",
      source: "buku",
      items: [
        { q: "تُرِيْدُ فَاطِمَةُ (....) تَلْعَبَ كُرَةَ الرِّيْشَةِ.", choices: ["لَنْ", "أَنْ", "فِي", "مِنْ"], a: 1, why: "Setelah fi'il yang bermakna ingin (تُرِيْدُ) dipakai أَنْ, dan fi'il sesudahnya manṣūb (تَلْعَبَ)." },
        { q: "يَذْهَبُ فَقِيْهٌ إِلَى الْمَسْبَحِ (....) يُمَارِسَ السِّبَاحَةَ. Huruf yang tepat adalah ...", choices: ["لِـ", "هَلْ", "قَدْ", "مِنْ"], a: 0, why: "Tujuan pergi ke kolam renang dinyatakan dengan لِـ sehingga menjadi لِيُمَارِسَ." },
        { q: "Faqih tidak akan bermain sepak bola di kelas: (....) يَلْعَبَ فَقِيْهٌ كُرَةَ الْقَدَمِ فِي الْفَصْلِ.", choices: ["أَنْ", "لِـ", "لَمْ", "لَنْ"], a: 3, why: "لَنْ menyatakan 'tidak akan' dan memanṣubkan fi'il muḍāri'." },
        { q: "تُرِيْدُ زَيْنَبُ وَفَاطِمَةُ أَنْ (....) كُرَةَ الرِّيْشَةِ.", choices: ["تَلْعَبَا", "تَلْعَبَانِ", "تَلْعَبُ", "يَلْعَبُوْنَ"], a: 0, why: "Untuk muṡanna muannaṡ, setelah أَنْ nun dibuang sehingga menjadi تَلْعَبَا." },
        { q: "يُرِيْدُ فَقِيْهٌ وَعَلِيٌّ وَعُمَرُ أَنْ (....) كُرَةَ الْقَدَمِ.", choices: ["يَلْعَبُوْنَ", "يَلْعَبُوْا", "يَلْعَبَا", "يَلْعَبَ"], a: 1, why: "Jama' mużakkar setelah أَنْ membuang nun menjadi يَلْعَبُوْا." },
        { q: "Kalimat yang benar adalah ...", choices: ["لَنْ يَلْعَبُ فَقِيْهٌ", "لَنْ يَلْعَبَ فَقِيْهٌ", "لَنْ يَلْعَبَانِ فَقِيْهٌ", "لَنْ يَلْعَبْ فَقِيْهٌ"], a: 1, why: "Setelah لَنْ, fi'il mufrad berakhir fatḥah: يَلْعَبَ." }
      ]
    },
    {
      title: "Asesmen Formatif: Memahami Bacaan (hlm. 47)",
      instruction: "Jawablah pertanyaan sesuai teks bacaan tentang Fatimah, Zainab, dan Sa'idah.",
      source: "buku",
      items: [
        { q: "مَنْ تُحِبُّ كُرَةَ الرِّيْشَةِ؟", choices: ["فَاطِمَةُ", "زَيْنَبُ", "سَعِيْدَةُ", "خَدِيْجَةُ"], a: 2, why: "Sa'idah menyukai bulu tangkis." },
        { q: "مَنْ تُحِبُّ السِّبَاحَةَ؟", choices: ["زَيْنَبُ", "فَاطِمَةُ", "سَعِيْدَةُ", "عَائِشَةُ"], a: 1, why: "Fatimah menyukai dan lebih memilih renang." },
        { q: "مَنْ تُحِبُّ كُرَةَ السَّلَّةِ؟", choices: ["زَيْنَبُ", "فَاطِمَةُ", "سَعِيْدَةُ", "مَرْيَمُ"], a: 0, why: "Zainab menyukai bola basket." },
        { q: "لِمَاذَا تَذْهَبُ فَاطِمَةُ إِلَى الْمَسْبَحِ؟", choices: ["لِتَتَدَرَّبَ", "لِتَنَامَ", "لِتَأْكُلَ", "لِتَقْرَأَ"], a: 0, why: "Fatimah ingin belajar berenang lebih baik sehingga pergi untuk berlatih." }
      ]
    },
    {
      title: "Kosakata Olahraga",
      instruction: "Pilih arti atau kata Arab yang tepat.",
      source: "pengayaan",
      items: [
        { q: "Apa arti الْجُمْبَازُ?", choices: ["Senam", "Panahan", "Berkuda", "Berlari"], a: 0, why: "الْجُمْبَازُ berarti senam." },
        { q: "Kata Arab untuk 'panahan' adalah ...", choices: ["السِّبَاحَةُ", "الرِّمَايَةُ", "الْجَرْيُ", "الْجُمْبَازُ"], a: 1, why: "Panahan adalah الرِّمَايَةُ." },
        { q: "Apa arti كُرَةُ الطَّاوِلَةِ?", choices: ["Bola voli", "Bulu tangkis", "Tenis meja", "Sepak bola"], a: 2, why: "كُرَةُ الطَّاوِلَةِ berarti tenis meja." },
        { q: "Apa arti رُكُوْبُ الْخَيْلِ?", choices: ["Bersepeda", "Berkuda", "Berenang", "Berlari"], a: 1, why: "رُكُوْبُ الْخَيْلِ berarti berkuda." },
        { q: "Kata Arab untuk 'bola voli' adalah ...", choices: ["الْكُرَةُ الطَّائِرَةُ", "كُرَةُ السَّلَّةِ", "كُرَةُ الرِّيْشَةِ", "كُرَةُ الْقَدَمِ"], a: 0, why: "Bola voli adalah الْكُرَةُ الطَّائِرَةُ." },
        { q: "Apa arti مُدَرِّبٌ?", choices: ["Pemain", "Wasit", "Penonton", "Pelatih"], a: 3, why: "مُدَرِّبٌ berarti pelatih." }
      ]
    },
    {
      title: "Bentuk Fi'il Manṣūb",
      instruction: "Pilih bentuk fi'il muḍāri' yang benar setelah huruf naṣab.",
      source: "pengayaan",
      items: [
        { q: "Bentuk benar setelah أَنْ untuk dua laki-laki (dari يَلْعَبَانِ):", choices: ["أَنْ يَلْعَبَانِ", "أَنْ يَلْعَبَا", "أَنْ يَلْعَبُ", "أَنْ يَلْعَبْنَا"], a: 1, why: "Muṡanna: nun dibuang menjadi يَلْعَبَا." },
        { q: "Bentuk benar setelah لَنْ (dari تَلْعَبُوْنَ):", choices: ["لَنْ تَلْعَبُوْنَ", "لَنْ تَلْعَبُوْا", "لَنْ تَلْعَبَ", "لَنْ تَلْعَبَا"], a: 1, why: "Jama' mużakkar: nun dibuang menjadi تَلْعَبُوْا." },
        { q: "Bentuk benar setelah لِـ untuk mutakallim wahdah (dari أَلْعَبُ):", choices: ["لِأَلْعَبُ", "لِأَلْعَبْ", "لِأَلْعَبَ", "لِأَلْعَبَا"], a: 2, why: "Ḍammah menjadi fatḥah: لِأَلْعَبَ." },
        { q: "Bentuk jama' muannaṡ setelah أَنْ adalah ...", choices: ["أَنْ يَلْعَبْنَ", "أَنْ يَلْعَبَنَ", "أَنْ يَلْعَبُوْا", "أَنْ تَلْعَبَا"], a: 0, why: "Jama' muannaṡ tidak berubah: يَلْعَبْنَ." },
        { q: "Bentuk benar setelah أَنْ untuk مُخَاطَبَةٌ (dari تَلْعَبِيْنَ):", choices: ["أَنْ تَلْعَبِيْنَ", "أَنْ تَلْعَبَ", "أَنْ تَلْعَبِيْ", "أَنْ تَلْعَبُوْا"], a: 2, why: "Nun dibuang: تَلْعَبِيْ." },
        { q: "Perubahan akhir fi'il muḍāri' mufrad setelah huruf naṣab adalah ...", choices: ["Ḍammah menjadi fatḥah", "Fatḥah menjadi ḍammah", "Nun dibuang", "Tidak berubah"], a: 0, why: "Marfū' dengan ḍammah menjadi manṣūb dengan fatḥah." }
      ]
    },
    {
      title: "Isi Dialog",
      instruction: "Jawablah sesuai dialog pertama (Rafiq dan Jamil).",
      source: "pengayaan",
      items: [
        { q: "Apa cita-cita Rafiq?", choices: ["Pemain bola basket", "Pelatih panahan", "Perenang", "Guru"], a: 1, why: "Rafiq berkata أُرِيْدُ أَنْ أَكُوْنَ مُدَرِّبًا فِي الرِّمَايَةِ." },
        { q: "Apa arti لَنْ يَكُوْنَ الْفَرِيْقُ قَوِيًّا إِلَّا بِتَعَاوُنٍ?", choices: ["Tim tidak akan kuat kecuali dengan kerja sama", "Tim selalu menang", "Tim ingin kuat", "Tim sudah kuat"], a: 0, why: "لَنْ berarti tidak akan; إِلَّا berarti kecuali." },
        { q: "Mengapa Rafiq menyukai panahan?", choices: ["Menguatkan kaki", "Murah", "Mengajarkan kesabaran dan konsentrasi", "Dapat ditonton"], a: 2, why: "Rafiq: تُعَلِّمُنِي الصَّبْرَ وَالتَّرْكِيْزَ." },
        { q: "Apa arti أُرِيْدُ أَنْ أَكُوْنَ مُدَرِّبًا?", choices: ["Aku akan menjadi pelatih", "Aku sudah menjadi pelatih", "Aku tidak ingin menjadi pelatih", "Aku ingin menjadi pelatih"], a: 3, why: "أُرِيْدُ أَنْ berarti aku ingin ..." }
      ]
    }
  ],
  istima: [
    { q: "Apa olahraga favorit Jamil?", choices: ["Berenang", "Bola basket", "Panahan", "Sepak bola"], a: 1, why: "Jamil menyebut bola basket sebagai olahraga favoritnya." },
    { q: "Apa olahraga favorit Rafiq?", choices: ["Panahan", "Bola voli", "Bulu tangkis", "Senam"], a: 0, why: "Rafiq mengatakan olahraga favoritnya adalah الرِّمَايَةُ (panahan)." },
    { q: "Jamil ingin menjadi apa pada masa depan?", choices: ["Pelatih panahan", "Pemain bola basket terkenal", "Dokter", "Guru olahraga"], a: 1, why: "Jamil mengatakan ingin menjadi pemain bola basket terkenal." },
    { q: "Apa cita-cita Rafiq?", choices: ["Pemain bola basket", "Perenang", "Pelatih panahan", "Dokter"], a: 2, why: "Rafiq ingin menjadi pelatih panahan." },
    { q: "Menurut Jamil, kapan sebuah tim akan kuat?", choices: ["Jika menang terus", "Dengan kerja sama para pemain", "Jika pelatihnya terkenal", "Jika latihan sendirian"], a: 1, why: "Jamil berkata tim tidak akan kuat kecuali dengan kerja sama." },
    { q: "Bagaimana kabar Jamil?", choices: ["Sakit", "Lelah", "Baik, alhamdulillah", "Sibuk"], a: 2, why: "Jamil menjawab أَنَا بِخَيْرٍ وَالْحَمْدُ لِلَّهِ." }
  ],
  refleksi: {
    statements: [
      "Saya memahami bahwa olahraga bukan sekadar aktivitas fisik, tetapi juga sarana untuk menjaga kesehatan, meningkatkan disiplin, dan membangun karakter.",
      "Saya ingin lebih tahu tentang bagaimana menjadikan olahraga sebagai bagian dari gaya hidup sehat yang bermanfaat bagi diri sendiri dan orang lain.",
      "Saya mendapatkan banyak manfaat, di antaranya mampu mengenali berbagai jenis olahraga dalam bahasa Arab, memahami manfaat hidup aktif, serta menyusun kalimat sederhana tentang kegiatan olahraga.",
      "Saya akan berusaha menjadikan olahraga sebagai kebiasaan baik untuk menjaga tubuh agar tetap kuat, semangat beribadah, dan menjadikannya wujud Cinta Diri dan Sesama Manusia."
    ],
    prompts: [
      "Olahraga apa yang paling kamu sukai dan mengapa?",
      "Apa manfaat olahraga bagi tubuh dan kebersamaan?",
      "Dapatkah kamu membuat kalimat menggunakan لَنْ atau لِـ?",
      "Bagaimana cara menjaga sportivitas saat berolahraga?"
    ]
  },
  sourceNotes: [
    "Seluruh teks Arab di PDF rusak; dialog 2-5 (hlm. 29-32) direkonstruksi dari pecahan teks dan baseline, keyakinan sedang hingga rendah. Dialog 1 mengikuti baseline.",
    "Teks bacaan hlm. 45: paragraf Fatimah dari baseline; paragraf Zainab dan Sa'idah direkonstruksi dari pecahan teks dan butir soal, keyakinan sedang-rendah.",
    "Teks contoh hlm. 46 dan contoh teks hlm. 52 tidak terbaca utuh; contoh hlm. 52 tidak dimuat. Teks Sumatif hlm. 52 (Maryam) tidak dimuat.",
    "Tabel gambar/soal bergambar hlm. 33-37 (Asesmen Formatif dengan gambar) tidak ada di teks; dibuat set pengayaan pengganti.",
    "Soal Asesmen Formatif hlm. 43-44 dan 47-48 hanya terbaca sebagian; set 'buku' hanya memuat butir yang bisa dipastikan dari kaidah dan contoh buku.",
    "Sub-bagian TP dan IKTP bab tidak terbaca; diambil dari paragraf 'Pada bab ini, kamu akan...' (hlm. 27). Contoh teks produksi hlm. 52 tidak terbaca.",
    "Urutan baris tabel ḍamir hlm. 42 disusun ulang dari teks yang rusak."
  ]
};
