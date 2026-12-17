// Menggabungkan kerangka unit (data.js) dengan materi lengkap per unit (units/*.js).
import { BOOK_INFO as BASE_INFO, UNITS as BASE_UNITS, SECTION_LABELS as BASE_SECTIONS } from "./data.js";
import hobi from "./units/hobi.js";
import olahraga from "./units/olahraga.js";
import profesi from "./units/profesi.js";
import kesehatan from "./units/kesehatan.js";

// Penutur perempuan -> suara perempuan (audio dibuat dengan pergeseran nada dari suara dasar).
const FEMALE_SPEAKERS = new Set(["سَلْمَى", "فَاطِمَةُ", "الْمُدَرِّسَةُ", "شَفِيقَةُ", "عَائِشَةُ", "سِيْمِي", "سَارَةُ", "زَيْنَبُ", "مَرْيَمُ"]);
export const voiceOf = (speaker) => (FEMALE_SPEAKERS.has(String(speaker).trim()) ? "f" : "m");
const DETAIL = { hobi, olahraga, profesi, kesehatan };

export const BOOK_INFO = {
  ...BASE_INFO,
  note: "Materi disusun dari teks Buku Siswa Bahasa Arab MTs Kelas VIII (Kemenag RI, 2025). Soal bergambar, tabel gambar, dan Scan Media pada buku tidak ikut terbaca; bagian bertanda “Pengayaan” disusun melengkapi materi unit. Nomor halaman mengacu pada halaman tercetak buku."
};

export const SECTION_LABELS = [
  { id: "tujuan", label: "Tujuan", arabic: "الأهداف", icon: "🎯", sub: "Tujuan, peta konsep, kata kunci" },
  ...BASE_SECTIONS,
  { id: "kamus", label: "Kamus", arabic: "قَامُوس", icon: "📖", sub: "Kamus mini kosakata unit ini" }
];

export const UNITS = BASE_UNITS.map((unit) => {
  const d = DETAIL[unit.id];
  d.hiwar.forEach((dlg) => dlg.lines.forEach((l) => { l.voice = voiceOf(l.speaker); }));
  const flatVocab = d.mufradat.flatMap((g) => g.items.map((it) => ({ ...it, group: g.title })));
  const quizItems = d.latihan.flatMap((set) => set.items);
  return {
    ...unit,
    d,
    dialogue: d.hiwar[0].lines,
    vocabulary: flatVocab.map((v) => [v.ar, v.id]),
    vocabFull: flatVocab,
    quiz: quizItems,
    reflection: d.refleksi?.prompts?.length ? d.refleksi.prompts : unit.reflection
  };
});

export const ISTIMA_QUESTIONS = Object.fromEntries(UNITS.map((u) => [u.id, u.d.istima || []]));
