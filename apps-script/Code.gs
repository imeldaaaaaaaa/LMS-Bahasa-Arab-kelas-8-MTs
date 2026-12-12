/**
 * Backend sederhana untuk media pembelajaran Bahasa Arab MTs Kelas VIII.
 * Data disimpan di Google Sheets. Endpoint ini sebaiknya dipanggil melalui
 * Vercel API proxy, bukan langsung dari browser.
 *
 * Script Properties yang wajib dibuat:
 *   APP_SECRET      = samakan dengan APPS_SCRIPT_SECRET di Vercel
 *   SPREADSHEET_ID  = opsional; jika kosong, spreadsheet dibuat otomatis
 */

const APP_TITLE = "Database Pembelajaran Bahasa Arab Kelas VIII";
const STUDENTS_SHEET = "Students";
const QUIZZES_SHEET = "QuizResults";

function doGet() {
  return jsonOutput_({ ok: true, service: APP_TITLE, message: "Endpoint aktif." });
}

function doPost(e) {
  try {
    const payload = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    const expectedSecret = PropertiesService.getScriptProperties().getProperty("APP_SECRET");
    if (!expectedSecret || payload.secret !== expectedSecret) {
      return jsonOutput_({ ok: false, message: "Akses ditolak: secret tidak cocok." });
    }

    const studentId = String(payload.studentId || "").trim();
    if (studentId.length < 3 || studentId.length > 80) {
      return jsonOutput_({ ok: false, message: "Kode siswa tidak valid." });
    }

    const spreadsheet = getSpreadsheet_();
    if (payload.action === "getProgress") {
      return jsonOutput_(getProgress_(spreadsheet, studentId));
    }
    if (payload.action === "saveProgress") {
      return jsonOutput_(saveProgress_(spreadsheet, studentId, payload.profile || {}, payload.progress || {}));
    }
    if (payload.action === "saveQuiz") {
      return jsonOutput_(saveQuiz_(spreadsheet, studentId, payload.result || {}));
    }
    return jsonOutput_({ ok: false, message: "Aksi tidak dikenal." });
  } catch (error) {
    return jsonOutput_({ ok: false, message: String(error && error.message ? error.message : error) });
  }
}

function getSpreadsheet_() {
  const properties = PropertiesService.getScriptProperties();
  let id = properties.getProperty("SPREADSHEET_ID");
  if (!id) {
    const created = SpreadsheetApp.create(APP_TITLE);
    id = created.getId();
    properties.setProperty("SPREADSHEET_ID", id);
  }
  const spreadsheet = SpreadsheetApp.openById(id);
  ensureSheet_(spreadsheet, STUDENTS_SHEET, ["studentId", "name", "className", "progressJson", "updatedAt"]);
  ensureSheet_(spreadsheet, QUIZZES_SHEET, ["createdAt", "studentId", "unitTitle", "score", "total", "resultJson"]);
  return spreadsheet;
}

function ensureSheet_(spreadsheet, name, headers) {
  let sheet = spreadsheet.getSheetByName(name);
  if (!sheet) sheet = spreadsheet.insertSheet(name);
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold");
  }
  return sheet;
}

function getProgress_(spreadsheet, studentId) {
  const sheet = spreadsheet.getSheetByName(STUDENTS_SHEET);
  const rows = sheet.getDataRange().getValues();
  for (let i = 1; i < rows.length; i++) {
    if (String(rows[i][0]) === studentId) {
      let progress = {};
      try { progress = JSON.parse(rows[i][3] || "{}"); } catch (error) {}
      return { ok: true, found: true, profile: { name: rows[i][1], className: rows[i][2], studentId: studentId }, progress: progress };
    }
  }
  return { ok: true, found: false };
}

function saveProgress_(spreadsheet, studentId, profile, progress) {
  const sheet = spreadsheet.getSheetByName(STUDENTS_SHEET);
  const rows = sheet.getDataRange().getValues();
  const now = new Date().toISOString();
  const safeProfile = {
    name: String(profile.name || "Siswa").slice(0, 40),
    className: String(profile.className || "VIII").slice(0, 20)
  };
  const safeProgress = JSON.stringify(progress);
  let targetRow = -1;
  for (let i = 1; i < rows.length; i++) {
    if (String(rows[i][0]) === studentId) { targetRow = i + 1; break; }
  }
  const values = [studentId, safeProfile.name, safeProfile.className, safeProgress, now];
  if (targetRow > 0) sheet.getRange(targetRow, 1, 1, values.length).setValues([values]);
  else sheet.appendRow(values);
  return { ok: true, saved: true, updatedAt: now };
}

function saveQuiz_(spreadsheet, studentId, result) {
  const sheet = spreadsheet.getSheetByName(QUIZZES_SHEET);
  const score = Math.max(0, Number(result.score) || 0);
  const total = Math.max(0, Number(result.total) || 0);
  const safeResult = {
    unitId: String(result.unitId || "").slice(0, 40),
    unitTitle: String(result.unitTitle || "Latihan").slice(0, 100),
    score: score,
    total: total,
    at: String(result.at || new Date().toISOString())
  };
  sheet.appendRow([new Date(), studentId, safeResult.unitTitle, score, total, JSON.stringify(safeResult)]);
  return { ok: true, saved: true };
}

function jsonOutput_(object) {
  return ContentService.createTextOutput(JSON.stringify(object)).setMimeType(ContentService.MimeType.JSON);
}
