// Mesin audio: memutar rekaman MP3 Arab (audio/clips) dengan cadangan suara bawaan browser.
let manifest = {};
let manifestReady = null;
let rate = 1;
let token = 0;           // dibatalkan saat pemutaran baru/stop
let mode = "idle";       // idle | playing | paused
let speechUtterance = null;
const el = typeof Audio !== "undefined" ? new Audio() : null;
if (el) { el.preload = "auto"; el.preservesPitch = true; }

export const norm = (text) => String(text || "").trim();

export function loadManifest() {
  if (!manifestReady) {
    manifestReady = fetch("/audio/manifest.json")
      .then((r) => (r.ok ? r.json() : {}))
      .then((m) => { manifest = m || {}; return manifest; })
      .catch(() => manifest);
  }
  return manifestReady;
}
export const clipCount = () => Object.keys(manifest).length;
export const hasClip = (text) => Boolean(manifest[norm(text)]);
const itemOf = (x) => (typeof x === "string" ? { text: x, voice: "m" } : { text: x.text ?? x.arabic ?? x.ar, voice: x.voice || "m" });
const clipKey = ({ text, voice }) => (voice === "f" && manifest["f|" + norm(text)] ? "f|" + norm(text) : norm(text));
export const getMode = () => mode;
export const setRate = (value) => { rate = Number(value) || 1; if (el) el.playbackRate = rate; };
export const speechSupported = () => typeof window !== "undefined" && "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;

// ---- Pilihan suara perempuan: "auto" (suara perempuan perangkat bila ada), "clip" (rekaman situs), atau voiceURI tertentu ----
const PREF_KEY = "arabicFemaleVoice";
const FEMALE_NAME = /zariyah|salma|hoda|laila|leila|layla|mariam|maryam|amira|fatima|noura|nora|sara|zeina|zeinab|hala|female|woman|ليلى|مريم|هدى|سلمى|نور|سارة|زينب|فاطمة/i;
const MALE_NAME = /maged|majed|naayf|nayef|hamed|hamdan|shakir|tarik|tariq|fahed|male\b|\bman\b|ماجد|حامد|شاكر|طارق|نايف/i;
export const getFemalePref = () => { try { return localStorage.getItem(PREF_KEY) || "auto"; } catch { return "auto"; } };
export const setFemalePref = (v) => { try { localStorage.setItem(PREF_KEY, v || "auto"); } catch { /* abaikan */ } };
export const arabicVoices = () => (window.speechSynthesis?.getVoices?.() || []).filter((v) => String(v.lang || "").toLowerCase().startsWith("ar"));
function femaleVoice() {
  const pref = getFemalePref();
  if (pref === "clip") return null;
  const list = arabicVoices();
  if (pref !== "auto") return list.find((v) => v.voiceURI === pref) || null;
  return list.find((v) => FEMALE_NAME.test(v.name) && !MALE_NAME.test(v.name)) || null;
}
export const autoFemaleVoiceName = () => { const prev = getFemalePref(); setFemalePref("auto"); const v = femaleVoice(); setFemalePref(prev); return v?.name || ""; };

function arabicVoice() {
  const voices = window.speechSynthesis?.getVoices?.() || [];
  return voices.find((v) => String(v.lang || "").toLowerCase().startsWith("ar")) || null;
}

// Memutar satu teks. Mengembalikan Promise<boolean> yang selesai saat audio berakhir (true) atau gagal/dibatalkan (false).
export function play(text, voice = "m") {
  stop();
  const my = ++token;
  return playOne({ text, voice }, my);
}

function playOne(item, my) {
  item = itemOf(item);
  const key = norm(item.text);
  const file = manifest[clipKey(item)];
  mode = "playing";
  if (item.voice === "f" && speechSupported() && femaleVoice()) return speak(key, my, "f");
  if (file && el) {
    return new Promise((resolve) => {
      const done = (ok) => { el.onended = el.onerror = null; if (my === token && mode !== "paused") mode = "idle"; resolve(ok && my === token); };
      el.onended = () => done(true);
      el.onerror = () => { speak(key, my, item.voice).then(resolve); };
      el.src = `/audio/clips/${file}`;
      el.playbackRate = rate;
      el.play().catch(() => speak(key, my, item.voice).then(resolve));
    });
  }
  return speak(key, my, item.voice);
}

function speak(text, my, voiceKind = "m") {
  return new Promise((resolve) => {
    if (!speechSupported()) { mode = "idle"; resolve(false); return; }
    const synth = window.speechSynthesis;
    const u = new SpeechSynthesisUtterance(text);
    const fv = voiceKind === "f" ? femaleVoice() : null;
    const voice = fv || arabicVoice();
    u.lang = voice?.lang || "ar-SA";
    if (voice) u.voice = voice;
    u.rate = Math.min(1.2, 0.8 * rate);
    if (voiceKind === "f" && !fv) u.pitch = 1.4;
    u.onend = () => { if (my === token && mode !== "paused") mode = "idle"; resolve(my === token); };
    u.onerror = () => { if (my === token) mode = "idle"; resolve(false); };
    speechUtterance = u;
    synth.cancel(); synth.resume?.(); synth.speak(u);
  });
}

// Memutar daftar teks berurutan. onStep(i) dipanggil sebelum tiap butir.
export async function playSequence(texts, { onStep, gap = 700 } = {}) {
  stop();
  const my = ++token;
  for (let i = 0; i < texts.length; i++) {
    if (my !== token) return false;
    onStep?.(i);
    const ok = await playOne(texts[i], my);
    if (my !== token) return false;
    if (!ok) { mode = "idle"; onStep?.(-1); return false; }
    await new Promise((r) => setTimeout(r, gap));
    while (mode === "paused" && my === token) await new Promise((r) => setTimeout(r, 150));
  }
  mode = "idle"; onStep?.(-1);
  return true;
}

export function pause() {
  if (mode !== "playing") return;
  mode = "paused";
  if (el && !el.ended && el.src && !el.paused) el.pause(); else window.speechSynthesis?.pause?.();
}
export function resume() {
  if (mode !== "paused") return;
  mode = "playing";
  if (el && el.src && el.paused && !el.ended) el.play().catch(() => {}); else window.speechSynthesis?.resume?.();
}
export function stop() {
  token++; mode = "idle";
  if (el) { el.onended = el.onerror = null; try { el.pause(); } catch (e) {} }
  window.speechSynthesis?.cancel?.();
}
