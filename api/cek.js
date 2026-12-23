import { roblox, db, valid } from "./_lib.js";

export default async function handler(req, res) {
  const u = String(req.query.u || "").trim();
  if (!valid(u)) return res.status(400).json({ error: "Username tidak valid." });
  try {
    const user = await roblox(u);
    if (!user) return res.status(404).json({ error: "Username tidak ditemukan di Roblox." });
    const t = await fetch(`https://thumbnails.roblox.com/v1/users/avatar-headshot?userIds=${user.id}&size=150x150&format=Png`);
    const avatar = t.ok ? (await t.json()).data[0]?.imageUrl : null;
    const laporan = await db(`laporan?user_id=eq.${user.id}&status=eq.disetujui&select=kronologi,bukti,dibuat&order=dibuat.desc`);
    res.json({ name: user.name, display: user.displayName, id: user.id, avatar, laporan });
  } catch {
    res.status(502).json({ error: "Gagal mengecek. Coba lagi sebentar." });
  }
}
