/* =========================================================
   CONGO HUB — app.js
   Cours (lecture locale) · Actualités RSS · Assistant IA
   ========================================================= */

/* ---------- 0. UTILITAIRES ---------- */
const $  = (s, c=document) => c.querySelector(s);
const $$ = (s, c=document) => [...c.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
function fmtDate(d){
  if(!d) return '';
  const dt = new Date(d);
  if(isNaN(dt)) return '';
  return dt.toLocaleDateString('fr-FR',{weekday:'short',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
}

/* ---------- 1. NAVIGATION ONGLETS ---------- */
function go(name){
  $$('.tab').forEach(t => t.classList.toggle('active', t.dataset.tab === name));
  $$('.page').forEach(p => p.classList.toggle('active', p.id === name));
  window.scrollTo({top:0, behavior:'smooth'});
  if(name === 'news' && !newsLoaded) loadNews();
}
$$('.tab').forEach(t => t.addEventListener('click', () => go(t.dataset.tab)));

/* ---------- 2. THÈME ---------- */
const themeBtn = $('#themeBtn');
function applyTheme(t){
  document.documentElement.dataset.theme = t;
  themeBtn.textContent = t === 'dark' ? '☀️' : '🌙';
  localStorage.setItem('ch_theme', t);
}
applyTheme(localStorage.getItem('ch_theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
themeBtn.addEventListener('click', () => applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));

/* ---------- 3. COURS — BIBLIOTHÈQUE INTÉGRÉE ---------- */
const BUILTIN = [
  "Cours_01_Introduction_generale_informatique.pdf",
  "Cours_02_Architecture_composants_ordinateur.pdf",
  "Cours_04_Bureautique_Traitement_de_texte_Word.pdf",
  "Cours_05_Tableur_Excel_calcul_informatique.pdf",
  "Cours_06_Presentation_assistee_ordinateur_PowerPoint.pdf",
  "Cours_07_Internet_et_navigation_web.pdf",
  "Cours_08_Reseaux_informatiques.pdf",
  "Cours_09_Initiation_a_la_programmation.pdf",
  "Cours_10_Programmation_avec_Python.pdf",
  "Cours_11_Developpement_web_HTML_CSS.pdf",
  "Cours_12_JavaScript_interactivite_web.pdf",
  "Cours_approfondi_anglais_25_pages.pdf",
  "Cours_approfondi_electrochimie_30_pages.pdf",
  "Culture_Generale_EXETAT_RDC_QCM_complet_encercle.pdf",
  "Geographie_Exetat.pdf",
  "Guide_Complet_des_Formations_les_Plus_Recherchées_en_2026.pdf",
  "Guide_Complet_des_Formations_les_Plus_Recherchées_en_2026_2.pdf",
  "Guide_Complet_des_Formations_les_Plus_Recherchés_en_2026.pdf",
  "Guide_Complet_des_Formations_les_Plus_Recherchés_en_2026_2.pdf",
  "Histoire_Exetat.pdf",
  "Items_Exetat.pdf",
  "Mathematique_Exetat.pdf",
  "PDF_1_Formulaire_Physique_6e_Math_Physique_RDC.pdf",
  "PDF_2_Culture_Generale_EXETAT_RDC.pdf",
  "Philosophie_Exetat.pdf",
  "Physique_Exetat.pdf",
  "Recueil_des_Items_EXETAT_2010_-_Toutes_Matières.pdf",
  "Vocabulaire_150_mots_4_langues.pdf",
];

const CAT_ICONS = [
  [/exetat|items|exetat/i,'🎓'],[/cours_0?1|introduction/i,'🖥️'],[/cours_0?2|architecture/i,'⚙️'],
  [/word|bureautique/i,'📝'],[/excel|tableur/i,'📊'],[/powerpoint|presentation/i,'📽️'],
  [/internet|navigation/i,'🌐'],[/reseau/i,'🔌'],[/programmation/i,'👨‍💻'],[/python/i,'🐍'],
  [/html|css|web/i,'🧩'],[/javascript/i,'⚡'],[/anglais|vocabulaire/i,'🇬🇧'],[/electrochimie/i,'⚗️'],
  [/culture/i,'🏛️'],[/geographie/i,'🗺️'],[/histoire/i,'📜'],[/mathematique/i,'📐'],
  [/physique|formulaire/i,'🔭'],[/philosophie/i,'🤔'],[/formation/i,'🚀'],
];
function iconFor(name){
  for(const [re,ic] of CAT_ICONS) if(re.test(name)) return ic;
  return '📄';
}
function prettyName(name){
  return decodeURIComponent(name).replace(/\.pdf$/i,'').replace(/_/g,' ');
}

const libList = $('#libList');
BUILTIN.forEach(name => {
  const b = document.createElement('button');
  b.className = 'lib-item';
  b.innerHTML = `<span class="li-ico">${iconFor(name)}</span><span class="li-name">${esc(prettyName(name))}</span><span class="li-kind">PDF</span>`;
  b.addEventListener('click', () => openBuiltin(name, b));
  libList.appendChild(b);
});

async function openBuiltin(name, btn){
  $$('.lib-item').forEach(x => x.classList.remove('active'));
  btn && btn.classList.add('active');
  const viewer = $('#viewer');
  const url = 'cours/' + name;
  viewer.innerHTML = `<div class="viewer-loading">⏳ Chargement de « ${esc(prettyName(name))} »…</div>`;
  try{
    const resp = await fetch(url);
    if(!resp.ok) throw new Error('HTTP ' + resp.status);
    const buf = await resp.arrayBuffer();
    await renderPdf(buf, viewer, prettyName(name));
  }catch(e){
    // Ouverture via fichier:// : fetch bloqué -> visionneuse intégrée du navigateur (lecture seule)
    viewer.innerHTML = `
      <div class="viewer-note">📌 ${esc(prettyName(name))} — ouvert dans la visionneuse intégrée du navigateur (aucun téléchargement).</div>
      <iframe class="pdf-frame" src="${esc(url)}" title="${esc(prettyName(name))}"></iframe>`;
  }
}

/* ---------- 4. COURS — FICHIERS LOCAUX (drag & drop) ---------- */
if(window.pdfjsLib){
  pdfjsLib.GlobalWorkerOptions.workerSrc =
    'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
}

async function renderPdf(data, viewer, title){
  viewer.innerHTML = `<div class="viewer-loading">📄 ${esc(title)} — rendu en cours…</div>`;
  const pdf = await pdfjsLib.getDocument({data}).promise;
  const wrap = document.createElement('div');
  wrap.className = 'pdf-doc';
  wrap.innerHTML = `<div class="pdf-title">${esc(title)} <span class="pdf-pages">(${pdf.numPages} page${pdf.numPages>1?'s':''})</span></div>`;
  const pages = document.createElement('div');
  pages.className = 'pdf-pages-box';
  wrap.appendChild(pages);
  viewer.innerHTML = '';
  viewer.appendChild(wrap);
  for(let i = 1; i <= pdf.numPages; i++){
    const page = await pdf.getPage(i);
    const viewport = page.getViewport({scale: 1.35});
    const canvas = document.createElement('canvas');
    canvas.className = 'pdf-page';
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    pages.appendChild(canvas);
    await page.render({canvasContext: canvas.getContext('2d'), viewport}).promise;
  }
}

async function handleFiles(fileList){
  const files = [...fileList];
  if(!files.length) return;
  const fl = $('#fileList');
  fl.innerHTML = '';
  const viewer = $('#viewer');
  for(const file of files){
    const item = document.createElement('button');
    item.className = 'file-item';
    item.textContent = '📄 ' + file.name;
    fl.appendChild(item);
    const ext = (file.name.split('.').pop() || '').toLowerCase();
    const open = async () => {
      $$('.file-item').forEach(x => x.classList.remove('active'));
      item.classList.add('active');
      viewer.innerHTML = `<div class="viewer-loading">⏳ Lecture de « ${esc(file.name)} »…</div>`;
      try{
        if(ext === 'pdf'){
          await renderPdf(await file.arrayBuffer(), viewer, file.name);
        }else if(ext === 'docx'){
          const buf = await file.arrayBuffer();
          const res = await mammoth.convertToHtml({arrayBuffer: buf});
          viewer.innerHTML = `<div class="doc docx"><h3>${esc(file.name)}</h3>${res.value}</div>`;
        }else if(['txt','md','markdown'].includes(ext)){
          const text = await file.text();
          viewer.innerHTML = `<div class="doc"><h3>${esc(file.name)}</h3><pre>${esc(text)}</pre></div>`;
        }else if(['html','htm'].includes(ext)){
          const text = await file.text();
          viewer.innerHTML = `<div class="viewer-note">⚠️ Page HTML affichée en mode aperçu isolé.</div><iframe class="pdf-frame" sandbox="" srcdoc="${esc(text)}"></iframe>`;
        }else if(['jpg','jpeg','png','webp','gif'].includes(ext)){
          const url = URL.createObjectURL(file);
          viewer.innerHTML = `<div class="doc center"><h3>${esc(file.name)}</h3><img class="doc-img" src="${url}" alt="${esc(file.name)}"></div>`;
        }else{
          viewer.innerHTML = `<div class="viewer-empty">❌ Format « .${esc(ext)} » non pris en charge.</div>`;
        }
      }catch(err){
        viewer.innerHTML = `<div class="viewer-empty">❌ Impossible de lire ce fichier : ${esc(err.message)}</div>`;
      }
    };
    item.addEventListener('click', open);
    if(file === files[0]) await open();
  }
}

const dz = $('#dropZone'), fi = $('#fileInput');
dz.addEventListener('click', () => fi.click());
fi.addEventListener('change', e => handleFiles(e.target.files));
['dragenter','dragover'].forEach(ev => dz.addEventListener(ev, e => {e.preventDefault(); dz.classList.add('over');}));
['dragleave','drop'].forEach(ev => dz.addEventListener(ev, e => {e.preventDefault(); dz.classList.remove('over');}));
dz.addEventListener('drop', e => handleFiles(e.dataTransfer.files));

/* ---------- 5. ACTUALITÉS — FLUX RSS ---------- */
const FEEDS = [
  {cat:'RDC 🇨🇩',        name:'Actualite.cd',          url:'https://actualite.cd/feed'},
  {cat:'RDC 🇨🇩',        name:'Radio Okapi',           url:'http://feeds.feedburner.com/radiookapi/actu?format=xml'},
  {cat:'RDC 🇨🇩',        name:'UNE.CD Général',        url:'https://www.une.cd/rss/latest-posts'},
  {cat:'RDC 🇨🇩',        name:'UNE.CD Politique',      url:'https://www.une.cd/rss/category/politique'},
  {cat:'RDC 🇨🇩',        name:'UNE.CD Société',        url:'https://www.une.cd/rss/category/societe'},
  {cat:'AFRIQUE 🌍',     name:'RFI Afrique',           url:'https://www.rfi.fr/fr/afrique/rss'},
  {cat:'AFRIQUE 🌍',     name:'BBC Afrique',           url:'https://feeds.bbci.co.uk/news/world/africa/rss.xml'},
  {cat:'AFRIQUE 🌍',     name:'UNE.CD Afrique',        url:'https://www.une.cd/rss/category/afrique'},
  {cat:'AFRIQUE 🌍',     name:'VOA Afrique',           url:'https://www.voaafrique.com/rssfeeds'},
  {cat:'AFRIQUE 🌍',     name:'Africanews',            url:'https://fr.africanews.com/rss/'},
  {cat:'INTERNATIONAL 🌐',name:'BBC World',            url:'https://feeds.bbci.co.uk/news/world/rss.xml'},
  {cat:'INTERNATIONAL 🌐',name:'RFI Monde',            url:'https://www.rfi.fr/fr/rss'},
  {cat:'INTERNATIONAL 🌐',name:'Euronews',             url:'https://fr.euronews.com/rss'},
  {cat:'INTERNATIONAL 🌐',name:'Le Monde',             url:'https://www.lemonde.fr/rss/une.xml'},
  {cat:'INTERNATIONAL 🌐',name:'Le Monde International',url:'https://www.lemonde.fr/international/rss_full.xml'},
  {cat:'INTERNATIONAL 🌐',name:'VOA',                  url:'https://www.voaafrique.com/rssfeeds'},
  {cat:'POLITIQUE 🏛️',  name:'UNE.CD Politique',      url:'https://www.une.cd/rss/category/politique'},
  {cat:'POLITIQUE 🏛️',  name:'RFI Politique',         url:'https://www.rfi.fr/fr/politique/rss'},
  {cat:'POLITIQUE 🏛️',  name:'France 24',             url:'https://www.france24.com/fr/politique/rss'},
  {cat:'POLITIQUE 🏛️',  name:'BBC Politique',         url:'https://feeds.bbci.co.uk/news/politics/rss.xml'},
  {cat:'ÉCONOMIE 💰',    name:'UNE.CD Économie',       url:'https://www.une.cd/rss/category/economie'},
  {cat:'ÉCONOMIE 💰',    name:'RFI Économie',          url:'https://www.rfi.fr/fr/economie/rss'},
  {cat:'ÉCONOMIE 💰',    name:'Les Échos',             url:'https://www.lesechos.fr/rss.xml'},
  {cat:'ÉCONOMIE 💰',    name:'Jeune Afrique',         url:'https://www.jeuneafrique.com/feed/'},
  {cat:'ÉDUCATION 📚',   name:'UNE.CD Éducation',      url:'https://www.une.cd/rss/category/education'},
  {cat:'ÉDUCATION 📚',   name:'UNESCO',                url:'https://www.unesco.org/fr/rss.xml'},
  {cat:'ÉDUCATION 📚',   name:'The Conversation Afrique',url:'https://theconversation.com/africa/feeds'},
  {cat:'ÉDUCATION 📚',   name:'Éduscol',               url:'https://eduscol.education.fr/rss.xml'},
  {cat:'ÉDUCATION 📚',   name:'BBC Éducation',         url:'https://feeds.bbci.co.uk/news/education/rss.xml'},
  {cat:'TECHNOLOGIE 💻', name:'01net',                 url:'https://www.01net.com/rss/actus.xml'},
  {cat:'TECHNOLOGIE 💻', name:'ScienceDaily Tech',     url:'https://www.sciencedaily.com/rss/top/technology.xml'},
  {cat:'TECHNOLOGIE 💻', name:'UNE.CD TIC & Médias',   url:'https://www.une.cd/rss/category/tic-media'},
  {cat:'TECHNOLOGIE 💻', name:'The Verge',             url:'https://www.theverge.com/rss/index.xml'},
  {cat:'TECHNOLOGIE 💻', name:'Numerama',              url:'https://www.numerama.com/feed/'},
  {cat:'SCIENCES 🔬',    name:'ScienceDaily',          url:'https://www.sciencedaily.com/rss/top/science.xml'},
  {cat:'SCIENCES 🔬',    name:'ScienceDaily (tous)',   url:'https://www.sciencedaily.com/rss/all.xml'},
  {cat:'SCIENCES 🔬',    name:'The Conversation',      url:'https://theconversation.com/global/feeds'},
  {cat:'SCIENCES 🔬',    name:'BBC Sciences',          url:'https://feeds.bbci.co.uk/news/science_and_environment/rss.xml'},
  {cat:'SCIENCES 🔬',    name:'RFI Sciences',          url:'https://www.rfi.fr/fr/science/rss'},
  {cat:'ENVIRONNEMENT 🌱',name:'Mongabay',             url:'https://news.mongabay.com/feed/'},
  {cat:'ENVIRONNEMENT 🌱',name:'UNE.CD Général',        url:'https://www.une.cd/rss/latest-posts'},
  {cat:'ENVIRONNEMENT 🌱',name:'The Conversation Afrique',url:'https://theconversation.com/africa/feeds'},
  {cat:'ENVIRONNEMENT 🌱',name:'ScienceDaily Environnement',url:'https://www.sciencedaily.com/rss/top/environment.xml'},
  {cat:'ENVIRONNEMENT 🌱',name:'BBC Environnement',     url:'https://feeds.bbci.co.uk/news/science_and_environment/rss.xml'},
];
const CATEGORIES = ['TOUT','RDC 🇨🇩','AFRIQUE 🌍','INTERNATIONAL 🌐','POLITIQUE 🏛️','ÉCONOMIE 💰','ÉDUCATION 📚','TECHNOLOGIE 💻','SCIENCES 🔬','ENVIRONNEMENT 🌱'];
let currentCat = 'TOUT', newsLoaded = false, allItems = [];

const catTabs = $('#catTabs');
CATEGORIES.forEach(c => {
  const b = document.createElement('button');
  b.className = 'cat-tab' + (c === 'TOUT' ? ' active' : '');
  b.textContent = c;
  b.addEventListener('click', () => {
    currentCat = c;
    $$('.cat-tab').forEach(x => x.classList.toggle('active', x === b));
    renderNews();
  });
  catTabs.appendChild(b);
});

$('#newsSearch').addEventListener('input', renderNews);
$('#refreshNews').addEventListener('click', () => loadNews(true));

async function fetchFeed(feed){
  // 1er essai : rss2json (JSON direct)
  try{
    const r = await fetch('https://api.rss2json.com/v1/api.json?rss_url=' + encodeURIComponent(feed.url));
    if(r.ok){
      const j = await r.json();
      if(j.status === 'ok' && Array.isArray(j.items)){
        return j.items.map(it => ({
          title: it.title || '(sans titre)',
          link: it.link || '',
          desc: (it.description || it.content || '').replace(/<[^>]+>/g,' ').trim(),
          date: it.pubDate ? new Date(it.pubDate.replace(' ','T')) : null,
          source: feed.name, cat: feed.cat,
          thumb: it.thumbnail || (it.enclosure && it.enclosure.link) || '',
        }));
      }
    }
  }catch(e){}
  // 2e essai : allorigins + DOMParser
  try{
    const r = await fetch('https://api.allorigins.win/raw?url=' + encodeURIComponent(feed.url));
    if(!r.ok) throw 0;
    const xml = new DOMParser().parseFromString(await r.text(), 'text/xml');
    if(xml.querySelector('parsererror')) throw 0;
    const items = [...xml.querySelectorAll('item, entry')].slice(0, 12);
    return items.map(it => {
      const linkEl = it.querySelector('link');
      const link = linkEl ? (linkEl.getAttribute('href') || linkEl.textContent.trim()) : '';
      const dateTxt = (it.querySelector('pubDate') || it.querySelector('published') || it.querySelector('updated') || {}).textContent;
      const enc = it.querySelector('enclosure');
      return {
        title: (it.querySelector('title') || {}).textContent || '(sans titre)',
        link, desc: ((it.querySelector('description') || it.querySelector('summary') || it.querySelector('content') || {}).textContent || '').replace(/<[^>]+>/g,' ').trim(),
        date: dateTxt ? new Date(dateTxt) : null,
        source: feed.name, cat: feed.cat,
        thumb: enc ? enc.getAttribute('url') : '',
      };
    });
  }catch(e){ return []; }
}

async function loadNews(force){
  if(newsLoaded && !force && allItems.length) return;
  newsLoaded = true;
  const grid = $('#newsGrid'), status = $('#newsStatus');
  grid.innerHTML = '';
  status.innerHTML = '<span class="spin">⏳</span> Chargement des flux RSS…';
  const feeds = FEEDS.filter(f => currentCat === 'TOUT' || true); // on charge tout, on filtre côté client
  const results = await Promise.allSettled(FEEDS.map(f => fetchFeed(f)));
  allItems = [];
  let ok = 0, ko = 0;
  results.forEach((r, i) => {
    if(r.status === 'fulfilled' && r.value.length){ ok++; allItems.push(...r.value); }
    else ko++;
  });
  // dédoublonnage par titre
  const seen = new Set();
  allItems = allItems.filter(it => {
    const k = (it.title || '').toLowerCase().trim();
    if(!k || seen.has(k)) return false;
    seen.add(k); return true;
  }).sort((a,b) => (b.date||0) - (a.date||0));
  status.innerHTML = ok
    ? `✅ ${allItems.length} articles chargés depuis ${ok} flux${ko ? ` · ⚠️ ${ko} flux indisponibles (CORS/limite)` : ''}`
    : '❌ Aucun flux accessible pour le moment. Vérifiez votre connexion puis cliquez sur « Actualiser ».';
  renderNews();
}

function renderNews(){
  const q = ($('#newsSearch').value || '').toLowerCase().trim();
  const grid = $('#newsGrid');
  let items = allItems;
  if(currentCat !== 'TOUT') items = items.filter(i => i.cat === currentCat);
  if(q) items = items.filter(i => (i.title + ' ' + i.desc).toLowerCase().includes(q));
  items = items.slice(0, 60);
  if(!items.length){
    grid.innerHTML = '<div class="viewer-empty">' + (allItems.length ? 'Aucun article ne correspond à votre recherche.' : 'Les articles apparaîtront ici une fois les flux chargés.') + '</div>';
    return;
  }
  grid.innerHTML = items.map(it => `
    <article class="news-card">
      ${it.thumb ? `<div class="nc-thumb"><img src="${esc(it.thumb)}" alt="" loading="lazy" onerror="this.parentNode.remove()"></div>` : ''}
      <div class="nc-body">
        <div class="nc-meta"><span class="nc-cat">${esc(it.cat)}</span> · ${esc(it.source)} · <time>${esc(fmtDate(it.date))}</time></div>
        <h3><a href="${esc(it.link)}" target="_blank" rel="noopener">${esc(it.title)}</a></h3>
        <p>${esc(it.desc.slice(0, 220))}${it.desc.length > 220 ? '…' : ''}</p>
      </div>
    </article>`).join('');
}

/* ---------- 6. ASSISTANT IA — GEMINI ↔ GROK ---------- */
const GEMINI_MODELS = ['gemini-2.0-flash', 'gemini-1.5-flash'];
const GROK_MODELS   = ['grok-3', 'grok-2-latest'];

const keyGemini = $('#keyGemini'), keyGrok = $('#keyGrok');
keyGemini.value = localStorage.getItem('ch_key_gemini') || '';
keyGrok.value   = localStorage.getItem('ch_key_grok') || '';
$('#saveKeys').addEventListener('click', () => {
  localStorage.setItem('ch_key_gemini', keyGemini.value.trim());
  localStorage.setItem('ch_key_grok', keyGrok.value.trim());
  $('#keyStatus').textContent = '✓ Enregistrées';
  setTimeout(() => $('#keyStatus').textContent = '', 2500);
});

let chatHistory = [];
const chatLog = $('#chatLog'), aiStatus = $('#aiStatus');

function addMsg(role, text, provider){
  chatHistory.push({role, text});
  const div = document.createElement('div');
  div.className = 'msg ' + role;
  const label = role === 'user' ? '👤 Vous' : `🤖 ${provider || 'Assistant'}`;
  div.innerHTML = `<div class="msg-head">${label}</div><div class="msg-body">${mdLite(text)}</div>`;
  chatLog.appendChild(div);
  chatLog.scrollTop = chatLog.scrollHeight;
  return div.querySelector('.msg-body');
}
function mdLite(t){
  return esc(t)
    .replace(/&quot;(.*?)&quot;/g, '<em>« $1 »</em>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/`(.+?)`/g, '<code>$1</code>')
    .replace(/^### (.*)$/gm, '<h4>$1</h4>')
    .replace(/^- (.*)$/gm, '• $1<br>')
    .replace(/\n/g, '<br>');
}
$('#clearChat').addEventListener('click', () => {
  chatHistory = []; chatLog.innerHTML = '';
  aiStatus.textContent = '';
});

async function askGemini(messages, model){
  const key = keyGemini.value.trim();
  if(!key) throw new Error('Clé API Gemini manquante.');
  const contents = messages.map(m => ({role: m.role === 'assistant' ? 'model' : 'user', parts: [{text: m.text}]}));
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(key)}`, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({contents}),
  });
  if(!r.ok){
    const t = await r.text().catch(() => '');
    throw new Error(`Gemini HTTP ${r.status}${r.status === 429 ? ' (limite atteinte)' : ''} ${t.slice(0,120)}`);
  }
  const j = await r.json();
  const txt = j?.candidates?.[0]?.content?.parts?.map(p => p.text).join('');
  if(!txt) throw new Error('Réponse Gemini vide.');
  return txt;
}

async function askGrok(messages, model){
  const key = keyGrok.value.trim();
  if(!key) throw new Error('Clé API Grok manquante.');
  const r = await fetch('https://api.x.ai/v1/chat/completions', {
    method: 'POST',
    headers: {'Content-Type': 'application/json', 'Authorization': 'Bearer ' + key},
    body: JSON.stringify({model, messages: messages.map(m => ({role: m.role, content: m.text}))}),
  });
  if(!r.ok){
    const t = await r.text().catch(() => '');
    throw new Error(`Grok HTTP ${r.status}${r.status === 429 ? ' (limite atteinte)' : ''} ${t.slice(0,120)}`);
  }
  const j = await r.json();
  const txt = j?.choices?.[0]?.message?.content;
  if(!txt) throw new Error('Réponse Grok vide.');
  return txt;
}

async function askProvider(provider, messages){
  const models = provider === 'gemini' ? GEMINI_MODELS : GROK_MODELS;
  let lastErr;
  for(const m of models){
    try{ return {text: provider === 'gemini' ? await askGemini(messages, m) : await askGrok(messages, m), model: m}; }
    catch(e){
      lastErr = e;
      const msg = String(e.message || '');
      if(!/404|not.found|introuvable|modèle|model/i.test(msg)) break; // erreur fatale (clé, quota…)
      // sinon on essaie le modèle suivant
    }
  }
  throw lastErr;
}

async function sendChat(){
  const txt = $('#chatText').value.trim();
  if(!txt) return;
  $('#chatText').value = '';
  addMsg('user', txt);
  const primary = $('#modelPrimary').value, fallback = $('#modelFallback').value;
  const body = addMsg('assistant', 'Réflexion en cours… ⏳', '');
  aiStatus.textContent = `Envoi via ${primary === 'gemini' ? 'Gemini' : 'Grok'}…`;
  try{
    let res = await askProvider(primary, chatHistory);
    body.innerHTML = mdLite(res.text);
    chatHistory[chatHistory.length - 1].text = res.text;
    aiStatus.textContent = `✅ Réponse de ${primary === 'gemini' ? 'Gemini' : 'Grok'} (${res.model}).`;
  }catch(e1){
    aiStatus.textContent = `⚠️ ${e1.message} — bascule vers ${fallback === 'gemini' ? 'Gemini' : 'Grok'}…`;
    try{
      let res = await askProvider(fallback, chatHistory);
      body.innerHTML = mdLite(res.text);
      chatHistory[chatHistory.length - 1].text = res.text;
      aiStatus.textContent = `✅ Réponse de secours : ${fallback === 'gemini' ? 'Gemini' : 'Grok'} (${res.model}).`;
    }catch(e2){
      body.innerHTML = mdLite(`❌ Les deux services ont échoué.\n\n• ${primary} : ${e1.message}\n• ${fallback} : ${e2.message}\n\nVérifiez vos clés API et vos quotas.`);
      aiStatus.textContent = '❌ Échec des deux services.';
    }
  }
  chatLog.scrollTop = chatLog.scrollHeight;
}
$('#sendBtn').addEventListener('click', sendChat);
$('#chatText').addEventListener('keydown', e => {
  if(e.key === 'Enter' && !e.shiftKey){ e.preventDefault(); sendChat(); }
});
