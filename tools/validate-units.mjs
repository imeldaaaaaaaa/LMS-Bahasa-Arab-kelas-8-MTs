// Validasi berkas materi: node tools/validate-units.mjs [hobi olahraga ...]
import { pathToFileURL } from "node:url";
import path from "node:path";
import fs from "node:fs";

const ids = process.argv.slice(2).length ? process.argv.slice(2) : ["hobi", "olahraga", "profesi", "kesehatan"];
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const ARABIC_KEYS = new Set(["ar", "arabic", "speaker", "center", "title_ar", "dialogueTitle"]);
const HARAKAT = /[ً-ْٰ]/g;
const LETTERS = /[ء-ي]/g;
let errors = 0, warns = 0;
const err = (p, m) => { errors++; console.log("  ERROR", p, "-", m); };
const warn = (p, m) => { warns++; console.log("  warn ", p, "-", m); };

function checkArabic(value, where) {
  if (typeof value !== "string" || !value.trim()) return err(where, "teks Arab kosong");
  if (/[A-Za-z]/.test(value)) err(where, `mengandung huruf Latin: ${value.slice(0, 40)}`);
  if (/[ـ]{3,}/.test(value)) warn(where, "tatwil berlebihan");
  const letters = (value.match(LETTERS) || []).length;
  const marks = (value.match(HARAKAT) || []).length;
  if (letters >= 4 && marks / letters < 0.45) warn(where, `harakat kurang (${marks}/${letters}): ${value.slice(0, 40)}`);
}
function walk(node, where) {
  if (Array.isArray(node)) return node.forEach((v, i) => walk(v, `${where}[${i}]`));
  if (node && typeof node === "object") {
    for (const [k, v] of Object.entries(node)) {
      if (ARABIC_KEYS.has(k) && typeof v === "string") checkArabic(v, `${where}.${k}`);
      else walk(v, `${where}.${k}`);
    }
  }
}
function need(cond, where, msg) { if (!cond) err(where, msg); }

for (const id of ids) {
  const file = path.join(root, "assets/js/units", `${id}.js`);
  console.log(`\n== ${id}`);
  if (!fs.existsSync(file)) { err(id, "berkas belum ada"); continue; }
  let unit;
  try { unit = (await import(pathToFileURL(file).href)).default; } catch (e) { err(id, "gagal dimuat: " + e.message); continue; }
  need(unit && unit.id === id, id, "id tidak cocok");
  need(Array.isArray(unit.hiwar) && unit.hiwar.length, id, "hiwar kosong");
  (unit.hiwar || []).forEach((d, i) => { need(d.title && Array.isArray(d.lines) && d.lines.length, `hiwar[${i}]`, "title/lines wajib"); (d.lines || []).forEach((l, j) => need(l.speaker && l.arabic && l.meaning, `hiwar[${i}].lines[${j}]`, "speaker/arabic/meaning wajib")); });
  need(Array.isArray(unit.mufradat) && unit.mufradat.length, id, "mufradat kosong");
  (unit.mufradat || []).forEach((g, i) => (g.items || []).forEach((it, j) => need(it.ar && it.id, `mufradat[${i}].items[${j}]`, "ar/id wajib")));
  need(unit.tarkib && Array.isArray(unit.tarkib.sections) && unit.tarkib.sections.length, id, "tarkib.sections kosong");
  need(Array.isArray(unit.qiraah) && unit.qiraah.length, id, "qiraah kosong");
  (unit.qiraah || []).forEach((q, i) => need(Array.isArray(q.paragraphs) && q.paragraphs.every((p) => p.ar && p.id), `qiraah[${i}]`, "paragraphs ar/id wajib"));
  need(Array.isArray(unit.latihan) && unit.latihan.length, id, "latihan kosong");
  let nq = 0;
  (unit.latihan || []).forEach((set, i) => (set.items || []).forEach((q, j) => {
    nq++;
    const w = `latihan[${i}].items[${j}]`;
    need(q.q && Array.isArray(q.choices) && q.choices.length >= 3, w, "q/choices wajib (min 3)");
    need(Number.isInteger(q.a) && q.a >= 0 && q.a < (q.choices || []).length, w, "indeks jawaban a tidak valid");
    need(q.why, w, "why (pembahasan) wajib");
    if (q.choices && new Set(q.choices).size !== q.choices.length) err(w, "pilihan duplikat");
  }));
  walk(unit, id);
  const count = (a) => (a || []).reduce((n, g) => n + (g.items?.length ?? g.lines?.length ?? 0), 0);
  console.log(`  ringkas: hiwar ${unit.hiwar?.length} dialog/${count(unit.hiwar)} baris · mufradat ${count(unit.mufradat)} kata · tarkib ${unit.tarkib?.sections?.length} bagian · qiraah ${unit.qiraah?.length} teks · latihan ${nq} soal`);
}
console.log(`\n${errors} error, ${warns} peringatan`);
process.exit(errors ? 1 : 0);
