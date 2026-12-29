(function(){
const app = document.getElementById('jeu-app');
const BANQUE = [
{"id":"CH-L002-001","c":"Sport","s":"","q":"Quel sport se pratique sur un court avec un filet et un ballon que l’on frappe principalement avec les mains ?","a":["Volley-ball","Tennis","Golf","Hockey"],"r":0,"x":"Le volley-ball se joue avec les mains au-dessus d’un filet.","n":1},
{"id":"CH-L002-002","c":"Sport","s":"","q":"Dans une course d’athlétisme, quelle distance correspond à un tour complet d’une piste standard extérieure ?","a":["200 mètres","300 mètres","400 mètres","800 mètres"],"r":2,"x":"Une piste extérieure standard mesure 400 mètres par tour.","n":1},
{"id":"CH-L002-003","c":"Sport","s":"","q":"Quel pays est associé à l’origine du sumo ?","a":["Chine","Japon","Thaïlande","Mongolie"],"r":1,"x":"Le sumo est un sport traditionnel japonais.","n":1},
{"id":"CH-L002-004","c":"Sport","s":"","q":"Combien de joueurs d’une équipe de handball sont normalement sur le terrain, gardien compris ?","a":["5","6","7","8"],"r":2,"x":"Une équipe de handball aligne sept joueurs, gardien compris.","n":2},
{"id":"CH-L002-005","c":"Sport","s":"","q":"Quel sport utilise des épées appelées fleuret, épée et sabre ?","a":["Escrime","Tir à l’arc","Pentathlon","Kendo"],"r":0,"x":"Ces trois armes sont utilisées en escrime.","n":1},
{"id":"CH-L002-006","c":"Sport","s":"","q":"Dans quel sport peut-on réaliser un strike ?","a":["Bowling","Billard","Baseball","Cricket"],"r":0,"x":"Au bowling, un strike consiste à renverser les dix quilles au premier lancer.","n":1},
{"id":"CH-L002-007","c":"Sport","s":"","q":"Quel est le nom du championnat nord-américain de basket-ball le plus célèbre ?","a":["NHL","NBA","MLB","NFL"],"r":1,"x":"La NBA est la principale ligue professionnelle de basket-ball nord-américaine.","n":1},
{"id":"CH-L002-008","c":"Sport","s":"","q":"Dans quel sport utilise-t-on un sabre pour toucher son adversaire selon des règles précises ?","a":["Escrime","Judo","Boxe","Lutte"],"r":0,"x":"Le sabre est l’une des armes de l’escrime.","n":1},
{"id":"CH-L002-009","c":"Sport","s":"","q":"Quel sport automobile est associé au Grand Prix de Monaco ?","a":["Rallye-raid","Formule 1","NASCAR uniquement","Karting amateur"],"r":1,"x":"Le Grand Prix de Monaco est une course de Formule 1.","n":1},
{"id":"CH-L002-010","c":"Sport","s":"","q":"Au rugby à XV, combien de points vaut un essai depuis la réforme appliquée en 1992 ?","a":["3","4","5","6"],"r":2,"x":"Un essai vaut cinq points au rugby à XV.","n":2},
{"id":"CH-L002-011","c":"Musique","s":"","q":"Quel instrument est souvent appelé « la reine des instruments » et possède des tuyaux ?","a":["Orgue","Mandoline","Hautbois","Banjo"],"r":0,"x":"L’orgue possède des tuyaux et une grande étendue sonore.","n":2},
{"id":"CH-L002-012","c":"Musique","s":"","q":"Quel est le nom de la personne qui compose la musique d’un film ?","a":["Scénariste","Compositeur","Monteur","Décorateur"],"r":1,"x":"Le compositeur écrit la musique destinée au film.","n":1},
{"id":"CH-L002-013","c":"Musique","s":"","q":"Quel instrument appartient à la famille des cuivres ?","a":["Trompette","Flûte traversière","Violon","Hautbois"],"r":0,"x":"La trompette est un instrument de la famille des cuivres.","n":1},
{"id":"CH-L002-014","c":"Musique","s":"","q":"Quel terme désigne un ensemble de chanteurs ?","a":["Chorale","Orchestre seul","Duo instrumental","Récital"],"r":0,"x":"Une chorale est un groupe de chanteurs.","n":1},
{"id":"CH-L002-015","c":"Musique","s":"","q":"Quel genre musical est fortement associé à l’improvisation et au swing ?","a":["Jazz","Polka","Marche militaire","Valse classique"],"r":0,"x":"L’improvisation et le swing sont des caractéristiques importantes du jazz.","n":2},
{"id":"CH-L002-016","c":"Musique","s":"","q":"Quel instrument possède des cordes que l’on pince et une caisse de résonance ?","a":["Guitare","Trombone","Batterie","Flûte"],"r":0,"x":"La guitare est un instrument à cordes pincées.","n":1},
{"id":"CH-L002-017","c":"Musique","s":"","q":"Comment appelle-t-on une œuvre musicale écrite pour deux interprètes ?","a":["Solo","Duo","Trio","Quatuor"],"r":1,"x":"Un duo est une œuvre ou une formation à deux interprètes.","n":1},
{"id":"CH-L002-018","c":"Musique","s":"","q":"Quel compositeur a écrit « Les Quatre Saisons » ?","a":["Antonio Vivaldi","Frédéric Chopin","Claude Debussy","Richard Wagner"],"r":0,"x":"Les Quatre Saisons sont des concertos d’Antonio Vivaldi.","n":2},
{"id":"CH-L002-019","c":"Musique","s":"","q":"Quel instrument de percussion possède des lames que l’on frappe avec des maillets ?","a":["Xylophone","Clarinette","Contrebasse","Trompette"],"r":0,"x":"Le xylophone est un instrument de percussion à lames.","n":1},
{"id":"CH-L002-020","c":"Musique","s":"","q":"Quel mot désigne le passage d’une voix ou d’un instrument seul mis en avant dans un morceau ?","a":["Solo","Refrain","Couplet","Accord"],"r":0,"x":"Un solo met en avant un seul interprète ou instrument.","n":2},
{"id":"CH-L002-021","c":"Histoire","s":"","q":"Quel peuple de l’Antiquité a développé la démocratie à Athènes ?","a":["Les Athéniens","Les Vikings","Les Hittites","Les Mongols"],"r":0,"x":"La démocratie antique s’est développée à Athènes.","n":1},
{"id":"CH-L002-022","c":"Histoire","s":"","q":"Quel événement est traditionnellement associé à la prise de la Bastille ?","a":["Le début de la Révolution française","La fin de l’Empire romain","La Renaissance italienne","La guerre de Cent Ans"],"r":0,"x":"La prise de la Bastille, le 14 juillet 1789, est un symbole de la Révolution française.","n":1},
{"id":"CH-L002-023","c":"Histoire","s":"","q":"Quelle civilisation a construit les pyramides de Gizeh ?","a":["Égyptienne antique","Romaine","Inca","Phénicienne"],"r":0,"x":"Les pyramides de Gizeh ont été construites dans l’Égypte antique.","n":1},
{"id":"CH-L002-024","c":"Histoire","s":"","q":"Quel explorateur européen a atteint les Caraïbes en 1492 lors d’un voyage financé par la monarchie espagnole ?","a":["Christophe Colomb","Vasco de Gama","Marco Polo","James Cook"],"r":0,"x":"Christophe Colomb atteint les Caraïbes en 1492.","n":2},
{"id":"CH-L002-025","c":"Histoire","s":"","q":"Quel empire avait pour capitale Tenochtitlan ?","a":["Aztèque","Inca","Mongol","Byzantin"],"r":0,"x":"Tenochtitlan était la capitale de l’empire aztèque.","n":2},
{"id":"CH-L002-026","c":"Histoire","s":"","q":"Quel traité a officiellement mis fin à la Première Guerre mondiale avec l’Allemagne en 1919 ?","a":["Traité de Versailles","Traité de Rome","Traité de Tordesillas","Traité de Paris de 1763"],"r":0,"x":"Le traité de Versailles est signé en 1919.","n":2},
{"id":"CH-L002-027","c":"Histoire","s":"","q":"Quelle période européenne est marquée par un renouveau des arts et des savoirs à partir du XIVe siècle ?","a":["Renaissance","Antiquité","Âge du bronze","Révolution industrielle"],"r":0,"x":"La Renaissance commence en Italie au XIVe siècle avant de se diffuser.","n":1},
{"id":"CH-L002-028","c":"Histoire","s":"","q":"Quel chef militaire carthaginois a traversé les Alpes avec des éléphants ?","a":["Hannibal","Jules César","Alexandre le Grand","Scipion"],"r":0,"x":"Hannibal a conduit une armée à travers les Alpes pendant la deuxième guerre punique.","n":2},
{"id":"CH-L002-029","c":"Histoire","s":"","q":"Quel pays était dirigé par les tsars avant la révolution de 1917 ?","a":["Russie","Espagne","Portugal","Grèce"],"r":0,"x":"La Russie était un empire gouverné par des tsars.","n":1},
{"id":"CH-L002-030","c":"Histoire","s":"","q":"Quel roi de France était surnommé le Roi-Soleil ?","a":["Louis XIV","Louis XVI","François Ier","Henri IV"],"r":0,"x":"Louis XIV est connu sous le surnom de Roi-Soleil.","n":1},
{"id":"CH-L002-031","c":"Géographie","s":"","q":"Quelle est la capitale du Portugal ?","a":["Porto","Lisbonne","Madrid","Séville"],"r":1,"x":"Lisbonne est la capitale du Portugal.","n":1},
{"id":"CH-L002-032","c":"Géographie","s":"","q":"Quel pays possède les villes de Kyoto et Osaka ?","a":["Japon","Chine","Corée du Sud","Vietnam"],"r":0,"x":"Kyoto et Osaka sont des villes japonaises.","n":1},
{"id":"CH-L002-033","c":"Géographie","s":"","q":"Quel détroit sépare l’Espagne du Maroc ?","a":["Gibraltar","Béring","Malacca","Dardanelles"],"r":0,"x":"Le détroit de Gibraltar sépare l’Espagne et le Maroc.","n":2},
{"id":"CH-L002-034","c":"Géographie","s":"","q":"Quelle est la capitale du Canada ?","a":["Toronto","Vancouver","Ottawa","Montréal"],"r":2,"x":"Ottawa est la capitale du Canada.","n":1},
{"id":"CH-L002-035","c":"Géographie","s":"","q":"Sur quel continent se trouve le pays du Pérou ?","a":["Amérique du Sud","Europe","Asie","Océanie"],"r":0,"x":"Le Pérou se situe en Amérique du Sud.","n":1},
{"id":"CH-L002-036","c":"Géographie","s":"","q":"Quel pays est célèbre pour ses fjords et sa capitale Oslo ?","a":["Norvège","Finlande","Islande","Danemark"],"r":0,"x":"La Norvège est connue pour ses fjords et Oslo en est la capitale.","n":1},
{"id":"CH-L002-037","c":"Géographie","s":"","q":"Quel est le plus grand pays du monde par superficie ?","a":["Canada","Chine","Russie","États-Unis"],"r":2,"x":"La Russie est le plus vaste pays par superficie.","n":1},
{"id":"CH-L002-038","c":"Géographie","s":"","q":"Quelle chaîne de montagnes traverse notamment la Suisse, l’Autriche et l’Italie ?","a":["Alpes","Andes","Himalaya","Atlas"],"r":0,"x":"Les Alpes s’étendent sur plusieurs pays européens.","n":1},
{"id":"CH-L002-039","c":"Géographie","s":"","q":"Quelle est la capitale de l’Égypte ?","a":["Alexandrie","Le Caire","Louxor","Gizeh"],"r":1,"x":"Le Caire est la capitale de l’Égypte.","n":1},
{"id":"CH-L002-040","c":"Géographie","s":"","q":"Quelle île est partagée entre Haïti et la République dominicaine ?","a":["Cuba","Hispaniola","Jamaïque","Porto Rico"],"r":1,"x":"Haïti et la République dominicaine occupent l’île d’Hispaniola.","n":2},
{"id":"CH-L002-041","c":"Français","s":"","q":"Quel mot désigne une personne qui soigne les dents ?","a":["Dentiste","Pharmacien","Architecte","Vétérinaire"],"r":0,"x":"Un dentiste soigne les dents et la bouche.","n":1},
{"id":"CH-L002-042","c":"Français","s":"","q":"Que signifie l’expression « avoir le cœur sur la main » ?","a":["Être généreux","Être malade","Être timide","Être impatient"],"r":0,"x":"Cette expression décrit une personne généreuse.","n":1},
{"id":"CH-L002-043","c":"Français","s":"","q":"Quel est le pluriel de « cheval » ?","a":["Chevals","Chevaux","Chevaus","Chevales"],"r":1,"x":"Le pluriel courant de cheval est chevaux.","n":1},
{"id":"CH-L002-044","c":"Français","s":"","q":"Quel mot désigne une personne qui fabrique ou répare des chaussures ?","a":["Cordonnier","Tailleur","Menuisier","Boulanger"],"r":0,"x":"Le cordonnier fabrique ou répare des chaussures.","n":1},
{"id":"CH-L002-045","c":"Français","s":"","q":"Quel est le contraire de « courageux » ?","a":["Brave","Audacieux","Lâche","Vaillant"],"r":2,"x":"« Lâche » est le contraire de « courageux ».","n":1},
{"id":"CH-L002-046","c":"Français","s":"","q":"Dans « Elle chante doucement », quel mot est un adverbe ?","a":["Elle","Chante","Doucement","Aucun"],"r":2,"x":"« Doucement » précise la manière de chanter.","n":1},
{"id":"CH-L002-047","c":"Français","s":"","q":"Quel auteur a écrit la pièce « Le Malade imaginaire » ?","a":["Molière","Victor Hugo","Racine","Voltaire"],"r":0,"x":"Le Malade imaginaire est une comédie de Molière.","n":1},
{"id":"CH-L002-048","c":"Français","s":"","q":"Comment appelle-t-on une personne qui étudie les étoiles et les planètes ?","a":["Astronome","Astrologue","Géologue","Biologiste"],"r":0,"x":"L’astronome étudie les astres et l’Univers.","n":1},
{"id":"CH-L002-049","c":"Français","s":"","q":"Que signifie « prendre ses jambes à son cou » ?","a":["S’enfuir rapidement","Danser","Se reposer","Faire du sport"],"r":0,"x":"L’expression signifie partir ou s’enfuir très vite.","n":1},
{"id":"CH-L002-050","c":"Français","s":"","q":"Quel mot désigne un récit bref qui se termine souvent par une morale ?","a":["Fable","Roman","Biographie","Dictionnaire"],"r":0,"x":"Une fable est un récit court qui comporte souvent une morale.","n":1},
{"id":"CH-L002-051","c":"Actualités internationales","s":"","q":"Quelle ville japonaise a accueilli l’Exposition universelle de 2025 ?","a":["Osaka","Tokyo","Kyoto","Sapporo"],"r":0,"x":"L’Exposition universelle 2025 s’est tenue à Osaka.","n":2},
{"id":"CH-L002-052","c":"Actualités internationales","s":"","q":"Quel pays a remporté la Coupe du monde féminine de football 2023 ?","a":["Angleterre","Espagne","Suède","États-Unis"],"r":1,"x":"L’Espagne a remporté la finale en 2023.","n":1},
{"id":"CH-L002-053","c":"Actualités internationales","s":"","q":"Dans quel pays se sont déroulés les Jeux olympiques d’été de 2024 ?","a":["France","Japon","Brésil","Grèce"],"r":0,"x":"Les Jeux olympiques d’été de 2024 ont eu lieu en France.","n":1},
{"id":"CH-L002-054","c":"Actualités internationales","s":"","q":"Quel pays a remporté le concours Eurovision 2025 ?","a":["Autriche","Suisse","Suède","France"],"r":0,"x":"L’Autriche a remporté l’Eurovision 2025 avec JJ.","n":2},
{"id":"CH-L002-055","c":"Actualités internationales","s":"","q":"Quelle organisation internationale tient chaque année une grande conférence mondiale sur le climat appelée COP ?","a":["Convention-cadre des Nations unies sur les changements climatiques","FIFA","OMC","Interpol"],"r":0,"x":"Les COP climat sont organisées dans le cadre de la convention climat de l’ONU.","n":2},
{"id":"CH-L002-056","c":"Actualités internationales","s":"","q":"Quel pays a remporté la Copa América masculine 2024 ?","a":["Colombie","Argentine","Uruguay","Brésil"],"r":1,"x":"L’Argentine a remporté la finale de la Copa América 2024.","n":2},
{"id":"CH-L002-057","c":"Actualités internationales","s":"","q":"Quel pays a accueilli le sommet du G20 en 2025 ?","a":["Afrique du Sud","Inde","Japon","Mexique"],"r":0,"x":"Le sommet du G20 de 2025 a eu lieu en Afrique du Sud.","n":2},
{"id":"CH-L002-058","c":"Actualités internationales","s":"","q":"Quelle ville a accueilli les Jeux olympiques d’hiver de 2026 avec Cortina d’Ampezzo comme autre pôle principal ?","a":["Milan","Turin","Rome","Venise"],"r":0,"x":"Milan et Cortina d’Ampezzo ont accueilli les Jeux d’hiver 2026.","n":2},
{"id":"CH-L002-059","c":"Actualités internationales","s":"","q":"Quel pays a remporté le championnat d’Europe masculin de football 2024 ?","a":["Espagne","Angleterre","Allemagne","Portugal"],"r":0,"x":"L’Espagne a remporté l’Euro 2024.","n":1},
{"id":"CH-L002-060","c":"Actualités internationales","s":"","q":"Quel pays a accueilli la COP29 en 2024 ?","a":["Azerbaïdjan","Brésil","Émirats arabes unis","Égypte"],"r":0,"x":"La COP29 s’est tenue à Bakou, en Azerbaïdjan.","n":2},
{"id":"FR-1","c":"Français","s":"Vocabulaire animalier","q":"Comment appelle-t-on la patte puissante et crochue d'un aigle ou d'un autre oiseau de proie ?","a":["Le sabot","La serre","Le jarret","L'ergot"],"r":1,"x":"Les rapaces saisissent leurs proies avec leurs serres.","n":1},
{"id":"FR-2","c":"Français","s":"Vocabulaire animalier","q":"Quel mot désigne la bouche d'un chien, d'un loup ou d'un lion ?","a":["Le bec","Le museau","La gueule","Le groin"],"r":2,"x":"La gueule désigne la bouche des mammifères carnivores.","n":1},
{"id":"FR-3","c":"Français","s":"Vocabulaire animalier","q":"Comment appelle-t-on le nez allongé du cochon ou du sanglier ?","a":["La truffe","Le groin","Le mufle","La trompe"],"r":1,"x":"Le groin permet de fouiller la terre.","n":1},
{"id":"FR-4","c":"Français","s":"Vocabulaire animalier","q":"Quel mot désigne le bout humide du nez d'un chien ou d'un chat ?","a":["Le mufle","La truffe","Le groin","Le naseau"],"r":1,"x":"La truffe est l'extrémité humide du museau des carnivores.","n":1},
{"id":"FR-5","c":"Français","s":"Vocabulaire animalier","q":"Quel mot désigne le pied corné d'un cheval, d'une vache ou d'un zèbre ?","a":["La serre","Le sabot","Le talon","La sole"],"r":1,"x":"Les mammifères à sabots sont des ongulés.","n":1},
{"id":"FR-6","c":"Français","s":"Cris des animaux","q":"Quel verbe désigne le cri du corbeau ?","a":["Croasser","Coasser","Caqueter","Roucouler"],"r":0,"x":"Le corbeau croasse (avec un 'r'), la grenouille coasse (sans 'r').","n":2},
{"id":"FR-7","c":"Français","s":"Petits & Femelles","q":"Comment appelle-t-on le petit du sanglier ?","a":["Le porcelet","Le marcassin","Le faon","Le louveteau"],"r":1,"x":"Le marcassin porte une robe rayée.","n":2},
{"id":"FR-8","c":"Français","s":"Gastronomie & Vocabulaire","q":"Quel mot désigne une personne qui fabrique et cuit des pizzas ?","a":["Un boulanger","Un pizzaïolo","Un pâtissier","Un traiteur"],"r":1,"x":"Le mot 'pizzaïolo' vient de l'italien.","n":1},
{"id":"FR-9","c":"Français","s":"Vocabulaire français","q":"Comment appelle-t-on la peur bleue des araignées ?","a":["La claustrophobie","L'arachnophobie","L'agoraphobie","L'acrophobie"],"r":1,"x":"Du grec 'arakhnê' (araignée) et 'phobos' (peur).","n":1},
{"id":"FR-10","c":"Français","s":"Vocabulaire français","q":"Comment appelle-t-on un mot qui se lit de la même façon de gauche à droite et de droite à gauche (ex. 'radar', 'kayak') ?","a":["Un synonyme","Un palindrome","Un antonyme","Un homonyme"],"r":1,"x":"Exemples : radar, kayak, été, ressasser.","n":2},
{"id":"GEO-1","c":"Géographie","s":"","q":"Quelle est la capitale de la République démocratique du Congo (RDC) ?","a":["Lubumbashi","Kinshasa","Goma","Kisangani"],"r":1,"x":"Kinshasa est la capitale et la plus grande ville de la RDC.","n":1},
{"id":"GEO-2","c":"Géographie","s":"","q":"Quel est le plus grand continent du monde par sa superficie ?","a":["Afrique","Amérique du Nord","Asie","Europe"],"r":2,"x":"L'Asie couvre environ 44,5 millions de km².","n":1},
{"id":"GEO-3","c":"Géographie","s":"","q":"Quel est le plus long fleuve d'Afrique ?","a":["Le Congo","Le Nil","Le Niger","Le Zambèze"],"r":1,"x":"Le Nil s'étire sur environ 6 650 km.","n":1},
{"id":"GEO-4","c":"Géographie","s":"","q":"Quel lac africain est le plus profond du continent (et le deuxième plus profond au monde) ?","a":["Lac Victoria","Lac Tanganyika","Lac Kivu","Lac Malawi"],"r":1,"x":"Le lac Tanganyika atteint 1 470 mètres de profondeur.","n":2},
{"id":"GEO-5","c":"Géographie","s":"","q":"Quelle est la plus haute montagne d'Afrique ?","a":["Mont Kenya","Mont Kilimandjaro","Mont Ruwenzori","Mont Cameroun"],"r":1,"x":"Le Kilimandjaro culmine à 5 895 mètres en Tanzanie.","n":1},
{"id":"GEO-6","c":"Histoire","s":"","q":"En quelle année la République démocratique du Congo a-t-elle accédé à l'indépendance ?","a":["1958","1960","1962","1965"],"r":1,"x":"La RDC est devenue indépendante le 30 juin 1960.","n":1},
{"id":"GEO-7","c":"Histoire","s":"","q":"Qui a été le premier Premier ministre de la RDC indépendante en 1960 ?","a":["Joseph Kasa-Vubu","Patrice Lumumba","Moïse Tshombe","Cyrille Adoula"],"r":1,"x":"Patrice Emery Lumumba a dirigé le premier gouvernement congolais.","n":1},
{"id":"GEO-8","c":"Histoire","s":"","q":"En quelle année a débuté la Seconde Guerre mondiale ?","a":["1936","1939","1941","1945"],"r":1,"x":"Elle a commencé le 1er septembre 1939.","n":1},
{"id":"GEO-9","c":"Histoire","s":"","q":"Qui a été le premier président noir de l'Afrique du Sud après la fin de l'apartheid ?","a":["Desmond Tutu","Nelson Mandela","Thabo Mbeki","Oliver Tambo"],"r":1,"x":"Nelson Mandela est élu président en 1994.","n":1},
{"id":"GEO-10","c":"Histoire","s":"","q":"En quelle année le mur de Berlin est-il tombé ?","a":["1985","1989","1991","1995"],"r":1,"x":"Le mur de Berlin est tombé dans la nuit du 9 au 10 novembre 1989.","n":1},
{"id":"MUS-1","c":"Musique","s":"Légendes & Icônes","q":"Quel artiste est surnommé le 'King of Pop' et a sorti l'album 'Thriller' en 1982 ?","a":["Prince","Michael Jackson","Stevie Wonder","Lionel Richie"],"r":1,"x":"Michael Jackson a marqué l'histoire avec 'Thriller'.","n":1},
{"id":"MUS-2","c":"Musique","s":"Légendes & Icônes","q":"Quelle icône jamaïcaine a popularisé le reggae dans le monde entier avec 'No Woman, No Cry' ?","a":["Peter Tosh","Bob Marley","Jimmy Cliff","Burning Spear"],"r":1,"x":"Bob Marley reste la figure emblématique du reggae.","n":1},
{"id":"MUS-3","c":"Musique","s":"Rumba & Musique africaine","q":"Quel chanteur congolais surnommé 'Le Grand Kallé' a fondé l'African Jazz ?","a":["Franco Luambo","Joseph Kabasele","Tabu Ley Rochereau","Papa Wemba"],"r":1,"x":"Joseph Kabasele ('Le Grand Kallé') a dirigé l'African Jazz.","n":2},
{"id":"MUS-4","c":"Musique","s":"Rumba & Musique africaine","q":"Quel guitariste et compositeur congolais surnommé 'Le Grand Maître' a dirigé le TPOK Jazz ?","a":["Franco Luambo","Papa Noël","Diblo Dibala","Lokua Kanza"],"r":0,"x":"François Luambo Makiadi ('Franco') est l'une des figures fondatrices de la rumba congolaise.","n":2},
{"id":"MUS-5","c":"Musique","s":"Rumba & Musique africaine","q":"Quel chanteur surnommé 'Le Roi de la Sape' a fait rayonner la musique congolaise à l'international ?","a":["Koffi Olomidé","Papa Wemba","Werrason","JB Mpiana"],"r":1,"x":"Papa Wemba a mêlé rumba, soukous et élégance vestimentaire.","n":1},
{"id":"MUS-6","c":"Musique","s":"Rumba & Musique africaine","q":"Quel musicien nigérian a inventé l'Afrobeat dans les années 1970 ?","a":["Burna Boy","Fela Kuti","King Sunny Adé","Wizkid"],"r":1,"x":"Fela Anikulapo Kuti a fusionné jazz, funk, highlife et rythmes yorubas.","n":1},
{"id":"MUS-7","c":"Musique","s":"Électro & Pop","q":"Quel duo électro français a composé 'Discovery' et 'Random Access Memories' ?","a":["Justice","Daft Punk","Air","Phoenix"],"r":1,"x":"Daft Punk a marqué la French Touch.","n":1},
{"id":"MUS-8","c":"Musique","s":"Instruments","q":"Combien de cordes possède généralement une guitare acoustique ou électrique standard ?","a":["4","5","6","7"],"r":2,"x":"L'accordage standard est Mi-La-Ré-Sol-Si-Mi (6 cordes).","n":1},
{"id":"MUS-9","c":"Musique","s":"Théorie musicale","q":"Quelle note correspond à la lettre 'A' dans la notation anglo-saxonne ?","a":["Do","La","Sol","Fa"],"r":1,"x":"A = La, B = Si, C = Do, D = Ré, E = Mi, F = Fa, G = Sol.","n":1},
{"id":"MUS-10","c":"Musique","s":"Hip-Hop & Rap","q":"Dans quelle ville américaine le hip-hop est-il né dans les années 1970 ?","a":["Los Angeles","New York (Bronx)","Chicago","Atlanta"],"r":1,"x":"Le hip-hop a émergé dans le Bronx à New York.","n":1},
{"id":"SPO-1","c":"Sport","s":"Football","q":"Combien de joueurs composent une équipe de football sur le terrain au coup d'envoi ?","a":["9","10","11","12"],"r":2,"x":"Chaque équipe aligne 10 joueurs de champ et 1 gardien de but, soit 11 joueurs.","n":1},
{"id":"SPO-2","c":"Sport","s":"Légendes & Icônes","q":"Combien de Ballons d'Or Lionel Messi a-t-il remportés ?","a":["6","7","8","9"],"r":2,"x":"Lionel Messi détient le record avec 8 Ballons d'Or.","n":2},
{"id":"SPO-3","c":"Sport","s":"Légendes & Icônes","q":"Quel joueur brésilien est surnommé 'O Rei' et a remporté trois Coupes du monde (1958, 1962, 1970) ?","a":["Ronaldo Nazário","Pelé","Zico","Ronaldinho"],"r":1,"x":"Edson Arantes do Nascimento, dit Pelé, est le seul joueur à avoir soulevé trois Coupes du monde.","n":1},
{"id":"SPO-4","c":"Sport","s":"Légendes & Icônes","q":"Quelle légende du basketball a remporté six titres NBA et six trophées de MVP des finales avec les Chicago Bulls ?","a":["Kobe Bryant","Magic Johnson","Michael Jordan","Larry Bird"],"r":2,"x":"Michael Jordan a réalisé deux triplés (1991-1993 et 1996-1998) en étant élu MVP des finales à chaque fois.","n":1},
{"id":"SPO-5","c":"Sport","s":"Légendes & Icônes","q":"Quel boxeur a prononcé la célèbre phrase 'Float like a butterfly, sting like a bee' ?","a":["Mike Tyson","Muhammad Ali","Sugar Ray Leonard","George Foreman"],"r":1,"x":"Muhammad Ali a popularisé cette formule avant son combat contre Sonny Liston en 1964.","n":1},
{"id":"SPO-6","c":"Sport","s":"Légendes & Icônes","q":"Quel joueur de tennis détient le record de titres en Grand Chelem en simple messieurs dans l'ère Open ?","a":["Roger Federer","Rafael Nadal","Novak Djokovic","Pete Sampras"],"r":2,"x":"Novak Djokovic mène avec 24 titres du Grand Chelem.","n":2},
{"id":"SPO-7","c":"Sport","s":"Légendes & Icônes","q":"Combien de médailles olympiques au total Michael Phelps a-t-il remportées en carrière ?","a":["22","24","28","30"],"r":2,"x":"Le nageur américain a conclu sa carrière olympique avec 28 médailles (dont 23 en or).","n":2},
{"id":"SPO-8","c":"Sport","s":"Légendes & Icônes","q":"Quel pilote de Formule 1 brésilien, triple champion du monde, a marqué l'histoire d'Interlagos et de Monaco ?","a":["Nelson Piquet","Ayrton Senna","Rubens Barrichello","Emerson Fittipaldi"],"r":1,"x":"Ayrton Senna a remporté trois titres mondiaux (1988, 1990, 1991) avec McLaren.","n":1},
{"id":"SPO-9","c":"Sport","s":"Légendes & Icônes","q":"Combien de titres du Grand Chelem en simple dames Serena Williams a-t-elle remportés ?","a":["18","21","23","25"],"r":2,"x":"Serena Williams a gagné 23 tournois du Grand Chelem en simple dames.","n":2},
{"id":"SPO-10","c":"Sport","s":"Légendes & Icônes","q":"Quel sprinter jamaïcain détient les records du monde du 100 m (9,58 s) et du 200 m (19,19 s) ?","a":["Yohan Blake","Usain Bolt","Asafa Powell","Noah Lyles"],"r":1,"x":"Usain Bolt a établi ces deux références mondiales à Berlin en 2009.","n":1},
{"id":"SPO-11","c":"Sport","s":"Légendes & Icônes","q":"Quel joueur NBA est devenu le premier à dépasser les 40 000 points en carrière en saison régulière ?","a":["Kareem Abdul-Jabbar","LeBron James","Kevin Durant","Karl Malone"],"r":1,"x":"LeBron James a franchi le cap des 40 000 points en NBA.","n":1},
{"id":"SPO-12","c":"Sport","s":"Légendes & Icônes","q":"Quel joueur argentin a inscrit le célèbre but de la 'Main de Dieu' en quart de finale de Coupe du monde 1986 ?","a":["Lionel Messi","Diego Maradona","Mario Kempes","Gabriel Batistuta"],"r":1,"x":"Diego Maradona a marqué ce but contre l'Angleterre avant d'inscrire le 'But du siècle'.","n":1},
{"id":"SPO-13","c":"Sport","s":"Légendes & Icônes","q":"Quel joueur de football américain a remporté sept bagues de Super Bowl ?","a":["Peyton Manning","Tom Brady","Patrick Mahomes","Joe Montana"],"r":1,"x":"Tom Brady a gagné six Super Bowls avec les Patriots et un avec les Buccaneers.","n":1},
{"id":"SPO-14","c":"Sport","s":"Athlétisme","q":"Quelle distance officielle mesure un marathon ?","a":["40,000 km","42,195 km","45,000 km","50,000 km"],"r":1,"x":"La distance officielle est fixée à 42,195 km.","n":1},
{"id":"SPO-15","c":"Sport","s":"Basketball","q":"Quelle est la hauteur réglementaire du panier de basket-ball ?","a":["2,75 m","3,05 m","3,20 m","3,50 m"],"r":1,"x":"Le cercle du panier est situé à 3,05 mètres (10 pieds) au-dessus du sol.","n":2},
{"id":"SPO-16","c":"Sport","s":"Tennis","q":"Combien de sets faut-il remporter pour gagner un match de tennis masculin en Grand Chelem ?","a":["2","3","4","5"],"r":1,"x":"Les matchs masculins en Grand Chelem se jouent au meilleur des 5 sets.","n":1},
{"id":"SPO-17","c":"Sport","s":"Golf","q":"Dans quel sport utilise-t-on le terme 'albatros' ?","a":["Golf","Tennis","Badminton","Aviron"],"r":0,"x":"Au golf, un albatros consiste à terminer un trou en 3 coups sous le par.","n":2},
{"id":"SPO-18","c":"Sport","s":"Football","q":"Quelle sélection a remporté la Coupe du monde 2022 au Qatar ?","a":["France","Brésil","Argentine","Croatie"],"r":2,"x":"L'Argentine a battu la France aux tirs au but après un match nul 3-3.","n":1},
{"id":"SPO-19","c":"Sport","s":"Football","q":"Quel club détient le plus grand nombre de Ligues des champions de l'UEFA ?","a":["AC Milan","Bayern Munich","Real Madrid","Liverpool"],"r":2,"x":"Le Real Madrid est le club le plus titré de l'histoire de la compétition.","n":1},
{"id":"SPO-20","c":"Sport","s":"Football","q":"Quel pays a remporté la Coupe d'Afrique des nations (CAN) le plus souvent ?","a":["Cameroun","Nigeria","Égypte","Ghana"],"r":2,"x":"L'Égypte est la nation la plus titrée de l'histoire de la CAN.","n":2}
];
const GAINS = [100, 500, 1000, 5000, 10000, 50000, 1000000];
const CLE = 'congohub_quiz_partie_v3';
const $ = id => document.getElementById('jm-' + id);
const fmt = n => n.toLocaleString('fr-FR') + ' points';
const stock = {
  lire() { try { return JSON.parse(localStorage.getItem(CLE)); } catch (e) { return null; } },
  ecrire(v) { try { localStorage.setItem(CLE, JSON.stringify(v)); } catch (e) {} },
  effacer() { try { localStorage.removeItem(CLE); } catch (e) {} }
};
let S = null, verrou = false, minuterie = null;

function melange(t) {
  for (let i = t.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [t[i], t[j]] = [t[j], t[i]]; }
  return t;
}
function tirer() {
  const utilises = new Set(), liste = [];
  for (let k = 0; k < 7; k++) {
    const niveau = k < 4 ? 1 : 2;
    let pool = BANQUE.map((_, i) => i).filter(i => !utilises.has(i) && BANQUE[i].n === niveau);
    if (!pool.length) pool = BANQUE.map((_, i) => i).filter(i => !utilises.has(i));
    const i = pool[Math.random() * pool.length | 0];
    utilises.add(i);
    liste.push({ i, p: melange([0, 1, 2, 3]) });
  }
  return liste;
}
function voir(id) {
  app.querySelectorAll('.ecran').forEach(s => s.classList.toggle('actif', s.id === 'jm-' + id));
  app.scrollTop = 0;
}
/* ----- récompense : un seul fichier par victoire ----- */
const CADEAU = 'congohub_quiz_cadeau';
let cadeauMemoire = null;
function lireCadeau() { try { return JSON.parse(localStorage.getItem(CADEAU)) || cadeauMemoire; } catch (e) { return cadeauMemoire; } }
function garderCadeau(c) { cadeauMemoire = c; try { localStorage.setItem(CADEAU, JSON.stringify(c)); } catch (e) {} }
async function cadeau() {
  voir('fin');
  const c = lireCadeau(), choix = $('choix'), lien = $('lien'), prendre = $('prendre');
  if (!c) return accueil();
  choix.hidden = prendre.hidden = !!c.fichier;
  lien.hidden = !c.fichier;
  if (c.fichier) {
    $('finTexte').textContent = 'Ton fichier : ' + c.titre;
    lien.href = c.fichier; lien.setAttribute('download', c.fichier.split('/').pop());
    return;
  }
  $('finTexte').textContent = 'Choisis un seul fichier. Attention, le choix est définitif.';
  choix.innerHTML = ''; prendre.disabled = true;
  try {
    const liste = await (await fetch('data/cours.json', { cache: 'no-store' })).json();
    liste.filter(d => d.titre && d.fichier).forEach(d => {
      const o = document.createElement('option'); o.value = d.fichier; o.textContent = d.titre; choix.append(o);
    });
    prendre.disabled = false;
  } catch (e) { $('finTexte').textContent = 'La liste des fichiers ne se charge pas. Reviens avec « Mon fichier gagné ».'; }
}
function prendre() {
  const c = lireCadeau(), o = $('choix').selectedOptions[0];
  if (!c || c.fichier || !o) return;
  garderCadeau({ fichier: o.value, titre: o.textContent });
  cadeau();
}

/* ----- partie ----- */
function accueil() {
  clearTimeout(minuterie); verrou = false;
  $('btnReprendre').hidden = !stock.lire();
  $('btnCadeau').hidden = !lireCadeau();
  voir('accueil');
}
function lancer() {
  clearTimeout(minuterie); verrou = false;
  $('pop').hidden = true; $('alerte').textContent = '';
  voir('jeu'); afficher();
}
function nouvellePartie() {
  S = { i: 0, g: 0, m: [], q: tirer(), j5: false, jc: false };
  stock.ecrire(S); lancer();
}
function reprendre() {
  const s = stock.lire();
  if (!s) return accueil();
  S = s; lancer();
}
function afficher() {
  const b = BANQUE[S.q[S.i].i];
  $('meta').textContent = b.c.toUpperCase() + (b.s ? ' · ' + b.s.toUpperCase() : '');
  $('question').textContent = b.q;
  const box = $('reponses');
  box.innerHTML = '';
  S.q[S.i].p.forEach((orig, k) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'rep';
    btn.dataset.o = orig;
    const l = document.createElement('span'); l.className = 'l'; l.textContent = 'ABCD'[k];
    const t = document.createElement('span'); t.textContent = b.a[orig];
    btn.append(l, t);
    btn.disabled = S.m.includes(orig);
    if (btn.disabled) btn.classList.add('rate');
    btn.onclick = () => repondre(btn);
    box.append(btn);
  });
  majAffichage();
}
function majAffichage() {
  $('progres').textContent = 'Question ' + Math.min(S.i + 1, 7) + ' / 7';
  $('gain').textContent = '⭐ ' + S.i;
  $('barre').style.width = (S.i / 7 * 100) + '%';
  $('moitie').disabled = S.j5;
  $('changer').disabled = S.jc;
}
function moitie() {
  if (verrou || S.j5) return;
  const b = BANQUE[S.q[S.i].i];
  S.m = [0, 1, 2, 3].filter(n => n !== b.r).sort(() => Math.random() - .5).slice(0, 2);
  S.j5 = true; stock.ecrire(S); afficher();
}
function changer() {
  if (verrou || S.jc) return;
  const pris = S.q.map(x => x.i);
  const neuve = tirer().find(x => !pris.includes(x.i));
  if (!neuve) return;
  S.q[S.i] = neuve; S.m = []; S.jc = true; stock.ecrire(S); afficher();
}
function repondre(btn) {
  if (verrou || btn.disabled) return;
  const b = BANQUE[S.q[S.i].i];
  verrou = true;
  app.querySelectorAll('.rep').forEach(x => x.disabled = true);
  if (+btn.dataset.o === b.r) {
    btn.classList.add('ok');
    S.i++; S.m = [];
    if (S.i >= 7) { stock.effacer(); garderCadeau({}); }
    else stock.ecrire(S);
    majAffichage();
    $('popExpl').textContent = b.x;
    $('pop').hidden = false;
    minuterie = setTimeout(() => {
      $('pop').hidden = true; verrou = false;
      if (S.i >= 7) return cadeau();
      afficher();
    }, 2200);
  } else {
    btn.classList.add('ko');
    stock.effacer();
    $('alerte').textContent = 'Mauvaise réponse ! La partie recommence…';
    minuterie = setTimeout(nouvellePartie, 2000);
  }
}
function ouvrir() {
  app.hidden = false;
  document.body.style.overflow = 'hidden';
  accueil();
}
function quitter() {
  clearTimeout(minuterie); verrou = false;
  app.hidden = true;
  document.body.style.overflow = '';
}
const actions = { nouvelle: nouvellePartie, reprendre, accueil, quitter, manuel: () => voir('manuel'), cadeau, prendre, moitie, changer };
app.addEventListener('click', e => {
  const b = e.target.closest('[data-jm]');
  if (b) actions[b.dataset.jm]();
});
window.CongoJeu = { ouvrir };
})();
