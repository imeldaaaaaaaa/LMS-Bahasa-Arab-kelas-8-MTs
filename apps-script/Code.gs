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

    if (payload.action === "teacherLogin") {
      return jsonOutput_(teacherLogin_(payload));
    }
    if (payload.action === "teacherVerify") {
      return jsonOutput_(teacherVerify_(payload.token));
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


/* ------------------------------------------------------------------
 * AUTENTIKASI GURU
 * Siapkan Script Properties: TEACHER_EMAIL dan TEACHER_PASSWORD_SETUP.
 * Jalankan configureTeacherAccount() sekali dari Apps Script editor.
 * Password setup akan dihapus dan diganti salt + hash.
 * ------------------------------------------------------------------ */
function configureTeacherAccount() {
  const props = PropertiesService.getScriptProperties();
  const email = String(props.getProperty("TEACHER_EMAIL") || "").trim().toLowerCase();
  const password = String(props.getProperty("TEACHER_PASSWORD_SETUP") || "");
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("Isi Script Property TEACHER_EMAIL dengan alamat email guru yang valid.");
  }
  if (password.length < 12) {
    throw new Error("TEACHER_PASSWORD_SETUP minimal 12 karakter. Gunakan kata sandi kuat.");
  }
  const salt = Utilities.getUuid() + Utilities.getUuid();
  props.setProperties({
    TEACHER_EMAIL: email,
    TEACHER_PASSWORD_SALT: salt,
    TEACHER_PASSWORD_HASH: teacherPasswordHash_(password, salt)
  });
  props.deleteProperty("TEACHER_PASSWORD_SETUP");
  Logger.log("Akun guru berhasil disiapkan untuk: " + email);
}

function teacherLogin_(payload) {
  const props = PropertiesService.getScriptProperties();
  const expectedEmail = String(props.getProperty("TEACHER_EMAIL") || "").trim().toLowerCase();
  const salt = String(props.getProperty("TEACHER_PASSWORD_SALT") || "");
  const expectedHash = String(props.getProperty("TEACHER_PASSWORD_HASH") || "");
  const email = String(payload.email || "").trim().toLowerCase();
  const password = String(payload.password || "");
  if (!expectedEmail || !salt || !expectedHash) {
    return { ok: false, message: "Akun guru belum dikonfigurasi. Periksa panduan instalasi." };
  }

  const cache = CacheService.getScriptCache();
  const attemptKey = "teacher_login_" + Utilities.base64EncodeWebSafe(
    Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, email)
  ).slice(0, 24);
  const attempts = Number(cache.get(attemptKey) || 0);
  if (attempts >= 5) {
    return { ok: false, message: "Terlalu banyak percobaan. Coba lagi sekitar 10 menit." };
  }

  const submittedHash = teacherPasswordHash_(password, salt);
  const valid = email === expectedEmail && constantTimeEqual_(submittedHash, expectedHash);
  if (!valid) {
    cache.put(attemptKey, String(attempts + 1), 600);
    return { ok: false, message: "Email atau kata sandi guru tidak sesuai." };
  }

  cache.remove(attemptKey);
  const expiresAt = Date.now() + (8 * 60 * 60 * 1000);
  const token = createTeacherToken_(email, expiresAt);
  return { ok: true, token: token, email: email, expiresAt: expiresAt };
}

function teacherVerify_(token) {
  const claims = verifyTeacherToken_(String(token || ""));
  if (!claims) return { ok: true, valid: false };
  return { ok: true, valid: true, email: claims.sub, expiresAt: claims.exp };
}

function teacherPasswordHash_(password, salt) {
  let bytes = Utilities.newBlob(String(salt) + ":" + String(password)).getBytes();
  for (let i = 0; i < 8000; i++) {
    bytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, bytes);
  }
  return Utilities.base64EncodeWebSafe(bytes).replace(/=+$/g, "");
}

function createTeacherToken_(email, expiresAt) {
  const claims = { sub: email, role: "teacher", exp: expiresAt, iat: Date.now() };
  const encoded = Utilities.base64EncodeWebSafe(JSON.stringify(claims), Utilities.Charset.UTF_8).replace(/=+$/g, "");
  const secret = PropertiesService.getScriptProperties().getProperty("APP_SECRET");
  const signature = Utilities.base64EncodeWebSafe(
    Utilities.computeHmacSha256Signature(encoded, secret)
  ).replace(/=+$/g, "");
  return encoded + "." + signature;
}

function verifyTeacherToken_(token) {
  try {
    const parts = token.split(".");
    if (parts.length !== 2) return null;
    const secret = PropertiesService.getScriptProperties().getProperty("APP_SECRET");
    if (!secret) return null;
    const expected = Utilities.base64EncodeWebSafe(
      Utilities.computeHmacSha256Signature(parts[0], secret)
    ).replace(/=+$/g, "");
    if (!constantTimeEqual_(parts[1], expected)) return null;
    const json = Utilities.newBlob(Utilities.base64DecodeWebSafe(parts[0])).getDataAsString();
    const claims = JSON.parse(json);
    if (claims.role !== "teacher" || !claims.sub || Number(claims.exp) <= Date.now()) return null;
    const configuredEmail = String(PropertiesService.getScriptProperties().getProperty("TEACHER_EMAIL") || "").trim().toLowerCase();
    if (String(claims.sub).toLowerCase() !== configuredEmail) return null;
    return claims;
  } catch (error) {
    return null;
  }
}

function constantTimeEqual_(a, b) {
  a = String(a || "");
  b = String(b || "");
  if (a.length !== b.length) return false;
  let mismatch = 0;
  for (let i = 0; i < a.length; i++) mismatch |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return mismatch === 0;
}
