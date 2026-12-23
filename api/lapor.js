import { roblox, db, valid } from "./_lib.js";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();
  const { username = "", kronologi = "", bukti = "" } = req.body || {};
  const u = String(username).trim(), k = String(kronologi).trim(), b = String(bukti).trim();
  if (!valid(u) || k.length < 20 || k.length > 500 || !/^https:\/\/\S{4,300}$/.test(b))
    return res.status(400).json({ error: "Cek username, kronologi (20-500 huruf), dan link bukti https." });
  try {
    const user = await roblox(u);
    if (!user) return res.status(404).json({ error: "Username tidak ditemukan di Roblox." });
    const antre = await db(`laporan?user_id=eq.${user.id}&status=eq.menunggu&select=id`);
    if (antre.length >= 5) return res.status(429).json({ error: "Akun ini sudah dalam antrean pemeriksaan." });
    await db("laporan", { method: "POST", body: JSON.stringify({ user_id: user.id, username: user.name, kronologi: k, bukti: b }) });
    res.json({ ok: true });
  } catch {
    res.status(502).json({ error: "Laporan gagal dikirim. Coba lagi." });
  }
}
