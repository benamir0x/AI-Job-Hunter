import { search } from "../lib/search.js";

export default async function handler(req, res) {
  const { RAPIDAPI_KEY, APP_PASSWORD } = process.env;
  if (!RAPIDAPI_KEY || !APP_PASSWORD)
    return res.status(500).json({ error: "Ajoutez RAPIDAPI_KEY et APP_PASSWORD dans Vercel, puis redéployez." });
  if (req.headers["x-app-password"] !== APP_PASSWORD)
    return res.status(401).json({ error: "Mot de passe incorrect." });
  const q = String(req.query.q || "").slice(0, 100);
  if (!q) return res.status(400).json({ error: "Indiquez un poste." });
  try {
    res.status(200).json(await search(q, String(req.query.city || "France").slice(0, 60)));
  } catch (e) {
    res.status(502).json({ error: e.message });
  }
}
