import { BOOK_INFO, UNITS, SECTION_LABELS, ISTIMA_QUESTIONS } from "./data.js";
import { loadLocalState, saveLocalState, mergeRemoteState } from "./storage.js";
import { cloudEnabled, getCloudProgress, saveCloudProgress, saveCloudQuiz, teacherLogin, verifyTeacherSession } from "./api.js";

const app = document.querySelector("#app");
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
let istimaAudioAvailable = false;
let teacherLoginError = "";
let teacherSession = null;
try { teacherSession = JSON.parse(sessionStorage.getItem("arabicTeacherSession") || "null"); } catch (error) { teacherSession = null; }
if (teacherSession?.token) view = "guru";

const CORE_SECTIONS = ["hiwar", "istima", "mufradat", "tarkib", "qiraah", "latihan"];
const unitById = (id) => UNITS.find((unit) => unit.id === id) || UNITS[0];
const escapeHTML = (value = "") => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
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
  const teacherMode = Boolean(teacherSession?.token);
  const nav = teacherMode
    ? [["guru", "Dashboard Guru", "♧"], ["materi", "Materi", "▤"]]
    : [["home", "Beranda", "⌂"], ["dashboard", "Dashboard", "▦"], ["materi", "Materi", "▤"], ["latihan", "Latihan & Kuis", "✎"], ["progress", "Progres", "◔"], ["teacher-login", "Portal Guru", "♧"]];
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
        : `<button class="profile-chip" data-action="profile"><span class="avatar">${escapeHTML((state.profile?.name || "S").trim().slice(0,1).toUpperCase())}</span><span><b>${escapeHTML(state.profile?.name || "Siswa")}</b><small>Kelas ${escapeHTML(state.profile?.className || "VIII")}</small></span><span class="chevron">⌄</span></button>`}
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
  return `<article class="unit-card ${unit.color} ${compact ? "compact" : ""}">
    <div class="unit-card-top"><span class="unit-number">UNIT ${unit.number}</span><span class="unit-icon">${unit.icon}</span></div>
    <div class="unit-arabic" lang="ar" dir="rtl">${unit.arabic}</div>
    <h3>${unit.title}</h3>
    <p>${escapeHTML(unit.intro.slice(0, compact ? 76 : 112))}${unit.intro.length > (compact ? 76 : 112) ? "…" : ""}</p>
    <div class="unit-card-bottom"><span>${percent}% dipelajari</span><button class="circle-arrow" data-action="open-unit" data-unit="${unit.id}" aria-label="Buka unit ${unit.title}">↗</button></div>
    ${progressBar(percent)}
  </article>`;
}

function renderHome() {
  return `<main class="page home-page">
    <section class="hero">
      <div class="hero-copy">
        <span class="eyebrow"><span class="eyebrow-dot"></span> RUANG BELAJAR BAHASA ARAB · KELAS VIII</span>
        <h1>Belajar Bahasa Arab<br><em>Jadi Lebih Menyenangkan</em></h1>
        <p>Jelajahi dialog, kosakata, tata bahasa, bacaan, dan latihan interaktif berdasarkan buku Bahasa Arab MTs Kelas VIII.</p>
        <div class="hero-actions"><button class="btn btn-primary" data-action="navigate" data-view="dashboard">▶ Mulai Belajar</button><button class="btn btn-secondary" data-action="navigate" data-view="materi">Jelajahi Materi <span>↗</span></button></div>
        <div class="hero-note"><span>✓</span> Belajar bertahap · Latihan mandiri · Progres tersimpan</div>
      </div>
      <div class="hero-visual">
        <div class="hero-orbit orbit-one"></div><div class="hero-orbit orbit-two"></div>
        <div class="hero-student student-boy"><div class="student-head">👦🏻</div><span>أَهْلًا وَسَهْلًا</span></div>
        <div class="hero-student student-girl"><div class="student-head">👧🏻</div><span>هَيَّا نَتَعَلَّمُ</span></div>
        <div class="hero-book"><span>📗</span><div><b>اللُّغَةُ الْعَرَبِيَّةُ</b><small>Buku Bahasa Arab · VIII</small></div></div>
        <div class="floating-note note-one">💬 Hiwar</div><div class="floating-note note-two">⭐ +10 XP</div>
        <div class="mosque-silhouette"><span>☾</span>⌂⌂⌂⌂⌂</div>
      </div>
    </section>

    <section class="section-block">
      <div class="section-heading"><div><span class="eyebrow">MATERI PEMBELAJARAN</span><h2>Pilih Unit Pembelajaran</h2><p>Empat unit utama yang disusun sesuai urutan buku.</p></div><button class="text-link" data-action="navigate" data-view="materi">Lihat semua unit ↗</button></div>
      <div class="unit-grid">${UNITS.map((unit) => unitCard(unit)).join("")}</div>
    </section>

    <section class="section-block component-section">
      <div class="section-heading"><div><span class="eyebrow">ALUR BELAJAR</span><h2>Komponen Pembelajaran</h2><p>Belajar dengan alur yang terstruktur dan saling terhubung.</p></div></div>
      <div class="component-grid">
        ${SECTION_LABELS.map((section) => `<div class="component-tile"><span>${section.icon}</span><div><b>${section.label} <small lang="ar" dir="rtl">${section.arabic}</small></b><p>${section.sub}</p></div></div>`).join("")}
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
        <button class="activity-card" data-action="open-unit" data-unit="hobi" data-section="mufradat"><span class="activity-art green-art">🃏</span><b>Flashcard Kosakata</b><small>Hafalkan mufradat dengan kartu interaktif.</small><em>Coba sekarang ↗</em></button>
        <button class="activity-card" data-action="open-unit" data-unit="olahraga" data-section="istima"><span class="activity-art blue-art">🎧</span><b>Istima' · Latihan Menyimak</b><small>Dengarkan dialog bahasa Arab, lalu jawab pertanyaan pemahaman.</small><em>Coba sekarang ↗</em></button>
        <button class="activity-card" data-action="open-unit" data-unit="profesi" data-section="latihan"><span class="activity-art purple-art">🧩</span><b>Latihan Pemahaman</b><small>Uji pemahaman materi dengan soal pilihan ganda.</small><em>Coba sekarang ↗</em></button>
        <button class="activity-card" data-action="open-unit" data-unit="kesehatan" data-section="tarkib"><span class="activity-art gold-art">✍️</span><b>Kenali Pola Kalimat</b><small>Pelajari contoh dan aturan tata bahasa.</small><em>Coba sekarang ↗</em></button>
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

function renderHiwar(unit) {
  const allText = unit.dialogue.map(line => line.arabic).join(" ");
  return `<div class="lesson-grid"><section class="panel lesson-main"><div class="panel-heading"><div><span class="eyebrow">النشاط الأول</span><h2>${escapeHTML(unit.dialogueTitle)}</h2><p>Baca dialog, pahami maknanya, lalu dengarkan pengucapannya.</p></div><button class="btn btn-secondary" data-action="speak" data-text="${escapeHTML(allText)}">🔊 Dengarkan</button></div>
    <div class="dialogue-list">${unit.dialogue.map((line,i)=>`<article class="dialogue-line ${i%2===0?"left":"right"}"><div class="speaker-tag">${escapeHTML(line.speaker)}</div><p class="arabic" lang="ar" dir="rtl">${escapeHTML(line.arabic)}</p><p class="translation">${escapeHTML(line.meaning)}</p><button class="tiny-audio" data-action="speak" data-text="${escapeHTML(line.arabic)}" aria-label="Dengarkan kalimat">🔊</button></article>`).join("")}</div>
    <div class="tip-box"><b>Petunjuk belajar</b><p>Ikuti dialog dari awal sampai akhir. Coba ulangi setiap kalimat dengan suara lantang dan perhatikan ungkapan yang digunakan.</p></div>
    <button class="btn btn-primary" data-action="complete-section" data-unit="${unit.id}" data-section="hiwar">${sectionDone(unit.id,"hiwar")?"✓ Bagian sudah selesai":"Tandai Hiwar selesai +10 XP"}</button>
    </section><aside class="panel side-note"><span class="side-note-icon">🎧</span><h3>Latihan menyimak</h3><p>Gunakan tombol audio untuk mendengar pembacaan teks Arab melalui fitur suara pada browser/perangkatmu.</p><small>Suara bergantung pada dukungan Arabic voice di perangkat.</small><hr/><b>Halaman buku</b><p>Unit ${unit.number} · halaman ${unit.pages}</p></aside></div>`;
}

function getArabicVoices() {
  const voices = speechVoices.length ? speechVoices : (window.speechSynthesis?.getVoices?.() || []);
  return voices.filter((voice) => String(voice.lang || "").toLowerCase().startsWith("ar"));
}

function renderIstima(unit) {
  const questions = ISTIMA_QUESTIONS[unit.id] || [];
  const answered = Object.keys(istimaSelections).length;
  const score = questions.reduce((sum, q, i) => sum + (Number(istimaSelections[i]) === q.a ? 1 : 0), 0);
  const arabicVoices = getArabicVoices();
  const voiceStatus = istimaAudioAvailable
    ? "Rekaman MP3 unit ini tersedia dan siap diputar."
    : arabicVoices.length
      ? `Suara Arab terdeteksi: ${arabicVoices.length} pilihan tersedia di perangkat.`
      : speechVoicesLoaded
        ? "Belum ditemukan suara Arab pada perangkat ini. Pasang Arabic voice atau tambahkan rekaman MP3 guru."
        : "Sedang memeriksa dukungan suara Arab pada perangkat...";
  const voiceOptions = arabicVoices.length
    ? arabicVoices.map((voice) => `<option value="${escapeHTML(voice.voiceURI)}" ${selectedArabicVoiceURI === voice.voiceURI ? "selected" : ""}>${escapeHTML(voice.name)} · ${escapeHTML(voice.lang)}</option>`).join("")
    : `<option value="">Suara Arab belum tersedia</option>`;
  const transcript = showIstimaTranscript
    ? `<div class="dialogue-list istima-transcript">${unit.dialogue.map((line, i) => `<article class="dialogue-line ${i % 2 === 0 ? "left" : "right"}"><div class="speaker-tag">${escapeHTML(line.speaker)}</div><p class="arabic" lang="ar" dir="rtl">${escapeHTML(line.arabic)}</p><p class="translation">${escapeHTML(line.meaning)}</p><button class="tiny-audio" data-action="speak" data-text="${escapeHTML(line.arabic)}" aria-label="Dengarkan kalimat">🔊</button></article>`).join("")}</div>`
    : `<div class="listening-blind"><span>🙉</span><b>Mode menyimak tanpa teks</b><p>Dengarkan dialog terlebih dahulu tanpa melihat transkrip. Setelah itu, buka teks untuk memeriksa pemahamanmu.</p></div>`;
  return `<div class="lesson-grid"><section class="panel lesson-main">
    <div class="panel-heading"><div><span class="eyebrow">مَهَارَةُ الِاسْتِمَاعِ</span><h2>Istima' · Menyimak</h2><p>Dengarkan dialog Unit ${unit.number}: ${escapeHTML(unit.title)}, kemudian jawab pertanyaan berdasarkan informasi yang kamu dengar.</p></div><span class="large-lesson-icon">🎧</span></div>
    <div class="istima-player">
      <div class="istima-player-art">🔊</div>
      <div class="istima-player-content"><b>${escapeHTML(unit.dialogueTitle)}</b><small>${unit.dialogue.length} potongan dialog · Bahasa Arab</small>
        ${istimaAudioAvailable ? `<audio class="istima-audio-file" controls preload="metadata" src="/audio/${unit.id}-istima.mp3">Browser tidak mendukung pemutar audio.</audio>` : `<div class="istima-voice-controls"><label>Suara Arab<select data-voice-select ${arabicVoices.length ? "" : "disabled"}>${voiceOptions}</select></label><label>Kecepatan<select data-speech-rate><option value="0.72" ${selectedSpeechRate===0.72?"selected":""}>Lambat</option><option value="0.82" ${selectedSpeechRate===0.82?"selected":""}>Normal</option><option value="1" ${selectedSpeechRate===1?"selected":""}>Cepat</option></select></label></div>
        <div class="istima-controls"><button class="btn btn-primary" data-action="istima-play-all" ${arabicVoices.length ? "" : "disabled"}>▶ Dengarkan dialog</button>${!arabicVoices.length && speechVoicesLoaded ? `<button class="btn btn-secondary" data-action="istima-force-default" data-text="${escapeHTML(unit.dialogue.map(line=>line.arabic).join(" "))}">Coba suara bawaan*</button>` : ""}<button class="btn btn-secondary" data-action="istima-pause">Ⅱ Jeda</button><button class="btn btn-secondary" data-action="istima-resume">▶ Lanjutkan</button><button class="btn btn-secondary" data-action="istima-stop">■ Berhenti</button></div>`}
      </div>
    </div>
    <div class="voice-status ${istimaAudioAvailable || arabicVoices.length ? "voice-ready" : "voice-missing"}"><b>${istimaAudioAvailable || arabicVoices.length ? "Status audio" : "Audio belum tersedia"}</b><p>${voiceStatus}</p>${!istimaAudioAvailable && !arabicVoices.length && speechVoicesLoaded ? `<small>*Suara bawaan mungkin tidak melafalkan bahasa Arab dengan tepat. Untuk hasil yang lebih baik, di Mac buka System Preferences → Accessibility → Speech → System Voice → Customize, lalu unduh suara Arabic jika tersedia. Setelah itu muat ulang website. Guru juga dapat menambahkan rekaman MP3 pada folder <code>audio/</code>.</small>` : ""}</div>
    <div class="istima-transcript-heading"><div><b>Transkrip dialog</b><small>Coba dengarkan sebelum membuka teks.</small></div><button class="btn btn-secondary" data-action="toggle-istima-transcript">${showIstimaTranscript ? "Sembunyikan teks" : "Tampilkan teks"}</button></div>
    ${transcript}
    <section class="istima-question-area"><div class="panel-heading"><div><span class="eyebrow">فَهْمُ الْمَسْمُوْعِ</span><h3>Uji pemahaman menyimak</h3><p>Jawab tiga pertanyaan berdasarkan dialog yang diputar.</p></div><span class="subtle-pill">${answered}/${questions.length} dijawab</span></div>
      ${questions.map((q,i)=>`<fieldset class="question-card"><legend><span class="question-number">${i+1}</span>${escapeHTML(q.q)}</legend><div class="answer-options">${q.choices.map((choice,j)=>`<label class="answer-option ${istimaChecked&&j===q.a?"correct":istimaChecked&&Number(istimaSelections[i])===j&&j!==q.a?"incorrect":""}"><input type="radio" name="istima-${unit.id}-${i}" value="${j}" data-istima-option="${i}" ${Number(istimaSelections[i])===j?"checked":""} ${istimaChecked?"disabled":""}/><span>${escapeHTML(choice)}</span>${istimaChecked&&j===q.a?"<b>✓</b>":""}</label>`).join("")}</div>${istimaChecked?`<div class="answer-explanation"><b>${Number(istimaSelections[i])===q.a?"Tepat!":"Belum tepat."}</b> ${escapeHTML(q.why)}</div>`:""}</fieldset>`).join("")}
      ${istimaChecked ? `<div class="quiz-result"><span>HASIL ISTIMA'</span><strong>${score}/${questions.length}</strong><p>${score===questions.length?"Mumtaz! Kamu menangkap semua informasi utama.":"Bagus! Dengarkan kembali dialog dan perhatikan bagian yang belum tepat."}</p><button class="btn btn-secondary" data-action="reset-istima">Ulangi latihan menyimak</button></div>` : `<div class="quiz-actions"><button class="btn btn-primary" data-action="check-istima" data-unit="${unit.id}" ${answered!==questions.length?"disabled":""}>Periksa jawaban</button><small>Jawab berdasarkan dialog yang kamu dengarkan.</small></div>`}
    </section>
    <button class="btn btn-primary" data-action="complete-section" data-unit="${unit.id}" data-section="istima">${sectionDone(unit.id,"istima")?"✓ Istima' sudah selesai":"Tandai Istima' selesai +10 XP"}</button>
  </section><aside class="panel side-note"><span class="side-note-icon">👂</span><h3>Strategi menyimak</h3><ol><li>Dengarkan dialog satu kali tanpa membaca teks.</li><li>Tangkap kata kunci seperti nama, kegiatan, dan alasan.</li><li>Dengarkan kembali bagian yang belum jelas.</li><li>Jawab pertanyaan, lalu cocokkan dengan transkrip.</li></ol><hr/><b>Catatan audio</b><p>PDF buku menyediakan teks dialog, bukan file rekaman suara yang tertanam. Audio pada versi ini memakai suara Arab dari perangkat; MP3 rekaman guru dapat ditambahkan terpisah.</p></aside></div>`;
}

function renderMufradat(unit) {
  const word = unit.vocabulary[flashIndex % unit.vocabulary.length];
  return `<div class="lesson-grid"><section class="panel lesson-main"><div class="panel-heading"><div><span class="eyebrow">بِنَاءُ الْمَفْرَدَاتِ</span><h2>Mufradat · Kosakata</h2><p>Kenali kata, baca artinya, dan dengarkan pengucapannya.</p></div><span class="subtle-pill">${unit.vocabulary.length} kosakata</span></div>
    <div class="flashcard-area"><button class="flashcard ${flashRevealed?"revealed":""}" data-action="flash-reveal"><small>KARTU KOSAKATA · ${flashIndex+1}/${unit.vocabulary.length}</small><strong class="arabic" lang="ar" dir="rtl">${escapeHTML(word[0])}</strong><span>${flashRevealed?escapeHTML(word[1]):"Ketuk kartu untuk melihat arti"}</span><em>${flashRevealed?"Arti ditampilkan":"Buka kartu ↻"}</em></button><div class="flash-controls"><button class="btn btn-secondary" data-action="flash-prev">← Sebelumnya</button><button class="btn btn-secondary" data-action="speak" data-text="${escapeHTML(word[0])}">🔊 Dengarkan</button><button class="btn btn-primary" data-action="flash-next">Berikutnya →</button></div></div>
    <div class="vocab-table-wrap"><h3>Daftar kosakata unit</h3><table class="vocab-table"><thead><tr><th>Bahasa Arab</th><th>Arti</th><th></th></tr></thead><tbody>${unit.vocabulary.map(([ar,id],i)=>`<tr><td class="arabic" lang="ar" dir="rtl">${escapeHTML(ar)}</td><td>${escapeHTML(id)}</td><td><button class="tiny-audio" data-action="speak" data-text="${escapeHTML(ar)}">🔊</button></td></tr>`).join("")}</tbody></table></div>
    <button class="btn btn-primary" data-action="complete-section" data-unit="${unit.id}" data-section="mufradat">${sectionDone(unit.id,"mufradat")?"✓ Bagian sudah selesai":"Tandai Mufradat selesai +10 XP"}</button>
    </section><aside class="panel side-note"><span class="side-note-icon">🧠</span><h3>Tips menghafal</h3><p>Ucapkan kata Arab tiga kali, tutup artinya, lalu coba ingat kembali maknanya.</p><div class="mini-count"><strong>${unit.vocabulary.length}</strong><small>kata untuk dipelajari</small></div><small>Daftar kosakata disusun dari materi mufradat pada buku.</small></aside></div>`;
}

function renderTarkib(unit) {
  return `<div class="lesson-grid"><section class="panel lesson-main"><div class="panel-heading"><div><span class="eyebrow">التَّرْكِيْبُ</span><h2>${escapeHTML(unit.grammar.title)}</h2><p>${escapeHTML(unit.grammar.description)}</p></div><span class="large-lesson-icon">🧩</span></div>
    <div class="rule-list">${unit.grammar.rules.map((rule,i)=>`<div class="rule-row"><span>${i+1}</span><p>${escapeHTML(rule)}</p></div>`).join("")}</div>
    <div class="example-box"><h3>Contoh dalam kalimat</h3>${unit.grammar.examples.map(ex=>`<div class="example-row"><p class="arabic" lang="ar" dir="rtl">${escapeHTML(ex.ar)}</p><small>${escapeHTML(ex.id)}</small><button class="tiny-audio" data-action="speak" data-text="${escapeHTML(ex.ar)}">🔊</button></div>`).join("")}</div>
    <div class="tip-box gold-tip"><b>Pengingat</b><p>${escapeHTML(unit.grammar.memory)}</p></div>
    <button class="btn btn-primary" data-action="complete-section" data-unit="${unit.id}" data-section="tarkib">${sectionDone(unit.id,"tarkib")?"✓ Bagian sudah selesai":"Tandai Tarkib selesai +10 XP"}</button>
    </section><aside class="panel side-note"><span class="side-note-icon">💡</span><h3>Belajar tata bahasa</h3><p>Perhatikan bentuk kata pada contoh, bukan hanya terjemahannya. Coba buat satu kalimat baru dengan pola yang sama.</p><small>Materi disederhanakan untuk membantu latihan awal. Rujuk uraian dan tabel lengkap pada buku.</small></aside></div>`;
}

function renderQiraah(unit) {
  return `<div class="lesson-grid"><section class="panel lesson-main"><div class="panel-heading"><div><span class="eyebrow">النَّصُّ الْوَصْفِيُّ</span><h2>Qira'ah · Teks Bacaan</h2><p>${escapeHTML(unit.reading.title)}</p></div><button class="btn btn-secondary" data-action="speak" data-text="${escapeHTML(unit.reading.arabic)}">🔊 Dengarkan</button></div>
    <div class="reading-card"><div class="reading-label">النَّصُّ الْعَرَبِيُّ</div><p class="arabic reading-text" lang="ar" dir="rtl">${escapeHTML(unit.reading.arabic)}</p></div>
    <div class="summary-box"><b>Inti bacaan</b><p>${escapeHTML(unit.reading.summary)}</p></div>
    <div class="comprehension-box"><b>Pertanyaan pemahaman</b><p>${escapeHTML(unit.reading.question)}</p><button class="btn btn-secondary" data-action="toggle-reading-answer">${showReadingAnswer?"Sembunyikan jawaban":"Lihat contoh jawaban"}</button>${showReadingAnswer?`<div class="answer-reveal">${escapeHTML(unit.reading.answer)}</div>`:""}</div>
    <button class="btn btn-primary" data-action="complete-section" data-unit="${unit.id}" data-section="qiraah">${sectionDone(unit.id,"qiraah")?"✓ Bagian sudah selesai":"Tandai Qira'ah selesai +10 XP"}</button>
    </section><aside class="panel side-note"><span class="side-note-icon">📚</span><h3>Strategi membaca</h3><ol><li>Baca teks secara perlahan.</li><li>Tandai kosakata yang belum dipahami.</li><li>Temukan informasi penting.</li><li>Jawab pertanyaan berdasarkan bacaan.</li></ol><small>Bagian bacaan diringkas dari teks deskripsi pada buku.</small></aside></div>`;
}

function renderLatihan(unit) {
  const questions = unit.quiz;
  const answered = Object.keys(quizSelections).length;
  const score = questions.reduce((sum,q,i)=>sum+(Number(quizSelections[i])===q.a?1:0),0);
  return `<div class="panel quiz-panel"><div class="panel-heading"><div><span class="eyebrow">التَّقْوِيْمُ</span><h2>Latihan Formatif · Unit ${unit.number}</h2><p>Pilih jawaban yang paling tepat. Jawaban akan dibahas setelah kamu memeriksa hasil.</p></div><div class="quiz-score-pill">${answered}/${questions.length} dijawab</div></div>
    <div class="quiz-progress">${progressBar((answered/questions.length)*100)}</div>
    <div class="question-list">${questions.map((q,i)=>`<fieldset class="question-card"><legend><span class="question-number">${i+1}</span>${escapeHTML(q.q)}</legend><div class="answer-options">${q.choices.map((choice,j)=>`<label class="answer-option ${quizChecked&&j===q.a?"correct":quizChecked&&Number(quizSelections[i])===j&&j!==q.a?"incorrect":""}"><input type="radio" name="q-${unit.id}-${i}" value="${j}" data-quiz-option="${i}" ${Number(quizSelections[i])===j?"checked":""} ${quizChecked?"disabled":""}/><span>${escapeHTML(choice)}</span>${quizChecked&&j===q.a?"<b>✓</b>":""}</label>`).join("")}</div>${quizChecked?`<div class="answer-explanation"><b>${Number(quizSelections[i])===q.a?"Tepat!":"Belum tepat."}</b> ${escapeHTML(q.why)}</div>`:""}</fieldset>`).join("")}</div>
    ${quizChecked?`<div class="quiz-result"><span>HASIL LATIHAN</span><strong>${score}/${questions.length}</strong><p>${score===questions.length?"Mumtaz! Semua jawabanmu benar.":score>=3?"Bagus! Pelajari kembali bagian yang belum tepat.":"Tetap semangat. Baca materi lagi lalu coba kembali."}</p><button class="btn btn-secondary" data-action="reset-quiz">Ulangi latihan</button></div>`:`<div class="quiz-actions"><button class="btn btn-primary" data-action="check-quiz" data-unit="${unit.id}" ${answered===0?"disabled":""}>Periksa Jawaban</button><small>Jawab sesuai pemahamanmu sendiri.</small></div>`}
    </div>`;
}

function renderRefleksi(unit) {
  const saved = state.reflections[unit.id] || "";
  return `<div class="lesson-grid"><section class="panel lesson-main"><div class="panel-heading"><div><span class="eyebrow">REFLEKSI DIRI</span><h2>Renungkan Pembelajaranmu</h2><p>Jawablah dengan jujur setelah mempelajari Unit ${unit.number}: ${unit.title}.</p></div><span class="large-lesson-icon">🌱</span></div>
    <div class="reflection-prompts">${unit.reflection.map((item,i)=>`<div class="reflection-prompt"><span>${i+1}</span><p>${escapeHTML(item)}</p></div>`).join("")}</div>
    <label class="field-label" for="reflection-text">Catatan refleksimu</label><textarea id="reflection-text" class="reflection-input" placeholder="Tuliskan hal yang sudah kamu pahami, hal yang masih sulit, dan rencana belajarmu berikutnya...">${escapeHTML(saved)}</textarea>
    <div class="reflection-actions"><button class="btn btn-primary" data-action="save-reflection" data-unit="${unit.id}">Simpan Refleksi</button><button class="btn btn-secondary" data-action="complete-section" data-unit="${unit.id}" data-section="refleksi">${sectionDone(unit.id,"refleksi")?"✓ Refleksi selesai":"Tandai refleksi selesai"}</button></div>
    </section><aside class="panel side-note"><span class="side-note-icon">💚</span><h3>Belajar dengan sadar</h3><p>Refleksi membantumu melihat perkembangan, menyadari kesulitan, dan menentukan langkah belajar berikutnya.</p><small>Jawaban refleksi tersimpan pada perangkat ini atau database jika integrasi cloud telah diaktifkan.</small></aside></div>`;
}

function renderUnit() {
  const unit = unitById(activeUnitId);
  const section = SECTION_LABELS.find(s=>s.id===activeSection) || SECTION_LABELS[0];
  let content = "";
  if (activeSection === "hiwar") content = renderHiwar(unit);
  if (activeSection === "istima") content = renderIstima(unit);
  if (activeSection === "mufradat") content = renderMufradat(unit);
  if (activeSection === "tarkib") content = renderTarkib(unit);
  if (activeSection === "qiraah") content = renderQiraah(unit);
  if (activeSection === "latihan") content = renderLatihan(unit);
  if (activeSection === "refleksi") content = renderRefleksi(unit);
  const pct = unitPercent(unit.id);
  return `<main class="page unit-page">
    <button class="back-link" data-action="navigate" data-view="materi">← Kembali ke semua unit</button>
    <section class="unit-hero ${unit.color}"><div><span class="eyebrow">UNIT ${unit.number} · HALAMAN ${unit.pages}</span><h1>${escapeHTML(unit.title)} <span lang="ar" dir="rtl">${unit.arabic}</span></h1><p>${escapeHTML(unit.intro)}</p><div class="unit-value">✦ Nilai pembelajaran: ${escapeHTML(unit.value)}</div></div><div class="unit-hero-icon">${unit.icon}</div></section>
    <div class="unit-progress-overview"><div><b>Progres Unit</b><small>${completedCount(unit.id)} dari 6 bagian inti selesai</small></div><strong>${pct}%</strong>${progressBar(pct)}</div>
    <nav class="lesson-tabs" aria-label="Bagian pembelajaran">${SECTION_LABELS.map(s=>`<button class="lesson-tab ${activeSection===s.id?"active":""} ${sectionDone(unit.id,s.id)?"done":""}" data-action="change-section" data-section="${s.id}"><span>${s.icon}</span><b>${s.label}</b><small lang="ar" dir="rtl">${s.arabic}</small>${sectionDone(unit.id,s.id)?"<i>✓</i>":""}</button>`).join("")}</nav>
    <div class="active-section-title"><div><span>${section.icon}</span><div><h2>${section.label}</h2><small>${section.sub} · Unit ${unit.number}</small></div></div><span class="page-reference">Rujukan buku: hlm. ${unit.pages}</span></div>
    ${content}
    <div class="unit-switcher"><button class="btn btn-secondary" data-action="prev-unit" ${unit.number===1?"disabled":""}>← Unit sebelumnya</button><button class="btn btn-secondary" data-action="next-unit" ${unit.number===4?"disabled":""}>Unit berikutnya →</button></div>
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

function renderTeacherLogin() {
  const cloudReady = cloudEnabled();
  return `<main class="page auth-page"><section class="auth-card">
    <div class="auth-mark">👩‍🏫</div><span class="eyebrow">AREA KHUSUS PENGAJAR</span><h1>Login Guru</h1><p>Masuk ke ruang guru yang terpisah dari dashboard siswa. Akun diverifikasi melalui Google Apps Script.</p>
    ${!cloudReady ? `<div class="auth-alert"><b>Login belum diaktifkan</b><p>Aktifkan integrasi Google Apps Script dan konfigurasi akun guru terlebih dahulu. Petunjuk tersedia pada README project.</p></div>` : ""}
    ${teacherLoginError ? `<div class="auth-error">${escapeHTML(teacherLoginError)}</div>` : ""}
    <form data-form="teacher-login">
      <label class="field-label" for="teacher-email">Email guru</label><input id="teacher-email" name="email" type="email" autocomplete="username" required placeholder="nama@madrasah.sch.id" ${!cloudReady?"disabled":""}/>
      <label class="field-label" for="teacher-password">Kata sandi</label><input id="teacher-password" name="password" type="password" autocomplete="current-password" required placeholder="Masukkan kata sandi" ${!cloudReady?"disabled":""}/>
      <button class="btn btn-primary full-width" type="submit" ${!cloudReady?"disabled":""}>Masuk ke Dashboard Guru ↗</button>
    </form>
    <div class="auth-footnote"><span>🔒</span><small>Akun guru diverifikasi di server. Kata sandi tidak disimpan di source code website.</small></div>
    <button class="text-link auth-back" data-action="navigate" data-view="home">← Kembali ke beranda siswa</button>
  </section></main>`;
}

function renderTeacher() {
  return `<main class="page teacher-page"><section class="page-title-row"><div><span class="eyebrow">RUANG KHUSUS PENGAJAR</span><h1>Assalamu'alaikum, Guru 👋</h1><p>Selamat datang di dashboard pengajar Bahasa Arab MTs kelas VIII.</p></div><div class="teacher-icon">👩‍🏫</div></section>
    <section class="teacher-welcome"><div><span>PORTAL GURU</span><h2>Kelola kegiatan pembelajaran dengan terarah.</h2><p>Pilih unit untuk meninjau Hiwar, Istima', Mufradat, Tarkib, Qira'ah, latihan, dan refleksi.</p></div><div class="teacher-welcome-icon">📚</div></section>
    <div class="teacher-dashboard-grid">${UNITS.map(unit=>`<article class="panel teacher-unit-card"><div class="mini-unit-icon ${unit.color}">${unit.icon}</div><span class="eyebrow">UNIT ${unit.number} · HLM. ${unit.pages}</span><h2>${escapeHTML(unit.title)}</h2><p class="arabic" lang="ar" dir="rtl">${unit.arabic}</p><div class="teacher-unit-actions"><button class="btn btn-primary" data-action="open-unit" data-unit="${unit.id}" data-section="hiwar">Lihat materi</button><button class="btn btn-secondary" data-action="open-unit" data-unit="${unit.id}" data-section="istima">Buka Istima'</button></div></article>`).join("")}</div>
    <div class="teacher-grid"><section class="panel"><span class="side-note-icon">🧭</span><h2>Alur pembelajaran</h2><ol class="teacher-steps"><li>Awali dengan Hiwar untuk mengenalkan konteks percakapan.</li><li>Gunakan Istima' untuk melatih keterampilan menyimak.</li><li>Latih Mufradat dan pengucapan kosakata.</li><li>Bahas Tarkib dengan contoh yang tersedia.</li><li>Ajak siswa membaca Qira'ah dan mengerjakan latihan formatif.</li><li>Tutup pembelajaran dengan refleksi dan Mutiara Hikmah.</li></ol></section>
    <section class="panel"><span class="side-note-icon">☁️</span><h2>Status penyimpanan</h2><p>${cloudEnabled()?"Integrasi Google Apps Script aktif. Progres siswa dapat disinkronkan sesuai konfigurasi project.":"Project masih menggunakan penyimpanan lokal. Aktifkan Apps Script dan Vercel API untuk sinkronisasi cloud."}</p><div class="connection-state ${cloudEnabled()?"connected":"offline"}"><span></span>${cloudEnabled()?"Mode cloud diaktifkan":"Mode lokal aktif"}</div><a class="text-link inline-link" href="/README.md" target="_blank" rel="noreferrer">Buka panduan instalasi ↗</a><p class="small-muted">Rekap nilai lintas siswa dan pengelolaan akun siswa belum tersedia pada versi ini. Dashboard ini memisahkan akses guru dan menyediakan pintasan materi.</p></section></div>
    <section class="panel teacher-note"><b>Catatan sumber materi</b><p>Materi mengacu pada Buku Siswa Bahasa Arab MTs Kelas VIII, Kementerian Agama RI (2025), Unit 1–4. Bagian Istima' menggunakan dialog tertulis pada buku sebagai bahan latihan menyimak; PDF yang diberikan tidak menyertakan rekaman audio.</p></section>
  </main>`;
}

function renderProfileModal() {
  return `<div class="modal-backdrop" data-action="close-profile"><form class="profile-modal" data-form="profile"><button type="button" class="modal-close" data-action="close-profile">×</button><span class="eyebrow">PROFIL BELAJAR</span><h2>Siapa nama panggilanmu?</h2><p>Isi nama dan kelas untuk menampilkan sapaan di ruang belajarmu. Ini bukan login akun terverifikasi.</p><label class="field-label" for="profile-name">Nama panggilan</label><input id="profile-name" name="name" maxlength="40" required value="${escapeHTML(state.profile?.name === "Sahabat Madrasah" ? "" : state.profile?.name || "")}" placeholder="Contoh: Ahmad"/><label class="field-label" for="profile-class">Kelas</label><select id="profile-class" name="className"><option value="VIII" ${state.profile?.className==="VIII"?"selected":""}>VIII</option><option value="VIII A" ${state.profile?.className==="VIII A"?"selected":""}>VIII A</option><option value="VIII B" ${state.profile?.className==="VIII B"?"selected":""}>VIII B</option><option value="VIII C" ${state.profile?.className==="VIII C"?"selected":""}>VIII C</option></select><label class="field-label" for="student-id">Kode penyimpanan siswa</label><input id="student-id" name="studentId" maxlength="40" value="${escapeHTML(state.profile?.studentId || "")}" placeholder="Gunakan kode unik, misalnya VIII-001"/><small class="field-help">Kode dibuat otomatis pada perangkat ini. Jika ingin melanjutkan progres dari perangkat lain saat database cloud aktif, gunakan kode yang sama. Kode ini belum memverifikasi identitas.</small><button class="btn btn-primary full-width" type="submit">Simpan Profil</button></form></div>`;
}

function render() {
  if (view === "guru" && !teacherSession?.token) view = "teacher-login";
  if (view === "teacher-login" && teacherSession?.token) view = "guru";
  const pages = {
    home: renderHome,
    dashboard: renderDashboard,
    materi: renderMaterials,
    unit: renderUnit,
    latihan: renderQuizzes,
    progress: renderProgress,
    "teacher-login": renderTeacherLogin,
    guru: renderTeacher
  };
  const content = (pages[view] || renderHome)();
  app.innerHTML = `${header()}${content}${footer()}${document.body.classList.contains("profile-open")?renderProfileModal():""}`;
}

function navigate(nextView) {
  if (nextView === "guru" && !teacherSession?.token) nextView = "teacher-login";
  if (nextView === "teacher-login" && teacherSession?.token) nextView = "guru";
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
  istimaAudioAvailable = false;
  view = "unit";
  render();
  if (activeSection === "istima") checkIstimaAudioAsset(activeUnitId);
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
  const questions = unit.quiz;
  if (!Object.keys(quizSelections).length) return;
  const score = questions.reduce((sum,q,i)=>sum+(Number(quizSelections[i])===q.a?1:0),0);
  quizChecked = true;
  const result = { unitId, unitTitle: `Unit ${unit.number}: ${unit.title}`, score, total: questions.length, at: new Date().toISOString() };
  state.quizResults.push(result);
  state.xp += score * 5;
  markStudyActivity();
  const done = state.completedSections[unitId] || [];
  if (!done.includes("latihan")) {
    state.completedSections[unitId] = [...done, "latihan"];
    state.xp += 10;
  }
  persist();
  if (cloudEnabled()) saveCloudQuiz(state.profile.studentId, result).catch((error)=>console.warn("Kuis belum tersimpan ke cloud:",error));
  toast(`Kuis selesai: ${score}/${questions.length}. XP ditambahkan!`);
  render();
}

function refreshSpeechVoices() {
  if (!("speechSynthesis" in window)) return;
  speechVoices = window.speechSynthesis.getVoices() || [];
  speechVoicesLoaded = true;
  if (view === "unit" && activeSection === "istima") render();
}

function speechVoice() {
  const voices = speechVoices.length ? speechVoices : (window.speechSynthesis?.getVoices?.() || []);
  return voices.find((voice) => voice.voiceURI === selectedArabicVoiceURI) || voices.find((voice) => String(voice.lang || "").toLowerCase().startsWith("ar")) || null;
}

function speakArabic(text, { forceDefault = false } = {}) {
  if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
    toast("Browser ini tidak mendukung pembacaan suara. Gunakan rekaman MP3 dari guru.", "warning");
    return false;
  }
  const voice = speechVoice();
  if (!voice && !forceDefault) {
    toast("Suara Arab belum tersedia. Pasang Arabic voice pada pengaturan perangkat atau gunakan rekaman MP3.", "warning");
    return false;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = voice?.lang || "ar-SA";
  utterance.rate = selectedSpeechRate;
  if (voice) utterance.voice = voice;
  utterance.onerror = () => toast("Browser gagal memutar suara. Periksa suara Arab pada perangkat.", "warning");
  window.speechSynthesis.speak(utterance);
  return true;
}

function speakDialogue(unit) {
  if (!("speechSynthesis" in window)) {
    toast("Browser tidak mendukung pembacaan suara.", "warning");
    return;
  }
  const voice = speechVoice();
  if (!voice) {
    toast("Suara Arab belum tersedia. Pasang Arabic voice atau tambahkan MP3 rekaman guru.", "warning");
    return;
  }
  const synth = window.speechSynthesis;
  synth.cancel();
  unit.dialogue.forEach((line) => {
    const utterance = new SpeechSynthesisUtterance(line.arabic);
    utterance.lang = voice.lang || "ar-SA";
    utterance.voice = voice;
    utterance.rate = selectedSpeechRate;
    synth.speak(utterance);
  });
}

async function checkIstimaAudioAsset(unitId) {
  try {
    const response = await fetch(`/audio/${unitId}-istima.mp3`, { method: "HEAD", cache: "no-store" });
    istimaAudioAvailable = response.ok;
  } catch (error) {
    istimaAudioAvailable = false;
  }
  if (view === "unit" && activeUnitId === unitId && activeSection === "istima") render();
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
  if (cloudEnabled()) saveCloudQuiz(state.profile.studentId, result).catch((error) => console.warn("Hasil Istima belum tersimpan ke cloud:", error));
  istimaChecked = true;
  toast(`Latihan Istima' selesai: ${score}/${questions.length}.`);
  render();
}

async function handleTeacherLogin(form) {
  if (!cloudEnabled()) {
    teacherLoginError = "Aktifkan integrasi Google Apps Script terlebih dahulu. Lihat bagian autentikasi guru pada README.";
    render();
    return;
  }
  const submit = form.querySelector('button[type="submit"]');
  if (submit) { submit.disabled = true; submit.textContent = "Memeriksa akun..."; }
  teacherLoginError = "";
  try {
    const result = await teacherLogin(form.elements.email.value.trim(), form.elements.password.value);
    if (!result?.ok || !result.token) throw new Error(result?.message || "Login guru gagal.");
    teacherSession = { token: result.token, email: result.email, expiresAt: result.expiresAt };
    sessionStorage.setItem("arabicTeacherSession", JSON.stringify(teacherSession));
    view = "guru";
    teacherLoginError = "";
    toast("Login guru berhasil.");
    render();
  } catch (error) {
    teacherLoginError = error.message || "Tidak dapat memverifikasi akun guru.";
    render();
  }
}

async function restoreTeacherSession() {
  if (!teacherSession?.token) return;
  if (!cloudEnabled()) {
    teacherSession = null;
    sessionStorage.removeItem("arabicTeacherSession");
    if (view === "guru") view = "teacher-login";
    render();
    return;
  }
  try {
    const result = await verifyTeacherSession(teacherSession.token);
    if (!result?.valid) throw new Error("Sesi guru tidak berlaku.");
    teacherSession = { ...teacherSession, email: result.email, expiresAt: result.expiresAt };
    sessionStorage.setItem("arabicTeacherSession", JSON.stringify(teacherSession));
  } catch (error) {
    teacherSession = null;
    sessionStorage.removeItem("arabicTeacherSession");
    if (view === "guru") view = "teacher-login";
    render();
    toast("Sesi guru berakhir. Silakan login kembali.", "warning");
  }
}

function logoutTeacher() {
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  teacherSession = null;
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
  if (action === "open-unit") openUnit(button.dataset.unit, button.dataset.section || "hiwar");
  if (action === "change-section") {
    activeSection = button.dataset.section; flashRevealed = false; quizSelections = {}; quizChecked = false; showReadingAnswer = false;
    istimaSelections = {}; istimaChecked = false; showIstimaTranscript = false; istimaAudioAvailable = false; render();
    if (activeSection === "istima") checkIstimaAudioAsset(activeUnitId);
  }
  if (action === "profile") showProfile();
  if (action === "close-profile") {
    if (event.target.classList.contains("modal-backdrop") || button.classList.contains("modal-close")) { document.body.classList.remove("profile-open"); render(); }
  }
  if (action === "toggle-mobile-nav") document.querySelector("#mobile-nav")?.classList.toggle("open");
  if (action === "speak") speakArabic(button.dataset.text || "");
  if (action === "istima-play-all") speakDialogue(unitById(activeUnitId));
  if (action === "istima-pause") { if (window.speechSynthesis?.speaking) window.speechSynthesis.pause(); }
  if (action === "istima-resume") { if (window.speechSynthesis?.paused) window.speechSynthesis.resume(); }
  if (action === "istima-stop") { window.speechSynthesis?.cancel(); }
  if (action === "toggle-istima-transcript") { showIstimaTranscript = !showIstimaTranscript; render(); }
  if (action === "check-istima") checkIstima(button.dataset.unit);
  if (action === "reset-istima") { istimaSelections = {}; istimaChecked = false; render(); }
  if (action === "istima-force-default") speakArabic(button.dataset.text || unitById(activeUnitId).dialogue.map(line=>line.arabic).join(" "), { forceDefault: true });
  if (action === "complete-section") completeSection(button.dataset.unit, button.dataset.section);
  if (action === "flash-reveal") { flashRevealed = !flashRevealed; render(); }
  if (action === "flash-next") { flashIndex = (flashIndex + 1) % unitById(activeUnitId).vocabulary.length; flashRevealed = false; render(); }
  if (action === "flash-prev") { flashIndex = (flashIndex - 1 + unitById(activeUnitId).vocabulary.length) % unitById(activeUnitId).vocabulary.length; flashRevealed = false; render(); }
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
  if (event.target.matches("[data-voice-select]")) selectedArabicVoiceURI = event.target.value;
  if (event.target.matches("[data-speech-rate]")) selectedSpeechRate = Number(event.target.value) || 0.82;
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
    if (pill) pill.textContent = `${count}/${unitById(activeUnitId).quiz.length} dijawab`;
    const track = document.querySelector(".quiz-progress .progress-track span");
    if (track) track.style.width = `${count/unitById(activeUnitId).quiz.length*100}%`;
    const checkButton = document.querySelector('[data-action="check-quiz"]');
    if (checkButton) checkButton.disabled = count === 0;
  }
});

app.addEventListener("submit", (event) => {
  if (event.target.matches('[data-form="teacher-login"]')) {
    event.preventDefault();
    handleTeacherLogin(event.target);
    return;
  }
  if (event.target.matches('[data-form="profile"]')) {
    event.preventDefault();
    const form = event.target;
    const name = form.elements.name.value.trim();
    const className = form.elements.className.value;
    const typedId = form.elements.studentId.value.trim();
    if (!name) return;
    state.profile = { name, className, studentId: typedId || state.profile?.studentId || `siswa-${Date.now()}` };
    persist();
    document.body.classList.remove("profile-open");
    toast("Profil belajar disimpan.");
    render();
  }
});

render();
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
