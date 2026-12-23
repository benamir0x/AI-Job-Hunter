import { search } from "../lib/search.js";

const norm = (s) => s.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export default async function handler(req, res) {
  const { CRON_SECRET, RESEND_API_KEY, MAIL_TO, JOB_QUERY, JOB_CITY = "France", SKILLS = "", MIN_SCORE = "30" } = process.env;
  if (!CRON_SECRET || req.headers.authorization !== `Bearer ${CRON_SECRET}`)
    return res.status(401).json({ error: "Accès refusé." });
  if (!RESEND_API_KEY || !MAIL_TO || !JOB_QUERY || !SKILLS)
    return res.status(500).json({ error: "Variables manquantes : RESEND_API_KEY, MAIL_TO, JOB_QUERY, SKILLS." });
  try {
    const skills = SKILLS.split(",").map((s) => norm(s.trim())).filter(Boolean);
    const best = (await search(JOB_QUERY, JOB_CITY, "today"))
      .map((j) => {
        const text = ` ${norm(`${j.title} ${j.description}`).replace(/[^a-z0-9+#]+/g, " ")} `;
        const hits = skills.filter((s) => text.includes(` ${s.replace(/[^a-z0-9+#]+/g, " ")} `));
        return { ...j, score: Math.round((hits.length / skills.length) * 100) };
      })
      .filter((j) => j.score >= Number(MIN_SCORE))
      .sort((a, b) => b.score - a.score)
      .slice(0, 10);
    if (!best.length) return res.status(200).json({ sent: 0 });

    const html = best.map((j) => `<p><b>${j.score}% ${esc(j.title)}</b><br>${esc(j.company)}, ${esc(j.city)}<br>${/^https?:\/\//.test(j.url) ? `<a href="${esc(j.url)}">Voir l'offre</a>` : ""}</p>`).join("");
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: "AI-Job-Hunter <onboarding@resend.dev>", to: [MAIL_TO], subject: `${best.length} offre(s) pour vous aujourd'hui`, html }),
    });
    if (!r.ok) throw new Error(`Resend a répondu ${r.status}.`);
    res.status(200).json({ sent: best.length });
  } catch (e) {
    res.status(502).json({ error: e.message });
  }
}
