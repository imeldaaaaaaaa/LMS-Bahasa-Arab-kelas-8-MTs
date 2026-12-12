function config() {
  return window.BAHASA_ARAB_CONFIG || { useCloudApi: false, apiPath: "/api/progress" };
}

export function cloudEnabled() {
  return config().useCloudApi === true;
}

export async function apiRequest(payload) {
  if (!cloudEnabled()) return null;
  const response = await fetch(config().apiPath || "/api/progress", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok || result.ok === false) {
    throw new Error(result.message || `Permintaan database gagal (${response.status}).`);
  }
  return result;
}

export async function getCloudProgress(studentId) {
  if (!cloudEnabled()) return null;
  return apiRequest({ action: "getProgress", studentId });
}

export async function saveCloudProgress(state) {
  if (!cloudEnabled()) return null;
  return apiRequest({
    action: "saveProgress",
    studentId: state.profile.studentId,
    profile: state.profile,
    progress: state
  });
}

export async function saveCloudQuiz(studentId, result) {
  if (!cloudEnabled()) return null;
  return apiRequest({ action: "saveQuiz", studentId, result });
}


export async function teacherLogin(email, password) {
  if (!cloudEnabled()) throw new Error("Login guru memerlukan integrasi Google Apps Script yang sudah diaktifkan.");
  return apiRequest({ action: "teacherLogin", email, password });
}

export async function verifyTeacherSession(token) {
  if (!cloudEnabled()) throw new Error("Integrasi cloud belum aktif.");
  return apiRequest({ action: "teacherVerify", token });
}
