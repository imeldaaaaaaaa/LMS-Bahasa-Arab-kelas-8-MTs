const STORAGE_KEY = "madrasah-bahasa-arab-v1";

function makeId() {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
  return `siswa-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function createDefaultState() {
  return {
    profile: { name: "Sahabat Madrasah", className: "VIII", studentId: makeId() },
    xp: 0,
    streakDays: 0,
    lastStudyDate: "",
    completedSections: {},
    quizResults: [],
    reflections: {},
    updatedAt: new Date().toISOString()
  };
}

export function loadLocalState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw);
    const fallback = createDefaultState();
    return {
      ...fallback,
      ...parsed,
      profile: { ...fallback.profile, ...(parsed.profile || {}) },
      completedSections: parsed.completedSections || {},
      quizResults: Array.isArray(parsed.quizResults) ? parsed.quizResults : [],
      reflections: parsed.reflections || {}
    };
  } catch (error) {
    console.warn("Tidak dapat membaca progres lokal:", error);
    return createDefaultState();
  }
}

export function saveLocalState(state) {
  state.updatedAt = new Date().toISOString();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function mergeRemoteState(localState, remoteState) {
  if (!remoteState || typeof remoteState !== "object") return localState;
  const remoteUpdated = Date.parse(remoteState.updatedAt || "") || 0;
  const localUpdated = Date.parse(localState.updatedAt || "") || 0;
  if (remoteUpdated <= localUpdated) return localState;
  return {
    ...localState,
    ...remoteState,
    profile: { ...localState.profile, ...(remoteState.profile || {}) },
    completedSections: remoteState.completedSections || localState.completedSections,
    quizResults: Array.isArray(remoteState.quizResults) ? remoteState.quizResults : localState.quizResults,
    reflections: remoteState.reflections || localState.reflections
  };
}
