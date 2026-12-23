export async function roblox(username) {
  const r = await fetch("https://users.roblox.com/v1/usernames/users", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ usernames: [username], excludeBannedUsers: false })
  });
  if (!r.ok) throw new Error("roblox");
  return (await r.json()).data[0] || null;
}

export async function db(path, options = {}) {
  const key = process.env.SUPABASE_KEY;
  const headers = { apikey: key, "Content-Type": "application/json" };
  if (key.startsWith("ey")) headers.Authorization = "Bearer " + key;
  const r = await fetch(process.env.SUPABASE_URL + "/rest/v1/" + path, { ...options, headers });
  if (!r.ok) throw new Error("db " + r.status);
  return options.method ? null : r.json();
}

export const valid = u => /^[A-Za-z0-9_]{3,20}$/.test(u);
