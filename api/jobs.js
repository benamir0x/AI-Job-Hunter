export default async function handler(req, res) {
  const { RAPIDAPI_KEY, APP_PASSWORD } = process.env;
  if (!RAPIDAPI_KEY || !APP_PASSWORD)
    return res.status(500).json({ error: "Ajoutez RAPIDAPI_KEY et APP_PASSWORD dans Vercel, puis redéployez." });
  if (req.headers["x-app-password"] !== APP_PASSWORD)
    return res.status(401).json({ error: "Mot de passe incorrect." });

  const q = String(req.query.q || "").slice(0, 100);
  const city = String(req.query.city || "France").slice(0, 60);
  if (!q) return res.status(400).json({ error: "Indiquez un poste." });

  const params = new URLSearchParams({ query: `${q} in ${city}`, country: "fr", date_posted: "month" });
  const call = (path) => fetch(`https://jsearch.p.rapidapi.com/${path}?${params}`, {
    headers: { "x-rapidapi-key": RAPIDAPI_KEY, "x-rapidapi-host": "jsearch.p.rapidapi.com" },
  });
  try {
    let r = await call("search-v2");
    if (r.status === 404) r = await call("search");
    if (!r.ok) return res.status(502).json({ error: `JSearch a répondu ${r.status}. Vérifiez la clé et l'abonnement.` });
    const body = await r.json();
    const list = Array.isArray(body.data) ? body.data : body.data?.jobs || [];
    res.status(200).json(list.map((j) => ({
      title: j.job_title || "",
      company: j.employer_name || "",
      city: j.job_city || j.job_location || "",
      source: j.job_publisher || "Autre",
      url: j.job_apply_link || "",
      description: (j.job_description || "").slice(0, 3000),
    })));
  } catch {
    res.status(502).json({ error: "La recherche a échoué. Réessayez." });
  }
}
