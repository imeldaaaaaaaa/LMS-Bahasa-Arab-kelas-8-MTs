export const BOOK_INFO = {
  title: "Buku Siswa Bahasa Arab MTs Kelas VIII",
  publisher: "Kementerian Agama Republik Indonesia",
  year: "2025",
  note: "Konten inti dan contoh pada aplikasi ini diringkas atau dikutip dari empat unit buku. Nomor halaman yang dicantumkan mengacu pada nomor halaman tercetak di buku."
};

export const UNITS = [
  {
    id: "hobi", number: 1, title: "Hobi", arabic: "الْهِوَايَة", icon: "🎨", color: "mint", pages: "1–25",
    intro: "Hobi bukan sekadar aktivitas mengisi waktu luang. Hobi dapat mengembangkan potensi, pengetahuan, keterampilan, menjaga kesehatan, dan menumbuhkan kepedulian kepada orang lain. Aktivitas yang bermanfaat dapat bernilai ibadah jika dilakukan dengan niat yang baik.",
    value: "Cinta Diri dan Sesama Manusia",
    objectives: ["Mengenali berbagai jenis hobi dalam bahasa Arab.", "Memahami dialog dan kosakata tentang hobi.", "Menggunakan pola jumlah fi'liyyah dalam kalimat sederhana.", "Mendeskripsikan hobi secara lisan atau tertulis."],
    dialogueTitle: "الحوار عن الهواية",
    dialogue: [
      {speaker:"عمر", meaning:"Assalamu'alaikum, Ahmad." , arabic:"السَّلَامُ عَلَيْكُمْ يَا أَحْمَدُ."},
      {speaker:"أحمد", meaning:"Wa'alaikumussalam, Umar. Apa kabarmu?", arabic:"وَعَلَيْكُمُ السَّلَامُ يَا عُمَرُ. كَيْفَ حَالُكَ؟"},
      {speaker:"عمر", meaning:"Aku baik, alhamdulillah. Apa hobi favoritmu?", arabic:"أَنَا بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ. مَا هِوَايَتُكَ الْمُفَضَّلَةُ؟"},
      {speaker:"أحمد", meaning:"Hobi favoritku adalah membaca.", arabic:"هِوَايَتِي الْمُفَضَّلَةُ هِيَ الْقِرَاءَةُ."},
      {speaker:"عمر", meaning:"Mengapa kamu suka membaca?", arabic:"لِمَاذَا تُحِبُّ الْقِرَاءَةَ؟"},
      {speaker:"أحمد", meaning:"Karena membaca menambah pengetahuan dan memperluas wawasanku. Bagaimana dengan hobimu, Umar?", arabic:"لِأَنَّهَا تَزِيدُنِي مَعْرِفَةً وَتُوَسِّعُ أُفُقِي. وَمَا هِوَايَتُكَ الْمُفَضَّلَةُ يَا عُمَرُ؟"},
      {speaker:"عمر", meaning:"Aku suka menggambar.", arabic:"أَنَا أُحِبُّ الرَّسْمَ."},
      {speaker:"أحمد", meaning:"Apakah kamu menggambar setiap hari?", arabic:"هَلْ تَرْسُمُ كُلَّ يَوْمٍ؟"},
      {speaker:"عمر", meaning:"Tidak, aku menggambar pada hari Sabtu dan Ahad. Terima kasih, Ahmad.", arabic:"لَا، أَرْسُمُ فِي يَوْمِ السَّبْتِ وَالْأَحَدِ. شُكْرًا يَا أَحْمَدُ."},
      {speaker:"أحمد", meaning:"Sama-sama, Umar.", arabic:"عَفْوًا يَا عُمَرُ."}
    ],
    vocabulary: [
      ["الْقِرَاءَةُ","membaca"],["الْكِتَابَةُ","menulis"],["الرَّسْمُ","menggambar"],["التَّصْوِيرُ","fotografi"],["الطَّبْخُ","memasak"],
      ["الصِّحَافَةُ","jurnalistik"],["الرِّيَاضَةُ","olahraga"],["النُّزْهَةُ","rekreasi/jalan-jalan"],["رُكُوبُ الدَّرَّاجَةِ","bersepeda"],["الزِّرَاعَةُ","bercocok tanam"]
    ],
    grammar: {
      title:"الْجُمْلَةُ الْفِعْلِيَّةُ — Jumlah Fi'liyyah",
      description:"Jumlah fi'liyyah adalah kalimat yang diawali oleh fi'il (kata kerja). Buku menjelaskan tiga kaidah utama untuk mengenali susunannya.",
      rules:["Fi'il tetap berbentuk mufrad meskipun fa'il berbentuk mufrad, mutsanna, atau jamak.","Fa'il berada dalam keadaan rafa'. Tanda rafa' dapat berbeda sesuai bentuk katanya.","Fi'il dan fa'il harus sama jenis: mudzakkar atau muannats."],
      examples:[
        {ar:"يَكْتُبُ فَقِيْهٌ الرِّسَالَةَ",id:"Faqih sedang menulis surat."},
        {ar:"يَرْكَبُ أَبِي الدَّرَّاجَةَ",id:"Ayahku mengendarai sepeda."},
        {ar:"تَرْكَبُ زَكِيَّةُ الدَّرَّاجَةَ",id:"Zakiyah mengendarai sepeda."}
      ],
      memory:"Rumus pengingat dari buku: “FIRA dan FARA itu MANIS” — FI'il harus mufRAd, FA'il harus RAfa', dan fi'il-fa'il harus saMA jeNIS."
    },
    reading: {
      title:"هِوَايَةُ فَقِيْهٍ وَأَصْدِقَائِهِ",
      arabic:"هٰذَا مُحَمَّدٌ فَقِيْهٌ. هُوَ تِلْمِيْذٌ فِي الصَّفِّ الثَّامِنِ مِنَ الْمَدْرَسَةِ الْمُتَوَسِّطَةِ الْإِسْلَامِيَّةِ. هِوَايَةُ فَقِيْهٍ التَّصْوِيْرُ وَالرَّسْمُ وَالْكِتَابَةُ، وَلٰكِنَّ هِوَايَتَهُ الْمُفَضَّلَةَ هِيَ الْكِتَابَةُ؛ لِأَنَّ الْكِتَابَةَ تُسَاعِدُهُ عَلَى التَّعْبِيْرِ عَنْ أَفْكَارِهِ بِوُضُوْحٍ.",
      summary:"Teks pada halaman 18–19 memperkenalkan Faqih dan teman-temannya. Faqih menyukai fotografi, menggambar, dan menulis; hobi favoritnya adalah menulis karena membantunya menyampaikan gagasan dengan jelas.",
      question:"Apa hobi favorit Faqih dan mengapa?",
      answer:"Hobi favorit Faqih adalah menulis, karena menulis membantunya mengungkapkan gagasan dengan jelas."
    },
    reflection:["Apa kosakata hobi yang paling mudah kamu ingat?","Apa manfaat hobi positif bagi dirimu dan orang lain?","Kalimat bahasa Arab apa yang sudah dapat kamu susun?","Bagaimana kamu akan mengembangkan hobimu dengan niat yang baik?"],
    quiz:[
      {q:"مَا هِوَايَةُ أَحْمَدَ الْمُفَضَّلَةُ؟",choices:["الرَّسْمُ","الْقِرَاءَةُ","الطَّبْخُ","الزِّرَاعَةُ"],a:1,why:"Dalam dialog, Ahmad menyebutkan bahwa hobi favoritnya adalah الْقِرَاءَةُ (membaca)."},
      {q:"Apa arti الْكِتَابَةُ?",choices:["Menggambar","Memasak","Menulis","Bersepeda"],a:2,why:"الْكِتَابَةُ berarti menulis."},
      {q:"Apa nama pola kalimat yang dibahas pada Unit 1?",choices:["Fi'il Madhi","Jumlah Fi'liyyah","Huruf Naṣab","Maṣdar Ṣarīḥ"],a:1,why:"Unit 1 membahas الْجُمْلَةُ الْفِعْلِيَّةُ atau jumlah fi'liyyah."},
      {q:"Mengapa Ahmad menyukai membaca?",choices:["Karena menambah pengetahuan","Karena membuat cepat tidur","Karena bisa berenang","Karena mudah dimasak"],a:0,why:"Ahmad menjelaskan bahwa membaca menambah pengetahuan dan memperluas wawasan."},
      {q:"Apa arti رُكُوبُ الدَّرَّاجَةِ?",choices:["Jurnalistik","Bercocok tanam","Bersepeda","Rekreasi"],a:2,why:"رُكُوبُ الدَّرَّاجَةِ berarti mengendarai sepeda atau bersepeda."}
    ]
  },
  {
    id:"olahraga", number:2, title:"Olahraga", arabic:"الرِّيَاضَة", icon:"⚽", color:"sky", pages:"26–52",
    intro:"Olahraga membantu menjaga kesehatan dan kebugaran tubuh. Melalui olahraga, peserta didik belajar disiplin, tekun, percaya diri, serta membangun kebersamaan dan persaudaraan.",
    value:"Cinta Ilmu serta Cinta Diri dan Sesama Manusia",
    objectives:["Mengenali berbagai jenis olahraga dalam bahasa Arab.","Memahami dialog dan teks tentang olahraga.","Menggunakan huruf naṣab أنْ، لنْ، dan لِـ bersama fi'il muḍāri'.","Menyampaikan olahraga favorit beserta alasannya."],
    dialogueTitle:"الحوار عن الرياضة",
    dialogue:[
      {speaker:"رفيق",meaning:"Assalamu'alaikum, Jamil. Apa kabarmu?",arabic:"السَّلَامُ عَلَيْكُمْ يَا جَمِيْلُ. كَيْفَ حَالُكَ؟"},
      {speaker:"جميل",meaning:"Wa'alaikumussalam, Rafiq. Aku baik, alhamdulillah. Bagaimana denganmu?",arabic:"وَعَلَيْكُمُ السَّلَامُ يَا رَفِيْقُ. أَنَا بِخَيْرٍ وَالْحَمْدُ لِلَّهِ. وَأَنْتَ؟"},
      {speaker:"رفيق",meaning:"Alhamdulillah, aku juga baik. Apa olahraga favoritmu?",arabic:"الْحَمْدُ لِلَّهِ أَنَا بِخَيْرٍ أَيْضًا. مَا رِيَاضَتُكَ الْمُفَضَّلَةُ؟"},
      {speaker:"جميل",meaning:"Olahraga favoritku bola basket karena mengajarkanku kerja sama dan saling memahami.",arabic:"رِيَاضَتِي الْمُفَضَّلَةُ كُرَةُ السَّلَّةِ، لِأَنَّهَا تُعَلِّمُنِي التَّعَاوُنَ وَالتَّفَاهُمَ."},
      {speaker:"رفيق",meaning:"Olahraga favoritku panahan karena mengajarkanku kesabaran dan konsentrasi.",arabic:"رِيَاضَتِي الْمُفَضَّلَةُ الرِّمَايَةُ، لِأَنَّهَا تُعَلِّمُنِي الصَّبْرَ وَالتَّرْكِيْزَ."},
      {speaker:"جميل",meaning:"Aku ingin menjadi pemain bola basket terkenal pada masa depan.",arabic:"أُرِيْدُ أَنْ أَكُوْنَ لَاعِبًا مَشْهُوْرًا فِي كُرَةِ السَّلَّةِ فِي الْمُسْتَقْبَلِ."},
      {speaker:"رفيق",meaning:"Aku ingin menjadi pelatih panahan.",arabic:"أُرِيْدُ أَنْ أَكُوْنَ مُدَرِّبًا فِي الرِّمَايَةِ."},
      {speaker:"جميل",meaning:"Tim tidak akan kuat kecuali dengan kerja sama para pemain.",arabic:"لَنْ يَكُوْنَ الْفَرِيْقُ قَوِيًّا إِلَّا بِتَعَاوُنٍ مِنَ اللَّاعِبِيْنَ."}
    ],
    vocabulary:[["كُرَةُ الْقَدَمِ","sepak bola"],["كُرَةُ السَّلَّةِ","bola basket"],["الْكُرَةُ الطَّائِرَةُ","bola voli"],["كُرَةُ الرِّيْشَةِ","bulu tangkis"],["كُرَةُ الطَّاوِلَةِ","tenis meja"],["الْجُمْبَازُ","senam"],["الْجَرْيُ","berlari"],["الرِّمَايَةُ","panahan"],["السِّبَاحَةُ","berenang"],["رُكُوْبُ الْخَيْلِ","berkuda"]],
    grammar:{
      title:"أَنْ – لَنْ – لِـ + الْفِعْلُ الْمُضَارِعُ",
      description:"Unit 2 membahas beberapa huruf naṣab yang masuk pada fi'il muḍāri', yaitu أَنْ، لَنْ، dan لِـ. Huruf tersebut memengaruhi bentuk akhir fi'il muḍāri'.",
      rules:["أَنْ dapat digunakan setelah kata kerja yang bermakna ingin/berkehendak.","لَنْ digunakan untuk menyatakan tidak akan.","لِـ digunakan untuk menyatakan tujuan atau maksud.","Perhatikan perubahan akhir fi'il muḍāri' sesuai bentuk mufrad, mutsanna, dan jamak serta mudzakkar atau muannats."],
      examples:[{ar:"يُرِيْدُ فَقِيْهٌ أَنْ يَلْعَبَ كُرَةَ الْقَدَمِ",id:"Faqih ingin bermain sepak bola."},{ar:"لَنْ يَلْعَبَ فَقِيْهٌ فِي الْفَصْلِ",id:"Faqih tidak akan bermain di kelas."},{ar:"يَذْهَبُ فَقِيْهٌ إِلَى الْمَسْبَحِ لِيُمَارِسَ السِّبَاحَةَ",id:"Faqih pergi ke kolam renang untuk berlatih berenang."}],
      memory:"Ingat fungsi sederhananya: أَنْ = agar/untuk (dalam konstruksi tertentu), لَنْ = tidak akan, لِـ = untuk/agar. Amati perubahan fi'il muḍāri' pada contoh buku."
    },
    reading:{title:"الرِّيَاضَةُ عِبَادَةٌ: حِفْظُ الصِّحَّةِ وَشُكْرُ نِعْمَةِ اللَّهِ",arabic:"هٰذِهِ فَاطِمَةُ. هِيَ تِلْمِيْذَةٌ فِي الصَّفِّ الثَّامِنِ. تُحِبُّ فَاطِمَةُ الرِّيَاضَةَ، وَتُفَضِّلُ السِّبَاحَةَ لِأَنَّهَا تَجْعَلُ الْجِسْمَ نَشِيْطًا وَتُحَسِّنُ الصِّحَّةَ. تُرِيْدُ أَنْ تَتَعَلَّمَ السِّبَاحَةَ بِشَكْلٍ أَفْضَلَ، لِذٰلِكَ تَذْهَبُ إِلَى الْمَسْبَحِ لِتَتَدَرَّبَ.",summary:"Teks pada halaman 45–46 menceritakan Fatimah, Zainab, dan Sa'idah yang menyukai olahraga berbeda. Fatimah menyukai renang, Zainab menyukai bola basket, dan Sa'idah menyukai bulu tangkis. Teks juga mengingatkan pentingnya istirahat dan menjaga kesehatan.",question:"Apa olahraga favorit Fatimah dan apa manfaat yang disebutkan dalam teks?",answer:"Fatimah menyukai renang. Menurut teks, renang membuat tubuh aktif dan meningkatkan kesehatan."},
    reflection:["Olahraga apa yang paling kamu sukai?","Apa manfaat olahraga bagi tubuh dan kebersamaan?","Dapatkah kamu membuat kalimat menggunakan لَنْ atau لِـ?","Bagaimana cara menjaga sportivitas saat berolahraga?"],
    quiz:[
      {q:"مَا رِيَاضَةُ جَمِيْلٍ الْمُفَضَّلَةُ؟",choices:["السِّبَاحَةُ","كُرَةُ السَّلَّةِ","الْجَرْيُ","كُرَةُ الْقَدَمِ"],a:1,why:"Jamil menyebutkan bahwa olahraga favoritnya adalah bola basket."},
      {q:"Apa arti السِّبَاحَةُ?",choices:["Berenang","Berlari","Panahan","Senam"],a:0,why:"السِّبَاحَةُ berarti berenang."},
      {q:"Huruf naṣab yang dibahas pada Unit 2 adalah ...",choices:["في، من، إلى","أنْ، لنْ، لِـ","كان، أصبح، صار","هل، ما، من"],a:1,why:"Buku membahas أنْ، لنْ، dan لِـ sebagai huruf naṣab."},
      {q:"Apa makna لَنْ يَلْعَبَ?",choices:["Sedang bermain","Telah bermain","Tidak akan bermain","Ingin bermain"],a:2,why:"لَنْ digunakan untuk menyatakan tidak akan."},
      {q:"Apa alasan Jamil menyukai bola basket?",choices:["Mengajarkan kerja sama dan saling memahami","Membuat cepat tidur","Mengajarkan memasak","Membantu menanam padi"],a:0,why:"Dialog menyebutkan kerja sama dan saling memahami sebagai alasannya."}
    ]
  },
  {
    id:"profesi", number:3, title:"Profesi", arabic:"الْمِهْنَة", icon:"🧑‍⚕️", color:"gold", pages:"59–88",
    intro:"Profesi bukan hanya pekerjaan, tetapi juga sarana berkontribusi kepada masyarakat, mengembangkan kemampuan, dan mewujudkan cita-cita. Setiap pekerjaan yang baik dapat bernilai ibadah jika dilakukan dengan niat yang baik.",
    value:"Cinta Diri dan Sesama Manusia serta Cinta Tanah Air",
    objectives:["Mengenali berbagai profesi dalam bahasa Arab.","Memahami dialog dan teks deskripsi tentang profesi.","Mengenali maṣdar ṣarīḥ sebagai bentuk kata benda dari kegiatan.","Mendeskripsikan profesi yang diminati dan alasannya."],
    dialogueTitle:"الحوار عن المهنة",
    dialogue:[
      {speaker:"أحمد",meaning:"Assalamu'alaikum, Khalid. Apa kabarmu?",arabic:"السَّلَامُ عَلَيْكُمْ يَا خَالِدُ، كَيْفَ حَالُكَ؟"},
      {speaker:"خالد",meaning:"Wa'alaikumussalam, Ahmad. Aku baik, alhamdulillah. Bagaimana denganmu?",arabic:"وَعَلَيْكُمُ السَّلَامُ يَا أَحْمَدُ. أَنَا بِخَيْرٍ وَالْحَمْدُ لِلَّهِ. وَأَنْتَ؟"},
      {speaker:"أحمد",meaning:"Aku baik. Apa pekerjaan ayahmu, Khalid?",arabic:"أَنَا بِخَيْرٍ وَالْحَمْدُ لِلَّهِ. مَا مِهْنَةُ أَبِيْكَ يَا خَالِدُ؟"},
      {speaker:"خالد",meaning:"Pekerjaan ayahku petani. Ia menanam padi dan jagung di sawah.",arabic:"مِهْنَةُ أَبِي فَلَّاحٌ، هُوَ يَزْرَعُ الرُّزَّ وَالذُّرَّةَ فِي الْمَزْرَعَةِ."},
      {speaker:"أحمد",meaning:"Apa pekerjaan ayahmu?",arabic:"وَمَا مِهْنَةُ أَبِيْكَ يَا أَحْمَدُ؟"},
      {speaker:"خالد",meaning:"Pekerjaan ayahku dokter. Ia mengobati pasien di rumah sakit.",arabic:"مِهْنَةُ أَبِي طَبِيْبٌ، يُعَالِجُ الْمَرْضَى فِي الْمُسْتَشْفَى."},
      {speaker:"أحمد",meaning:"Apa yang ingin kamu menjadi pada masa depan?",arabic:"فَمَاذَا تُرِيْدُ أَنْ تَكُوْنَ فِي الْمُسْتَقْبَلِ؟"},
      {speaker:"خالد",meaning:"Aku ingin menjadi insinyur untuk membangun gedung dan membantu mengembangkan kota.",arabic:"أُرِيْدُ أَنْ أَكُوْنَ مُهَنْدِسًا، لِأَبْنِيَ الْمَبَانِيَ وَأُسَاعِدَ فِي تَطْوِيْرِ الْمُدُنِ."},
      {speaker:"أحمد",meaning:"Aku ingin menjadi tentara untuk membela negaraku dan melindungi keluargaku.",arabic:"أُحِبُّ أَنْ أَكُوْنَ جُنْدِيًّا لِأُدَافِعَ عَنْ بِلَادِي وَأَحْمِيَ أَهْلِي."}
    ],
    vocabulary:[["الْفَلَّاحُ","petani"],["الْمُدَرِّسُ","guru"],["الطَّبِيْبُ","dokter"],["الطَّبَّاخُ","koki"],["الْمُهَنْدِسُ","insinyur/arsitek"],["الشُّرْطِيُّ","polisi"],["التَّاجِرُ","pedagang"],["الْخَيَّاطُ","penjahit"],["الطَّيَّارُ","pilot"],["الْجُنْدِيُّ","tentara"]],
    grammar:{
      title:"الْمَصْدَرُ الصَّرِيْحُ — Maṣdar Ṣarīḥ",
      description:"Maṣdar ṣarīḥ adalah bentuk kata benda yang berasal dari kata kerja dan menunjukkan kegiatan secara umum tanpa terikat waktu. Unit ini menggunakannya untuk menyampaikan informasi tentang aktivitas profesi.",
      rules:["Mulailah dengan mengenali fi'il muḍāri' yang berkaitan dengan profesi.","Ubah kata kerja menjadi maṣdar dengan pola yang sesuai. Buku mencontohkan pola seperti فِعَالَة، تَفْعِيْل، dan مَفْعَل.","Gunakan maṣdar dalam kalimat untuk menjelaskan aktivitas atau pekerjaan."],
      examples:[{ar:"يَزْرَعُ ← زِرَاعَةٌ",id:"menanam → penanaman/bercocok tanam"},{ar:"يُعَلِّمُ ← تَعْلِيْمٌ",id:"mengajar → pengajaran"},{ar:"يُعَالِجُ ← مُعَالَجَةٌ",id:"mengobati → pengobatan"},{ar:"يَطْبَخُ ← طَبْخٌ",id:"memasak → kegiatan memasak"}],
      memory:"Rumus pengingat dari buku: FAKTA — Fokus ke kata kerja, Ambil bentuk kata benda, Kunci di kalimat, Temukan pola cepat, Aplikasikan pada kalimat."
    },
    reading:{title:"الْمِهْنَةُ عِبَادَةٌ",arabic:"هٰذِهِ سَلْمَى. هِيَ تِلْمِيْذَةٌ فِي الصَّفِّ الثَّامِنِ مِنَ الْمَدْرَسَةِ الْمُتَوَسِّطَةِ الْإِسْلَامِيَّةِ. فِي دَرْسِ اللُّغَةِ الْعَرَبِيَّةِ، قَرَأَتْ نَصًّا عَنِ الْمِهْنَةِ وَفَهِمَتْ أَنَّ كُلَّ وَاحِدٍ يُمْكِنُ أَنْ يَخْدِمَ الْمُجْتَمَعَ مِنْ خِلَالِ عَمَلِهِ. أَبُوْهَا فَلَّاحٌ، يَزْرَعُ الرُّزَّ وَالذُّرَّةَ، وَأُمُّهَا مُدَرِّسَةٌ تُعَلِّمُ الطُّلَّابَ.",summary:"Teks pada halaman 82–83 menggambarkan keluarga Salma dan beragam profesi. Ayahnya petani dan ibunya guru. Bacaan menekankan bahwa setiap orang dapat melayani masyarakat melalui pekerjaannya.",question:"Apa pesan utama teks الْمِهْنَةُ عِبَادَةٌ?",answer:"Setiap profesi memiliki nilai dan dapat menjadi sarana melayani masyarakat serta bernilai ibadah jika dilakukan dengan ikhlas."},
    reflection:["Profesi apa yang ingin kamu tekuni pada masa depan?","Apa manfaat profesi tersebut bagi masyarakat?","Apa contoh perubahan fi'il menjadi maṣdar yang kamu pahami?","Bagaimana menerapkan tanggung jawab dan keikhlasan dalam belajar?"],
    quiz:[
      {q:"مَا مِهْنَةُ أَبِي خَالِدٍ؟",choices:["طَبِيْبٌ","فَلَّاحٌ","مُدَرِّسٌ","طَيَّارٌ"],a:1,why:"Dalam dialog, ayah Khalid disebut sebagai petani (فَلَّاحٌ)."},
      {q:"Apa arti يُعَالِجُ الْمَرْضَى?",choices:["Mengajar murid","Menanam padi","Mengobati pasien","Mengemudikan pesawat"],a:2,why:"يُعَالِجُ الْمَرْضَى berarti mengobati pasien."},
      {q:"Apa fungsi maṣdar ṣarīḥ menurut penjelasan buku?",choices:["Menunjukkan kegiatan secara umum tanpa terikat waktu","Menunjukkan tempat","Menunjukkan nama orang","Menunjukkan waktu lampau saja"],a:0,why:"Maṣdar ṣarīḥ menunjukkan kegiatan atau aktivitas secara umum tanpa terikat waktu."},
      {q:"Maṣdar dari يُعَلِّمُ yang dicontohkan dalam buku adalah ...",choices:["زِرَاعَةٌ","تَعْلِيْمٌ","مُعَالَجَةٌ","طَبْخٌ"],a:1,why:"Buku memberi contoh يُعَلِّمُ (mengajar) → تَعْلِيْمٌ (pengajaran)."},
      {q:"Apa arti الْمُهَنْدِسُ?",choices:["Dokter","Pedagang","Insinyur/arsitek","Penjahit"],a:2,why:"الْمُهَنْدِسُ berarti insinyur atau arsitek."}
    ]
  },
  {
    id:"kesehatan", number:4, title:"Kesehatan", arabic:"الصِّحَّة", icon:"💚", color:"lavender", pages:"89–114",
    intro:"Kesehatan adalah amanah dan anugerah Allah yang perlu dijaga. Kebiasaan bangun pagi, beribadah, berolahraga, makan sehat, belajar, bermasyarakat, dan tidur lebih awal mendukung kehidupan yang sehat dan bermanfaat.",
    value:"Cinta Allah dan Rasul-Nya serta Cinta Diri dan Sesama Manusia",
    objectives:["Mengenali kosakata dan ungkapan tentang kesehatan.","Memahami dialog dan teks tentang kebiasaan hidup sehat.","Menggunakan fi'il māḍī untuk menceritakan kejadian masa lampau.","Menulis teks deskripsi tentang kebiasaan sehat."],
    dialogueTitle:"الحوار عن الصحة",
    dialogue:[
      {speaker:"أحمد",meaning:"Assalamu'alaikum, Umar. Apa kabarmu?",arabic:"السَّلَامُ عَلَيْكُمْ يَا عُمَرُ، كَيْفَ حَالُكَ؟"},
      {speaker:"عمر",meaning:"Wa'alaikumussalam. Aku baik, alhamdulillah.",arabic:"وَعَلَيْكُمُ السَّلَامُ. أَنَا بِخَيْرٍ وَالْحَمْدُ لِلَّهِ."},
      {speaker:"أحمد",meaning:"Apa kebiasaan favoritmu untuk menjaga kesehatan?",arabic:"مَا الْعَادَاتُ الْمُفَضَّلَةُ لِتُحَافِظَ صِحَّتَكَ؟"},
      {speaker:"عمر",meaning:"Aku bangun lebih awal sebelum fajar dan bersyukur kepada Allah atas nikmat kehidupan.",arabic:"أَنَا اسْتَيْقَظْتُ مُبَكِّرًا قَبْلَ الْفَجْرِ، وَشَكَرْتُ اللَّهَ عَلَى نِعْمَةِ الْحَيَاةِ."},
      {speaker:"أحمد",meaning:"Mengapa bangun pagi menjadi kebiasaan favoritmu?",arabic:"لِمَاذَا عَادَةُ الِاسْتِيْقَاظِ مُبَكِّرًا؟"},
      {speaker:"عمر",meaning:"Karena ketika aku bangun, berwudu, dan salat Subuh, aku merasa tenang dan bersemangat.",arabic:"لِأَنَّنِي حِيْنَ اسْتَيْقَظْتُ وَتَوَضَّأْتُ وَصَلَّيْتُ الْفَجْرَ شَعَرْتُ بِالسَّكِيْنَةِ وَالنَّشَاطِ."},
      {speaker:"أحمد",meaning:"Aku juga salat dan berdoa untuk kebaikan diriku dan orang lain.",arabic:"أَنَا أَيْضًا صَلَّيْتُ وَدَعَوْتُ اللَّهَ بِالْخَيْرِ لِنَفْسِي وَلِلنَّاسِ."},
      {speaker:"عمر",meaning:"Kemudian aku membaca Al-Qur'an dan makan makanan sehat, lalu aku merasa kuat.",arabic:"ثُمَّ قَرَأْتُ الْقُرْآنَ، وَبَعْدَ ذٰلِكَ أَكَلْتُ طَعَامًا صِحِّيًّا، فَشَعَرْتُ بِالْقُوَّةِ."}
    ],
    vocabulary:[["الِاسْتِيْقَاظُ مُبَكِّرًا","bangun lebih awal"],["أَدَاءُ الْعِبَادَةِ","melaksanakan ibadah"],["مُمَارَسَةُ الرِّيَاضَةِ","berolahraga"],["تَنَاوُلُ الطَّعَامِ الصِّحِّيِّ وَالْمُغَذِّي","mengonsumsi makanan sehat dan bergizi"],["حُبُّ التَّعَلُّمِ","mencintai kegiatan belajar"],["الْمُشَارَكَةُ فِي الْمُجْتَمَعِ","berpartisipasi dalam masyarakat"],["النَّوْمُ مُبَكِّرًا","tidur lebih awal"]],
    grammar:{
      title:"الْفِعْلُ الْمَاضِي — Fi'il Māḍī",
      description:"Fi'il māḍī adalah kata kerja yang menunjukkan kejadian pada masa lampau. Bentuknya mabnī dan perubahan akhirnya berkaitan dengan ḍamīr yang menyertainya.",
      rules:["Akhir fi'il dapat sukun, misalnya ketika bersambung dengan tā' al-fā'il, nā al-fā'ilīn, atau nūn an-niswah.","Akhir fi'il dapat ḍammah ketika bersambung dengan wāw al-jamā'ah.","Akhir fi'il dapat fatḥah pada beberapa bentuk, misalnya dengan tā' ta'nīts atau alif mutsannā."],
      examples:[{ar:"شَكَرَ — هُوَ",id:"Ia (laki-laki) telah bersyukur."},{ar:"شَكَرْتُ — أَنَا",id:"Saya telah bersyukur."},{ar:"شَكَرُوا — هُمْ",id:"Mereka (laki-laki) telah bersyukur."},{ar:"شَكَرْنَا — نَحْنُ",id:"Kami telah bersyukur."}],
      memory:"Saat membaca fi'il māḍī, perhatikan kata ganti (ḍamīr) yang melekat dan perubahan akhir katanya. Tabel taṣrīf sederhana tersedia pada halaman 105–106 buku."
    },
    reading:{title:"النَّجَاحُ بِسَبْعِ الْعَادَاتِ الْجَيِّدَةِ",arabic:"إِنَّ الطِّفْلَ الْإِنْدُوْنِيْسِيَّ الْعَظِيْمَ يَحْتَاجُ إِلَى عَادَاتٍ جَيِّدَةٍ فِي حَيَاتِهِ الْيَوْمِيَّةِ. اِسْتَيْقَظَ حَسَنٌ مُبَكِّرًا، وَصَلَّتْ مَرْيَمُ الصَّلَوَاتِ الْخَمْسَةَ فِي وَقْتِهَا، وَلَعِبَ سَعِيْدٌ كُرَةَ الْقَدَمِ، وَأَكَلَتْ فَاطِمَةُ طَعَامًا صِحِّيًّا، وَقَرَأَ يُوْسُفُ الدُّرُوْسَ فِي الْبَيْتِ.",summary:"Bacaan pada halaman 108–109 menjelaskan tujuh kebiasaan baik: bangun pagi, beribadah tepat waktu, berolahraga, makan sehat, belajar, berinteraksi dengan baik, dan tidur lebih awal. Kebiasaan itu membentuk pribadi yang lebih sehat dan bermanfaat.",question:"Sebutkan tiga kebiasaan baik yang ada dalam teks!",answer:"Contohnya: bangun pagi, melaksanakan salat tepat waktu, berolahraga, makan sehat, belajar, membantu teman, dan tidur lebih awal."},
    reflection:["Kebiasaan sehat apa yang sudah kamu lakukan secara rutin?","Kebiasaan apa yang ingin kamu perbaiki?","Dapatkah kamu menceritakan kegiatan kemarin menggunakan fi'il māḍī?","Bagaimana menjaga kesehatan dapat menjadi bentuk syukur?"],
    quiz:[
      {q:"Apa arti الِاسْتِيْقَاظُ مُبَكِّرًا?",choices:["Tidur larut","Bangun lebih awal","Makan malam","Berolahraga"],a:1,why:"الِاسْتِيْقَاظُ مُبَكِّرًا berarti bangun lebih awal."},
      {q:"Fi'il māḍī menunjukkan kejadian pada waktu ...",choices:["Masa depan","Masa sekarang saja","Masa lampau","Tanpa waktu"],a:2,why:"Fi'il māḍī adalah kata kerja yang menunjukkan kejadian pada masa lampau."},
      {q:"Apa arti تَنَاوُلُ الطَّعَامِ الصِّحِّيِّ وَالْمُغَذِّي?",choices:["Mengonsumsi makanan sehat dan bergizi","Tidur lebih awal","Berpartisipasi di masyarakat","Mencintai belajar"],a:0,why:"Frasa tersebut berarti mengonsumsi makanan sehat dan bergizi."},
      {q:"Bentuk شَكَرْتُ berarti ...",choices:["Dia telah bersyukur","Saya telah bersyukur","Mereka telah bersyukur","Kami akan bersyukur"],a:1,why:"شَكَرْتُ adalah bentuk fi'il māḍī dengan ḍamīr أَنَا."},
      {q:"Apa manfaat bangun lebih awal menurut contoh buku?",choices:["Membuat tubuh lelah","Mengaktifkan tubuh dan menjaga kesehatan","Mengurangi waktu belajar","Menghindari olahraga"],a:1,why:"Contoh pada halaman 103 menyebut bangun lebih awal mengaktifkan tubuh dan menjaga kesehatan."}
    ]
  }
];

export const ISTIMA_QUESTIONS = {
  hobi: [
    {q:"Apa hobi favorit Ahmad dalam dialog?",choices:["Menggambar","Membaca","Memasak","Bersepeda"],a:1,why:"Ahmad mengatakan bahwa hobi favoritnya adalah الْقِرَاءَةُ (membaca)."},
    {q:"Mengapa Ahmad menyukai membaca?",choices:["Menambah pengetahuan dan wawasan","Karena dilakukan setiap malam","Karena tidak membutuhkan waktu","Karena diajarkan Umar"],a:0,why:"Ahmad menyebut membaca menambah pengetahuan dan memperluas wawasan."},
    {q:"Kapan Umar menggambar?",choices:["Setiap hari","Hari Senin dan Selasa","Hari Sabtu dan Ahad","Hanya saat liburan"],a:2,why:"Umar mengatakan ia menggambar pada hari Sabtu dan Ahad."}
  ],
  olahraga: [
    {q:"Apa olahraga favorit Jamil?",choices:["Berenang","Bola basket","Panahan","Sepak bola"],a:1,why:"Jamil menyebut bola basket sebagai olahraga favoritnya."},
    {q:"Apa olahraga favorit Rafiq?",choices:["Panahan","Bola voli","Bulu tangkis","Senam"],a:0,why:"Rafiq mengatakan olahraga favoritnya adalah الرِّمَايَةُ (panahan)."},
    {q:"Jamil ingin menjadi apa pada masa depan?",choices:["Pelatih panahan","Pemain bola basket terkenal","Dokter","Guru olahraga"],a:1,why:"Jamil mengatakan ingin menjadi pemain bola basket terkenal."}
  ],
  profesi: [
    {q:"Apa pekerjaan ayah Khalid yang disebutkan dalam dialog?",choices:["Petani","Dokter","Guru","Insinyur"],a:0,why:"Khalid menyebut ayahnya seorang فَلَّاحٌ (petani)."},
    {q:"Tanaman apa yang ditanam ayah Khalid?",choices:["Kopi dan teh","Padi dan jagung","Sayur dan buah","Gandum dan kurma"],a:1,why:"Dialog menyebut padi dan jagung sebagai tanaman yang ditanam."},
    {q:"Khalid ingin menjadi apa?",choices:["Tentara","Dokter","Insinyur","Pilot"],a:2,why:"Khalid menyatakan ingin menjadi مُهَنْدِسًا (insinyur)."}
  ],
  kesehatan: [
    {q:"Kapan Umar bangun untuk menjaga kesehatannya?",choices:["Setelah matahari terbit","Sebelum fajar","Tengah malam","Setelah pulang sekolah"],a:1,why:"Umar mengatakan bahwa ia bangun lebih awal sebelum fajar."},
    {q:"Apa yang dilakukan Umar setelah bangun?",choices:["Berwudu dan salat Subuh","Bermain sepak bola","Pergi ke pasar","Menonton televisi"],a:0,why:"Umar menyebut berwudu dan melaksanakan salat Subuh."},
    {q:"Apa yang dimakan Umar setelah membaca Al-Qur'an?",choices:["Makanan cepat saji","Permen","Makanan sehat","Hanya roti"],a:2,why:"Umar mengatakan kemudian ia makan طَعَامًا صِحِّيًّا (makanan sehat)."}
  ]
};

export const SECTION_LABELS = [
  {id:"hiwar", label:"Hiwar", arabic:"الحوار", icon:"💬", sub:"Dialog"},
  {id:"istima", label:"Istima'", arabic:"الاستماع", icon:"🎧", sub:"Menyimak dialog"},
  {id:"mufradat", label:"Mufradat", arabic:"المفردات", icon:"🗂️", sub:"Kosakata"},
  {id:"tarkib", label:"Tarkib", arabic:"التركيب", icon:"🧩", sub:"Tata bahasa"},
  {id:"qiraah", label:"Qira'ah", arabic:"القراءة", icon:"📖", sub:"Bacaan"},
  {id:"latihan", label:"Latihan", arabic:"التدريبات", icon:"✍️", sub:"Asesmen formatif"},
  {id:"refleksi", label:"Refleksi", arabic:"التأمل", icon:"🌱", sub:"Evaluasi diri"}
];
