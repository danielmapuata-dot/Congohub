// Page d'accueil : Cloudflare garde une copie des publications et la place directement dans la page.
const SOURCE = 'https://script.google.com/macros/s/AKfycbzSxKnRZGrqNVI5U2e_1kCsv2bZR4OMIlWSsQ4x_CROYgcbCuFs8qx8rd222iWGMz8n3w/exec?callback=x';
const FRAIS = 5 * 60 * 1000; // une copie est renouvelée après 5 minutes

async function recuperer(cle) {
  const r = await fetch(SOURCE);
  if (!r.ok) return null;
  const t = await r.text();
  const data = JSON.parse(t.slice(t.indexOf('{'), t.lastIndexOf('}') + 1));
  if (!Array.isArray(data.articles) || !data.articles.length) return null;
  const copie = { le: Date.now(), articles: data.articles.slice(0, 30) };
  await caches.default.put(cle, new Response(JSON.stringify(copie), { headers: { 'Cache-Control': 'max-age=86400' } }));
  return copie;
}

export async function onRequestGet(context) {
  const page = await context.next();
  if (page.status !== 200) return page;
  let copie = null;
  try {
    const cle = new Request(new URL('/__publications', context.request.url));
    const gardee = await caches.default.match(cle);
    if (gardee) copie = await gardee.json();
    if (!copie || Date.now() - copie.le > FRAIS) {
      const neuve = recuperer(cle).catch(() => null);
      context.waitUntil(neuve);
      // sans copie, on attend au plus 4 secondes pour ne pas bloquer la page
      if (!copie) copie = await Promise.race([neuve, new Promise(ok => setTimeout(ok, 4000, null))]);
    }
  } catch (e) {}
  let html = await page.text();
  if (copie) {
    const donnees = JSON.stringify(copie.articles).replace(/</g, '\\u003c');
    html = html.replace('</head>', () => '<script>window.ACTUS_SERVEUR=' + donnees + '</script>\n</head>');
  }
  const entetes = new Headers(page.headers);
  ['content-length', 'content-encoding', 'etag'].forEach(h => entetes.delete(h));
  entetes.set('Cache-Control', 'no-cache');
  return new Response(html, { status: 200, headers: entetes });
}
