import { supabase } from "./supabase-client.js";
import { BOOK_INFO, UNITS, SECTION_LABELS, ISTIMA_QUESTIONS } from "./content.js";
import * as sound from "./audio.js";
import { loadLocalState, saveLocalState, mergeRemoteState } from "./storage.js";
import { cloudEnabled, getCloudProgress, saveCloudProgress, saveCloudQuiz } from "./api.js";
import * as classroom from "./classroom.js";
import * as games from "./games.js";
import { art, initArt } from "./art.js";
import { renderTeacherDashboard, buildCsv, buildXlsx } from "./teacher-dashboard.js";

const app = document.querySelector("#app");
window.LMS_SUPABASE = supabase; // koneksi siap; autentikasi dan sinkronisasi ditambahkan pada tahap berikutnya.
let state = loadLocalState();
let view = "home";
let activeUnitId = UNITS[0].id;
let activeSection = "hiwar";
let flashIndex = 0;
let flashRevealed = false;
let quizSelections = {};
let quizChecked = false;
let toastTimeout;
let showReadingAnswer = false;
let istimaSelections = {};
let istimaChecked = false;
let showIstimaTranscript = false;
let speechVoices = [];
let speechVoicesLoaded = false;
let selectedArabicVoiceURI = "";
let selectedSpeechRate = 0.82;
let activeDialogue = 0;
let quizSet = 0;
let readingRevealed = {};
let showMeaning = true;
let audioRate = 1;
let teacherLoginError = "";
let teacherSession = null;
let teacherAuthMode = "login";
let teacherData = null;
let teacherUi = { tab: "ringkasan", classId: "all", unitFilter: "all", expanded: null, loading: false, error: "", message: "" };
try { teacherSession = JSON.parse(sessionStorage.getItem("arabicTeacherSession") || "null"); } catch (error) { teacherSession = null; }
if (teacherSession?.userId) view = "guru";

const CORE_SECTIONS = ["hiwar", "istima", "mufradat", "tarkib", "qiraah", "latihan"];
const unitById = (id) => UNITS.find((unit) => unit.id === id) || UNITS[0];
const escapeHTML = (value = "") => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
initArt();
games.initGames({ esc: escapeHTML, sound, getState: () => state, persist: () => persist(), render: () => render() });
const sectionDone = (unitId, sectionId) => (state.completedSections[unitId] || []).includes(sectionId);
const completedCount = (unitId) => (state.completedSections[unitId] || []).filter((id) => CORE_SECTIONS.includes(id)).length;
const unitPercent = (unitId) => Math.round((completedCount(unitId) / CORE_SECTIONS.length) * 100);
const totalCompleted = () => UNITS.reduce((sum, unit) => sum + completedCount(unit.id), 0);
const totalPercent = () => Math.round((totalCompleted() / (UNITS.length * CORE_SECTIONS.length)) * 100);
const dateKey = () => new Date().toISOString().slice(0, 10);
const formatDate = (value) => value ? new Date(value).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" }) : "Belum ada aktivitas";

function markStudyActivity() {
  const today = dateKey();
  if (state.lastStudyDate !== today) {
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    state.streakDays = state.lastStudyDate === yesterday ? (state.streakDays || 0) + 1 : 1;
    state.lastStudyDate = today;
  }
}

function toast(message, type = "success") {
  let el = document.querySelector(".toast");
  if (!el) {
    el = document.createElement("div");
    el.className = "toast";
    document.body.appendChild(el);
  }
  el.className = `toast ${type}`;
  el.textContent = message;
  requestAnimationFrame(() => el.classList.add("show"));
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => el.classList.remove("show"), 3200);
}

function persist({ sync = true } = {}) {
  saveLocalState(state);
  if (sync) classroom.scheduleProgressPush(() => state, (status) => { const el = document.querySelector("[data-sync-status]"); if (el) el.textContent = status === "ok" ? "Tersinkron ke kelas (Supabase)" : "Tersimpan lokal · sinkronisasi kelas tertunda"; });
  if (sync && cloudEnabled()) {
    saveCloudProgress(state).then(() => {
      const status = document.querySelector("[data-sync-status]");
      if (status) status.textContent = "Tersinkron ke Google Sheets";
    }).catch((error) => {
      const status = document.querySelector("[data-sync-status]");
      if (status) status.textContent = "Tersimpan lokal · sinkronisasi tertunda";
      console.warn(error);
      toast("Database belum terhubung. Progres tetap tersimpan di perangkat ini.", "warning");
    });
  }
}

async function hydrateCloud() {
  if (!cloudEnabled() || !state.profile?.studentId) return;
  try {
    const response = await getCloudProgress(state.profile.studentId);
    if (response?.found && response.progress) {
      state = mergeRemoteState(state, response.progress);
      saveLocalState(state);
      render();
    }
  } catch (error) {
    console.warn("Sinkronisasi awal gagal:", error);
    toast("Mode database belum dapat dijangkau. Kamu tetap bisa belajar secara lokal.", "warning");
  }
}

function progressBar(percent, extraClass = "") {
  return `<div class="progress-track ${extraClass}"><span style="width:${Math.max(0, Math.min(100, percent))}%"></span></div>`;
}

function header() {
  const teacherMode = Boolean(teacherSession?.userId);
  const nav = teacherMode
    ? [["guru", "Dashboard Guru", "♧"], ["materi", "Materi", "▤"]]
    : [["home", "Beranda", "⌂"], ["dashboard", "Dashboard", "▦"], ["materi", "Materi", "▤"], ["kamus", "Kamus", "📖"], ["game", "Game", "🎮"], ["latihan", "Latihan", "✎"], ["progress", "Progres", "◔"], ["student-login", state.profile?.classId ? "Kelasku" : "Masuk Siswa", "🎓"], ["teacher-login", "Portal Guru", "♧"]];
  return `
    <header class="site-header">
      <a class="brand" href="#beranda" data-action="navigate" data-view="${teacherMode ? "guru" : "home"}" aria-label="Beranda Bahasa Arab Kelas VIII">
        <img src="/assets/logo.svg" alt="" /><span><strong>Bahasa Arab Kelas VIII</strong><small>MTs · Pembelajaran Interaktif</small></span>
      </a>
      <nav class="main-nav" aria-label="Navigasi utama">
        ${nav.map(([id, label, icon]) => `<button class="nav-link ${view === id ? "active" : ""}" data-action="navigate" data-view="${id}"><span>${icon}</span>${label}</button>`).join("")}
      </nav>
      ${teacherMode
        ? `<div class="teacher-account"><span class="teacher-avatar">👩‍🏫</span><span><b>Guru</b><small>${escapeHTML(teacherSession.email || "Akun pengajar")}</small></span><button class="btn btn-secondary teacher-logout" data-action="teacher-logout">Keluar</button></div>`
        : `<button class="profile-chip" data-action="profile"><span class="avatar">${escapeHTML((state.profile?.name || "S").trim().slice(0,1).toUpperCase())}</span><span><b>${escapeHTML(state.profile?.name || "Siswa")}</b><small>${state.profile?.classId ? escapeHTML(state.profile.joinedClassName || "Kelas") : `Kelas ${escapeHTML(state.profile?.className || "VIII")}`}</small></span><span class="chevron">⌄</span></button>`}
      <button class="mobile-menu" data-action="toggle-mobile-nav" aria-label="Buka menu">☰</button>
    </header>
    <div class="mobile-nav" id="mobile-nav">${nav.map(([id,label]) => `<button data-action="navigate" data-view="${id}">${label}</button>`).join("")}${teacherMode ? `<button data-action="teacher-logout">Keluar dari akun guru</button>` : ""}</div>
  `;
}

function footer() {
  return `<footer class="site-footer"><div class="footer-brand"><span class="footer-mark">ب</span><div><b>Bahasa Arab Kelas VIII</b><small>Media belajar interaktif untuk MTs</small></div></div><p>Materi dirangkum dari <em>${escapeHTML(BOOK_INFO.title)}</em>, ${escapeHTML(BOOK_INFO.publisher)} (${BOOK_INFO.year}).</p><small class="sync-line" data-sync-status>${cloudEnabled() ? "Sinkronisasi Google Sheets aktif" : "Mode penyimpanan: perangkat ini"}</small></footer>`;
}

function unitCard(unit, compact = false) {
  const percent = unitPercent(unit.id);
  return `<article class="unit-card tilt ${unit.color} ${compact ? "compact" : ""}">
    <div class="unit-card-top"><span class="unit-number">UNIT ${unit.number}</span><span class="unit-icon">${art("unit-" + unit.id, unit.icon, "unit-art")}</span></div>
    <div class="unit-arabic" lang="ar" dir="rtl">${unit.arabic}</div>
    <h3>${unit.title}</h3>
    <p>${escapeHTML(unit.intro.slice(0, compact ? 76 : 112))}${unit.intro.length > (compact ? 76 : 112) ? "…" : ""}</p>
    <div class="unit-card-bottom"><span>${percent}% dipelajari</span><button class="circle-arrow" data-action="open-unit" data-unit="${unit.id}" aria-label="Buka unit ${unit.title}">↗</button></div>
    ${progressBar(percent)}
  </article>`;
}

function unitMini(unit) {
  const percent = unitPercent(unit.id);
  return `<button class="unit-mini tilt ${unit.color}" data-action="open-unit" data-unit="${unit.id}"><span class="um-art">${art("unit-" + unit.id, unit.icon, "unit-art")}</span><b>Unit ${unit.number}: <span lang="ar" dir="rtl">${unit.arabic}</span></b><small>(${escapeHTML(unit.title)})</small><em>${percent > 0 ? percent + "% Selesai" : "Mulai Belajar"}</em></button>`;
}

function renderHome() {
  const level = Math.floor(state.xp / 100) + 1, done = games.dailyDone(), wk = totalPercent();
  return `<main class="page home-page">
    <section class="hero hero-v2">
      <div class="hero-copy">
        <span class="eyebrow"><span class="eyebrow-dot"></span> RUANG BELAJAR BAHASA ARAB · KELAS VIII</span>
        <h1>Belajar Bahasa Arab<br><em>Lebih Seru &amp; Interaktif!</em></h1>
        <p>Platform pembelajaran digital Kelas VIII MTs — dialog, kosakata, tata bahasa, bacaan, dan game dari Buku Siswa Kemenag.</p>
        <div class="hero-actions"><button class="btn btn-gold" data-action="navigate" data-view="dashboard">👥 Belajar Sekarang</button><button class="btn btn-glass" data-action="navigate" data-view="materi">📚 Jelajahi Materi</button>${state.profile?.classId ? "" : `<button class="btn btn-glass" data-action="navigate" data-view="student-login">🎓 Masuk kode kelas</button>`}</div>
      </div>
      <div class="hero-visual">
        <span class="float-letter fl1" lang="ar">ب</span><span class="float-letter fl2" lang="ar">ع</span><span class="float-letter fl3" lang="ar">ت</span><span class="float-letter fl4" lang="ar">أ</span>
        <div class="speech-bubble" lang="ar" dir="rtl">أَهْلًا وَسَهْلًا</div>
        ${art("hero-pair", `<div class="char-fallback boy"><span>👦🏻👧🏻</span></div>`, "hero-pair")}
        <span class="deco d1">🎧</span><span class="deco d2">🏆</span><span class="deco d3">⭐</span>
      </div>
    </section>

    <section class="home-dock">
      <div class="dock-units">${UNITS.map(unitMini).join("")}</div>
      <aside class="dock-side">
        <div class="dock-card tilt"><b>Level &amp; XP</b><div class="dock-row"><span class="dock-badge">🏅</span><div><strong>Level ${level}</strong><small>${state.xp.toLocaleString("id-ID")} XP terkumpul</small></div></div></div>
        <div class="dock-card tilt"><b>Kuis Harian</b><div class="dock-row"><span class="dock-badge">🎧</span><div><small>${done ? "Sudah selesai hari ini ✓" : "Bonus +50 XP menunggumu"}</small><button class="btn btn-gold btn-sm" data-action="daily-start">▶ Mulai</button></div></div></div>
        <div class="dock-card"><b>Progres Keseluruhan</b><div class="dock-target"><span>${wk}% materi selesai</span>${progressBar(wk)}</div></div>
      </aside>
    </section>

    <section class="section-block">
      <div class="section-heading"><div><span class="eyebrow">MATERI PEMBELAJARAN</span><h2>Pilih Unit Pembelajaran</h2><p>Empat unit utama yang disusun sesuai urutan buku.</p></div><button class="text-link" data-action="navigate" data-view="materi">Lihat semua unit ↗</button></div>
      <div class="unit-grid">${UNITS.map((unit) => unitCard(unit)).join("")}</div>
    </section>

    <section class="section-block component-section">
      <div class="section-heading"><div><span class="eyebrow">ALUR BELAJAR</span><h2>Komponen Pembelajaran</h2><p>Belajar dengan alur yang terstruktur dan saling terhubung.</p></div></div>
      <div class="component-grid">
        ${SECTION_LABELS.map((section) => `<div class="component-tile tilt"><span>${section.icon}</span><div><b>${section.label} <small lang="ar" dir="rtl">${section.arabic}</small></b><p>${section.sub}</p></div></div>`).join("")}
      </div>
    </section>

    <section class="progress-banner">
      <div class="banner-intro"><span class="banner-icon">🏆</span><div><b>Perjalanan Belajarmu</b><small>Kumpulkan XP dan selesaikan setiap unit.</small></div></div>
      <div class="banner-stat"><strong>${state.xp.toLocaleString("id-ID")}</strong><small>XP terkumpul</small></div>
      <div class="banner-stat"><strong>${state.quizResults.length}</strong><small>Kuis dikerjakan</small></div>
      <div class="banner-progress"><div><small>Progres keseluruhan</small><b>${totalPercent()}%</b></div>${progressBar(totalPercent())}</div>
      <button class="btn btn-light" data-action="navigate" data-view="progress">Lihat Progres ↗</button>
    </section>

    <section class="section-block activity-section">
      <div class="section-heading"><div><span class="eyebrow">BELAJAR SAMBIL BERMAIN</span><h2>Aktivitas Interaktif</h2><p>Latih keterampilan bahasa Arab dengan cara yang lebih aktif.</p></div></div>
      <div class="activity-grid">
        <button class="activity-card tilt" data-action="open-unit" data-unit="hobi" data-section="mufradat"><span class="activity-art green-art">🃏</span><b>Flashcard Kosakata</b><small>Hafalkan mufradat dengan kartu interaktif.</small><em>Coba sekarang ↗</em></button>
        <button class="activity-card tilt" data-action="open-unit" data-unit="olahraga" data-section="istima"><span class="activity-art blue-art">🎧</span><b>Istima' · Latihan Menyimak</b><small>Dengarkan dialog bahasa Arab, lalu jawab pertanyaan pemahaman.</small><em>Coba sekarang ↗</em></button>
        <button class="activity-card tilt" data-action="open-unit" data-unit="profesi" data-section="latihan"><span class="activity-art purple-art">🧩</span><b>Latihan Pemahaman</b><small>Uji pemahaman materi dengan soal pilihan ganda.</small><em>Coba sekarang ↗</em></button>
        <button class="activity-card tilt" data-action="open-unit" data-unit="kesehatan" data-section="tarkib"><span class="activity-art gold-art">✍️</span><b>Kenali Pola Kalimat</b><small>Pelajari contoh dan aturan tata bahasa.</small><em>Coba sekarang ↗</em></button>
      </div>
    </section>
    <section class="teacher-student-band"><div><span>👩‍🏫</span><b>Untuk Guru</b><p>Gunakan materi, dialog, dan latihan sebagai pendamping pembelajaran di kelas.</p></div><div><span>🎓</span><b>Untuk Siswa</b><p>Belajar mandiri, kerjakan latihan, dan pantau perkembanganmu.</p></div></section>
  </main>`;
}

function renderDashboard() {
  const nextUnit = UNITS.find((unit) => unitPercent(unit.id) < 100) || UNITS[0];
  const recent = [...state.quizResults].slice(-3).reverse();
  return `<main class="page">
    <section class="page-title-row"><div><span class="eyebrow">DASHBOARD SISWA</span><h1>Assalamu'alaikum, ${escapeHTML(state.profile?.name || "Sahabat Madrasah")}! 👋</h1><p>Siap melanjutkan perjalanan belajar Bahasa Arab hari ini?</p></div><button class="btn btn-secondary" data-action="profile">Ubah Profil</button></section>
    ${(() => {
      const level = Math.floor(state.xp / 100) + 1, into = state.xp % 100, wod = games.wordOfDay(), done = games.dailyDone();
      return `<section class="dash-top">
      <div class="level-card tilt"><div class="level-avatar">🧑‍🎓</div><div class="level-info"><small>Levelmu</small><strong>Level ${level}</strong>${progressBar(into)}<em>${into}/100 XP menuju Level ${level + 1}</em></div></div>
      <div class="daily-card tilt">${art("daily-trophy", "🏆", "daily-art")}<div><small>TANTANGAN HARI INI</small><b>Tebak 5 kata dari audio</b><p>Selesaikan sekali sehari untuk bonus +50 XP.</p><button class="btn btn-gold" data-action="daily-start">${done ? "✓ Selesai hari ini · Main lagi" : "▶ Mulai Tantangan"}</button></div></div>
      <div class="wod-card tilt"><small>KATA HARI INI · MINI PLAYER</small><div class="wod-word arabic" lang="ar" dir="rtl">${escapeHTML(wod.ar)}</div><span>${escapeHTML(wod.id)}</span><div class="wod-controls"><button class="wod-play" data-action="speak" data-text="${escapeHTML(wod.ar)}" aria-label="Putar">▶</button><button class="wod-rate" data-action="rate-cycle" title="Kecepatan suara">${wodRate}x</button></div></div>
    </section>`;
    })()}
    <section class="stats-grid">
      <div class="stat-card"><span class="stat-icon green">⚡</span><div><small>Total XP</small><strong>${state.xp.toLocaleString("id-ID")}</strong><em>Poin belajar</em></div></div>
      <div class="stat-card"><span class="stat-icon orange">🔥</span><div><small>Streak belajar</small><strong>${state.streakDays} hari</strong><em>Hari belajar beruntun</em></div></div>
      <div class="stat-card"><span class="stat-icon purple">🏅</span><div><small>Kuis dikerjakan</small><strong>${state.quizResults.length}</strong><em>Latihan yang dicoba</em></div></div>
      <div class="stat-card"><span class="stat-icon blue">📚</span><div><small>Unit selesai</small><strong>${UNITS.filter(u=>unitPercent(u.id)===100).length}/4</strong><em>Unit pembelajaran</em></div></div>
    </section>
    <div class="dashboard-grid">
      <section class="panel units-panel"><div class="panel-heading"><div><h2>Daftar Unit Pembelajaran</h2><p>Progresmu pada setiap unit.</p></div><span class="subtle-pill">${totalPercent()}% total</span></div>
        <div class="unit-progress-list">${UNITS.map((unit) => `<div class="unit-progress-row"><div class="mini-unit-icon ${unit.color}">${unit.icon}</div><div class="unit-progress-main"><div class="unit-progress-title"><b>Unit ${unit.number}: ${unit.title}</b><span lang="ar" dir="rtl">${unit.arabic}</span></div>${progressBar(unitPercent(unit.id))}</div><strong>${unitPercent(unit.id)}%</strong><button class="icon-button" data-action="open-unit" data-unit="${unit.id}" aria-label="Buka unit">↗</button></div>`).join("")}</div>
      </section>
      <section class="panel continue-panel"><span class="eyebrow">REKOMENDASI BERIKUTNYA</span><div class="continue-art">${nextUnit.icon}</div><h2>Lanjutkan belajar</h2><p>Teruskan materi <b>Unit ${nextUnit.number}: ${nextUnit.title}</b> untuk meningkatkan pemahamanmu.</p><div class="continue-meta"><span>${completedCount(nextUnit.id)} dari 6 bagian selesai</span><b>${unitPercent(nextUnit.id)}%</b></div>${progressBar(unitPercent(nextUnit.id))}<button class="btn btn-primary full-width" data-action="open-unit" data-unit="${nextUnit.id}">Lanjutkan Unit ${nextUnit.number} ↗</button></section>
      <section class="panel recent-panel"><div class="panel-heading"><div><h2>Aktivitas Terakhir</h2><p>Hasil kuis yang pernah kamu kerjakan.</p></div><button class="text-link" data-action="navigate" data-view="progress">Semua ↗</button></div>
        ${recent.length ? recent.map((r) => `<div class="recent-row"><span class="recent-icon">📝</span><div><b>${escapeHTML(r.unitTitle || "Latihan unit")}</b><small>${formatDate(r.at)}</small></div><strong>${r.score}/${r.total}</strong></div>`).join("") : `<div class="empty-state"><span>🌱</span><b>Belum ada aktivitas kuis</b><p>Pilih unit dan coba latihan pertamamu.</p></div>`}
      </section>
      <section class="panel weekly-panel"><span class="eyebrow">TARGET BELAJAR</span><h2>Belajar sedikit demi sedikit</h2><p>Selesaikan satu bagian materi, lalu lanjutkan dengan latihan singkat.</p><div class="weekly-checks"><span>✓ Membaca dialog</span><span>✓ Menghafal kosakata</span><span>○ Mengerjakan kuis</span></div><button class="btn btn-secondary full-width" data-action="navigate" data-view="materi">Pilih materi ↗</button></section>
    </div>
  </main>`;
}

function renderMaterials() {
  return `<main class="page"><section class="page-title-row"><div><span class="eyebrow">PETA MATERI</span><h1>Empat Unit, Satu Perjalanan Ilmu</h1><p>Materi disusun mengikuti daftar isi Buku Siswa Bahasa Arab MTs Kelas VIII.</p></div><div class="book-year">📘 <span>Buku Siswa<br><b>Kemenag RI · 2025</b></span></div></section>
    <div class="unit-grid materials-grid">${UNITS.map((unit) => unitCard(unit)).join("")}</div>
    <section class="panel book-structure"><div><span class="eyebrow">STRUKTUR DALAM SETIAP UNIT</span><h2>Belajar mengikuti alur buku</h2><p>Setiap unit memiliki dialog, kosakata, pembahasan struktur bahasa, teks deskripsi, kegiatan latihan, dan refleksi. Aktivitas di website mengemas alur tersebut menjadi pengalaman digital.</p></div><div class="structure-chips">${SECTION_LABELS.map(s=>`<span>${s.icon} ${s.label}</span>`).join("")}<span>🪶 Mutiara Hikmah</span></div></section>
    <p class="source-note">${escapeHTML(BOOK_INFO.note)}</p>
  </main>`;
}

const hasArabic = (text) => /[؀-ۿ]/.test(text);
const isPureArabic = (text) => hasArabic(text) && !/[A-Za-z0-9]/.test(text);
const audioBtn = (text, extra = "", voice = "m") => `<button class="tiny-audio" data-action="speak" data-text="${escapeHTML(text)}" data-voice="${voice}" aria-label="Dengarkan" ${extra}>🔊</button>`;
const extraBadge = (flag) => flag ? `<em class="extra-badge">Pengayaan</em>` : "";
const sourceBadge = (source) => source === "buku" ? `<em class="extra-badge book">Dari buku</em>` : `<em class="extra-badge">Pengayaan</em>`;
const audioStatusLine = () => sound.clipCount()
  ? `Rekaman suara Arab tersedia (${sound.clipCount()} klip). Ketuk tombol 🔊 pada kalimat atau kata mana pun.`
  : sound.speechSupported() ? "Rekaman belum termuat; website memakai suara Arab bawaan perangkat jika tersedia." : "Audio tidak tersedia di browser ini.";
const speedControl = () => `<label class="speed-control">Kecepatan<select data-audio-rate><option value="0.8" ${audioRate===0.8?"selected":""}>Lambat</option><option value="1" ${audioRate===1?"selected":""}>Normal</option><option value="1.15" ${audioRate===1.15?"selected":""}>Cepat</option></select></label>`;

function renderTujuan(unit) {
  const d = unit.d, o = d.objectives || {}, cm = d.conceptMap;
  const list = (items) => `<ul class="detail-list">${(items || []).map((x) => `<li>${escapeHTML(x)}</li>`).join("")}</ul>`;
  return `<div class="lesson-grid"><section class="panel lesson-main">
    <div class="panel-heading"><div><span class="eyebrow">أَهْدَافُ التَّعَلُّمِ</span><h2>Tujuan Pembelajaran</h2><p>Apa yang akan kamu capai pada Unit ${unit.number}: ${escapeHTML(unit.title)}.</p></div><span class="large-lesson-icon">🎯</span></div>
    <div class="info-block"><h3>Tujuan Pembelajaran (TP)</h3>${list(o.tp)}</div>
    <div class="info-block"><h3>Indikator Ketercapaian (IKTP)</h3>${list(o.iktp)}</div>
    ${o.kbc ? `<div class="tip-box gold-tip"><b>Tema Kurikulum Berbasis Cinta</b><p>${escapeHTML(o.kbc)}</p></div>` : ""}
    ${cm ? `<div class="info-block"><h3>Peta Konsep</h3><div class="concept-map"><div class="concept-center arabic" lang="ar" dir="rtl">${escapeHTML(cm.center)}${audioBtn(cm.center)}</div><div class="concept-branches">${cm.branches.map((b) => `<div class="concept-branch"><b>${escapeHTML(b.label)}</b><div class="chip-row">${b.items.map((it) => `<button class="kw-chip" data-action="speak" data-text="${escapeHTML(it)}"><span class="arabic" lang="ar" dir="rtl">${escapeHTML(it)}</span></button>`).join("")}</div></div>`).join("")}</div></div></div>` : ""}
    ${d.keywords?.length ? `<div class="info-block"><h3>Kata Kunci</h3><div class="chip-row">${d.keywords.map((k) => `<button class="kw-chip" data-action="speak" data-text="${escapeHTML(k.ar)}"><span class="arabic" lang="ar" dir="rtl">${escapeHTML(k.ar)}</span><small>${escapeHTML(k.id)}</small></button>`).join("")}</div></div>` : ""}
    ${d.sourceNotes?.length ? `<details class="source-notes"><summary>Catatan sumber materi (untuk guru)</summary><ul>${d.sourceNotes.map((n) => `<li>${escapeHTML(n)}</li>`).join("")}</ul></details>` : ""}
  </section><aside class="panel side-note"><span class="side-note-icon">🧭</span><h3>Alur belajar</h3><ol><li>Baca tujuan dan peta konsep.</li><li>Pelajari Hiwar dan dengarkan.</li><li>Latih Istima' tanpa melihat teks.</li><li>Hafalkan Mufradat.</li><li>Pahami Tarkib.</li><li>Baca Qira'ah dan menulis.</li><li>Kerjakan Latihan lalu Refleksi.</li></ol><hr/><b>Halaman buku</b><p>Unit ${unit.number} · halaman ${unit.pages}</p></aside></div>`;
}

function renderHiwar(unit) {
  const dialogs = unit.d.hiwar;
  return `<div class="lesson-grid"><section class="panel lesson-main"><div class="panel-heading"><div><span class="eyebrow">النشاط الأول</span><h2>${escapeHTML(unit.dialogueTitle)}</h2><p>${dialogs.length} dialog. Baca, pahami maknanya, lalu dengarkan pengucapannya.</p></div><div class="heading-actions"><button class="btn btn-secondary" data-action="toggle-meaning">${showMeaning ? "Sembunyikan arti" : "Tampilkan arti"}</button>${speedControl()}</div></div>
    ${dialogs.map((dlg, di) => `<div class="dialog-block" data-seq="${di}"><div class="dialog-head"><div><h3 class="arabic" lang="ar" dir="rtl">${escapeHTML(dlg.title)}</h3>${dlg.subtitle ? `<small>${escapeHTML(dlg.subtitle)}</small>` : ""}</div><div class="dialog-actions"><button class="btn btn-primary" data-action="play-dialog" data-dlg="${di}">▶ Putar dialog</button><button class="btn btn-secondary" data-action="audio-stop">■</button></div></div>
      <div class="dialogue-list">${dlg.lines.map((line, i) => `<article class="dialogue-line ${i % 2 === 0 ? "left" : "right"}"><div class="speaker-tag arabic" lang="ar" dir="rtl">${escapeHTML(line.speaker)}</div><p class="arabic" lang="ar" dir="rtl">${escapeHTML(line.arabic)}</p><p class="translation ${showMeaning ? "" : "hidden-meaning"}">${escapeHTML(line.meaning)}</p>${audioBtn(line.arabic, "", line.voice)}</article>`).join("")}</div>
      ${dlg.notes?.length ? `<div class="tip-box"><b>Catatan</b>${dlg.notes.map((n) => `<p>${escapeHTML(n)}</p>`).join("")}</div>` : ""}</div>`).join("")}
    <div class="tip-box"><b>Petunjuk belajar</b><p>Ikuti dialog dari awal sampai akhir. Ulangi setiap kalimat dengan suara lantang, lalu peragakan bersama temanmu.</p></div>
    <button class="btn btn-primary" data-action="complete-section" data-unit="${unit.id}" data-section="hiwar">${sectionDone(unit.id, "hiwar") ? "✓ Bagian sudah selesai" : "Tandai Hiwar selesai +10 XP"}</button>
    </section><aside class="panel side-note"><span class="side-note-icon">🎧</span><h3>Dengarkan</h3><p>${escapeHTML(audioStatusLine())}</p><hr/><b>Halaman buku</b><p>Unit ${unit.number} · halaman ${unit.pages}</p></aside></div>`;
}

function renderIstima(unit) {
  const questions = ISTIMA_QUESTIONS[unit.id] || [];
  const answered = Object.keys(istimaSelections).length;
  const score = questions.reduce((sum, q, i) => sum + (Number(istimaSelections[i]) === q.a ? 1 : 0), 0);
  const dlg = unit.d.hiwar[activeDialogue] || unit.d.hiwar[0];
  const transcript = showIstimaTranscript
    ? `<div class="dialogue-list istima-transcript" data-seq="istima">${dlg.lines.map((line, i) => `<article class="dialogue-line ${i % 2 === 0 ? "left" : "right"}"><div class="speaker-tag arabic" lang="ar" dir="rtl">${escapeHTML(line.speaker)}</div><p class="arabic" lang="ar" dir="rtl">${escapeHTML(line.arabic)}</p><p class="translation">${escapeHTML(line.meaning)}</p>${audioBtn(line.arabic, "", line.voice)}</article>`).join("")}</div>`
    : `<div class="listening-blind"><span>🙉</span><b>Mode menyimak tanpa teks</b><p>Dengarkan dialog terlebih dahulu tanpa melihat transkrip. Setelah itu, buka teks untuk memeriksa pemahamanmu.</p></div>`;
  return `<div class="lesson-grid"><section class="panel lesson-main">
    <div class="panel-heading"><div><span class="eyebrow">مَهَارَةُ الِاسْتِمَاعِ</span><h2>Istima' · Menyimak</h2><p>Pilih dialog, dengarkan, lalu jawab pertanyaan berdasarkan informasi yang kamu dengar.</p></div><span class="large-lesson-icon">🎧</span></div>
    <div class="dialog-picker">${unit.d.hiwar.map((x, i) => `<button class="pick-chip ${i === activeDialogue ? "active" : ""}" data-action="istima-dialog" data-index="${i}"><span>Dialog ${i + 1}</span><small class="arabic" lang="ar" dir="rtl">${escapeHTML(x.title)}</small></button>`).join("")}</div>
    <div class="istima-player"><div class="istima-player-art">🔊</div><div class="istima-player-content"><b class="arabic" lang="ar" dir="rtl">${escapeHTML(dlg.title)}</b><small>${dlg.lines.length} baris dialog · Bahasa Arab</small>
      <div class="istima-voice-controls">${speedControl()}</div>
      <div class="istima-controls"><button class="btn btn-primary" data-action="istima-play-all">▶ Dengarkan dialog</button><button class="btn btn-secondary" data-action="audio-pause">Ⅱ Jeda</button><button class="btn btn-secondary" data-action="audio-resume">▶ Lanjutkan</button><button class="btn btn-secondary" data-action="audio-stop">■ Berhenti</button></div></div></div>
    <div class="voice-status ${sound.clipCount() || sound.speechSupported() ? "voice-ready" : "voice-missing"}"><b>Status audio</b><p>${escapeHTML(audioStatusLine())}</p></div>
    <div class="istima-transcript-heading"><div><b>Transkrip dialog</b><small>Coba dengarkan sebelum membuka teks.</small></div><button class="btn btn-secondary" data-action="toggle-istima-transcript">${showIstimaTranscript ? "Sembunyikan teks" : "Tampilkan teks"}</button></div>
    ${transcript}
    <section class="istima-question-area"><div class="panel-heading"><div><span class="eyebrow">فَهْمُ الْمَسْمُوْعِ</span><h3>Uji pemahaman menyimak</h3><p>Jawab ${questions.length} pertanyaan berdasarkan dialog-dialog unit ini.</p></div><span class="subtle-pill">${answered}/${questions.length} dijawab</span></div>
      ${questions.map((q, i) => `<fieldset class="question-card"><legend><span class="question-number">${i + 1}</span>${escapeHTML(q.q)}</legend><div class="answer-options">${q.choices.map((choice, j) => `<label class="answer-option ${istimaChecked && j === q.a ? "correct" : istimaChecked && Number(istimaSelections[i]) === j && j !== q.a ? "incorrect" : ""}"><input type="radio" name="istima-${unit.id}-${i}" value="${j}" data-istima-option="${i}" ${Number(istimaSelections[i]) === j ? "checked" : ""} ${istimaChecked ? "disabled" : ""}/><span>${escapeHTML(choice)}</span>${istimaChecked && j === q.a ? "<b>✓</b>" : ""}</label>`).join("")}</div>${istimaChecked ? `<div class="answer-explanation"><b>${Number(istimaSelections[i]) === q.a ? "Tepat!" : "Belum tepat."}</b> ${escapeHTML(q.why)}</div>` : ""}</fieldset>`).join("")}
      ${istimaChecked ? `<div class="quiz-result"><span>HASIL ISTIMA'</span><strong>${score}/${questions.length}</strong><p>${score === questions.length ? "Mumtaz! Kamu menangkap semua informasi utama." : "Bagus! Dengarkan kembali dialog dan perhatikan bagian yang belum tepat."}</p><button class="btn btn-secondary" data-action="reset-istima">Ulangi latihan menyimak</button></div>` : `<div class="quiz-actions"><button class="btn btn-primary" data-action="check-istima" data-unit="${unit.id}" ${answered !== questions.length ? "disabled" : ""}>Periksa jawaban</button><small>Jawab berdasarkan dialog yang kamu dengarkan.</small></div>`}
    </section>
    <button class="btn btn-primary" data-action="complete-section" data-unit="${unit.id}" data-section="istima">${sectionDone(unit.id, "istima") ? "✓ Istima' sudah selesai" : "Tandai Istima' selesai +10 XP"}</button>
  </section><aside class="panel side-note"><span class="side-note-icon">👂</span><h3>Strategi menyimak</h3><ol><li>Dengarkan dialog satu kali tanpa membaca teks.</li><li>Tangkap kata kunci seperti nama, kegiatan, dan alasan.</li><li>Dengarkan kembali bagian yang belum jelas.</li><li>Jawab pertanyaan, lalu cocokkan dengan transkrip.</li></ol><hr/><b>Tentang audio</b><p>Suara dibuat dari teks dialog buku dengan suara sintetis Arab, bukan rekaman penutur asli.</p></aside></div>`;
}

function renderMufradat(unit) {
  const all = unit.vocabFull;
  const word = all[flashIndex % all.length];
  return `<div class="lesson-grid"><section class="panel lesson-main"><div class="panel-heading"><div><span class="eyebrow">بِنَاءُ الْمَفْرَدَاتِ</span><h2>Mufradat · Kosakata</h2><p>Kenali kata, baca artinya, dan dengarkan pengucapannya.</p></div><span class="subtle-pill">${all.length} kosakata</span></div>
    <div class="flashcard-area"><button class="flashcard ${flashRevealed ? "revealed" : ""}" data-action="flash-reveal"><small>KARTU KOSAKATA · ${flashIndex + 1}/${all.length} · ${escapeHTML(word.group)}</small><strong class="arabic" lang="ar" dir="rtl">${escapeHTML(word.ar)}</strong><span>${flashRevealed ? escapeHTML(word.id) : "Ketuk kartu untuk melihat arti"}</span>${flashRevealed && word.ex ? `<span class="flash-ex"><b class="arabic" lang="ar" dir="rtl">${escapeHTML(word.ex.ar)}</b><br>${escapeHTML(word.ex.id)}</span>` : ""}<em>${flashRevealed ? "Arti ditampilkan" : "Buka kartu ↻"}</em></button><div class="flash-controls"><button class="btn btn-secondary" data-action="flash-prev">← Sebelumnya</button><button class="btn btn-secondary" data-action="speak" data-text="${escapeHTML(word.ar)}">🔊 Dengarkan</button><button class="btn btn-primary" data-action="flash-next">Berikutnya →</button></div></div>
    <div class="vocab-search"><input type="search" data-vocab-filter placeholder="Cari kosakata (Arab atau arti)..." aria-label="Cari kosakata"/></div>
    ${unit.d.mufradat.map((g) => `<div class="vocab-group"><h3 class="vocab-group-title">${escapeHTML(g.title)} <small>${g.items.length} kata</small></h3>${g.note ? `<p class="group-note">${escapeHTML(g.note)}</p>` : ""}<div class="vocab-cards">${g.items.map((it, i) => { const learned = Boolean(state.learned?.[it.ar]); return `<article class="vocab-card c${i % 4} ${learned ? "learned" : ""}"><b class="vc-ar arabic" lang="ar" dir="rtl">${escapeHTML(it.ar)}</b><span class="vc-id">${escapeHTML(it.id)}</span><button class="vc-audio" data-action="speak" data-text="${escapeHTML(it.ar)}">🔊 Dengar Audio</button>${it.ex ? `<details class="vc-ex"><summary>Contoh kalimat</summary><span class="arabic" lang="ar" dir="rtl">${escapeHTML(it.ex.ar)}</span>${audioBtn(it.ex.ar, 'title="Putar kalimat contoh"').replace("🔊", "▶")}<small>${escapeHTML(it.ex.id)}</small></details>` : ""}<button class="vc-learn" data-action="learn-word" data-word="${escapeHTML(it.ar)}">${learned ? "✓ Selesai dipelajari" : "○ Belum dipelajari"}</button></article>`; }).join("")}</div></div>`).join("")}
    <button class="btn btn-primary" data-action="complete-section" data-unit="${unit.id}" data-section="mufradat">${sectionDone(unit.id, "mufradat") ? "✓ Bagian sudah selesai" : "Tandai Mufradat selesai +10 XP"}</button>
    </section><aside class="panel side-note"><span class="side-note-icon">🧠</span><h3>Tips menghafal</h3><p>Ucapkan kata Arab tiga kali, tutup artinya, lalu coba ingat kembali maknanya.</p><div class="mini-count"><strong>${all.length}</strong><small>kata untuk dipelajari</small></div><small>🔊 memutar kata, ▶ memutar kalimat contoh.</small></aside></div>`;
}

function renderTable(t) {
  if (!t) return "";
  const cell = (c) => { const s = String(c ?? ""); return isPureArabic(s) ? `<td class="arabic-cell" lang="ar" dir="rtl" data-action="speak" data-text="${escapeHTML(s)}" title="Ketuk untuk mendengar">${escapeHTML(s)}</td>` : `<td>${escapeHTML(s)}</td>`; };
  return `<div class="table-scroll"><table class="grammar-table">${t.caption ? `<caption>${escapeHTML(t.caption)}</caption>` : ""}<thead><tr>${t.headers.map((h) => `<th>${escapeHTML(h)}</th>`).join("")}</tr></thead><tbody>${t.rows.map((r) => `<tr>${r.map(cell).join("")}</tr>`).join("")}</tbody></table></div>`;
}

function renderTarkib(unit) {
  const g = unit.d.tarkib;
  return `<div class="lesson-grid"><section class="panel lesson-main"><div class="panel-heading"><div><span class="eyebrow">التَّرْكِيْبُ</span><h2 class="arabic" lang="ar" dir="rtl">${escapeHTML(g.title)}</h2><p>${escapeHTML(g.intro || "")}</p></div><span class="large-lesson-icon">🧩</span></div>
    ${g.sections.map((s, si) => `<article class="tarkib-section ${s.extra ? "extra" : ""}"><h3><span class="sec-no">${si + 1}</span>${escapeHTML(s.heading)} ${extraBadge(s.extra)}</h3>
      ${(s.body || []).map((p) => `<p>${escapeHTML(p)}</p>`).join("")}
      ${s.rules?.length ? `<div class="rule-list">${s.rules.map((r, i) => `<div class="rule-row"><span>${i + 1}</span><p>${escapeHTML(r)}</p></div>`).join("")}</div>` : ""}
      ${(Array.isArray(s.table) ? s.table : [s.table]).map(renderTable).join("")}
      ${s.examples?.length ? `<div class="example-box"><h4>Contoh</h4>${s.examples.map((ex) => `<div class="example-row"><p class="arabic" lang="ar" dir="rtl">${escapeHTML(ex.ar)}</p><small>${escapeHTML(ex.id)}</small>${audioBtn(ex.ar)}</div>`).join("")}</div>` : ""}
      ${s.tip ? `<div class="tip-box"><b>Catatan</b><p>${escapeHTML(s.tip)}</p></div>` : ""}</article>`).join("")}
    ${g.memory ? `<div class="tip-box gold-tip"><b>Pengingat</b><p>${escapeHTML(g.memory)}</p></div>` : ""}
    <button class="btn btn-primary" data-action="complete-section" data-unit="${unit.id}" data-section="tarkib">${sectionDone(unit.id, "tarkib") ? "✓ Bagian sudah selesai" : "Tandai Tarkib selesai +10 XP"}</button>
    </section><aside class="panel side-note"><span class="side-note-icon">💡</span><h3>Belajar tata bahasa</h3><p>Perhatikan bentuk kata pada contoh, bukan hanya terjemahannya. Coba buat satu kalimat baru dengan pola yang sama.</p><small>Bagian bertanda “Pengayaan” melengkapi penjelasan buku. Ketuk sel tabel berbahasa Arab untuk mendengarnya.</small></aside></div>`;
}

function renderQiraah(unit) {
  const d = unit.d, texts = d.qiraah, p = d.produksi;
  return `<div class="lesson-grid"><section class="panel lesson-main"><div class="panel-heading"><div><span class="eyebrow">النَّصُّ الْوَصْفِيُّ</span><h2>Qira'ah · Teks Bacaan</h2><p>${texts.length} teks bacaan beserta pertanyaan pemahaman.</p></div><div class="heading-actions">${speedControl()}</div></div>
    ${texts.map((t, ti) => `<div class="reading-block" data-seq="r${ti}"><div class="dialog-head"><div><h3 class="arabic" lang="ar" dir="rtl">${escapeHTML(t.title)}</h3><small>${escapeHTML(t.genre || "")}</small></div><div class="dialog-actions"><button class="btn btn-primary" data-action="play-reading" data-text-index="${ti}">▶ Putar bacaan</button><button class="btn btn-secondary" data-action="audio-stop">■</button></div></div>
      <div class="reading-card">${t.paragraphs.map((para) => `<div class="reading-para"><p class="arabic reading-text" lang="ar" dir="rtl">${escapeHTML(para.ar)} ${audioBtn(para.ar)}</p><p class="translation ${showMeaning ? "" : "hidden-meaning"}">${escapeHTML(para.id)}</p></div>`).join("")}</div>
      ${t.questions?.length ? `<div class="comprehension-box"><b>Pertanyaan pemahaman</b>${t.questions.map((q, qi) => { const key = `${ti}-${qi}`; return `<div class="qa-item"><p>${qi + 1}. ${escapeHTML(q.q)}</p><button class="btn btn-secondary" data-action="toggle-qa" data-key="${key}">${readingRevealed[key] ? "Sembunyikan jawaban" : "Lihat contoh jawaban"}</button>${readingRevealed[key] ? `<div class="answer-reveal">${escapeHTML(q.a)}</div>` : ""}</div>`; }).join("")}</div>` : ""}</div>`).join("")}
    <div class="tip-box"><button class="btn btn-secondary" data-action="toggle-meaning">${showMeaning ? "Sembunyikan terjemah" : "Tampilkan terjemah"}</button></div>
    ${p ? `<article class="produksi-block"><h3>✍️ ${escapeHTML(p.title)}</h3><p><b>Instruksi</b></p><ol class="detail-list">${p.instructions.map((x) => `<li>${escapeHTML(x)}</li>`).join("")}</ol>${p.format?.length ? `<div class="format-grid">${p.format.map((f) => `<div class="format-card"><b>${escapeHTML(f.label)}</b><p>${escapeHTML(f.template)}</p></div>`).join("")}</div>` : ""}${p.sample ? `<div class="example-box"><h4>Contoh teks</h4><div class="example-row"><p class="arabic" lang="ar" dir="rtl">${escapeHTML(p.sample.ar)}</p><small>${escapeHTML(p.sample.id)}</small>${audioBtn(p.sample.ar)}</div></div>` : ""}<p class="group-note">Selamat menulis! Semangat berkreasi dengan bahasa Arab!</p></article>` : ""}
    <button class="btn btn-primary" data-action="complete-section" data-unit="${unit.id}" data-section="qiraah">${sectionDone(unit.id, "qiraah") ? "✓ Bagian sudah selesai" : "Tandai Qira'ah selesai +10 XP"}</button>
    </section><aside class="panel side-note"><span class="side-note-icon">📚</span><h3>Strategi membaca</h3><ol><li>Baca teks secara perlahan.</li><li>Tandai kosakata yang belum dipahami.</li><li>Temukan informasi penting.</li><li>Jawab pertanyaan berdasarkan bacaan.</li></ol></aside></div>`;
}

function renderLatihan(unit) {
  const sets = unit.d.latihan;
  const set = sets[quizSet] || sets[0];
  const questions = set.items;
  const answered = Object.keys(quizSelections).length;
  const score = questions.reduce((sum, q, i) => sum + (Number(quizSelections[i]) === q.a ? 1 : 0), 0);
  return `<div class="panel quiz-panel"><div class="panel-heading"><div><span class="eyebrow">التَّقْوِيْمُ</span><h2>Latihan Formatif · Unit ${unit.number}</h2><p>${sets.length} set latihan, total ${unit.quiz.length} soal. Pilih jawaban yang paling tepat; pembahasan muncul setelah kamu memeriksa hasil.</p></div><div class="quiz-score-pill">${answered}/${questions.length} dijawab</div></div>
    <div class="dialog-picker quiz-sets">${sets.map((s, i) => `<button class="pick-chip ${i === quizSet ? "active" : ""}" data-action="quiz-set" data-index="${i}"><span>Set ${i + 1}</span><small>${s.items.length} soal</small></button>`).join("")}</div>
    <div class="set-title"><b>${escapeHTML(set.title)}</b> ${sourceBadge(set.source)}<p>${escapeHTML(set.instruction || "")}</p></div>
    <div class="quiz-progress">${progressBar((answered / questions.length) * 100)}</div>
    <div class="question-list">${questions.map((q, i) => `<fieldset class="question-card"><legend><span class="question-number">${i + 1}</span><span ${hasArabic(q.q) && !/[A-Za-z]{3,}/.test(q.q) ? 'class="arabic" lang="ar" dir="rtl"' : ""}>${escapeHTML(q.q)}</span></legend><div class="answer-options">${q.choices.map((choice, j) => `<label class="answer-option ${quizChecked && j === q.a ? "correct" : quizChecked && Number(quizSelections[i]) === j && j !== q.a ? "incorrect" : ""}"><input type="radio" name="q-${unit.id}-${quizSet}-${i}" value="${j}" data-quiz-option="${i}" ${Number(quizSelections[i]) === j ? "checked" : ""} ${quizChecked ? "disabled" : ""}/><span ${isPureArabic(choice) ? 'class="arabic" lang="ar" dir="rtl"' : ""}>${escapeHTML(choice)}</span>${quizChecked && j === q.a ? "<b>✓</b>" : ""}</label>`).join("")}</div>${quizChecked ? `<div class="answer-explanation"><b>${Number(quizSelections[i]) === q.a ? "Tepat!" : "Belum tepat."}</b> ${escapeHTML(q.why)}</div>` : ""}</fieldset>`).join("")}</div>
    ${quizChecked ? `<div class="quiz-result"><span>HASIL SET ${quizSet + 1}</span><strong>${score}/${questions.length}</strong><p>${score === questions.length ? "Mumtaz! Semua jawabanmu benar." : score >= questions.length * 0.6 ? "Bagus! Pelajari kembali bagian yang belum tepat." : "Tetap semangat. Baca materi lagi lalu coba kembali."}</p><button class="btn btn-secondary" data-action="reset-quiz">Ulangi set ini</button>${quizSet < sets.length - 1 ? `<button class="btn btn-primary" data-action="quiz-set" data-index="${quizSet + 1}">Set berikutnya →</button>` : ""}</div>` : `<div class="quiz-actions"><button class="btn btn-primary" data-action="check-quiz" data-unit="${unit.id}" ${answered === 0 ? "disabled" : ""}>Periksa Jawaban</button><small>Jawab sesuai pemahamanmu sendiri.</small></div>`}
    </div>`;
}

function renderRefleksi(unit) {
  const saved = state.reflections[unit.id] || "";
  const statements = unit.d.refleksi?.statements || [];
  return `<div class="lesson-grid"><section class="panel lesson-main"><div class="panel-heading"><div><span class="eyebrow">REFLEKSI DIRI</span><h2>Renungkan Pembelajaranmu</h2><p>Jawablah dengan jujur setelah mempelajari Unit ${unit.number}: ${unit.title}.</p></div><span class="large-lesson-icon">🌱</span></div>
    ${statements.length ? `<div class="info-block"><h3>Setelah saya belajar tentang ${escapeHTML(unit.title.toLowerCase())}:</h3><ol class="detail-list">${statements.map((s) => `<li>${escapeHTML(s)}</li>`).join("")}</ol></div>` : ""}
    <div class="reflection-prompts">${unit.reflection.map((item, i) => `<div class="reflection-prompt"><span>${i + 1}</span><p>${escapeHTML(item)}</p></div>`).join("")}</div>
    <label class="field-label" for="reflection-text">Catatan refleksimu</label><textarea id="reflection-text" class="reflection-input" placeholder="Tuliskan hal yang sudah kamu pahami, hal yang masih sulit, dan rencana belajarmu berikutnya...">${escapeHTML(saved)}</textarea>
    <div class="reflection-actions"><button class="btn btn-primary" data-action="save-reflection" data-unit="${unit.id}">Simpan Refleksi</button><button class="btn btn-secondary" data-action="complete-section" data-unit="${unit.id}" data-section="refleksi">${sectionDone(unit.id, "refleksi") ? "✓ Refleksi selesai" : "Tandai refleksi selesai"}</button></div>
    </section><aside class="panel side-note"><span class="side-note-icon">💚</span><h3>Belajar dengan sadar</h3><p>Refleksi membantumu melihat perkembangan, menyadari kesulitan, dan menentukan langkah belajar berikutnya.</p><small>Jawaban refleksi tersimpan pada perangkat ini atau database jika integrasi cloud telah diaktifkan.</small></aside></div>`;
}

function renderUnit() {
  const unit = unitById(activeUnitId);
  const section = SECTION_LABELS.find((s) => s.id === activeSection) || SECTION_LABELS[0];
  const renderers = { kamus: games.renderKamusUnit, tujuan: renderTujuan, hiwar: renderHiwar, istima: renderIstima, mufradat: renderMufradat, tarkib: renderTarkib, qiraah: renderQiraah, latihan: renderLatihan, refleksi: renderRefleksi };
  const content = (renderers[activeSection] || renderHiwar)(unit);
  const pct = unitPercent(unit.id);
  return `<main class="page unit-page">
    <button class="back-link" data-action="navigate" data-view="materi">← Kembali ke semua unit</button>
    <section class="unit-hero sec-${section.id} ${unit.color}"><div class="uh-copy"><span class="eyebrow">UNIT ${unit.number} · HALAMAN ${unit.pages}</span><h1><span class="uh-ar" lang="ar" dir="rtl">${section.arabic}</span> — ${escapeHTML(section.label)}</h1><p>${escapeHTML(section.id === "tujuan" ? unit.intro : `${section.sub}. Unit ${unit.number}: ${unit.title}.`)}</p><div class="uh-progress"><div><b>Unit ${unit.number} · ${escapeHTML(unit.title)} <span lang="ar" dir="rtl">${unit.arabic}</span></b><small>${completedCount(unit.id)} dari 6 bagian inti selesai</small>${progressBar(pct)}</div><span class="uh-medal">${pct === 100 ? "🏅" : "⭐"}<b>${pct}%</b></span></div></div><div class="unit-hero-icon">${art("hero-pair", `<span>${unit.icon}</span>`, "unit-hero-art")}</div></section>
    <nav class="lesson-tabs" aria-label="Bagian pembelajaran">${SECTION_LABELS.map((s) => `<button class="lesson-tab ${activeSection === s.id ? "active" : ""} ${sectionDone(unit.id, s.id) ? "done" : ""}" data-action="change-section" data-section="${s.id}"><span>${s.icon}</span><b>${s.label}</b><small lang="ar" dir="rtl">${s.arabic}</small>${sectionDone(unit.id, s.id) ? "<i>✓</i>" : ""}</button>`).join("")}</nav>
    <div class="active-section-title"><div><span>${section.icon}</span><div><h2>${section.label}</h2><small>${section.sub} · Unit ${unit.number}</small></div></div><span class="page-reference">Rujukan buku: hlm. ${unit.pages}</span></div>
    ${content}
    <div class="unit-switcher"><button class="btn btn-secondary" data-action="prev-unit" ${unit.number === 1 ? "disabled" : ""}>← Unit sebelumnya</button><button class="btn btn-secondary" data-action="next-unit" ${unit.number === 4 ? "disabled" : ""}>Unit berikutnya →</button></div>
  </main>`;
}

function renderQuizzes() {
  return `<main class="page"><section class="page-title-row"><div><span class="eyebrow">ASESMEN FORMATIF</span><h1>Latihan dan Kuis</h1><p>Kerjakan soal singkat setelah mempelajari materi setiap unit.</p></div><div class="book-year">✍️ <span>Latihan mandiri<br><b>4 unit · ${UNITS.reduce((n,u)=>n+u.quiz.length,0)} soal</b></span></div></section>
    <div class="quiz-unit-grid">${UNITS.map(unit=>`<article class="quiz-unit-card ${unit.color}"><div class="quiz-unit-icon">${unit.icon}</div><span class="eyebrow">UNIT ${unit.number}</span><h2>${unit.title}</h2><p class="arabic" lang="ar" dir="rtl">${unit.arabic}</p><small>${unit.quiz.length} soal pilihan ganda</small><button class="btn btn-primary full-width" data-action="open-unit" data-unit="${unit.id}" data-section="latihan">Mulai latihan ↗</button></article>`).join("")}</div>
  </main>`;
}

function renderProgress() {
  const recent = [...state.quizResults].reverse();
  const badges = [
    {icon:"📖",name:"Pembaca Tekun",desc:"Menyelesaikan bagian Qira'ah",earned:UNITS.some(u=>sectionDone(u.id,"qiraah"))},
    {icon:"🗂️",name:"Pengumpul Kata",desc:"Menyelesaikan Mufradat",earned:UNITS.some(u=>sectionDone(u.id,"mufradat"))},
    {icon:"✍️",name:"Pejuang Latihan",desc:"Menyelesaikan latihan",earned:state.quizResults.length>0},
    {icon:"🏆",name:"Penjelajah Unit",desc:"Menyelesaikan satu unit",earned:UNITS.some(u=>unitPercent(u.id)===100)}
  ];
  return `<main class="page"><section class="page-title-row"><div><span class="eyebrow">LAPORAN BELAJAR</span><h1>Progres Belajarmu</h1><p>Setiap langkah kecil adalah bagian dari kemajuan.</p></div><div class="level-pill">⭐ LEVEL ${Math.floor(state.xp/100)+1}</div></section>
    <section class="progress-summary"><div class="xp-orb">⭐<strong>${state.xp}</strong><small>XP</small></div><div class="summary-copy"><h2>Terus bertumbuh!</h2><p>Kamu telah menyelesaikan ${totalCompleted()} dari 24 bagian materi inti.</p>${progressBar(totalPercent())}<div class="summary-meta"><span>${totalPercent()}% progres keseluruhan</span><span>Streak: ${state.streakDays} hari</span></div></div></section>
    <section class="section-block"><div class="section-heading"><div><span class="eyebrow">CAPAIAN UNIT</span><h2>Progres per Unit</h2></div></div><div class="progress-unit-grid">${UNITS.map(u=>`<div class="panel progress-unit-card"><div class="mini-unit-icon ${u.color}">${u.icon}</div><div><b>Unit ${u.number}: ${u.title}</b><small>${completedCount(u.id)} / 6 bagian inti</small>${progressBar(unitPercent(u.id))}</div><strong>${unitPercent(u.id)}%</strong></div>`).join("")}</div></section>
    <section class="dashboard-grid"><section class="panel"><div class="panel-heading"><div><h2>Badge Pembelajaran</h2><p>Penghargaan dari aktivitas belajarmu.</p></div></div><div class="badge-grid">${badges.map(b=>`<div class="badge-item ${b.earned?"earned":"locked"}"><span>${b.icon}</span><b>${b.name}</b><small>${b.desc}</small><em>${b.earned?"Diperoleh":"Belum diperoleh"}</em></div>`).join("")}</div></section>
      <section class="panel"><div class="panel-heading"><div><h2>Riwayat Kuis</h2><p>Nilai dari latihan yang telah dikerjakan.</p></div></div>${recent.length?`<div class="history-list">${recent.map(r=>`<div class="history-row"><span>📝</span><div><b>${escapeHTML(r.unitTitle)}</b><small>${formatDate(r.at)}</small></div><strong>${r.score}/${r.total}</strong></div>`).join("")}</div>`:`<div class="empty-state"><span>📘</span><b>Belum ada nilai kuis</b><p>Kerjakan latihan untuk melihat hasilnya di sini.</p></div>`}</section></section>
  </main>`;
}

let wodRate = 1;
let studentLoginError = "", studentLoginName = "";
function renderStudentLogin() {
  const p = state.profile;
  if (p?.classId) {
    return `<main class="page auth-page"><section class="auth-card">
      <div class="auth-mark">🎓</div><span class="eyebrow">KELASKU</span>
      <h1>Halo, ${escapeHTML(p.joinedName || p.name)}!</h1>
      <p>Kamu terhubung ke kelas <b>${escapeHTML(p.joinedClassName || "")}</b> (kode <b>${escapeHTML(p.classCode || "")}</b>). Progres dan nilai latihanmu otomatis terlihat oleh gurumu.</p>
      <button class="btn btn-primary full-width" data-action="navigate" data-view="dashboard">Lanjut belajar ↗</button>
      <button class="text-link auth-back" data-action="student-leave">Keluar dari kelas ini</button>
      <div class="auth-footnote"><span>ℹ️</span><small>Jika keluar, progres di perangkat tetap ada, tetapi tidak lagi dikirim ke guru. Masuk lagi dengan kode yang sama akan tercatat sebagai entri baru.</small></div>
    </section></main>`;
  }
  return `<main class="page auth-page"><section class="auth-card">
    <div class="auth-mark">🎓</div><span class="eyebrow">AREA SISWA</span>
    <h1>Masuk Kelas</h1>
    <p>Masukkan namamu dan <b>kode kelas</b> dari gurumu. Tidak perlu email atau kata sandi.</p>
    ${studentLoginError ? `<div class="auth-error">${escapeHTML(studentLoginError)}</div>` : ""}
    <form data-form="student-login">
      <label class="field-label" for="sl-name">Nama</label><input id="sl-name" name="name" type="text" maxlength="40" required autocomplete="name" value="${escapeHTML(studentLoginName || (p?.name && p.name !== "Sahabat Madrasah" ? p.name : ""))}" placeholder="Nama lengkap / panggilan"/>
      <label class="field-label" for="sl-code">Kode kelas</label><input id="sl-code" name="classCode" type="text" maxlength="8" required autocomplete="off" style="text-transform:uppercase;letter-spacing:.12em" placeholder="Contoh: K7M2QX"/>
      <button class="btn btn-primary full-width" type="submit">Masuk ke Kelas ↗</button>
    </form>
    <button class="text-link auth-back" data-action="navigate" data-view="dashboard">Belajar mandiri tanpa kelas →</button>
    <div class="auth-footnote"><span>🔒</span><small>Gunakan nama yang sama setiap kali agar gurumu mudah mengenalimu. Identitasmu tersimpan di browser perangkat ini.</small></div>
  </section></main>`;
}

function renderTeacherLogin() {
  const isRegister = teacherAuthMode === "register";
  return `<main class="page auth-page"><section class="auth-card">
    <div class="auth-mark">👩‍🏫</div><span class="eyebrow">AREA KHUSUS PENGAJAR</span>
    <h1>${isRegister ? "Daftar Akun Guru" : "Login Guru"}</h1>
    <p>${isRegister ? "Buat akun pengajar. Gunakan email aktif untuk menerima tautan verifikasi." : "Masuk ke dashboard pengajar menggunakan akun yang sudah terdaftar."}</p>
    ${teacherLoginError ? `<div class="auth-error">${escapeHTML(teacherLoginError)}</div>` : ""}
    <form data-form="teacher-auth">
      ${isRegister ? `<label class="field-label" for="teacher-name">Nama lengkap</label><input id="teacher-name" name="name" type="text" autocomplete="name" required maxlength="100" placeholder="Nama lengkap guru"/>` : ""}
      <label class="field-label" for="teacher-email">Email guru</label><input id="teacher-email" name="email" type="email" autocomplete="email" required placeholder="nama@madrasah.sch.id"/>
      <label class="field-label" for="teacher-password">Kata sandi</label><input id="teacher-password" name="password" type="password" autocomplete="${isRegister ? "new-password" : "current-password"}" minlength="8" required placeholder="Minimal 8 karakter"/>
      <button class="btn btn-primary full-width" type="submit">${isRegister ? "Daftar sebagai Guru" : "Masuk ke Dashboard Guru"} ↗</button>
    </form>
    <button class="text-link auth-back" data-action="toggle-teacher-auth">${isRegister ? "Sudah punya akun? Login" : "Belum punya akun? Daftar sebagai Guru"}</button>
    <div class="auth-footnote"><span>🔒</span><small>Akun guru dikelola melalui Supabase Auth. Email harus diverifikasi sebelum dapat digunakan.</small></div>
    <button class="text-link auth-back" data-action="navigate" data-view="home">← Kembali ke beranda siswa</button>
  </section></main>`;
}

function renderTeacherMateri() {
  return `<section class="teacher-welcome"><div><span>PORTAL GURU</span><h2>Kelola kegiatan pembelajaran dengan terarah.</h2><p>Pilih unit untuk meninjau Hiwar, Istima', Mufradat, Tarkib, Qira'ah, latihan, dan refleksi.</p></div><div class="teacher-welcome-icon">📚</div></section>
    <div class="teacher-dashboard-grid">${UNITS.map(unit=>`<article class="panel teacher-unit-card"><div class="mini-unit-icon ${unit.color}">${unit.icon}</div><span class="eyebrow">UNIT ${unit.number} · HLM. ${unit.pages}</span><h2>${escapeHTML(unit.title)}</h2><p class="arabic" lang="ar" dir="rtl">${unit.arabic}</p><div class="teacher-unit-actions"><button class="btn btn-primary" data-action="open-unit" data-unit="${unit.id}" data-section="hiwar">Lihat materi</button><button class="btn btn-secondary" data-action="open-unit" data-unit="${unit.id}" data-section="istima">Buka Istima'</button></div></article>`).join("")}</div>
    <div class="teacher-grid"><section class="panel"><span class="side-note-icon">🧭</span><h2>Alur pembelajaran</h2><ol class="teacher-steps"><li>Awali dengan Hiwar untuk mengenalkan konteks percakapan.</li><li>Gunakan Istima' untuk melatih keterampilan menyimak.</li><li>Latih Mufradat dan pengucapan kosakata.</li><li>Bahas Tarkib dengan contoh yang tersedia.</li><li>Ajak siswa membaca Qira'ah dan mengerjakan latihan formatif.</li><li>Tutup pembelajaran dengan refleksi dan Mutiara Hikmah.</li></ol></section>
    <section class="panel"><span class="side-note-icon">☁️</span><h2>Status penyimpanan</h2><p>Data kelas, progres, dan nilai siswa disimpan di Supabase. Siswa bergabung memakai kode kelas dari tab <b>Kelas</b>.</p><div class="connection-state connected"><span></span>Supabase terhubung</div><a class="text-link inline-link" href="/SUPABASE-KELAS-PANDUAN.md" target="_blank" rel="noreferrer">Panduan pengaturan kelas ↗</a></section></div>
    <section class="panel teacher-note"><b>Catatan sumber materi</b><p>Materi mengacu pada Buku Siswa Bahasa Arab MTs Kelas VIII, Kementerian Agama RI (2025), Unit 1–4. Bagian Istima' menggunakan dialog tertulis pada buku sebagai bahan latihan menyimak; PDF yang diberikan tidak menyertakan rekaman audio.</p></section>`;
}

function renderTeacher() {
  return `<main class="page teacher-page">
    ${renderTeacherDashboard(teacherUi, teacherData, UNITS, renderTeacherMateri())}
  </main>`;
}

async function refreshTeacherData() {
  if (!teacherSession?.userId || teacherUi.loading) return;
  teacherUi.loading = true; teacherUi.error = "";
  if (view === "guru") render();
  try {
    teacherData = await classroom.loadTeacherData();
    if (teacherUi.classId !== "all" && !teacherData.classes.some((c) => c.id === teacherUi.classId)) teacherUi.classId = "all";
  } catch (error) {
    teacherUi.error = error.message;
  }
  teacherUi.loading = false;
  if (view === "guru") render();
}

function renderProfileModal() {
  return `<div class="modal-backdrop" data-action="close-profile"><form class="profile-modal" data-form="profile"><button type="button" class="modal-close" data-action="close-profile">×</button><span class="eyebrow">PROFIL BELAJAR</span><h2>Siapa nama panggilanmu?</h2><p>Isi namamu. Jika gurumu memberi <b>kode kelas</b>, masukkan juga agar progres dan nilaimu terlihat oleh guru.</p><label class="field-label" for="profile-name">Nama panggilan</label><input id="profile-name" name="name" maxlength="40" required value="${escapeHTML(state.profile?.name === "Sahabat Madrasah" ? "" : state.profile?.name || "")}" placeholder="Contoh: Ahmad"/><label class="field-label" for="profile-class">Kelas</label><select id="profile-class" name="className"><option value="VIII" ${state.profile?.className==="VIII"?"selected":""}>VIII</option><option value="VIII A" ${state.profile?.className==="VIII A"?"selected":""}>VIII A</option><option value="VIII B" ${state.profile?.className==="VIII B"?"selected":""}>VIII B</option><option value="VIII C" ${state.profile?.className==="VIII C"?"selected":""}>VIII C</option></select><label class="field-label" for="class-code">Kode kelas (dari guru)</label><input id="class-code" name="classCode" maxlength="8" autocomplete="off" style="text-transform:uppercase" value="${escapeHTML(state.profile?.classCode || "")}" placeholder="Contoh: K7M2QX"/>${state.profile?.classId ? `<small class="field-help joined-note">✅ Terhubung ke kelas <b>${escapeHTML(state.profile.joinedClassName || "")}</b>. Mengganti kode akan memindahkanmu ke kelas lain.</small>` : `<small class="field-help">Kosongkan jika belajar mandiri tanpa kelas.</small>`}<div class="auth-error class-join-error" hidden></div><label class="field-label" for="female-voice">Suara perempuan (dialog)</label><select id="female-voice" name="femaleVoice" data-female-voice>${(() => { const pref = sound.getFemalePref(), vs = sound.arabicVoices(), auto = sound.autoFemaleVoiceName(); return `<option value="auto" ${pref === "auto" ? "selected" : ""}>Otomatis${auto ? ` — ${escapeHTML(auto)}` : " (rekaman situs jika tidak ada suara perempuan di perangkat)"}</option><option value="clip" ${pref === "clip" ? "selected" : ""}>Rekaman situs</option>${vs.map((v) => `<option value="${escapeHTML(v.voiceURI)}" ${pref === v.voiceURI ? "selected" : ""}>${escapeHTML(v.name)}</option>`).join("")}`; })()}</select><button type="button" class="btn btn-secondary btn-sm" data-action="test-female-voice">🔊 Coba suara</button><small class="field-help">Browser Edge, Chrome, dan HP Android/iPhone biasanya punya suara perempuan Arab yang natural. Pilih yang terdengar paling pas.</small><label class="field-label" for="student-id">Kode penyimpanan siswa</label><input id="student-id" name="studentId" maxlength="40" value="${escapeHTML(state.profile?.studentId || "")}" placeholder="Gunakan kode unik, misalnya VIII-001"/><small class="field-help">Kode dibuat otomatis pada perangkat ini. Jika ingin melanjutkan progres dari perangkat lain saat database cloud aktif, gunakan kode yang sama. Kode ini belum memverifikasi identitas.</small><button class="btn btn-primary full-width" type="submit">Simpan Profil</button></form></div>`;
}

function render() {
  if (view === "guru" && !teacherSession?.userId) view = "teacher-login";
  if (view === "teacher-login" && teacherSession?.userId) view = "guru";
  const pages = {
    home: renderHome,
    dashboard: renderDashboard,
    materi: renderMaterials,
    unit: renderUnit,
    latihan: renderQuizzes,
    progress: renderProgress,
    "teacher-login": renderTeacherLogin,
    "student-login": renderStudentLogin,
    kamus: games.renderKamusPage,
    game: games.renderGamePage,
    guru: renderTeacher
  };
  document.body.classList.toggle("theme-game", view === "game");
  const content = (pages[view] || renderHome)();
  app.innerHTML = `${header()}${content}${footer()}${document.body.classList.contains("profile-open")?renderProfileModal():""}`;
}

function navigate(nextView) {
  if (nextView === "guru" && !teacherSession?.userId) nextView = "teacher-login";
  if (nextView === "guru" && teacherSession?.userId && !teacherData && !teacherUi.loading) setTimeout(refreshTeacherData, 0);
  if (nextView === "teacher-login" && teacherSession?.userId) nextView = "guru";
  if (nextView !== view) { games.leaveGame(); games.resetKamus(); }
  view = nextView;
  document.body.classList.remove("profile-open");
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openUnit(unitId, sectionId = "hiwar") {
  activeUnitId = unitById(unitId).id;
  activeSection = SECTION_LABELS.some(s=>s.id===sectionId) ? sectionId : "hiwar";
  flashIndex = 0;
  flashRevealed = false;
  quizSelections = {};
  quizChecked = false;
  showReadingAnswer = false;
  istimaSelections = {};
  istimaChecked = false;
  showIstimaTranscript = false;
  activeDialogue = 0; quizSet = 0; readingRevealed = {};
  sound.stop();
  view = "unit";
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function completeSection(unitId, sectionId) {
  const done = state.completedSections[unitId] || [];
  if (!done.includes(sectionId)) {
    state.completedSections[unitId] = [...done, sectionId];
    if (CORE_SECTIONS.includes(sectionId)) state.xp += 10;
    markStudyActivity();
    persist();
    toast(sectionId === "refleksi" ? "Refleksi ditandai selesai." : "Bagian selesai! Kamu mendapat 10 XP.");
  } else {
    toast("Bagian ini sudah ditandai selesai.", "info");
  }
  render();
}

function checkQuiz(unitId) {
  const unit = unitById(unitId);
  const set = unit.d.latihan[quizSet] || unit.d.latihan[0];
  const questions = set.items;
  if (!Object.keys(quizSelections).length) return;
  const score = questions.reduce((sum,q,i)=>sum+(Number(quizSelections[i])===q.a?1:0),0);
  quizChecked = true;
  const result = { kind: "latihan", setNo: quizSet + 1, unitId, unitTitle: `Unit ${unit.number}: ${unit.title} · Set ${quizSet + 1}`, score, total: questions.length, at: new Date().toISOString() };
  state.quizResults.push(result);
  state.xp += score * 5;
  markStudyActivity();
  const done = state.completedSections[unitId] || [];
  if (!done.includes("latihan")) {
    state.completedSections[unitId] = [...done, "latihan"];
    state.xp += 10;
  }
  persist();
  classroom.pushQuizResult(state, result).catch((error) => console.warn("Nilai belum tersimpan ke Supabase:", error));
  if (cloudEnabled()) saveCloudQuiz(state.profile.studentId, result).catch((error)=>console.warn("Kuis belum tersimpan ke cloud:",error));
  toast(`Kuis selesai: ${score}/${questions.length}. XP ditambahkan!`);
  render();
}

function refreshSpeechVoices() { /* suara bawaan hanya dipakai sebagai cadangan; dimuat oleh audio.js saat dibutuhkan */ }

function markSequence(container, index) {
  const nodes = container ? container.querySelectorAll(".dialogue-line, .reading-para") : [];
  nodes.forEach((node, k) => node.classList.toggle("playing", k === index));
  if (index >= 0) nodes[index]?.scrollIntoView({ block: "nearest", behavior: "smooth" });
}

function playLines(container, texts) {
  sound.playSequence(texts, { onStep: (i) => markSequence(container, i) }).then((ok) => {
    if (ok === false && sound.getMode() === "idle" && !sound.clipCount() && !sound.speechSupported()) toast("Audio tidak dapat diputar di browser ini.", "warning");
  });
}

function checkIstima(unitId) {
  const questions = ISTIMA_QUESTIONS[unitId] || [];
  if (Object.keys(istimaSelections).length !== questions.length) {
    toast("Jawab semua pertanyaan sebelum memeriksa hasil.", "warning");
    return;
  }
  const score = questions.reduce((sum, q, i) => sum + (Number(istimaSelections[i]) === q.a ? 1 : 0), 0);
  const unit = unitById(unitId);
  const result = { kind: "istima", unitId, unitTitle: `Istima' · Unit ${unit.number}: ${unit.title}`, score, total: questions.length, at: new Date().toISOString() };
  state.quizResults.push(result);
  state.xp += score * 5;
  const done = state.completedSections[unitId] || [];
  if (!done.includes("istima")) {
    state.completedSections[unitId] = [...done, "istima"];
    state.xp += 10;
  }
  markStudyActivity();
  persist();
  classroom.pushQuizResult(state, result).catch((error) => console.warn("Nilai Istima belum tersimpan ke Supabase:", error));
  if (cloudEnabled()) saveCloudQuiz(state.profile.studentId, result).catch((error) => console.warn("Hasil Istima belum tersimpan ke cloud:", error));
  istimaChecked = true;
  toast(`Latihan Istima' selesai: ${score}/${questions.length}.`);
  render();
}

async function handleTeacherAuth(form) {
  const submit = form.querySelector('button[type="submit"]');
  if (submit) { submit.disabled = true; submit.textContent = "Memproses..."; }
  teacherLoginError = "";
  const email = form.elements.email.value.trim().toLowerCase();
  const password = form.elements.password.value;
  try {
    if (teacherAuthMode === "register") {
      const fullName = form.elements.name.value.trim();
      const { data, error } = await supabase.auth.signUp({
        email, password,
        options: { data: { full_name: fullName, role: "teacher" } }
      });
      if (error) throw error;
      if (!data.session) {
        teacherLoginError = "Pendaftaran berhasil. Periksa email untuk verifikasi, lalu login kembali.";
        render();
        return;
      }
      await activateTeacherSession(data.user);
      toast("Pendaftaran guru berhasil.");
    } else {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      await activateTeacherSession(data.user);
      toast("Login guru berhasil.");
    }
  } catch (error) {
    teacherLoginError = error.message || "Autentikasi gagal. Periksa kembali data akun.";
    render();
  }
}

async function activateTeacherSession(user) {
  const { data: profile, error } = await supabase.from("profiles").select("id, role, full_name").eq("id", user.id).single();
  if (error) throw new Error("Profil akun belum tersedia. Pastikan SQL trigger profil sudah dipasang di Supabase.");
  if (profile.role !== "teacher" && profile.role !== "admin") {
    await supabase.auth.signOut();
    throw new Error("Akun ini bukan akun guru.");
  }
  teacherSession = { userId: user.id, email: user.email, fullName: profile.full_name, role: profile.role };
  sessionStorage.setItem("arabicTeacherSession", JSON.stringify(teacherSession));
  teacherData = null; teacherUi = { tab: "ringkasan", classId: "all", unitFilter: "all", expanded: null, loading: false, error: "", message: "" };
  refreshTeacherData();
  view = "guru";
  render();
}

async function restoreTeacherSession() {
  if (!teacherSession?.userId) return;
  const { data: { session }, error } = await supabase.auth.getSession();
  if (error || !session?.user || session.user.id !== teacherSession.userId) {
    teacherSession = null;
    sessionStorage.removeItem("arabicTeacherSession");
    if (view === "guru") view = "teacher-login";
    render();
    return;
  }
  try { await activateTeacherSession(session.user); }
  catch { teacherSession = null; sessionStorage.removeItem("arabicTeacherSession"); view = "teacher-login"; render(); }
}

function logoutTeacher() {
  sound.stop();
  supabase.auth.signOut();
  teacherSession = null; teacherData = null;
  sessionStorage.removeItem("arabicTeacherSession");
  view = "home";
  toast("Kamu sudah keluar dari portal guru.", "info");
  render();
}

function showProfile() {
  document.body.classList.add("profile-open");
  render();
}

app.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const action = button.dataset.action;
  if (action === "navigate") navigate(button.dataset.view);
  if (action === "teacher-logout") logoutTeacher();
  if (/^(game|susun|memori|dengar|kilat|kamus)-/.test(action)) games.handleGameAction(action, button);
  if (action === "teacher-tab") { teacherUi.tab = button.dataset.tab; teacherUi.expanded = null; teacherUi.message = ""; render(); }
  if (action === "teacher-refresh") refreshTeacherData();
  if (action === "teacher-open") { teacherUi.classId = button.dataset.class || "all"; teacherUi.tab = button.dataset.tab; teacherUi.expanded = null; render(); }
  if (action === "teacher-expand") { teacherUi.expanded = teacherUi.expanded === button.dataset.id ? null : button.dataset.id; render(); }
  if (action === "teacher-copy-code") { navigator.clipboard?.writeText(button.dataset.code).then(() => toast(`Kode ${button.dataset.code} disalin.`), () => toast(`Kode kelas: ${button.dataset.code}`, "info")); }
  if (action === "teacher-delete-class" && confirm(`Hapus kelas "${button.dataset.name}"? Daftar siswa di kelas ini ikut terhapus (data nilai siswa tidak dihapus dari akun siswa).`)) {
    classroom.deleteClass(button.dataset.class).then(() => { if (teacherUi.classId === button.dataset.class) teacherUi.classId = "all"; toast("Kelas dihapus."); return refreshTeacherData(); }).catch((error) => toast(error.message, "warning"));
  }
  if (action === "teacher-remove-student" && confirm(`Keluarkan ${button.dataset.name} dari kelas?`)) {
    classroom.removeStudent(button.dataset.id).then(() => { toast("Siswa dikeluarkan dari kelas."); return refreshTeacherData(); }).catch((error) => toast(error.message, "warning"));
  }
  if (action === "teacher-export" && teacherData) {
    const save = (blob, name) => { const link = document.createElement("a"); link.href = URL.createObjectURL(blob); link.download = name; document.body.appendChild(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(link.href), 4000); };
    const csvFallback = () => save(new Blob([buildCsv("rekap", teacherUi, teacherData, UNITS)], { type: "text/csv;charset=utf-8" }), `nilai-bahasa-arab-${dateKey()}.csv`);
    if (button.dataset.kind === "xlsx") {
      const label = button.textContent; button.disabled = true; button.textContent = "Menyiapkan Excel...";
      buildXlsx(teacherUi, teacherData, UNITS).then((blob) => save(blob, `nilai-bahasa-arab-${dateKey()}.xlsx`))
        .catch((error) => { toast(`${error.message} Mengunduh CSV sebagai gantinya.`, "error"); csvFallback(); })
        .finally(() => { button.disabled = false; button.textContent = label; });
    } else csvFallback();
  }
  if (action === "toggle-teacher-auth") { teacherAuthMode = teacherAuthMode === "login" ? "register" : "login"; teacherLoginError = ""; render(); }
  if (action === "open-unit") openUnit(button.dataset.unit, button.dataset.section || "hiwar");
  if (action === "change-section") {
    sound.stop(); games.resetKamus();
    activeSection = button.dataset.section; flashRevealed = false; quizSelections = {}; quizChecked = false; showReadingAnswer = false;
    istimaSelections = {}; istimaChecked = false; showIstimaTranscript = false; activeDialogue = 0; quizSet = 0; readingRevealed = {}; render();
  }
  if (action === "student-leave") {
    if (confirm("Keluar dari kelas ini?")) {
      classroom.leaveClass().finally(() => {
        const { userId, classId, classCode, joinedClassName, joinedName, ...rest } = state.profile || {};
        state.profile = rest; studentLoginError = ""; persist({ sync: false }); toast("Kamu sudah keluar dari kelas."); render();
      });
    }
  }
  if (action === "learn-word") { state.learned = state.learned || {}; const w = button.dataset.word; if (state.learned[w]) delete state.learned[w]; else { state.learned[w] = 1; state.xp += 1; } persist(); render(); }
  if (action === "daily-start") { navigate("game"); games.startGame("daily"); }
  if (action === "rate-cycle") { const rates = [0.75, 1, 1.25]; wodRate = rates[(rates.indexOf(wodRate) + 1) % rates.length]; sound.setRate(wodRate); render(); }
  if (action === "test-female-voice") { const f = document.querySelector("[data-female-voice]"); if (f) sound.setFemalePref(f.value); sound.play("السَّلَامُ عَلَيْكُمْ يَا فَاطِمَةُ. كَيْفَ حَالُكِ؟", "f"); }
  if (action === "profile") showProfile();
  if (action === "close-profile") {
    if (event.target.classList.contains("modal-backdrop") || button.classList.contains("modal-close")) { document.body.classList.remove("profile-open"); render(); }
  }
  if (action === "toggle-mobile-nav") document.querySelector("#mobile-nav")?.classList.toggle("open");
  if (action === "speak") sound.play(button.dataset.text || "", button.dataset.voice || "m");
  if (action === "play-dialog") { const unit = unitById(activeUnitId); playLines(button.closest("[data-seq]"), unit.d.hiwar[Number(button.dataset.dlg)].lines.map((l) => ({ text: l.arabic, voice: l.voice }))); }
  if (action === "play-reading") { const unit = unitById(activeUnitId); playLines(button.closest("[data-seq]"), unit.d.qiraah[Number(button.dataset.textIndex)].paragraphs.map((p) => p.ar)); }
  if (action === "istima-play-all") { const unit = unitById(activeUnitId); const dlg = unit.d.hiwar[activeDialogue] || unit.d.hiwar[0]; sound.playSequence(dlg.lines.map((l) => ({ text: l.arabic, voice: l.voice })), { onStep: (i) => markSequence(document.querySelector(".istima-transcript"), i) }); }
  if (action === "audio-pause") sound.pause();
  if (action === "audio-resume") sound.resume();
  if (action === "audio-stop") { sound.stop(); document.querySelectorAll(".playing").forEach((n) => n.classList.remove("playing")); }
  if (action === "istima-dialog") { sound.stop(); activeDialogue = Number(button.dataset.index) || 0; render(); }
  if (action === "toggle-meaning") { showMeaning = !showMeaning; render(); }
  if (action === "toggle-istima-transcript") { showIstimaTranscript = !showIstimaTranscript; render(); }
  if (action === "check-istima") checkIstima(button.dataset.unit);
  if (action === "reset-istima") { istimaSelections = {}; istimaChecked = false; render(); }
  if (action === "quiz-set") { quizSet = Number(button.dataset.index) || 0; quizSelections = {}; quizChecked = false; render(); window.scrollTo({ top: document.querySelector(".quiz-panel")?.offsetTop - 20 || 0, behavior: "smooth" }); }
  if (action === "toggle-qa") { readingRevealed[button.dataset.key] = !readingRevealed[button.dataset.key]; render(); }
  if (action === "complete-section") completeSection(button.dataset.unit, button.dataset.section);
  if (action === "flash-reveal") { flashRevealed = !flashRevealed; render(); }
  if (action === "flash-next") { flashIndex = (flashIndex + 1) % unitById(activeUnitId).vocabFull.length; flashRevealed = false; render(); sound.play(unitById(activeUnitId).vocabFull[flashIndex].ar); }
  if (action === "flash-prev") { flashIndex = (flashIndex - 1 + unitById(activeUnitId).vocabFull.length) % unitById(activeUnitId).vocabFull.length; flashRevealed = false; render(); sound.play(unitById(activeUnitId).vocabFull[flashIndex].ar); }
  if (action === "toggle-reading-answer") { showReadingAnswer = !showReadingAnswer; render(); }
  if (action === "check-quiz") checkQuiz(button.dataset.unit);
  if (action === "reset-quiz") { quizSelections = {}; quizChecked = false; render(); }
  if (action === "save-reflection") {
    const text = document.querySelector("#reflection-text")?.value.trim() || "";
    state.reflections[button.dataset.unit] = text;
    markStudyActivity();
    persist();
    toast("Refleksimu berhasil disimpan di progres belajar.");
    render();
  }
  if (action === "prev-unit") { const index = UNITS.findIndex(u=>u.id===activeUnitId); if(index>0) openUnit(UNITS[index-1].id, activeSection); }
  if (action === "next-unit") { const index = UNITS.findIndex(u=>u.id===activeUnitId); if(index<UNITS.length-1) openUnit(UNITS[index+1].id, activeSection); }
});

app.addEventListener("change", (event) => {
  if (event.target.matches("[data-teacher-class]")) { teacherUi.classId = event.target.value; teacherUi.expanded = null; render(); return; }
  if (event.target.matches("[data-teacher-unit]")) { teacherUi.unitFilter = event.target.value; render(); return; }
  if (event.target.matches("[data-audio-rate]")) { audioRate = Number(event.target.value) || 1; sound.setRate(audioRate); document.querySelectorAll("[data-audio-rate]").forEach((n) => { n.value = String(audioRate); }); }
  if (event.target.matches("[data-istima-option]")) {
    istimaSelections[event.target.dataset.istimaOption] = Number(event.target.value);
    const count = Object.keys(istimaSelections).length;
    const pill = document.querySelector(".istima-question-area .subtle-pill");
    if (pill) pill.textContent = `${count}/${(ISTIMA_QUESTIONS[activeUnitId] || []).length} dijawab`;
    const checkButton = document.querySelector('[data-action="check-istima"]');
    if (checkButton) checkButton.disabled = count !== (ISTIMA_QUESTIONS[activeUnitId] || []).length;
  }
  if (event.target.matches("[data-quiz-option]")) {
    quizSelections[event.target.dataset.quizOption] = Number(event.target.value);
    const count = Object.keys(quizSelections).length;
    const pill = document.querySelector(".quiz-score-pill");
    if (pill) pill.textContent = `${count}/${unitById(activeUnitId).d.latihan[quizSet].items.length} dijawab`;
    const track = document.querySelector(".quiz-progress .progress-track span");
    if (track) track.style.width = `${count/unitById(activeUnitId).d.latihan[quizSet].items.length*100}%`;
    const checkButton = document.querySelector('[data-action="check-quiz"]');
    if (checkButton) checkButton.disabled = count === 0;
  }
});

app.addEventListener("change", (event) => { if (event.target.matches("[data-female-voice]")) sound.setFemalePref(event.target.value); });
window.speechSynthesis?.addEventListener?.("voiceschanged", () => { if (document.body.classList.contains("profile-open")) render(); });

app.addEventListener("input", (event) => {
  if (event.target.matches("[data-kamus-search]")) { games.onKamusInput(event.target.value, event.target.closest("[data-kamus-scope]")); return; }
  if (!event.target.matches("[data-vocab-filter]")) return;
  const q = event.target.value.trim().toLowerCase();
  document.querySelectorAll(".vocab-group").forEach((group) => {
    let shown = 0;
    group.querySelectorAll(".vocab-card").forEach((row) => { const hit = !q || row.textContent.toLowerCase().includes(q); row.style.display = hit ? "" : "none"; if (hit) shown++; });
    group.style.display = shown ? "" : "none";
  });
});

app.addEventListener("submit", (event) => {
  if (event.target.matches('[data-form="teacher-auth"]')) {
    event.preventDefault();
    handleTeacherAuth(event.target);
    return;
  }
  if (event.target.matches('[data-form="teacher-class"]')) {
    event.preventDefault();
    const name = event.target.elements.name.value.trim();
    if (!name) return;
    classroom.createClass(name).then((created) => { teacherUi.classId = created.id; teacherUi.message = ""; toast(`Kelas ${created.name} dibuat. Kode: ${created.join_code}`); return refreshTeacherData(); })
      .catch((error) => { teacherUi.message = error.message; render(); });
    return;
  }
  if (event.target.matches('[data-form="student-login"]')) {
    event.preventDefault();
    const form = event.target;
    const name = form.elements.name.value.trim();
    const code = form.elements.classCode.value.trim().toUpperCase();
    if (!name || !code) return;
    const button = form.querySelector('button[type="submit"]'); button.disabled = true; button.textContent = "Menghubungkan...";
    classroom.joinClass(code, name).then((info) => {
      state.profile = { ...(state.profile || {}), name, className: info.joinedClassName, studentId: state.profile?.studentId || `siswa-${Date.now()}`, ...info, joinedName: name };
      studentLoginError = ""; persist(); classroom.pushProgress(state).catch(() => {});
      toast(`Berhasil masuk kelas ${info.joinedClassName}.`); navigate("dashboard");
    }).catch((error) => { studentLoginError = error.message; studentLoginName = name; render(); });
    return;
  }
  if (event.target.matches('[data-form="profile"]')) {
    event.preventDefault();
    const form = event.target;
    const name = form.elements.name.value.trim();
    const className = form.elements.className.value;
    const typedId = form.elements.studentId.value.trim();
    const code = (form.elements.classCode?.value || "").trim().toUpperCase();
    if (!name) return;
    const joined = { userId: state.profile?.userId, classId: state.profile?.classId, classCode: state.profile?.classCode, joinedClassName: state.profile?.joinedClassName, joinedName: state.profile?.joinedName };
    state.profile = { name, className, studentId: typedId || state.profile?.studentId || `siswa-${Date.now()}`, ...joined };
    const needJoin = code && (code !== joined.classCode || name !== (state.profile.joinedName || ""));
    const finish = (message, type) => { persist(); document.body.classList.remove("profile-open"); toast(message, type); render(); };
    if (!needJoin) { finish("Profil belajar disimpan."); return; }
    const button = form.querySelector('button[type="submit"]'); if (button) { button.disabled = true; button.textContent = "Menghubungkan ke kelas..."; }
    classroom.joinClass(code, name).then((info) => {
      state.profile = { ...state.profile, ...info, joinedName: name };
      classroom.pushProgress(state).catch(() => {});
      finish(`Berhasil bergabung ke kelas ${info.joinedClassName}.`);
    }).catch((error) => {
      if (button) { button.disabled = false; button.textContent = "Simpan profil"; }
      const box = form.querySelector(".class-join-error"); if (box) { box.textContent = error.message; box.hidden = false; }
    });
  }
});

render();
sound.loadManifest().then(() => { if (view === "unit") render(); });
hydrateCloud();
if ("speechSynthesis" in window) {
  speechVoices = window.speechSynthesis.getVoices() || [];
  speechVoicesLoaded = speechVoices.length > 0;
  window.speechSynthesis.addEventListener?.("voiceschanged", refreshSpeechVoices);
  setTimeout(refreshSpeechVoices, 1200);
}
restoreTeacherSession();
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch((error) => console.warn("Service worker belum aktif:", error)));
}
