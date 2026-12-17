// Slot gambar 3D: memakai /assets/img/3d/<nama>.png (atau .webp) jika ada; jika belum ada, tampil cadangan (emoji/SVG).
const BASE = "/assets/img/3d/";
export function art(name, fallback = "", cls = "") {
  return `<span class="art ${cls}" data-art="${name}"><span class="art-fallback">${fallback}</span><img class="art-img" src="${BASE}${name}.png" data-alt="${BASE}${name}.webp" alt="" decoding="async" draggable="false"></span>`;
}

export function initArt() {
  // error/load tidak bubbling -> pakai fase capture.
  document.addEventListener("error", (e) => {
    const img = e.target;
    if (!(img instanceof HTMLImageElement) || !img.classList.contains("art-img")) return;
    if (img.dataset.alt && !img.dataset.tried) { img.dataset.tried = "1"; img.src = img.dataset.alt; } else img.remove();
  }, true);
  document.addEventListener("load", (e) => {
    const img = e.target;
    if (img instanceof HTMLImageElement && img.classList.contains("art-img")) img.parentElement?.classList.add("has-img");
  }, true);

  // Efek miring 3D saat kursor bergerak di atas elemen .tilt
  const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  let current = null;
  const reset = (el) => { if (el) { el.style.setProperty("--rx", "0deg"); el.style.setProperty("--ry", "0deg"); el.classList.remove("tilting"); } };
  document.addEventListener("pointermove", (e) => {
    if (reduce || e.pointerType !== "mouse") return;
    const el = e.target.closest?.(".tilt");
    if (current && current !== el) reset(current);
    current = el || null;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
    el.classList.add("tilting");
    el.style.setProperty("--ry", `${(px * 10).toFixed(2)}deg`);
    el.style.setProperty("--rx", `${(-py * 10).toFixed(2)}deg`);
    el.style.setProperty("--gx", `${(px + 0.5) * 100}%`); el.style.setProperty("--gy", `${(py + 0.5) * 100}%`);
  }, { passive: true });
  document.addEventListener("pointerleave", () => reset(current), true);
}
