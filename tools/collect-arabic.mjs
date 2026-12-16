// Mengumpulkan semua teks Arab pada materi untuk dibuat audionya.
// Pakai: node tools/collect-arabic.mjs > audio/texts.json
import { pathToFileURL } from "node:url";
import path from "node:path";
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const ids = ["hobi", "olahraga", "profesi", "kesehatan"];
const KEYS = new Set(["ar", "arabic"]);
const set = new Set();
const walk = (n) => {
  if (Array.isArray(n)) return n.forEach(walk);
  if (n && typeof n === "object") for (const [k, v] of Object.entries(n)) {
    if (KEYS.has(k) && typeof v === "string") set.add(v.trim());
    else walk(v);
  }
};
for (const id of ids) walk((await import(pathToFileURL(path.join(root, "assets/js/units", id + ".js")).href)).default);
const data = await import(pathToFileURL(path.join(root, "assets/js/data.js")).href);
data.UNITS.forEach((u) => { u.vocabulary.forEach(([a]) => set.add(a)); u.dialogue.forEach((l) => set.add(l.arabic)); });
console.log(JSON.stringify([...set].filter(Boolean), null, 0));
