// Relais entre le chat du site et Gemini. La clé reste dans Cloudflare, jamais dans le site.
const CONSIGNE = 'Tu es le chat de CongoHub, une plateforme éducative pour la RDC et l’Afrique. '
  + 'Réponds en langage simple et court, sans mise en forme Markdown. Tu aides pour les études. '
  + 'Le site a les rubriques Cours (informatique, chimie, anglais, items d’examen d’État), Actus, le jeu CongoHub Quiz et l’espace Moi. '
  + 'Si tu n’es pas sûr d’une information, dis-le.';

const LANGUES = { fr: 'français', en: 'anglais', sw: 'swahili', ar: 'arabe', pt: 'portugais', es: 'espagnol' };

// Ouvrir /api/chat dans le navigateur indique si la clé fonctionne (la clé n’est jamais affichée).
export async function onRequestGet({ env }) {
  const modele = env.GEMINI_MODEL || 'gemini-3.8-flash';
  let gemini = 'non testé';
  if (env.GEMINI_API_KEY) {
    const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + modele, { headers: { 'x-goog-api-key': env.GEMINI_API_KEY } });
    gemini = r.ok ? 'OK' : 'erreur ' + r.status;
  }
  return new Response(JSON.stringify({ cle_presente: !!env.GEMINI_API_KEY, modele, gemini }), { headers: { 'Content-Type': 'application/json' } });
}

export async function onRequestPost({ request, env }) {
  const json = (o, status) => new Response(JSON.stringify(o), { status, headers: { 'Content-Type': 'application/json' } });
  const origine = request.headers.get('Origin');
  if (origine !== new URL(request.url).origin) return json({ erreur: 'refusé' }, 403);
  if (!env.GEMINI_API_KEY) return json({ erreur: 'clé absente' }, 500);
  let corps;
  try { corps = JSON.parse(await request.text()); } catch (e) { return json({ erreur: 'message illisible' }, 400); }
  const message = String(corps.message || '').slice(0, 1000).trim();
  if (!message) return json({ erreur: 'message vide' }, 400);
  const passe = (Array.isArray(corps.historique) ? corps.historique : []).slice(-6)
    .map(m => ({ role: m.moi ? 'user' : 'model', parts: [{ text: String(m.texte || '').slice(0, 1000) }] }));
  const modele = env.GEMINI_MODEL || 'gemini-3.8-flash';
  const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + modele + ':generateContent', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': env.GEMINI_API_KEY },
    body: JSON.stringify({
      system_instruction: { parts: [{ text: CONSIGNE + ' Réponds en ' + (LANGUES[corps.langue] || 'français') + '.' }] },
      contents: [...passe, { role: 'user', parts: [{ text: message }] }]
    })
  });
  if (!r.ok) return json({ erreur: 'Gemini ' + r.status }, 502);
  const d = await r.json();
  const reponse = (d.candidates?.[0]?.content?.parts || []).filter(p => !p.thought).map(p => p.text || '').join('').trim();
  return reponse ? json({ reponse }, 200) : json({ erreur: 'réponse vide' }, 502);
}
