// Kelas, progres, dan nilai siswa lewat Supabase (lihat supabase/migrations/002_kelas_progres_nilai.sql).
import { supabase } from "./supabase-client.js";

const friendly = (error) => {
  const m = String(error?.message || error || "");
  if (/anonymous/i.test(m)) return "Masuk tanpa akun belum diaktifkan di Supabase (Authentication → Sign In / Providers → Allow anonymous sign-ins).";
  if (/relation .* does not exist|schema cache/i.test(m)) return "Tabel kelas belum dibuat. Jalankan SQL 002_kelas_progres_nilai.sql di Supabase.";
  if (/function .*join_class|Could not find the function/i.test(m)) return "Fungsi join_class belum dibuat. Jalankan SQL 002_kelas_progres_nilai.sql di Supabase.";
  return m || "Terjadi kesalahan.";
};

async function session() {
  const { data } = await supabase.auth.getSession();
  return data.session;
}

/* ---------------------------- Sisi siswa ---------------------------- */
export async function joinClass(code, name) {
  try {
    let s = await session();
    if (s && !s.user.is_anonymous) throw new Error("Browser ini sedang masuk sebagai akun guru. Keluar dari Portal Guru dulu, atau gunakan browser/perangkat siswa.");
    if (!s) {
      const { data, error } = await supabase.auth.signInAnonymously();
      if (error) throw error;
      s = data.session;
    }
    const { data, error } = await supabase.rpc("join_class", { p_code: String(code || "").trim(), p_name: String(name || "").trim() });
    if (error) throw error;
    const row = Array.isArray(data) ? data[0] : data;
    return { userId: s.user.id, classId: row.joined_class_id, joinedClassName: row.joined_class_name, classCode: String(code).trim().toUpperCase() };
  } catch (error) {
    throw new Error(friendly(error));
  }
}

export async function leaveClass() {
  try {
    const s = await session();
    if (s?.user?.is_anonymous) await supabase.auth.signOut();
  } catch { /* abaikan */ }
}

async function ownSession(profile) {
  if (!profile?.userId || !profile?.classId) return null;
  const s = await session();
  return s && s.user.id === profile.userId ? s : null;
}

let progressTimer;
export function scheduleProgressPush(getState, onStatus) {
  clearTimeout(progressTimer);
  progressTimer = setTimeout(() => {
    pushProgress(getState()).then((sent) => sent && onStatus?.("ok")).catch((e) => { console.warn("Progres belum tersimpan ke Supabase:", e); onStatus?.("error"); });
  }, 1500);
}

export async function pushProgress(state) {
  if (!(await ownSession(state.profile))) return false;
  const { error } = await supabase.from("student_progress").upsert({
    student_id: state.profile.userId,
    xp: Math.max(0, Math.round(state.xp || 0)),
    streak_days: Math.max(0, Math.round(state.streakDays || 0)),
    last_study_date: state.lastStudyDate || null,
    completed_sections: state.completedSections || {},
    reflections: state.reflections || {},
    updated_at: new Date().toISOString()
  }, { onConflict: "student_id" });
  if (error) throw error;
  return true;
}

export async function pushQuizResult(state, result) {
  if (!(await ownSession(state.profile))) return false;
  const { error } = await supabase.from("quiz_results").insert({
    student_id: state.profile.userId,
    unit_id: result.unitId,
    unit_title: result.unitTitle || null,
    kind: result.kind === "istima" ? "istima" : "latihan",
    set_no: result.setNo ?? null,
    score: result.score,
    total: result.total
  });
  if (error) throw error;
  return true;
}

/* ----------------------------- Sisi guru ---------------------------- */
export async function loadTeacherData() {
  try {
    const [classes, members, progress, results] = await Promise.all([
      supabase.from("classes").select("id, name, join_code, created_at").order("created_at", { ascending: true }),
      supabase.from("class_students").select("id, class_id, student_id, student_name, joined_at").order("student_name", { ascending: true }),
      supabase.from("student_progress").select("student_id, xp, streak_days, last_study_date, completed_sections, updated_at"),
      supabase.from("quiz_results").select("id, student_id, unit_id, unit_title, kind, set_no, score, total, created_at").order("created_at", { ascending: false }).limit(5000)
    ]);
    for (const r of [classes, members, progress, results]) if (r.error) throw r.error;
    return { classes: classes.data, members: members.data, progress: progress.data, results: results.data };
  } catch (error) {
    throw new Error(friendly(error));
  }
}

export async function createClass(name) {
  const { data, error } = await supabase.from("classes").insert({ name: String(name || "").trim() }).select("id, name, join_code, created_at").single();
  if (error) throw new Error(friendly(error));
  return data;
}

export async function deleteClass(id) {
  const { error } = await supabase.from("classes").delete().eq("id", id);
  if (error) throw new Error(friendly(error));
}

export async function removeStudent(memberRowId) {
  const { error } = await supabase.from("class_students").delete().eq("id", memberRowId);
  if (error) throw new Error(friendly(error));
}
