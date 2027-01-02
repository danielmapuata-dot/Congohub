/* Langues de Congo Hub : le français est la langue de base. */
(() => {
const ORDRE = ['en', 'sw', 'ar', 'pt', 'es'];
let L = 'fr';
try { L = localStorage.getItem('congohub-langue') || 'fr'; } catch (e) {}
const sel = document.getElementById('m-langue');
if (sel) {
  sel.value = L;
  sel.addEventListener('change', () => { try { localStorage.setItem('congohub-langue', sel.value); } catch (e) {} location.reload(); });
}
const n = ORDRE.indexOf(L);
if (n < 0) return;

// français | anglais | swahili | arabe | portugais | espagnol
const T = `
Accueil|Home|Mwanzo|الرئيسية|Início|Inicio
Cours|Courses|Masomo|الدروس|Cursos|Cursos
Jeu|Game|Mchezo|اللعبة|Jogo|Juego
Chat|Chat|Mazungumzo|الدردشة|Chat|Chat
Paramètres|Settings|Mipangilio|الإعدادات|Definições|Ajustes
Pour vous|For you|Kwa ajili yako|لك|Para si|Para ti
Technologie|Technology|Teknolojia|التكنولوجيا|Tecnologia|Tecnología
IA|AI|AI|الذكاء الاصطناعي|IA|IA
Sciences|Science|Sayansi|العلوم|Ciências|Ciencias
Football|Football|Soka|كرة القدم|Futebol|Fútbol
Voir plus|See more|Ona zaidi|عرض المزيد|Ver mais|Ver más
✈ Rejoindre notre canal Telegram|✈ Join our Telegram channel|✈ Jiunge na chaneli yetu ya Telegram|✈ انضم إلى قناتنا على تيليغرام|✈ Junte-se ao nosso canal Telegram|✈ Únete a nuestro canal de Telegram
Bienvenue|Welcome|Karibu|مرحبا|Bem-vindo|Bienvenido
sur|to|kwa|في|ao|a
Se connecter|Log in|Ingia|تسجيل الدخول|Entrar|Iniciar sesión
⇥ Se connecter|⇥ Log in|⇥ Ingia|⇥ تسجيل الدخول|⇥ Entrar|⇥ Iniciar sesión
Créer un compte|Create an account|Fungua akaunti|إنشاء حساب|Criar conta|Crear cuenta
Créer mon compte|Create my account|Fungua akaunti yangu|إنشاء حسابي|Criar a minha conta|Crear mi cuenta
Adresse e-mail|Email address|Anwani ya barua pepe|البريد الإلكتروني|Endereço de e-mail|Correo electrónico
Mot de passe|Password|Nenosiri|كلمة المرور|Palavra-passe|Contraseña
Retour|Back|Rudi|رجوع|Voltar|Volver
← Retour|← Back|← Rudi|← رجوع|← Voltar|← Volver
Plus tard|Later|Baadaye|لاحقا|Mais tarde|Más tarde
Tu pourras te connecter plus tard dans les paramètres.|You can log in later in the settings.|Unaweza kuingia baadaye kwenye mipangilio.|يمكنك تسجيل الدخول لاحقا من الإعدادات.|Pode entrar mais tarde nas definições.|Puedes iniciar sesión más tarde en los ajustes.
Choisis une catégorie pour consulter les cours et les documents disponibles.|Choose a category to see the courses and documents.|Chagua aina ili kuona masomo na hati.|اختر فئة لعرض الدروس والمستندات.|Escolha uma categoria para ver os cursos e documentos.|Elige una categoría para ver los cursos y documentos.
Chercher un cours ou un item…|Search for a course or item…|Tafuta somo…|ابحث عن درس…|Procurar um curso…|Buscar un curso…
Nos catégories|Our categories|Aina zetu|الفئات|As nossas categorias|Nuestras categorías
Informatique|Computer science|Kompyuta|المعلوماتية|Informática|Informática
Chimie|Chemistry|Kemia|الكيمياء|Química|Química
Anglais|English|Kiingereza|الإنجليزية|Inglês|Inglés
Items d’examen d’État|State exam items|Maswali ya mtihani wa taifa|أسئلة امتحان الدولة|Itens do exame de Estado|Preguntas del examen de Estado
Cours et exercices d’informatique.|Computer courses and exercises.|Masomo na mazoezi ya kompyuta.|دروس وتمارين في المعلوماتية.|Cursos e exercícios de informática.|Cursos y ejercicios de informática.
Cours et exercices de chimie.|Chemistry courses and exercises.|Masomo na mazoezi ya kemia.|دروس وتمارين في الكيمياء.|Cursos e exercícios de química.|Cursos y ejercicios de química.
Cours et exercices d’anglais.|English courses and exercises.|Masomo na mazoezi ya Kiingereza.|دروس وتمارين في الإنجليزية.|Cursos e exercícios de inglês.|Cursos y ejercicios de inglés.
Items et corrigés de l’examen d’État.|State exam questions and answers.|Maswali na majibu ya mtihani wa taifa.|أسئلة امتحان الدولة وحلولها.|Itens e correções do exame de Estado.|Preguntas y soluciones del examen de Estado.
Lire les cours en texte|Read the courses as text|Soma masomo kama maandishi|قراءة الدروس كنص|Ler os cursos em texto|Leer los cursos en texto
Retour aux catégories|Back to categories|Rudi kwenye aina|العودة إلى الفئات|Voltar às categorias|Volver a las categorías
Lire|Read|Soma|قراءة|Ler|Leer
Invité|Guest|Mgeni|زائر|Convidado|Invitado
Tu n’es pas connecté|You are not logged in|Hujaingia|لم تسجل الدخول|Não tem sessão iniciada|No has iniciado sesión
Compte|Account|Akaunti|الحساب|Conta|Cuenta
Photo, pseudo, numéro|Photo, nickname, number|Picha, jina, nambari|الصورة، الاسم، الرقم|Foto, nome, número|Foto, apodo, número
Apparence|Appearance|Muonekano|المظهر|Aparência|Apariencia
Mode nuit|Night mode|Hali ya usiku|الوضع الليلي|Modo noturno|Modo noche
Mode lumière|Light mode|Hali ya mwanga|الوضع الفاتح|Modo claro|Modo claro
Langue|Language|Lugha|اللغة|Idioma|Idioma
Confidentialité et sécurité|Privacy and security|Faragha na usalama|الخصوصية والأمان|Privacidade e segurança|Privacidad y seguridad
À propos, données, contact|About, data, contact|Kuhusu, data, mawasiliano|حول، البيانات، الاتصال|Sobre, dados, contacto|Acerca de, datos, contacto
Avis des utilisateurs|User reviews|Maoni ya watumiaji|آراء المستخدمين|Opiniões dos utilizadores|Opiniones de usuarios
Lire et donner son avis|Read and give a review|Soma na toa maoni|اقرأ وأضف رأيك|Ler e dar opinião|Leer y opinar
Canal Telegram|Telegram channel|Chaneli ya Telegram|قناة تيليغرام|Canal Telegram|Canal de Telegram
Suivre les nouveautés|Follow the news|Fuata habari mpya|تابع الجديد|Seguir as novidades|Seguir las novedades
Partager l’application|Share the app|Shiriki programu|شارك التطبيق|Partilhar a aplicação|Compartir la aplicación
Se déconnecter|Log out|Ondoka|تسجيل الخروج|Sair|Cerrar sesión
Ton avis|Your review|Maoni yako|رأيك|A sua opinião|Tu opinión
Publier|Publish|Chapisha|نشر|Publicar|Publicar
Dis ce que tu penses de Congo Hub. Ton avis est visible par tous.|Tell us what you think of Congo Hub. Everyone can see your review.|Sema unachofikiri kuhusu Congo Hub. Maoni yako yanaonekana na wote.|قل رأيك في Congo Hub. رأيك مرئي للجميع.|Diga o que pensa do Congo Hub. A sua opinião é visível para todos.|Di lo que piensas de Congo Hub. Tu opinión es visible para todos.
Aucun avis pour le moment. Sois le premier !|No reviews yet. Be the first!|Bado hakuna maoni. Kuwa wa kwanza!|لا توجد آراء بعد. كن الأول!|Ainda não há opiniões. Seja o primeiro!|Aún no hay opiniones. ¡Sé el primero!
Supprimer|Delete|Futa|حذف|Eliminar|Eliminar
Signaler|Report|Ripoti|إبلاغ|Denunciar|Denunciar
⚠ Signaler ›|⚠ Report ›|⚠ Ripoti ›|⚠ إبلاغ ›|⚠ Denunciar ›|⚠ Denunciar ›
Tous les commentaires|All comments|Maoni yote|كل التعليقات|Todos os comentários|Todos los comentarios
Aucun commentaire. Dis ce que tu en penses !|No comments yet. Say what you think!|Hakuna maoni bado. Sema unachofikiri!|لا توجد تعليقات. قل رأيك!|Sem comentários. Diga o que pensa!|Sin comentarios. ¡Di lo que piensas!
Répondre|Reply|Jibu|رد|Responder|Responder
Voir tout ⌄|See all ⌄|Ona yote ⌄|عرض الكل ⌄|Ver tudo ⌄|Ver todo ⌄
Ce que j’en dis…|What I think…|Ninachofikiri…|رأيي…|O que eu acho…|Lo que opino…
Envoyer|Send|Tuma|إرسال|Enviar|Enviar
Partager|Share|Shiriki|مشاركة|Partilhar|Compartir
TikTok et autres applications|TikTok and other apps|TikTok na programu nyingine|تيك توك وتطبيقات أخرى|TikTok e outras aplicações|TikTok y otras aplicaciones
Copier le lien|Copy link|Nakili kiungo|نسخ الرابط|Copiar ligação|Copiar enlace
Mon profil|My profile|Wasifu wangu|ملفي|O meu perfil|Mi perfil
Ta photo de profil (visible par tous)|Your profile photo (visible to all)|Picha yako (inaonekana na wote)|صورتك (مرئية للجميع)|A sua foto (visível para todos)|Tu foto (visible para todos)
Retirer la photo|Remove photo|Ondoa picha|إزالة الصورة|Remover foto|Quitar foto
Ou choisis un avatar|Or choose an avatar|Au chagua avatar|أو اختر صورة رمزية|Ou escolha um avatar|O elige un avatar
Pseudo|Nickname|Jina la utani|الاسم المستعار|Nome de utilizador|Apodo
Numéro de téléphone (facultatif, non affiché)|Phone number (optional, hidden)|Nambari ya simu (si lazima, haionyeshwi)|رقم الهاتف (اختياري، لا يظهر)|Telefone (opcional, oculto)|Teléfono (opcional, oculto)
Ville (facultatif)|City (optional)|Mji (si lazima)|المدينة (اختياري)|Cidade (opcional)|Ciudad (opcional)
Niveau (facultatif)|Level (optional)|Kiwango (si lazima)|المستوى (اختياري)|Nível (opcional)|Nivel (opcional)
Choisir…|Choose…|Chagua…|اختر…|Escolher…|Elegir…
Élève|Pupil|Mwanafunzi|تلميذ|Aluno|Alumno
Étudiant|Student|Mwanachuo|طالب|Estudante|Estudiante
Enseignant|Teacher|Mwalimu|معلم|Professor|Profesor
Autre|Other|Nyingine|آخر|Outro|Otro
Enregistrer|Save|Hifadhi|حفظ|Guardar|Guardar
▶ Jouer|▶ Play|▶ Cheza|▶ العب|▶ Jogar|▶ Jugar
Reprendre ma partie|Resume my game|Endelea na mchezo|استئناف اللعبة|Retomar o jogo|Reanudar mi partida
Règles du jeu|Game rules|Sheria za mchezo|قواعد اللعبة|Regras do jogo|Reglas del juego
Quitter|Quit|Toka|خروج|Sair|Salir
🔄 Changer|🔄 Change|🔄 Badilisha|🔄 تغيير|🔄 Trocar|🔄 Cambiar
🔄 Recommencer|🔄 Restart|🔄 Anza upya|🔄 إعادة|🔄 Recomeçar|🔄 Reiniciar
🏠 Accueil|🏠 Home|🏠 Mwanzo|🏠 الرئيسية|🏠 Início|🏠 Inicio
✅ Bonne réponse|✅ Correct answer|✅ Jibu sahihi|✅ الإجابة الصحيحة|✅ Resposta certa|✅ Respuesta correcta
Bravo, tu as gagné !|Well done, you won!|Hongera, umeshinda!|أحسنت، لقد فزت!|Parabéns, ganhou!|¡Bravo, has ganado!
↗ Partager mon score|↗ Share my score|↗ Shiriki alama zangu|↗ شارك نتيجتي|↗ Partilhar resultado|↗ Compartir mi puntuación
⬇ Télécharger|⬇ Download|⬇ Pakua|⬇ تنزيل|⬇ Transferir|⬇ Descargar
Bonjour, je suis le chat de CONGO HUB. Que puis-je faire pour vous ?|Hello, I am the CONGO HUB chat. How can I help you?|Habari, mimi ni chat ya CONGO HUB. Nikusaidie vipi?|مرحبا، أنا دردشة CONGO HUB. كيف أساعدك؟|Olá, sou o chat do CONGO HUB. Como posso ajudar?|Hola, soy el chat de CONGO HUB. ¿En qué puedo ayudarte?
Actualités|News|Habari|الأخبار|Notícias|Noticias
Jouer au quiz|Play the quiz|Cheza chemsha bongo|العب المسابقة|Jogar o quiz|Jugar al quiz
Écrivez votre question…|Write your question…|Andika swali lako…|اكتب سؤالك…|Escreva a sua pergunta…|Escribe tu pregunta…
Publication…|Publishing…|Inachapisha…|جار النشر…|A publicar…|Publicando…
à l’instant|just now|sasa hivi|الآن|agora mesmo|ahora mismo
`.trim().split('\n').map(l => l.split('|'));
const D = new Map(T.map(l => [l[0], l[n + 1]]));

const AGO = { en: (v, u) => v + u + ' ago', sw: (v, u) => (u === 'h' ? 'saa ' : 'siku ') + v + ' zilizopita', ar: (v, u) => 'منذ ' + v + (u === 'h' ? ' ساعة' : ' يوم'), pt: (v, u) => 'há ' + v + u, es: (v, u) => 'hace ' + v + u }[L];
const DOCS = { en: 'documents', sw: 'hati', ar: 'مستند', pt: 'documentos', es: 'documentos' }[L];
const CATS = { en: 'categories', sw: 'aina', ar: 'فئات', pt: 'categorias', es: 'categorías' }[L];

function trad(s) {
  const t = s.trim();
  if (!t) return s;
  let r = D.get(t);
  if (r === undefined) {
    r = t.replace(/il y a (\d+) h$/, (x, v) => AGO(v, 'h'))
      .replace(/il y a (\d+) jours?$/, (x, v) => AGO(v, L === 'en' ? ' d' : ' d'))
      .replace(/à l’instant$/, D.get('à l’instant'))
      .replace(/^(\d+) documents?$/, '$1 ' + DOCS)
      .replace(/^(\d+) catégories?$/, '$1 ' + CATS);
    if (r === t) return s;
  }
  return s.replace(t, () => r);
}
// on ne traduit jamais ce que les gens ont écrit ni les articles
const ECRIT = '#news-article p:not(.news-category):not(.news-meta), #news-article h2, .pub h3, #com-liste p, #avis-liste p, .bulle.moi';
function passer(node) {
  if (node.nodeType === 3) {
    const p = node.parentElement;
    if (!p || p.closest('script,style,textarea,' + ECRIT)) return;
    const v = trad(node.nodeValue);
    if (v !== node.nodeValue) node.nodeValue = v;
    return;
  }
  if (node.nodeType !== 1 || node.matches('script,style')) return;
  ['placeholder', 'aria-label'].forEach(a => {
    const v = node.getAttribute(a);
    if (v && trad(v) !== v) node.setAttribute(a, trad(v));
  });
  node.childNodes.forEach(passer);
}
document.documentElement.lang = L;
if (L === 'ar') document.documentElement.dir = 'rtl';
passer(document.body);
new MutationObserver(l => l.forEach(m => m.type === 'characterData' ? passer(m.target) : m.addedNodes.forEach(passer)))
  .observe(document.body, { subtree: true, childList: true, characterData: true });
})();
