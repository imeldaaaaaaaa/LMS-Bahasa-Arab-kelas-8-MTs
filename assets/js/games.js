// Kamus mini dan mini game (Susun Kata, Pasangan Memori, Dengar & Tebak, Kilat 60 Detik).
import { UNITS } from "./content.js";
import { art } from "./art.js";

let ctx = null;
export function initGames(context) { ctx = context; }
const esc = (v) => (ctx ? ctx.esc(v) : String(v));
const sound = () => ctx.sound;

/* ------------------------------ Util ------------------------------ */
const shuffle = (arr) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const stripArabic = (s) => String(s || "").replace(/[\u064B-\u065F\u0670\u0640]/g, "").replace(/[إأآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه");
const cleanWord = (w) => w.replace(/[.،؟?!,:;"“”«»()]/g, "");
const audio = (text, voice = "m") => `<button class="tiny-audio" data-action="speak" data-text="${esc(text)}" data-voice="${voice}" aria-label="Dengarkan">🔊</button>`;
const unitsOf = (scope) => (scope && scope !== "all" ? UNITS.filter((u) => u.id === scope) : UNITS);
const stars = (n) => "⭐".repeat(n) + "☆".repeat(3 - n);

function vocabPool(scope) {
  const seen = new Set();
  return unitsOf(scope).flatMap((u) => u.vocabFull.map((v) => ({ ...v, unitId: u.id, unitNo: u.number }))).filter((v) => {
    const k = v.ar + "|" + v.id; if (seen.has(k)) return false; seen.add(k); return true;
  });
}

function sentencePool(scope) {
  const seen = new Set(); const out = [];
  const add = (ar, id) => {
    const words = String(ar).split(/\s+/).map(cleanWord).filter(Boolean);
    if (words.length < 3 || words.length > 12 || seen.has(ar)) return;
    seen.add(ar); out.push({ ar, id, words });
  };
  unitsOf(scope).forEach((u) => {
    u.d.hiwar.forEach((h) => h.lines.forEach((l) => add(l.arabic, l.meaning)));
    u.vocabFull.forEach((v) => v.ex && add(v.ex.ar, v.ex.id));
  });
  return out;
}

function record(gameId, result) {
  const st = ctx.getState();
  st.games = st.games || {};
  const g = st.games[gameId] || { best: 0, plays: 0 };
  g.plays += 1; g.best = Math.max(g.best, result.score || 0); g.last = result.score || 0; g.lastAt = new Date().toISOString();
  st.games[gameId] = g;
  st.xp = (st.xp || 0) + (result.xp || 0);
  ctx.persist();
}

/* ------------------------------ Kamus ------------------------------ */
let kq = "", kUnit = "all", kDir = "all";
export function resetKamus() { kq = ""; kUnit = "all"; kDir = "all"; }
const favs = () => (ctx.getState().favorites ||= {});

function kamusEntries(scope) {
  const q = kq.trim().toLowerCase(); const qa = stripArabic(kq.trim());
  return unitsOf(scope).flatMap((u) => u.vocabFull.map((v) => ({ ...v, unit: u }))).filter((v) => {
    if (!q) return true;
    const inId = v.id.toLowerCase().includes(q) || (v.ex && v.ex.id.toLowerCase().includes(q)), inAr = stripArabic(v.ar).includes(qa);
    return kDir === "ar" ? inAr : kDir === "id" ? inId : inId || inAr;
  });
}

export function kamusListHTML(scope) {
  const list = kamusEntries(scope);
  if (!list.length) return `<div class="empty-state"><span>🔎</span><b>Kata tidak ditemukan</b><p>Coba ketik arti dalam bahasa Indonesia atau tulisan Arab tanpa harakat.</p></div>`;
  let html = `<p class="kamus-count">${list.length} kata</p>`; let last = "";
  list.forEach((v) => {
    const head = `${v.unit.icon} Unit ${v.unit.number} · ${v.unit.title}`;
    if (!scope || scope === "all") { if (head !== last) { html += `<h3 class="kamus-unit">${esc(head)}</h3>`; last = head; } }
    const fav = Boolean(favs()[v.ar]);
    html += `<article class="kamus-item"><button class="fav-btn ${fav ? "on" : ""}" data-action="kamus-fav" data-word="${esc(v.ar)}" aria-label="Simpan ke favorit" title="Simpan ke favorit">${fav ? "★" : "☆"}</button><div class="kamus-main"><b class="arabic" lang="ar" dir="rtl">${esc(v.ar)}</b>${audio(v.ar)}</div><div class="kamus-meaning"><strong>${esc(v.id)}</strong><small>${esc(v.group || "")}</small></div>${v.ex ? `<div class="kamus-ex"><span class="arabic" lang="ar" dir="rtl">${esc(v.ex.ar)}</span>${audio(v.ex.ar)}<small>${esc(v.ex.id)}</small></div>` : ""}</article>`;
  });
  return html;
}

export function kamusBox(scope) {
  const chips = scope === "all" ? `<div class="chip-row kamus-filter">${[["all", "Semua unit"], ...UNITS.map((u) => [u.id, `Unit ${u.number} · ${u.title}`])].map(([id, label]) => `<button class="kw-chip ${kUnit === id ? "chip-on" : ""}" data-action="kamus-unit" data-unit="${id}">${esc(label)}</button>`).join("")}</div>` : "";
  const dirs = scope === "all" ? `<div class="dir-toggle">${[["all", "Semua"], ["ar", "ع → Indo"], ["id", "Indo → ع"]].map(([d, l]) => `<button class="${kDir === d ? "on" : ""}" data-action="kamus-dir" data-dir="${d}">${l}</button>`).join("")}</div>` : "";
  return `<div class="kamus-box" data-kamus-scope="${scope}"><div class="search-row"><input class="kamus-search" data-kamus-search type="search" placeholder="Cari kosakata Arab atau Indonesia… (contoh: هواية / hobi)" value="${esc(kq)}" autocomplete="off"/>${dirs}</div><div id="kamus-list">${kamusListHTML(scope === "all" ? kUnit : scope)}</div></div>`;
}

export function renderKamusPage() {
  const cat = [["all", "📚", "Semua unit", UNITS.reduce((n, u) => n + u.vocabFull.length, 0)], ...UNITS.map((u) => [u.id, u.icon, `Unit ${u.number}: ${u.title}`, u.vocabFull.length])];
  const all = vocabPool("all"); const fv = all.filter((v) => favs()[v.ar]);
  return `<main class="page kamus-page"><section class="unit-hero kamus-banner sec-kamus"><div class="uh-copy"><span class="eyebrow">KAMUS MINI</span><h1><span class="uh-ar" lang="ar" dir="rtl">الْقَامُوسُ الرَّقْمِيُّ</span> — Kamus Digital</h1><p>Cari arti kosakata, dengarkan pelafalan audio, dan pelajari contoh kalimat dengan mudah!</p></div><div class="unit-hero-icon">${art("hero-pair", "<span>📖</span>", "unit-hero-art")}</div></section>
  <div class="kamus-layout"><section class="panel"><h2>Cari Kosakata &amp; Hasil Pencarian</h2>${kamusBox("all")}</section>
  <aside class="kamus-side"><div class="panel"><h3 class="mini-title">🗂️ Kategori Unit (Kelas 8)</h3>${cat.map(([id, ic, label, n]) => `<button class="cat-row ${kUnit === id ? "on" : ""}" data-action="kamus-unit" data-unit="${id}"><span>${ic} ${esc(label)}</span><b>${n} kata</b></button>`).join("")}</div>
  <div class="panel"><h3 class="mini-title">❤️ Kata Favorit Saya</h3>${fv.length ? fv.slice(0, 8).map((v) => `<div class="fav-row"><span><b class="arabic" lang="ar" dir="rtl">${esc(v.ar)}</b> <small>${esc(v.id)}</small></span><button class="tiny-audio" data-action="speak" data-text="${esc(v.ar)}" aria-label="Dengarkan">🔊</button></div>`).join("") : `<p class="small-muted">Ketuk ☆ pada kata untuk menyimpannya di sini.</p>`}</div>
  <div class="panel daily-mini"><h3 class="mini-title">🚀 Tantangan Hari Ini</h3><p>Tebak 5 kata dari audio dan raih bonus XP.</p><button class="btn btn-gold btn-sm" data-action="daily-start">Tebak &amp; Dapatkan +50 XP</button></div></aside></div></main>`;
}
export const renderKamusUnit = (unit) => `<div class="panel">${kamusBox(unit.id)}</div>`;

export function onKamusInput(value, box) {
  kq = value;
  const scope = box.dataset.kamusScope;
  const el = box.querySelector("#kamus-list"); if (el) el.innerHTML = kamusListHTML(scope === "all" ? kUnit : scope);
}

/* ------------------------------- Hub -------------------------------- */
let gameId = null; let gScope = "all"; let G = null; let timer = null;

export function stopGames() { clearInterval(timer); timer = null; sound()?.stop?.(); }
export function leaveGame() { stopGames(); gameId = null; G = null; }

const GAMES = [
  { id: "susun", icon: "🧩", title: "Susun Kata", desc: "Susun kata acak menjadi kalimat Arab yang benar. 10 level, makin panjang makin sulit." },
  { id: "memori", icon: "🃏", title: "Pasangan Memori", desc: "Buka kartu dan jodohkan kata Arab dengan artinya. Pilih tingkat kesulitan." },
  { id: "dengar", icon: "🎧", title: "Dengar & Tebak", desc: "Dengarkan kata dalam bahasa Arab, lalu pilih artinya. 10 soal." },
  { id: "kilat", icon: "⚡", title: "Kilat 60 Detik", desc: "Jawab arti kata secepat mungkin. Kombinasi benar beruntun memberi bonus!" }
];

export function renderGamePage() {
  if (!gameId) return renderHub();
  const body = { susun: susunView, memori: memoriView, dengar: dengarView, kilat: kilatView }[gameId]();
  const meta = G?.daily ? { icon: "🏆", title: "Tantangan Hari Ini" } : GAMES.find((g) => g.id === gameId);
  return `<main class="page game-page"><button class="back-link" data-action="game-back">← Semua game</button><section class="page-title-row"><div><span class="eyebrow">MINI GAME</span><h1>${meta.icon} ${meta.title}</h1></div></section>${body}</main>`;
}

function renderHub() {
  const st = ctx.getState(); const rec = st.games || {};
  const total = Object.entries(rec).filter(([k]) => k !== "daily").reduce((n, [, r]) => n + (r.best || 0), 0);
  return `<main class="page game-page"><section class="unit-hero game-banner sec-latihan"><div class="uh-copy"><span class="eyebrow">MINI GAME</span><h1><span class="uh-ar" lang="ar" dir="rtl">الْأَلْعَابُ وَالتَّدْرِيبَاتُ</span> — Kuis &amp; Game Seru!</h1><p>Ayo uji kemampuanmu, kumpulkan skor, dan raih XP. Total skor terbaikmu: <b>${total} poin</b>.</p></div><div class="unit-hero-icon">${art("hero-pair", "<span>🏆</span>", "unit-hero-art")}</div></section>
  <section class="panel"><h3 class="mini-title">Materi yang dimainkan</h3><div class="chip-row">${[["all", "Semua unit"], ...UNITS.map((u) => [u.id, `${u.icon} Unit ${u.number} · ${u.title}`])].map(([id, l]) => `<button class="kw-chip ${gScope === id ? "chip-on" : ""}" data-action="game-scope" data-unit="${id}">${esc(l)}</button>`).join("")}</div></section>
  <div class="game-grid">${GAMES.map((g) => { const r = rec[g.id]; return `<article class="panel game-card tilt g-${g.id}"><div class="game-icon">${art("game-" + g.id, g.icon, "game-art")}</div><h2>${g.title}</h2><p>${g.desc}</p><small class="game-best">${r ? `Skor terbaik: <b>${r.best}</b> · dimainkan ${r.plays}×` : "Belum pernah dimainkan"}</small><button class="btn btn-primary" data-action="game-start" data-game="${g.id}">Main sekarang ▶</button></article>`; }).join("")}</div></main>`;
}

export function startGame(id) { stopGames(); const daily = id === "daily"; gameId = daily ? "dengar" : id; G = null; ({ susun: initSusun, memori: initMemoriMenu, dengar: () => initDengar(daily), kilat: initKilat }[gameId])(); ctx.render(); }
export const dailyDone = () => ctx.getState().games?.daily?.date === todayKey();
const todayKey = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
function seeded(seed) { let a = [...seed].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) | 0, 7); return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export function wordOfDay() { const all = vocabPool("all"); const r = seeded("wod" + todayKey())(); return all[Math.floor(r * all.length)]; }
export function setScope(id) { gScope = id; ctx.render(); }

const resultCard = (score, max, st, extra, xp) => `<section class="panel game-result"><div class="game-trophy">${st === 3 ? "🏆" : st === 2 ? "🎉" : "👍"}</div><h2>Selesai!</h2><div class="game-stars">${stars(st)}</div><p class="game-score"><b>${score}</b> / ${max} poin</p>${extra ? `<p>${extra}</p>` : ""}<p class="game-xp">+${xp} XP</p><div class="game-actions"><button class="btn btn-primary" data-action="game-start" data-game="${gameId}">Main lagi ↻</button><button class="btn btn-secondary" data-action="game-back">Pilih game lain</button></div></section>`;
const starsFor = (pct) => (pct >= 0.85 ? 3 : pct >= 0.6 ? 2 : 1);

/* --------------------------- Susun Kata ---------------------------- */
function initSusun() {
  const pool = sentencePool(gScope).sort((a, b) => a.words.length - b.words.length || Math.random() - 0.5);
  const n = pool.length; const qs = [];
  for (let k = 0; k < 10; k++) { const lo = Math.floor((k * n) / 10); const hi = Math.max(lo + 1, Math.floor(((k + 1) * n) / 10)); qs.push(pool[lo + Math.floor(Math.random() * (hi - lo))]); }
  G = { qs, idx: 0, score: 0, firstTry: 0, status: "play", tries: 0, hint: false }; newSusunTiles();
}
function newSusunTiles() {
  const q = G.qs[G.idx]; let tiles; let guard = 0;
  do { tiles = shuffle(q.words.map((w, i) => ({ i, w }))); guard++; } while (guard < 8 && tiles.every((t, k) => t.w === q.words[k]));
  G.tiles = tiles; G.picked = []; G.status = "play"; G.tries = 0; G.hint = false; G.msg = "";
}
function susunView() {
  if (G.status === "done") { const st = starsFor(G.score / 100); return resultCard(G.score, 100, st, `${G.firstTry} dari 10 kalimat benar pada percobaan pertama.`, G.xp); }
  const q = G.qs[G.idx]; const used = new Set(G.picked);
  const lvlBar = Array.from({ length: 10 }, (_, i) => `<span class="${i < G.idx ? "done" : i === G.idx ? "now" : ""}">${i + 1}</span>`).join("");
  return `<section class="panel game-board"><div class="level-bar">${lvlBar}</div><p class="game-prompt">Level ${G.idx + 1} · ${q.words.length} kata<br><b>${esc(q.id)}</b></p>
  <div class="answer-line ${G.status === "right" ? "ok" : G.status === "wrong" ? "bad" : ""}" lang="ar" dir="rtl">${G.picked.length ? G.picked.map((ti, pos) => `<button class="tile tile-picked arabic" data-action="susun-unpick" data-pos="${pos}">${esc(G.tiles[ti].w)}</button>`).join("") : `<span class="answer-hint">Ketuk kata di bawah untuk menyusun kalimat</span>`}</div>
  <div class="tile-bank" lang="ar" dir="rtl">${G.tiles.map((t, k) => `<button class="tile arabic" data-action="susun-pick" data-k="${k}" ${used.has(k) || G.status === "right" ? "disabled" : ""}>${esc(t.w)}</button>`).join("")}</div>
  ${G.msg ? `<div class="game-msg ${G.status}">${G.msg}</div>` : ""}
  ${G.status === "right" ? `<div class="game-actions">${audio(q.ar)}<button class="btn btn-primary" data-action="susun-next">${G.idx === 9 ? "Lihat hasil" : "Level berikutnya →"}</button></div>` : `<div class="game-actions"><button class="btn btn-secondary" data-action="susun-reset">↺ Ulangi</button><button class="btn btn-secondary" data-action="susun-hint">💡 Petunjuk</button><button class="btn btn-primary" data-action="susun-check" ${G.picked.length === q.words.length ? "" : "disabled"}>Periksa ✓</button></div>`}
  <p class="game-score-line">Skor: <b>${G.score}</b></p></section>`;
}

/* ------------------------- Pasangan Memori ------------------------- */
const MEM_LEVELS = [{ n: 1, pairs: 4, label: "Mudah", cols: 4 }, { n: 2, pairs: 6, label: "Sedang", cols: 4 }, { n: 3, pairs: 8, label: "Sulit", cols: 4 }, { n: 4, pairs: 10, label: "Pakar", cols: 5 }];
function initMemoriMenu() { G = { menu: true }; }
function startMemori(level) {
  const lv = MEM_LEVELS.find((l) => l.n === level); const pool = shuffle(vocabPool(gScope).filter((v) => v.ar.split(/\s+/).length <= 3 && v.id.length <= 28));
  const words = []; const seenId = new Set();
  for (const v of pool) { if (seenId.has(v.id)) continue; seenId.add(v.id); words.push(v); if (words.length === lv.pairs) break; }
  const cards = shuffle(words.flatMap((w, p) => [{ pair: p, side: "ar", text: w.ar }, { pair: p, side: "id", text: w.id }])).map((c, i) => ({ ...c, k: i }));
  G = { lv, cards, open: [], matched: new Set(), moves: 0, lock: false, done: false, start: Date.now() };
}
function memoriView() {
  if (G.menu) return `<section class="panel"><h3 class="mini-title">Pilih tingkat</h3><div class="level-grid">${MEM_LEVELS.map((l) => `<button class="level-card" data-action="memori-level" data-level="${l.n}"><b>${l.label}</b><span>${l.pairs} pasang</span></button>`).join("")}</div></section>`;
  if (G.done) { const pct = G.lv.pairs / G.moves; const st = pct >= 0.65 ? 3 : pct >= 0.45 ? 2 : 1; const secs = Math.round(G.time / 1000); return resultCard(G.score, G.lv.pairs * 10, st, `${G.moves} langkah · ${secs} detik · tingkat ${G.lv.label}`, G.xp); }
  return `<section class="panel game-board"><div class="memo-stats"><span>Tingkat: <b>${G.lv.label}</b></span><span>Langkah: <b>${G.moves}</b></span><span>Cocok: <b>${G.matched.size}/${G.lv.pairs}</b></span></div><div class="memo-grid cols-${G.lv.cols}">${G.cards.map((c) => { const open = G.open.includes(c.k) || G.matched.has(c.pair); return `<button class="memo-card ${open ? "open" : ""} ${G.matched.has(c.pair) ? "matched" : ""} ${c.side}" data-action="memori-flip" data-k="${c.k}" ${open ? "disabled" : ""}>${open ? `<span ${c.side === "ar" ? 'class="arabic" lang="ar" dir="rtl"' : ""}>${esc(c.text)}</span>` : "?"}</button>`; }).join("")}</div><div class="game-actions"><button class="btn btn-secondary" data-action="memori-level" data-level="${G.lv.n}">↺ Acak ulang</button></div></section>`;
}
function memoriFlip(k) {
  if (G.lock || G.done) return; const c = G.cards[k]; if (G.open.includes(k) || G.matched.has(c.pair)) return;
  if (c.side === "ar") sound().play(c.text);
  G.open.push(k);
  if (G.open.length === 2) {
    G.moves++; const [a, b] = G.open.map((i) => G.cards[i]);
    if (a.pair === b.pair) { G.matched.add(a.pair); G.open = []; if (G.matched.size === G.lv.pairs) finishMemori(); }
    else { G.lock = true; ctx.render(); setTimeout(() => { if (!G || G.menu) return; G.open = []; G.lock = false; ctx.render(); }, 1000); return; }
  }
  ctx.render();
}
function finishMemori() {
  G.done = true; G.time = Date.now() - G.start;
  const eff = Math.min(1, (G.lv.pairs * 1.4) / G.moves);
  G.score = Math.round(G.lv.pairs * 10 * eff); G.xp = Math.round(G.lv.pairs * (0.8 + eff));
  record("memori", { score: G.score, xp: G.xp });
}

/* ---------------------------- Dengar & Tebak ----------------------------- */
function options(word, pool) {
  const others = shuffle(pool.filter((v) => v.id !== word.id)); const seen = new Set([word.id]); const wrong = [];
  for (const v of others) { if (!seen.has(v.id)) { seen.add(v.id); wrong.push(v); } if (wrong.length === 3) break; }
  return shuffle([word, ...wrong]);
}
function initDengar(daily = false) {
  const pool = vocabPool(daily ? "all" : gScope);
  let order = shuffle(pool); if (daily) { const r = seeded("daily" + todayKey()); order = [...pool].map((v) => [r(), v]).sort((a, b) => a[0] - b[0]).map((x) => x[1]); }
  const qs = order.slice(0, daily ? 5 : 10).map((w) => ({ w, opts: options(w, pool) }));
  G = { qs, idx: 0, score: 0, chosen: null, ok: 0, status: "play", daily };
  setTimeout(() => sound().play(qs[0].w.ar), 50);
}
function dengarView() {
  if (G.status === "done") return resultCard(G.score, G.qs.length * 10, starsFor(G.score / (G.qs.length * 10)), `${G.ok} dari ${G.qs.length} jawaban benar.${G.daily ? (G.bonus ? " 🎁 Bonus tantangan harian +50 XP!" : " Tantangan hari ini sudah pernah kamu selesaikan.") : ""}`, G.xp);
  const q = G.qs[G.idx]; const answered = G.chosen !== null;
  return `<section class="panel game-board"><p class="game-prompt">Soal ${G.idx + 1} dari ${G.qs.length}</p><div class="listen-box"><button class="big-audio" data-action="speak" data-text="${esc(q.w.ar)}" aria-label="Putar ulang">🔊</button><small>Ketuk untuk mendengar lagi</small>${answered ? `<b class="arabic listen-ar" lang="ar" dir="rtl">${esc(q.w.ar)}</b>` : ""}</div>
  <div class="option-grid">${q.opts.map((o, i) => `<button class="option-btn ${answered ? (o.id === q.w.id ? "correct" : i === G.chosen ? "wrong" : "") : ""}" data-action="dengar-pick" data-i="${i}" ${answered ? "disabled" : ""}>${esc(o.id)}</button>`).join("")}</div>
  ${answered ? `<div class="game-actions"><button class="btn btn-primary" data-action="dengar-next">${G.idx === G.qs.length - 1 ? "Lihat hasil" : "Soal berikutnya →"}</button></div>` : ""}<p class="game-score-line">Skor: <b>${G.score}</b></p></section>`;
}

/* ------------------------------- Kilat 60 detik ------------------------------- */
function initKilat() { G = { status: "ready" }; }
function startKilat() {
  const pool = vocabPool(gScope); G = { status: "play", pool, left: 60, score: 0, streak: 0, best: 0, ok: 0, wrong: 0 }; nextKilat();
  clearInterval(timer);
  timer = setInterval(() => {
    if (!G || G.status !== "play") return clearInterval(timer);
    G.left -= 1; const t = document.querySelector("[data-kilat-time]"); const bar = document.querySelector("[data-kilat-bar]");
    if (t) t.textContent = G.left; if (bar) bar.style.width = `${(G.left / 60) * 100}%`;
    if (G.left <= 0) { clearInterval(timer); finishKilat(); ctx.render(); }
  }, 1000);
}
function nextKilat() { const w = pick(G.pool); G.q = { w, opts: options(w, G.pool) }; G.chosen = null; }
function finishKilat() { G.status = "done"; G.xp = Math.min(30, Math.round(G.score / 8)); record("kilat", { score: G.score, xp: G.xp }); }
function kilatView() {
  if (G.status === "ready") return `<section class="panel game-board center-text"><p>Pilih arti yang benar secepat mungkin dalam <b>60 detik</b>.<br>+10 poin tiap jawaban benar, bonus +5 mulai 3 benar beruntun.</p><button class="btn btn-primary" data-action="kilat-start">Mulai ⚡</button></section>`;
  if (G.status === "done") { const st = G.score >= 200 ? 3 : G.score >= 100 ? 2 : 1; return resultCard(G.score, "∞", st, `${G.ok} benar · ${G.wrong} salah · kombo terbaik ${G.best}×`, G.xp).replace("/ ∞ poin", "poin"); }
  const q = G.q; const answered = G.chosen !== null;
  return `<section class="panel game-board"><div class="kilat-top"><span>⏱ <b data-kilat-time>${G.left}</b> dtk</span><span>Skor <b>${G.score}</b></span><span>Kombo <b>${G.streak}×</b></span></div><div class="time-track"><span data-kilat-bar style="width:${(G.left / 60) * 100}%"></span></div>
  <div class="kilat-word"><b class="arabic" lang="ar" dir="rtl">${esc(q.w.ar)}</b></div><div class="option-grid">${q.opts.map((o, i) => `<button class="option-btn ${answered ? (o.id === q.w.id ? "correct" : i === G.chosen ? "wrong" : "") : ""}" data-action="kilat-pick" data-i="${i}" ${answered ? "disabled" : ""}>${esc(o.id)}</button>`).join("")}</div></section>`;
}

/* ------------------------------ Aksi ------------------------------ */
export function handleGameAction(action, button) {
  const d = button.dataset;
  switch (action) {
    case "game-scope": return setScope(d.unit);
    case "game-start": return startGame(d.game);
    case "game-back": leaveGame(); return ctx.render();
    case "kamus-unit": kUnit = d.unit; return ctx.render();
    case "kamus-dir": kDir = d.dir; return ctx.render();
    case "kamus-fav": { const f = favs(); if (f[d.word]) delete f[d.word]; else f[d.word] = 1; ctx.persist(); return ctx.render(); }
    // susun kata
    case "susun-pick": if (G.status === "right") return; G.picked.push(Number(d.k)); G.status = "play"; G.msg = ""; return ctx.render();
    case "susun-unpick": G.picked.splice(Number(d.pos), 1); G.status = "play"; G.msg = ""; return ctx.render();
    case "susun-reset": G.picked = []; G.status = "play"; G.msg = ""; return ctx.render();
    case "susun-hint": {
      const q = G.qs[G.idx]; let ok = 0;
      while (ok < G.picked.length && G.tiles[G.picked[ok]].w === q.words[ok]) ok++;
      G.picked = G.picked.slice(0, ok); const used = new Set(G.picked);
      const next = G.tiles.findIndex((t, k) => !used.has(k) && t.w === q.words[ok]);
      if (next >= 0) G.picked.push(next); G.hint = true; G.status = "play"; G.msg = "💡 Satu kata sudah ditempatkan untukmu."; return ctx.render();
    }
    case "susun-check": {
      const q = G.qs[G.idx]; const got = G.picked.map((i) => G.tiles[i].w);
      if (got.join(" ") === q.words.join(" ")) {
        const pts = G.hint ? 3 : G.tries === 0 ? 10 : 6; G.score += pts; if (!G.hint && G.tries === 0) G.firstTry++;
        G.status = "right"; G.msg = `✅ Benar! +${pts} poin. ${esc(q.ar)}`; sound().play(q.ar);
      } else { G.tries++; G.status = "wrong"; G.msg = "❌ Belum tepat. Ketuk kata di jawaban untuk melepasnya, atau pakai petunjuk."; }
      return ctx.render();
    }
    case "susun-next":
      if (G.idx === 9) { G.status = "done"; G.xp = Math.round(G.score / 5); record("susun", { score: G.score, xp: G.xp }); }
      else { G.idx++; newSusunTiles(); }
      return ctx.render();
    // memori
    case "memori-level": startMemori(Number(d.level)); return ctx.render();
    case "memori-flip": return memoriFlip(Number(d.k));
    // dengar
    case "dengar-pick": {
      if (G.chosen !== null) return; const q = G.qs[G.idx]; G.chosen = Number(d.i);
      if (q.opts[G.chosen].id === q.w.id) { G.score += 10; G.ok++; } sound().play(q.w.ar); return ctx.render();
    }
    case "dengar-next":
      if (G.idx === G.qs.length - 1) {
        G.status = "done"; G.xp = Math.round(G.score / 6);
        if (G.daily && !dailyDone()) { G.bonus = true; G.xp += 50; const st = ctx.getState(); st.games = st.games || {}; st.games.daily = { date: todayKey() }; }
        record("dengar", { score: G.score, xp: G.xp });
      }
      else { G.idx++; G.chosen = null; setTimeout(() => sound().play(G.qs[G.idx].w.ar), 50); }
      return ctx.render();
    // kilat
    case "kilat-start": startKilat(); return ctx.render();
    case "kilat-pick": {
      if (G.chosen !== null || G.status !== "play") return; G.chosen = Number(d.i);
      if (G.q.opts[G.chosen].id === G.q.w.id) { G.streak++; G.best = Math.max(G.best, G.streak); G.ok++; G.score += 10 + (G.streak >= 3 ? 5 : 0); } else { G.streak = 0; G.wrong++; }
      ctx.render(); setTimeout(() => { if (G && G.status === "play") { nextKilat(); ctx.render(); } }, 450); return;
    }
  }
}
