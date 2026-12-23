export async function search(q, city, datePosted = "month") {
  const params = new URLSearchParams({ query: `${q} in ${city}`, country: "fr", date_posted: datePosted });
  const call = (path) => fetch(`https://jsearch.p.rapidapi.com/${path}?${params}`, {
    headers: { "x-rapidapi-key": process.env.RAPIDAPI_KEY, "x-rapidapi-host": "jsearch.p.rapidapi.com" },
  });
  let r = await call("search-v2");
  if (r.status === 404) r = await call("search");
  if (!r.ok) throw new Error(`JSearch a répondu ${r.status}. Vérifiez la clé et l'abonnement.`);
  const body = await r.json();
  const list = Array.isArray(body.data) ? body.data : body.data?.jobs || [];
  return list.map((j) => ({
    title: j.job_title || "",
    company: j.employer_name || "",
    city: j.job_city || j.job_location || "",
    source: j.job_publisher || "Autre",
    url: j.job_apply_link || "",
    description: (j.job_description || "").slice(0, 3000),
  }));
}
