// Daftar baris dialog penutur perempuan. Pakai: node tools/collect-female.mjs > audio/texts-female.json
import { UNITS } from "../assets/js/content.js";
const set = new Set();
UNITS.forEach((u) => u.d.hiwar.forEach((d) => d.lines.forEach((l) => { if (l.voice === "f") set.add(l.arabic.trim()); })));
console.log(JSON.stringify([...set]));
