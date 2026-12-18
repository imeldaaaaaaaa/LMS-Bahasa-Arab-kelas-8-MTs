// Tampilan dashboard guru: ringkasan, kelas, progres siswa, nilai siswa.
const CORE = ["hiwar", "istima", "mufradat", "tarkib", "qiraah", "latihan"];
const CORE_LABEL = { hiwar: "Hiwar", istima: "Istima'", mufradat: "Mufradat", tarkib: "Tarkib", qiraah: "Qira'ah", latihan: "Latihan" };
const esc = (v = "") => String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const bar = (pct) => `<div class="progress-track"><span style="width:${Math.max(0, Math.min(100, pct))}%"></span></div>`;
const pctText = (n) => (n == null ? "–" : `${Math.round(n)}%`);
const mean = (a) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : null);

export function relTime(value, now = Date.now()) {
  const t = Date.parse(value || "");
  if (!t) return "Belum ada aktivitas";
  const days = Math.floor((now - t) / 86400000);
  if (days <= 0) return "Hari ini";
  if (days === 1) return "Kemarin";
  if (days < 30) return `${days} hari lalu`;
  return new Date(t).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
}

// Nilai terbaik per (unit, jenis, set) lalu dirata-rata.
export function scoreSummary(results, unitId = "all") {
  const best = new Map();
  for (const r of results) {
    if (unitId !== "all" && r.unit_id !== unitId) continue;
    const key = `${r.unit_id}|${r.kind}|${r.set_no ?? 0}`;
    const pct = (r.score / r.total) * 100;
    if (!best.has(key) || pct > best.get(key).pct) best.set(key, { pct, kind: r.kind });
  }
  const all = [...best.values()];
  return {
    avg: mean(all.map((x) => x.pct)),
    latihan: mean(all.filter((x) => x.kind === "latihan").map((x) => x.pct)),
    istima: mean(all.filter((x) => x.kind === "istima").map((x) => x.pct)),
    items: all.length
  };
}

export function buildStudents(data, classId, units) {
  const progressBy = new Map((data.progress || []).map((p) => [p.student_id, p]));
  const resultsBy = new Map();
  for (const r of data.results || []) { if (!resultsBy.has(r.student_id)) resultsBy.set(r.student_id, []); resultsBy.get(r.student_id).push(r); }
  return (data.members || []).filter((m) => classId === "all" || m.class_id === classId).map((m) => {
    const p = progressBy.get(m.student_id);
    const results = resultsBy.get(m.student_id) || [];
    const sections = p?.completed_sections || {};
    const unitDone = Object.fromEntries(units.map((u) => [u.id, CORE.filter((s) => (sections[u.id] || []).includes(s))]));
    const done = Object.values(unitDone).reduce((n, a) => n + a.length, 0);
    const times = [p?.updated_at, ...results.map((r) => r.created_at)].filter(Boolean).map((t) => Date.parse(t));
    return {
      member: m, progress: p, results, unitDone,
      pct: (done / (units.length * CORE.length)) * 100,
      xp: p?.xp || 0,
      last: times.length ? new Date(Math.max(...times)).toISOString() : null,
      score: scoreSummary(results)
    };
  });
}

const classOptions = (ui, data, withAll = true) => `<select class="teacher-select" data-teacher-class aria-label="Pilih kelas">${withAll ? `<option value="all" ${ui.classId === "all" ? "selected" : ""}>Semua kelas</option>` : ""}${data.classes.map((c) => `<option value="${c.id}" ${ui.classId === c.id ? "selected" : ""}>${esc(c.name)}</option>`).join("")}</select>`;

function tabs(ui) {
  const items = [["ringkasan", "📊", "Ringkasan"], ["kelas", "🏫", "Kelas"], ["progres", "📈", "Progres Siswa"], ["nilai", "📝", "Nilai Siswa"], ["materi", "📚", "Materi"]];
  return `<nav class="teacher-tabs" aria-label="Menu dashboard guru">${items.map(([id, icon, label]) => `<button class="teacher-tab ${ui.tab === id ? "active" : ""}" data-action="teacher-tab" data-tab="${id}"><span>${icon}</span>${label}</button>`).join("")}<button class="teacher-tab refresh" data-action="teacher-refresh" ${ui.loading ? "disabled" : ""}>↻ ${ui.loading ? "Memuat..." : "Muat ulang"}</button></nav>`;
}

function emptyClasses() {
  return `<div class="empty-state"><span>🏫</span><b>Belum ada kelas</b><p>Buka tab <b>Kelas</b>, buat kelas pertama, lalu bagikan kode kelas ke siswa.</p><button class="btn btn-primary" data-action="teacher-tab" data-tab="kelas">Buat kelas</button></div>`;
}

function renderRingkasan(ui, data, units) {
  if (!data.classes.length) return emptyClasses();
  const all = buildStudents(data, "all", units);
  const avgProg = mean(all.map((s) => s.pct));
  const scored = all.filter((s) => s.score.avg != null);
  const avgScore = mean(scored.map((s) => s.score.avg));
  const inactive = all.filter((s) => !s.last || Date.now() - Date.parse(s.last) > 7 * 86400000);
  const low = all.filter((s) => s.score.avg != null && s.score.avg < 60);
  return `<div class="stat-grid">
    <div class="stat-card s-green"><span>🏫</span><div><small>Total kelas</small><strong>${data.classes.length}</strong></div></div>
    <div class="stat-card s-teal"><span>🧑‍🎓</span><div><small>Siswa terdaftar</small><strong>${all.length}</strong></div></div>
    <div class="stat-card s-gold"><span>📈</span><div><small>Rata-rata progres</small><strong>${pctText(avgProg)}</strong></div></div>
    <div class="stat-card s-orange"><span>🏅</span><div><small>Rata-rata nilai</small><strong>${pctText(avgScore)}</strong></div></div></div>
  <section class="panel"><h2>Rekap per kelas</h2><div class="table-scroll"><table class="grammar-table teacher-table"><thead><tr><th>Kelas</th><th>Kode</th><th>Siswa</th><th>Progres rata-rata</th><th>Nilai rata-rata</th><th></th></tr></thead><tbody>
  ${data.classes.map((c) => { const s = buildStudents(data, c.id, units); const sc = s.filter((x) => x.score.avg != null); return `<tr><td><b>${esc(c.name)}</b></td><td><code>${esc(c.join_code)}</code></td><td>${s.length}</td><td>${pctText(mean(s.map((x) => x.pct)))}</td><td>${pctText(mean(sc.map((x) => x.score.avg)))}</td><td class="row-actions"><button class="btn btn-secondary" data-action="teacher-open" data-class="${c.id}" data-tab="progres">Progres</button><button class="btn btn-secondary" data-action="teacher-open" data-class="${c.id}" data-tab="nilai">Nilai</button></td></tr>`; }).join("")}
  </tbody></table></div></section>
  <div class="teacher-grid">
    <section class="panel"><h2>⚠️ Perlu perhatian</h2>
      <h3 class="mini-title">Belum aktif lebih dari 7 hari (${inactive.length})</h3>${inactive.length ? `<ul class="plain-list">${inactive.slice(0, 8).map((s) => `<li><b>${esc(s.member.student_name)}</b> <small>${relTime(s.last)}</small></li>`).join("")}</ul>` : `<p class="small-muted">Semua siswa aktif minggu ini.</p>`}
      <h3 class="mini-title">Nilai rata-rata di bawah 60 (${low.length})</h3>${low.length ? `<ul class="plain-list">${low.slice(0, 8).map((s) => `<li><b>${esc(s.member.student_name)}</b> <small>${pctText(s.score.avg)}</small></li>`).join("")}</ul>` : `<p class="small-muted">Tidak ada.</p>`}
    </section>
    <section class="panel"><h2>Progres per unit</h2>${units.map((u) => { const m = mean(all.map((s) => (s.unitDone[u.id].length / CORE.length) * 100)); return `<div class="unit-bar-row"><span>${u.icon} Unit ${u.number} · ${esc(u.title)}</span><b>${pctText(m)}</b>${bar(m || 0)}</div>`; }).join("")}</section>
  </div>
  <section class="panel"><h2>Aktivitas terbaru siswa</h2>${(() => { const by = Object.fromEntries(data.members.map((m) => [m.student_id, m])); const rec = [...data.results].sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at)).slice(0, 6); return rec.length ? rec.map((r) => { const m = by[r.student_id]; const pct = Math.round((r.score / r.total) * 100); return `<div class="activity-row"><span class="act-ic ${pct >= 60 ? "ok" : "low"}">${pct >= 60 ? "✓" : "!"}</span><div><b>${esc(m?.student_name || "Siswa")}</b><small>${r.kind === "istima" ? "Istima'" : "Latihan"} · ${esc(r.unit_title || r.unit_id)} · Nilai ${pct}</small></div><em>${relTime(r.created_at)}</em></div>`; }).join("") : `<p class="small-muted">Belum ada aktivitas kuis.</p>`; })()}</section>`;
}

function renderKelas(ui, data, units) {
  const form = `<section class="panel"><h2>Buat kelas baru</h2><form data-form="teacher-class" class="inline-form"><input name="name" maxlength="60" required placeholder="Contoh: VIII A" aria-label="Nama kelas"/><button class="btn btn-primary" type="submit">Buat kelas</button></form>${ui.message ? `<p class="auth-error">${esc(ui.message)}</p>` : ""}<p class="small-muted">Setiap kelas mendapat kode 6 karakter. Siswa memasukkan kode itu di menu profil (nama + kode kelas) untuk bergabung. Tidak perlu email.</p></section>`;
  if (!data.classes.length) return form + emptyClasses().replace(/<button.*<\/button>/, "");
  const cards = data.classes.map((c) => {
    const members = data.members.filter((m) => m.class_id === c.id);
    return `<article class="panel class-card ${ui.classId === c.id ? "selected" : ""}"><div class="class-card-head"><div><span class="eyebrow">KELAS</span><h3>${esc(c.name)}</h3><small>${members.length} siswa</small></div><div class="class-code"><small>KODE KELAS</small><b>${esc(c.join_code)}</b><button class="btn btn-secondary" data-action="teacher-copy-code" data-code="${esc(c.join_code)}">Salin</button></div></div>
      <div class="teacher-unit-actions"><button class="btn btn-secondary" data-action="teacher-open" data-class="${c.id}" data-tab="kelas">Daftar siswa</button><button class="btn btn-secondary" data-action="teacher-open" data-class="${c.id}" data-tab="progres">Progres</button><button class="btn btn-secondary" data-action="teacher-open" data-class="${c.id}" data-tab="nilai">Nilai</button><button class="btn btn-danger" data-action="teacher-delete-class" data-class="${c.id}" data-name="${esc(c.name)}">Hapus</button></div></article>`;
  }).join("");
  const sel = data.classes.find((c) => c.id === ui.classId);
  const roster = sel ? (() => { const m = data.members.filter((x) => x.class_id === sel.id); return `<section class="panel"><h2>Siswa di ${esc(sel.name)} <small>(${m.length})</small></h2>${m.length ? `<div class="table-scroll"><table class="grammar-table teacher-table"><thead><tr><th>#</th><th>Nama</th><th>Bergabung</th><th></th></tr></thead><tbody>${m.map((x, i) => `<tr><td>${i + 1}</td><td><b>${esc(x.student_name)}</b></td><td>${relTime(x.joined_at)}</td><td class="row-actions"><button class="btn btn-danger" data-action="teacher-remove-student" data-id="${x.id}" data-name="${esc(x.student_name)}">Keluarkan</button></td></tr>`).join("")}</tbody></table></div>` : `<p class="small-muted">Belum ada siswa. Bagikan kode <b>${esc(sel.join_code)}</b> ke siswa.</p>`}</section>`; })() : "";
  return form + `<div class="class-grid">${cards}</div>` + roster;
}

function renderProgres(ui, data, units) {
  if (!data.classes.length) return emptyClasses();
  const students = buildStudents(data, ui.classId, units);
  const rows = students.map((s) => {
    const open = ui.expanded === s.member.student_id;
    return `<tr class="clickable ${open ? "open" : ""}" data-action="teacher-expand" data-id="${s.member.student_id}"><td><b>${esc(s.member.student_name)}</b></td><td class="prog-cell"><span>${pctText(s.pct)}</span>${bar(s.pct)}</td>${units.map((u) => `<td class="center"><span class="chip-count ${s.unitDone[u.id].length === CORE.length ? "full" : ""}">${s.unitDone[u.id].length}/${CORE.length}</span></td>`).join("")}<td class="center">${s.xp}</td><td>${relTime(s.last)}</td></tr>` +
      (open ? `<tr class="detail-row"><td colspan="${units.length + 4}"><div class="matrix"><table><thead><tr><th>Unit</th>${CORE.map((c) => `<th>${CORE_LABEL[c]}</th>`).join("")}</tr></thead><tbody>${units.map((u) => `<tr><td>Unit ${u.number} · ${esc(u.title)}</td>${CORE.map((c) => `<td class="center">${s.unitDone[u.id].includes(c) ? "✅" : "▫️"}</td>`).join("")}</tr>`).join("")}</tbody></table></div></td></tr>` : "");
  }).join("");
  return `<section class="panel"><div class="panel-heading"><div><h2>Progres siswa</h2><p>Bagian inti yang diselesaikan (6 bagian × 4 unit). Klik baris untuk melihat rincian.</p></div>${classOptions(ui, data)}</div>
  ${students.length ? `<div class="table-scroll"><table class="grammar-table teacher-table progress-table"><thead><tr><th>Nama</th><th>Progres total</th>${units.map((u) => `<th class="center">U${u.number}</th>`).join("")}<th class="center">XP</th><th>Terakhir aktif</th></tr></thead><tbody>${rows}</tbody></table></div>` : `<p class="small-muted">Belum ada siswa pada pilihan ini.</p>`}</section>`;
}

function renderNilai(ui, data, units) {
  if (!data.classes.length) return emptyClasses();
  const students = buildStudents(data, ui.classId, units).map((s) => ({ ...s, shown: scoreSummary(s.results, ui.unitFilter) }));
  const rows = students.map((s) => {
    const open = ui.expanded === s.member.student_id;
    const attempts = s.results.filter((r) => ui.unitFilter === "all" || r.unit_id === ui.unitFilter);
    return `<tr class="clickable ${open ? "open" : ""}" data-action="teacher-expand" data-id="${s.member.student_id}"><td><b>${esc(s.member.student_name)}</b></td>${units.map((u) => `<td class="center">${pctText(scoreSummary(s.results, u.id).avg)}</td>`).join("")}<td class="center">${pctText(s.shown.latihan)}</td><td class="center">${pctText(s.shown.istima)}</td><td class="center"><b class="grade ${s.shown.avg == null ? "" : s.shown.avg >= 75 ? "good" : s.shown.avg >= 60 ? "mid" : "low"}">${pctText(s.shown.avg)}</b></td><td class="center">${attempts.length}</td></tr>` +
      (open ? `<tr class="detail-row"><td colspan="${units.length + 5}">${attempts.length ? `<div class="matrix"><table><thead><tr><th>Tanggal</th><th>Latihan</th><th>Skor</th><th>Nilai</th></tr></thead><tbody>${attempts.map((r) => `<tr><td>${new Date(r.created_at).toLocaleString("id-ID", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}</td><td>${esc(r.unit_title || r.unit_id)}${r.set_no ? ` · Set ${r.set_no}` : ""}</td><td class="center">${r.score}/${r.total}</td><td class="center">${Math.round((r.score / r.total) * 100)}%</td></tr>`).join("")}</tbody></table></div>` : `<p class="small-muted">Belum ada percobaan.</p>`}</td></tr>` : "");
  }).join("");
  const withScore = students.filter((s) => s.shown.avg != null);
  const footer = withScore.length ? `<tfoot><tr><td><b>Rata-rata kelas</b></td>${units.map((u) => `<td class="center">${pctText(mean(students.map((s) => scoreSummary(s.results, u.id).avg).filter((x) => x != null)))}</td>`).join("")}<td class="center">${pctText(mean(withScore.map((s) => s.shown.latihan).filter((x) => x != null)))}</td><td class="center">${pctText(mean(withScore.map((s) => s.shown.istima).filter((x) => x != null)))}</td><td class="center"><b>${pctText(mean(withScore.map((s) => s.shown.avg)))}</b></td><td></td></tr></tfoot>` : "";
  return `<section class="panel"><div class="panel-heading"><div><h2>Nilai siswa</h2><p>Nilai = persentase skor terbaik tiap set latihan/Istima', lalu dirata-rata. Klik baris untuk melihat semua percobaan.</p></div><div class="filter-row">${classOptions(ui, data)}<select class="teacher-select" data-teacher-unit aria-label="Filter unit"><option value="all" ${ui.unitFilter === "all" ? "selected" : ""}>Semua unit</option>${units.map((u) => `<option value="${u.id}" ${ui.unitFilter === u.id ? "selected" : ""}>Unit ${u.number} · ${esc(u.title)}</option>`).join("")}</select></div></div>
  ${students.length ? `<div class="table-scroll"><table class="grammar-table teacher-table"><thead><tr><th>Nama</th>${units.map((u) => `<th class="center">U${u.number}</th>`).join("")}<th class="center">Latihan</th><th class="center">Istima'</th><th class="center">Nilai</th><th class="center">Percobaan</th></tr></thead><tbody>${rows}</tbody>${footer}</table></div>
  <div class="export-row"><button class="btn btn-secondary" data-action="teacher-export" data-kind="xlsx">⬇ Unduh Excel (.xlsx) — rekap + detail</button><button class="btn btn-secondary" data-action="teacher-export" data-kind="rekap">CSV (cadangan)</button></div>` : `<p class="small-muted">Belum ada siswa pada pilihan ini.</p>`}</section>`;
}

export function renderTeacherDashboard(ui, data, units, materiHtml) {
  let body;
  if (ui.tab === "materi") body = materiHtml;
  else if (ui.loading && !data) body = `<div class="empty-state"><span>⏳</span><b>Memuat data kelas...</b></div>`;
  else if (ui.error) body = `<div class="empty-state error"><span>⚠️</span><b>Data kelas belum dapat dimuat</b><p>${esc(ui.error)}</p><button class="btn btn-primary" data-action="teacher-refresh">Coba lagi</button></div>`;
  else if (!data) body = `<div class="empty-state"><span>⏳</span><b>Memuat data kelas...</b></div>`;
  else body = { ringkasan: renderRingkasan, kelas: renderKelas, progres: renderProgres, nilai: renderNilai }[ui.tab](ui, data, units);
  const titles = { ringkasan: "Ikhtisar Kelas", kelas: "Kelas", progres: "Progres Siswa", nilai: "Nilai Siswa", materi: "Materi" };
  const today = new Date().toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "short", year: "numeric" });
  return `<div class="teacher-shell"><aside class="teacher-side"><div class="ts-brand"><span>📖</span><div><b>LMS Bahasa Arab MTs</b><small>Dashboard Guru</small></div></div>${tabs(ui)}</aside><div class="teacher-main"><div class="teacher-topbar"><h2>Dashboard Guru <span>›</span> ${titles[ui.tab] || ""}</h2><span class="date-chip">📅 ${today}</span></div><div class="teacher-body">${body}</div></div></div>`;
}

/* ------------------------------ CSV ------------------------------ */
const csvCell = (v) => { const s = String(v ?? ""); return /[",\n;]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
export function buildRows(kind, ui, data, units) {
  const students = buildStudents(data, ui.classId, units);
  const className = (id) => data.classes.find((c) => c.id === id)?.name || "";
  let rows;
  if (kind === "detail") {
    rows = [["Kelas", "Nama", "Unit", "Jenis", "Set", "Skor", "Total", "Persen", "Waktu"]];
    for (const s of students) for (const r of s.results) rows.push([className(s.member.class_id), s.member.student_name, r.unit_title || r.unit_id, r.kind === "istima" ? "Istima'" : "Latihan", r.set_no ?? "", r.score, r.total, Math.round((r.score / r.total) * 100), new Date(r.created_at).toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" })]);
  } else {
    rows = [["Kelas", "Nama", "Progres %", ...units.map((u) => `Nilai Unit ${u.number}`), "Rata-rata Latihan", "Rata-rata Istima'", "Nilai Akhir", "XP"]];
    for (const s of students) rows.push([className(s.member.class_id), s.member.student_name, Math.round(s.pct), ...units.map((u) => { const a = scoreSummary(s.results, u.id).avg; return a == null ? "" : Math.round(a); }), s.score.latihan == null ? "" : Math.round(s.score.latihan), s.score.istima == null ? "" : Math.round(s.score.istima), s.score.avg == null ? "" : Math.round(s.score.avg), s.xp]);
  }
  return rows;
}

export function buildCsv(kind, ui, data, units) {
  const rows = buildRows(kind, ui, data, units);
  return "\ufeffsep=,\r\n" + rows.map((r) => r.map(csvCell).join(",")).join("\r\n");
}

let excelPromise;
function loadExcelJS() {
  if (window.ExcelJS) return Promise.resolve(window.ExcelJS);
  excelPromise ||= new Promise((resolve, reject) => {
    const el = document.createElement("script");
    el.src = "https://cdnjs.cloudflare.com/ajax/libs/exceljs/4.4.0/exceljs.min.js";
    el.onload = () => resolve(window.ExcelJS); el.onerror = () => { excelPromise = null; reject(new Error("Pustaka Excel gagal dimuat (periksa internet).")); };
    document.head.appendChild(el);
  });
  return excelPromise;
}

// Buku kerja .xlsx rapi: sheet "Rekap Nilai" dan "Detail Percobaan", dengan header, filter, dan warna nilai.
export async function buildXlsx(ui, data, units) {
  const ExcelJS = await loadExcelJS();
  const wb = new ExcelJS.Workbook(); wb.creator = "LMS Bahasa Arab Kelas VIII"; wb.created = new Date();
  const border = { top: { style: "thin", color: { argb: "FFD0DDD5" } }, left: { style: "thin", color: { argb: "FFD0DDD5" } }, bottom: { style: "thin", color: { argb: "FFD0DDD5" } }, right: { style: "thin", color: { argb: "FFD0DDD5" } } };
  const sheet = (name, rows, scoreCols, widths) => {
    const ws = wb.addWorksheet(name, { views: [{ state: "frozen", ySplit: 1, xSplit: 2 }] });
    rows.forEach((r) => ws.addRow(r.map((v) => (v === "" ? null : v))));
    ws.columns.forEach((c, i) => { c.width = widths[i] || 14; });
    ws.getRow(1).height = 30;
    ws.eachRow((row, n) => row.eachCell({ includeEmpty: true }, (cell, col) => {
      cell.border = border; cell.alignment = { vertical: "middle", horizontal: col <= 2 || (n > 1 && typeof cell.value === "string") ? "left" : "center", wrapText: n === 1 };
      if (n === 1) { cell.font = { bold: true, color: { argb: "FFFFFFFF" } }; cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF087B61" } }; }
      else {
        if (n % 2 === 0) cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFF4FAF6" } };
        if (scoreCols.includes(col) && typeof cell.value === "number") {
          const v = cell.value; cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: v >= 80 ? "FFD8F0E0" : v >= 60 ? "FFFFF2CC" : "FFFBD9D5" } };
        }
      }
    }));
    ws.autoFilter = { from: { row: 1, column: 1 }, to: { row: 1, column: rows[0].length } };
    return ws;
  };
  const rekap = buildRows("rekap", ui, data, units); const detail = buildRows("detail", ui, data, units);
  const n = units.length;
  sheet("Rekap Nilai", rekap, Array.from({ length: n + 3 }, (_, i) => 4 + i), [14, 24, 11, ...units.map(() => 12), 16, 16, 12, 9]);
  sheet("Detail Percobaan", detail, [8], [14, 24, 22, 11, 7, 8, 8, 9, 20]);
  const buffer = await wb.xlsx.writeBuffer();
  return new Blob([buffer], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
}
