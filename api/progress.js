/**
 * Vercel serverless proxy.
 * Secret Apps Script disimpan di Environment Variables Vercel, tidak di browser.
 */
export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");

  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, message: "Method tidak diizinkan." });
  }

  const appsScriptUrl = process.env.APPS_SCRIPT_URL;
  const appsScriptSecret = process.env.APPS_SCRIPT_SECRET;
  if (!appsScriptUrl || !appsScriptSecret) {
    return res.status(503).json({ ok: false, message: "Integrasi Google Apps Script belum dikonfigurasi di Vercel." });
  }

  let body;
  try { body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {}); }
  catch { return res.status(400).json({ ok: false, message: "Format permintaan tidak valid." }); }
  const allowedActions = new Set(["getProgress", "saveProgress", "saveQuiz", "teacherLogin", "teacherVerify"]);
  if (!allowedActions.has(body.action)) {
    return res.status(400).json({ ok: false, message: "Aksi tidak dikenal." });
  }

  if (body.action === "teacherLogin") {
    if (typeof body.email !== "string" || body.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email) ||
        typeof body.password !== "string" || body.password.length < 1 || body.password.length > 200) {
      return res.status(400).json({ ok: false, message: "Email atau kata sandi tidak valid." });
    }
  } else if (body.action === "teacherVerify") {
    if (typeof body.token !== "string" || body.token.length < 20 || body.token.length > 2000) {
      return res.status(400).json({ ok: false, message: "Sesi guru tidak valid." });
    }
  } else if (typeof body.studentId !== "string" || body.studentId.trim().length < 3 || body.studentId.length > 80) {
    return res.status(400).json({ ok: false, message: "Kode siswa tidak valid." });
  }

  try {
    const payload = {
      ...body,
      ...(typeof body.studentId === "string" ? { studentId: body.studentId.trim() } : {}),
      secret: appsScriptSecret
    };
    const firstResponse = await fetch(appsScriptUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      redirect: "manual"
    });

    // ContentService Apps Script dapat mengembalikan redirect ke URL hasil sementara.
    let finalResponse = firstResponse;
    if ([301, 302, 303, 307, 308].includes(firstResponse.status)) {
      const location = firstResponse.headers.get("location");
      if (!location) throw new Error("Apps Script mengembalikan redirect tanpa lokasi hasil.");
      finalResponse = await fetch(location, { method: "GET", redirect: "follow" });
    }

    const raw = await finalResponse.text();
    let data;
    try {
      data = JSON.parse(raw);
    } catch {
      throw new Error("Respons Apps Script bukan JSON. Periksa URL deployment dan izin web app.");
    }
    if (!finalResponse.ok || data.ok === false) {
      return res.status(502).json({ ok: false, message: data.message || "Google Apps Script gagal memproses permintaan." });
    }
    return res.status(200).json(data);
  } catch (error) {
    console.error("Apps Script proxy error:", error);
    return res.status(502).json({ ok: false, message: error.message || "Tidak dapat menghubungi Google Apps Script." });
  }
}
