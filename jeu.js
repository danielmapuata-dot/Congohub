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
{"id":"SPO-20","c":"Sport","s":"Football","q":"Quel pays a remporté la Coupe d'Afrique des nations (CAN) le plus souvent ?","a":["Cameroun","Nigeria","Égypte","Ghana"],"r":2,"x":"L'Égypte est la nation la plus titrée de l'histoire de la CAN.","n":2},
{"id": "DM-001", "c": "Football", "s": "", "q": "Quel joueur de football a inscrit le plus grand nombre de buts en phase finale de Coupe du monde masculine ?", "a": ["Ronaldo Nazário", "Miroslav Klose", "Just Fontaine", "Gerd Müller"], "r": 1, "x": "Miroslav Klose détient le record avec 16 buts en Coupe du monde.", "n": 2},
{"id": "DM-002", "c": "Football", "s": "", "q": "Quel joueur a inscrit 13 buts en une seule édition de Coupe du monde (1958) ?", "a": ["Pelé", "Just Fontaine", "Eusébio", "Sandor Kocsis"], "r": 1, "x": "Le Français Just Fontaine a marqué 13 buts en Suède en 1958.", "n": 2},
{"id": "DM-003", "c": "Football", "s": "", "q": "Quelle équipe africaine a remporté la CAN 2023 (disputée début 2024) en Côte d'Ivoire ?", "a": ["Nigeria", "Côte d'Ivoire", "RDC", "Afrique du Sud"], "r": 1, "x": "La Côte d'Ivoire a battu le Nigeria 2-1 en finale à Abidjan.", "n": 1},
{"id": "DM-004", "c": "Légendes & Icônes", "s": "", "q": "Quel joueur de football est surnommé 'CR7' ?", "a": ["Cristiano Ronaldo", "Carlos Vela", "César Azpilicueta", "Claudio Reyna"], "r": 0, "x": "Cristiano Ronaldo porte le numéro 7 dans la plupart de ses clubs et en sélection.", "n": 1},
{"id": "DM-005", "c": "Basketball", "s": "", "q": "En basketball, combien de points vaut un lancer franc réussi ?", "a": ["1", "2", "3", "4"], "r": 0, "x": "Chaque lancer franc réussi rapporte 1 point.", "n": 1},
{"id": "DM-006", "c": "Basketball", "s": "", "q": "Quel joueur NBA a inscrit 100 points en un seul match en 1962 ?", "a": ["Kobe Bryant", "Wilt Chamberlain", "Michael Jordan", "Elgin Baylor"], "r": 1, "x": "Wilt Chamberlain a réalisé cet exploit avec les Warriors de Philadelphie.", "n": 2},
{"id": "DM-007", "c": "Tennis", "s": "", "q": "Quel joueur de tennis suisse a remporté 20 titres du Grand Chelem et 8 Wimbledon ?", "a": ["Stan Wawrinka", "Roger Federer", "Boris Becker", "Ivan Lendl"], "r": 1, "x": "Roger Federer détient le record masculin de titres à Wimbledon (8).", "n": 1},
{"id": "DM-008", "c": "Tennis", "s": "", "q": "Quel tournoi du Grand Chelem se joue sur terre battue à Paris ?", "a": ["US Open", "Roland-Garros", "Wimbledon", "Open d'Australie"], "r": 1, "x": "Les Internationaux de France se déroulent porte d'Auteuil à Paris.", "n": 1},
{"id": "DM-009", "c": "Volley-ball", "s": "", "q": "Combien de joueurs composent une équipe de volley-ball sur le terrain ?", "a": ["5", "6", "7", "8"], "r": 1, "x": "Chaque équipe aligne 6 joueurs sur le terrain.", "n": 1},
{"id": "DM-010", "c": "Jeux Olympiques", "s": "", "q": "Quel pays a remporté le plus de médailles d'or aux Jeux olympiques d'été de l'histoire ?", "a": ["Chine", "États-Unis", "Grande-Bretagne", "France"], "r": 1, "x": "Les États-Unis dominent le classement historique des médailles olympiques d'été.", "n": 1},
{"id": "DM-011", "c": "Cyclisme", "s": "", "q": "Quelle couleur de maillot distingue le leader du classement général sur le Tour de France ?", "a": ["Vert", "Jaune", "Blanc", "Bleu"], "r": 1, "x": "Le maillot jaune récompense le premier au classement général au temps.", "n": 1},
{"id": "DM-012", "c": "Cyclisme", "s": "", "q": "Quel maillot récompense le meilleur grimpeur sur le Tour de France ?", "a": ["Maillot vert", "Maillot à pois", "Maillot blanc", "Maillot arc-en-ciel"], "r": 1, "x": "Le maillot blanc à pois rouges distingue le roi de la montagne.", "n": 1},
{"id": "DM-013", "c": "Football", "s": "", "q": "En football, quelle durée réglementaire a une mi-temps ?", "a": ["30 minutes", "45 minutes", "50 minutes", "60 minutes"], "r": 1, "x": "Un match standard dure 2 x 45 minutes (hors arrêts de jeu).", "n": 1},
{"id": "DM-014", "c": "Rugby", "s": "", "q": "En rugby à XV, combien vaut un essai non transformé ?", "a": ["3 points", "5 points", "7 points", "4 points"], "r": 1, "x": "Un essai vaut 5 points ; la transformation ajoute 2 points.", "n": 1},
{"id": "DM-015", "c": "Arts martiaux", "s": "", "q": "Quel sport se pratique sur un plateau appelé 'tatami' avec des prises et projections ?", "a": ["Boxe", "Judo", "Escrime", "Golf"], "r": 1, "x": "Le judo, fondé par Jigoro Kano, se pratique sur un tatami.", "n": 1},
{"id": "DM-016", "c": "Arts martiaux", "s": "", "q": "Quel est le nom du coup le plus puissant au judo qui met fin au combat immédiatement ?", "a": ["Waza-ari", "Ippon", "Yuko", "Shido"], "r": 1, "x": "Un ippon parfait vaut le point maximum et clôture le combat.", "n": 2},
{"id": "DM-017", "c": "Formule 1", "s": "", "q": "En Formule 1, quelle écurie est associée à la couleur rouge emblématique ?", "a": ["Mercedes", "Ferrari", "Red Bull", "McLaren"], "r": 1, "x": "La Scuderia Ferrari est la plus ancienne écurie du championnat.", "n": 1},
{"id": "DM-018", "c": "Golf", "s": "", "q": "Combien de trous comporte un parcours de golf standard ?", "a": ["9", "18", "24", "12"], "r": 1, "x": "Un parcours complet compte 18 trous.", "n": 1},
{"id": "DM-019", "c": "Badminton", "s": "", "q": "Dans quel sport utilise-t-on un volant au lieu d'une balle ?", "a": ["Squash", "Badminton", "Tennis", "Padel"], "r": 1, "x": "Le badminton se joue avec des raquettes et un volant.", "n": 1},
{"id": "DM-020", "c": "Football", "s": "", "q": "Quel joueur de football a remporté le Soulier d'or européen à plusieurs reprises avec le FC Barcelone ?", "a": ["Xavi", "Lionel Messi", "Pedro", "Carles Puyol"], "r": 1, "x": "Lionel Messi a remporté six Souliers d'or européens.", "n": 1},
{"id": "DM-021", "c": "Athlétisme", "s": "", "q": "En athlétisme, quelle épreuve combine 10 disciplines sur deux jours chez les hommes ?", "a": ["Heptathlon", "Décathlon", "Pentathlon", "Triathlon"], "r": 1, "x": "Le décathlon comprend 10 épreuves de course, saut et lancer.", "n": 1},
{"id": "DM-022", "c": "Athlétisme", "s": "", "q": "Quelle épreuve combinée féminine comporte 7 disciplines ?", "a": ["Décathlon", "Heptathlon", "Biathlon", "Duathlon"], "r": 1, "x": "L'heptathlon réunit 7 épreuves athlétiques.", "n": 2},
{"id": "DM-023", "c": "Boxe", "s": "", "q": "Quel boxeur a battu Sonny Liston pour devenir champion du monde des lourds en 1964 ?", "a": ["Joe Frazier", "Cassius Clay / Muhammad Ali", "Ken Norton", "Floyd Patterson"], "r": 1, "x": "Cassius Clay a remporté le titre à Miami en 1964.", "n": 2},
{"id": "DM-024", "c": "Football", "s": "", "q": "En football, quel carton entraîne l'expulsion immédiate d'un joueur ?", "a": ["Carton jaune", "Carton rouge", "Carton vert", "Carton blanc"], "r": 1, "x": "Le carton rouge exclut le joueur et laisse son équipe en infériorité numérique.", "n": 1},
{"id": "DM-025", "c": "Natation", "s": "", "q": "En natation, quelle est la distance d'une piscine olympique ?", "a": ["25 mètres", "50 mètres", "100 mètres", "75 mètres"], "r": 1, "x": "Le grand bain olympique mesure 50 mètres de long.", "n": 1},
{"id": "DM-026", "c": "Légendes & Icônes", "s": "", "q": "Quel joueur NBA surnommé 'Black Mamba' a inscrit 81 points en un match en 2006 ?", "a": ["Dwyane Wade", "Kobe Bryant", "Allen Iverson", "Carmelo Anthony"], "r": 1, "x": "Kobe Bryant a marqué 81 points contre les Raptors de Toronto.", "n": 1},
{"id": "DM-027", "c": "Football", "s": "", "q": "Quel pays a remporté la Coupe du monde de football 2014 au Brésil ?", "a": ["Argentine", "Allemagne", "Pays-Bas", "Espagne"], "r": 1, "x": "L'Allemagne a battu l'Argentine 1-0 en prolongation au Maracanã.", "n": 1},
{"id": "DM-028", "c": "Sports d'hiver", "s": "", "q": "Quel sport se joue sur glace avec deux équipes de 6 joueurs et un palet ?", "a": ["Curling", "Hockey sur glace", "Patinage", "Bandys"], "r": 1, "x": "Le hockey sur glace oppose deux équipes avec crosses et palet.", "n": 1},
{"id": "DM-029", "c": "Football", "s": "", "q": "En football, qu'est-ce qu'un 'coup du chapeau' (hat-trick) ?", "a": ["Trois cartons jaunes", "Trois buts marqués par le même joueur dans un match", "Trois passes décisives", "Trois arrêts consécutifs"], "r": 1, "x": "Un joueur réalise un triplé / coup du chapeau en inscrivant 3 buts.", "n": 1},
{"id": "DM-030", "c": "Natation", "s": "", "q": "Quelle nageuse française a remporté l'or olympique sur 400 m nage libre à Athènes 2004 ?", "a": ["Camille Muffat", "Laure Manaudou", "Charlotte Bonnet", "Coralie Balmy"], "r": 1, "x": "Laure Manaudou a décroché le titre olympique à Athènes en 2004.", "n": 2},
{"id": "DM-031", "c": "Légendes & Icônes", "s": "", "q": "En football, quel joueur a remporté la Coupe du monde 1998 et l'Euro 2000 avec la France ?", "a": ["Thierry Henry", "Zinedine Zidane", "David Trezeguet", "Marcel Desailly"], "r": 1, "x": "Zinedine Zidane a été un acteur majeur des deux sacres français.", "n": 1},
{"id": "DM-032", "c": "Escrime", "s": "", "q": "Quel sport utilise un fleuret, une épée ou un sabre ?", "a": ["Tir à l'arc", "Escrime", "Kendo", "Polo"], "r": 1, "x": "Ce sont les trois armes olympiques de l'escrime.", "n": 1},
{"id": "DM-033", "c": "Basketball", "s": "", "q": "En basketball, combien de fautes personnelles provoquent l'exclusion d'un joueur en NBA ?", "a": ["5", "6", "7", "4"], "r": 1, "x": "Un joueur est exclu ('fouled out') à sa 6e faute personnelle.", "n": 2},
{"id": "DM-034", "c": "Jeux Olympiques", "s": "", "q": "Quelle ville a accueilli les Jeux olympiques d'été de 2024 ?", "a": ["Los Angeles", "Paris", "Tokyo", "Londres"], "r": 1, "x": "Paris a accueilli les JO d'été en 2024.", "n": 1},
{"id": "DM-035", "c": "Football", "s": "", "q": "En football, comment appelle-t-on une passe décisive ?", "a": ["Corner", "Assist", "Offside", "Tacle"], "r": 1, "x": "Le terme 'assist' désigne la dernière passe menant au but.", "n": 1},
{"id": "DM-036", "c": "Athlétisme", "s": "", "q": "Quel athlète éthiopien a dominé le fond et le demi-fond dans les années 2000 ?", "a": ["Eliud Kipchoge", "Kenenisa Bekele", "Julius Yego", "Conseslus Kipruto"], "r": 1, "x": "Kenenisa Bekele est multi-champion olympique et du monde sur 5 000 m et 10 000 m.", "n": 2},
{"id": "DM-037", "c": "Cyclisme", "s": "", "q": "En cyclisme, qu'est-ce que le 'peloton' ?", "a": ["La ligne d'arrivée", "Le groupe principal des coureurs", "Une voiture suiveuse", "Un col de montagne"], "r": 1, "x": "Le peloton regroupe la majorité des coureurs pour économiser l'énergie.", "n": 1},
{"id": "DM-038", "c": "Histoire du sport", "s": "", "q": "Quel club anglais a remporté la Ligue des champions 1999 avec un final renversant contre le Bayern ?", "a": ["Liverpool", "Manchester United", "Chelsea", "Arsenal"], "r": 1, "x": "Manchester United a marqué deux buts dans le temps additionnel à Barcelone.", "n": 2},
{"id": "DM-039", "c": "Tennis", "s": "", "q": "En tennis, quel score suit '30' dans un jeu ?", "a": ["35", "40", "45", "50"], "r": 1, "x": "L'échelle des points est 0 (love), 15, 30, 40, puis jeu.", "n": 1},
{"id": "DM-040", "c": "Football", "s": "", "q": "Quel pays a remporté la Coupe du monde de football 2002 en Corée du Sud et au Japon ?", "a": ["Allemagne", "Brésil", "France", "Italie"], "r": 1, "x": "Le Brésil a décroché son 5e titre mondial en battant l'Allemagne 2-0.", "n": 1},
{"id": "DM-041", "c": "Football", "s": "", "q": "En football, quelle distance sépare le point de penalty de la ligne de but ?", "a": ["9,15 m", "11 m", "16,5 m", "18 m"], "r": 1, "x": "Le point de penalty est placé à 11 mètres (12 yards).", "n": 2},
{"id": "DM-042", "c": "Rugby", "s": "", "q": "Quel joueur de rugby néo-zélandais a remporté deux Coupes du monde (2011, 2015) comme demi d'ouverture ?", "a": ["Beauden Barrett", "Dan Carter", "Richie Mo'unga", "Aaron Smith"], "r": 1, "x": "Dan Carter est l'un des meilleurs marqueurs de l'histoire du rugby.", "n": 2},
{"id": "DM-043", "c": "Boxe", "s": "", "q": "En boxe, quel terme désigne le fait de toucher l'adversaire avec un coup net et puissant ?", "a": ["Clinche", "Direct / Crochet", "Garde", "Décompte"], "r": 1, "x": "Le direct et le crochet font partie des frappes fondamentales.", "n": 1},
{"id": "DM-044", "c": "Athlétisme", "s": "", "q": "Quel coureur kényan est considéré comme l'un des plus grands marathoniens de l'histoire ?", "a": ["Haile Gebrselassie", "Eliud Kipchoge", "Samuel Wanjiru", "Wilson Kipsang"], "r": 1, "x": "Eliud Kipchoge est double champion olympique du marathon.", "n": 1},
{"id": "DM-045", "c": "Football", "s": "", "q": "En football, qu'est-ce qu'un 'corner' (coup de pied de coin) ?", "a": ["Une remise en jeu latérale", "Un coup de pied tiré depuis l'angle du terrain", "Un coup franc indirect", "Un dégagement du gardien"], "r": 1, "x": "Accordé à l'attaque lorsque le ballon sort derrière la ligne de but touché en dernier par la défense.", "n": 1},
{"id": "DM-046", "c": "Sports collectifs", "s": "", "q": "Quel sport se joue avec une crosse courbée et un ballon ou palet sur gazon ou salle ?", "a": ["Hockey", "Cricket", "Baseball", "Golf"], "r": 0, "x": "Le hockey (sur gazon ou en salle) utilise une crosse.", "n": 1},
{"id": "DM-047", "c": "Basketball", "s": "", "q": "En basketball, quelle ligne marque la limite des tirs à 3 points en NBA ?", "a": ["6,25 m", "7,24 m (environ)", "5,80 m", "8,00 m"], "r": 1, "x": "En NBA, l'arc est à environ 7,24 m (23 pieds 9 pouces), plus loin qu'en FIBA (6,75 m).", "n": 2},
{"id": "DM-048", "c": "Football", "s": "", "q": "Quel pays a remporté la Coupe du monde de football 1994 aux États-Unis ?", "a": ["Italie", "Brésil", "Argentine", "Suède"], "r": 1, "x": "Le Brésil a battu l'Italie aux tirs au but en finale.", "n": 2},
{"id": "DM-049", "c": "Athlétisme", "s": "", "q": "En athlétisme, quelle est la longueur d'un tour de piste standard en plein air ?", "a": ["200 m", "400 m", "800 m", "100 m"], "r": 1, "x": "La piste olympique standard mesure 400 mètres.", "n": 1},
{"id": "DM-050", "c": "Histoire du sport", "s": "", "q": "Quel joueur de football a inscrit le but victorieux de l'Argentine en finale de la Coupe du monde 1986 ?", "a": ["Diego Maradona", "Jorge Burruchaga", "Claudio Caniggia", "Oscar Ruggeri"], "r": 1, "x": "Jorge Burruchaga a marqué le 3e but (3-2) face à l'Allemagne de l'Ouest.", "n": 2},
{"id": "DM-051", "c": "Présidents", "s": "", "q": "Qui a été le premier président de la République démocratique du Congo en 1960 ?", "a": ["Patrice Lumumba", "Joseph Kasa-Vubu", "Mobutu Sese Seko", "Laurent-Désiré Kabila"], "r": 1, "x": "Joseph Kasa-Vubu a été le premier président (chef de l'État) de la RDC, de 1960 à 1965.", "n": 1},
{"id": "DM-052", "c": "Présidents", "s": "", "q": "Qui a dirigé la RDC (rebaptisée Zaïre en 1971) de 1965 à 1997 ?", "a": ["Mobutu Sese Seko", "Laurent-Désiré Kabila", "Joseph Kabila", "Moïse Tshombe"], "r": 0, "x": "Mobutu Sese Seko a pris le pouvoir en novembre 1965 et est resté président jusqu'en mai 1997.", "n": 1},
{"id": "DM-053", "c": "Présidents", "s": "", "q": "Quel président a succédé à Mobutu Sese Seko en mai 1997 en redonnant au pays le nom de RDC ?", "a": ["Joseph Kabila", "Laurent-Désiré Kabila", "Félix Tshisekedi", "Étienne Tshisekedi"], "r": 1, "x": "Laurent-Désiré Kabila a pris le pouvoir en mai 1997 et a rebaptisé le Zaïre en République démocratique du Congo.", "n": 1},
{"id": "DM-054", "c": "Présidents", "s": "", "q": "En quelle année Félix Tshisekedi a-t-il pris ses fonctions de président de la RDC ?", "a": ["2016", "2018", "2019", "2021"], "r": 2, "x": "Élu en décembre 2018, Félix Tshisekedi a prêté serment le 24 janvier 2019.", "n": 2},
{"id": "DM-055", "c": "Présidents", "s": "", "q": "Qui a été le premier président élu démocratiquement au suffrage universel direct en Afrique du Sud en 1994 ?", "a": ["Thabo Mbeki", "Nelson Mandela", "Jacob Zuma", "Cyril Ramaphosa"], "r": 1, "x": "Nelson Mandela est devenu le premier président noir d'Afrique du Sud après la fin de l'apartheid.", "n": 1},
{"id": "DM-056", "c": "Présidents", "s": "", "q": "Qui a été le premier président des États-Unis ?", "a": ["Thomas Jefferson", "Abraham Lincoln", "George Washington", "John Adams"], "r": 2, "x": "George Washington a été président des États-Unis de 1789 à 1797.", "n": 1},
{"id": "DM-057", "c": "Présidents", "s": "", "q": "Quel président américain a aboli l'esclavage grâce à la Proclamation d'émancipation ?", "a": ["George Washington", "Abraham Lincoln", "Franklin D. Roosevelt", "Theodore Roosevelt"], "r": 1, "x": "Abraham Lincoln (16e président) a signé la Proclamation d'émancipation en 1863.", "n": 1},
{"id": "DM-058", "c": "Présidents", "s": "", "q": "Qui a été le premier président afro-américain des États-Unis ?", "a": ["Bill Clinton", "Barack Obama", "Joe Biden", "Colin Powell"], "r": 1, "x": "Barack Obama a été le 44e président des États-Unis, de 2009 à 2017.", "n": 1},
{"id": "DM-059", "c": "Présidents", "s": "", "q": "Quel président américain a été assassiné à Dallas en novembre 1963 ?", "a": ["Ronald Reagan", "John F. Kennedy", "Richard Nixon", "Dwight D. Eisenhower"], "r": 1, "x": "John F. Kennedy (35e président) a été abattu à Dallas le 22 novembre 1963.", "n": 1},
{"id": "DM-060", "c": "Présidents", "s": "", "q": "Quel est le seul président américain à avoir démissionné de ses fonctions ?", "a": ["Andrew Johnson", "Richard Nixon", "Gerald Ford", "Jimmy Carter"], "r": 1, "x": "Richard Nixon a démissionné en 1974 à la suite du scandale du Watergate.", "n": 2},
{"id": "DM-061", "c": "Présidents", "s": "", "q": "Quel président américain a effectué quatre mandats consécutifs ?", "a": ["Franklin D. Roosevelt", "Woodrow Wilson", "Harry Truman", "Herbert Hoover"], "r": 0, "x": "Franklin D. Roosevelt a été élu en 1932, 1936, 1940 et 1944, avant la limitation à deux mandats.", "n": 2},
{"id": "DM-062", "c": "Présidents", "s": "", "q": "Qui a fondé la Cinquième République française en 1958 et en fut le premier président ?", "a": ["Georges Pompidou", "Charles de Gaulle", "François Mitterrand", "Valéry Giscard d'Estaing"], "r": 1, "x": "Le général Charles de Gaulle a présidé la France de 1959 à 1969.", "n": 1},
{"id": "DM-063", "c": "Présidents", "s": "", "q": "Quel président français est resté le plus longtemps à l'Élysée (14 ans, deux septennats) ?", "a": ["Jacques Chirac", "François Mitterrand", "Nicolas Sarkozy", "Charles de Gaulle"], "r": 1, "x": "François Mitterrand a été président de 1981 à 1995.", "n": 2},
{"id": "DM-064", "c": "Présidents", "s": "", "q": "Qui est devenu le plus jeune président de l'histoire de la Cinquième République française en 2017 ?", "a": ["François Hollande", "Emmanuel Macron", "Nicolas Sarkozy", "Valéry Giscard d'Estaing"], "r": 1, "x": "Emmanuel Macron a pris ses fonctions à 39 ans en mai 2017.", "n": 1},
{"id": "DM-065", "c": "Présidents", "s": "", "q": "Qui a été le premier président du Sénégal indépendant en 1960 ?", "a": ["Abdou Diouf", "Léopold Sédar Senghor", "Abdoulaye Wade", "Macky Sall"], "r": 1, "x": "Le poète et académicien Léopold Sédar Senghor a dirigé le Sénégal de 1960 à 1980.", "n": 1},
{"id": "DM-066", "c": "Présidents", "s": "", "q": "Quel président a été surnommé le 'Vieux' et a dirigé la Côte d'Ivoire de 1960 à 1993 ?", "a": ["Henri Konan Bédié", "Félix Houphouët-Boigny", "Laurent Gbagbo", "Alassane Ouattara"], "r": 1, "x": "Félix Houphouët-Boigny a été le premier président de la Côte d'Ivoire.", "n": 1},
{"id": "DM-067", "c": "Présidents", "s": "", "q": "Quel président du Burkina Faso a rebaptisé la Haute-Volta en 'Pays des hommes intègres' ?", "a": ["Blaise Compaoré", "Thomas Sankara", "Sangoulé Lamizana", "Roch Marc Christian Kaboré"], "r": 1, "x": "Thomas Sankara a adopté le nom Burkina Faso en août 1984.", "n": 1},
{"id": "DM-068", "c": "Présidents", "s": "", "q": "Qui a été le premier président du Ghana indépendant en 1960 (après avoir été Premier ministre en 1957) ?", "a": ["Jerry Rawlings", "Kwame Nkrumah", "John Kufuor", "Nana Akufo-Addo"], "r": 1, "x": "Kwame Nkrumah, figure du panafricanisme, a conduit le Ghana à l'indépendance.", "n": 1},
{"id": "DM-069", "c": "Présidents", "s": "", "q": "Quel président de Tanzanie était surnommé 'Mwalimu' (l'enseignant) ?", "a": ["Jakaya Kikwete", "Julius Nyerere", "Benjamin Mkapa", "John Magufuli"], "r": 1, "x": "Julius Nyerere a dirigé la Tanzanie de 1964 à 1985.", "n": 2},
{"id": "DM-070", "c": "Présidents", "s": "", "q": "Qui a été le premier président du Kenya indépendant ?", "a": ["Daniel arap Moi", "Jomo Kenyatta", "Mwai Kibaki", "Uhuru Kenyatta"], "r": 1, "x": "Jomo Kenyatta a présidé le Kenya de 1964 à sa mort en 1978.", "n": 1},
{"id": "DM-071", "c": "Présidents", "s": "", "q": "Qui a été la première femme élue présidente d'un pays africain (Liberia) ?", "a": ["Sahle-Work Zewde", "Ellen Johnson Sirleaf", "Samia Suluhu Hassan", "Joyce Banda"], "r": 1, "x": "Ellen Johnson Sirleaf a été élue présidente du Liberia en 2005 et a reçu le prix Nobel de la paix.", "n": 2},
{"id": "DM-072", "c": "Présidents", "s": "", "q": "Quel président gabonais a dirigé le Gabon de 1967 à 2009 ?", "a": ["Léon Mba", "Omar Bongo Ondimba", "Ali Bongo", "Jean Ping"], "r": 1, "x": "Omar Bongo est resté au pouvoir pendant près de 42 ans.", "n": 1},
{"id": "DM-073", "c": "Présidents", "s": "", "q": "Qui a été le premier président du Cameroun indépendant ?", "a": ["Paul Biya", "Ahmadou Ahidjo", "Ruben Um Nyobé", "John Fru Ndi"], "r": 1, "x": "Ahmadou Ahidjo a présidé le Cameroun de 1960 à 1982 avant de céder la place à Paul Biya.", "n": 2},
{"id": "DM-074", "c": "Présidents", "s": "", "q": "Quel président a dirigé la République du Congo (Brazzaville) en 1960 lors de l'indépendance ?", "a": ["Alphonse Massamba-Débat", "Fulbert Youlou", "Marien Ngouabi", "Denis Sassou-Nguesso"], "r": 1, "x": "L'abbé Fulbert Youlou fut le premier président de la République du Congo (1960-1963).", "n": 2},
{"id": "DM-075", "c": "Présidents", "s": "", "q": "Qui a été le premier président de la Guinée indépendante après le 'Non' au référendum de 1958 ?", "a": ["Lansana Conté", "Ahmed Sékou Touré", "Alpha Condé", "Modibo Keïta"], "r": 1, "x": "Ahmed Sékou Touré a dirigé la Guinée de 1958 à 1984.", "n": 2},
{"id": "DM-076", "c": "Présidents", "s": "", "q": "Quel président a nationalisé le canal de Suez en Égypte en 1956 ?", "a": ["Anouar el-Sadate", "Gamal Abdel Nasser", "Hosni Moubarak", "Abdel Fattah al-Sissi"], "r": 1, "x": "Gamal Abdel Nasser a annoncé la nationalisation du canal de Suez en juillet 1956.", "n": 2},
{"id": "DM-077", "c": "Présidents", "s": "", "q": "Quel président égyptien a reçu le prix Nobel de la paix en 1978 après les accords de Camp David ?", "a": ["Gamal Abdel Nasser", "Anouar el-Sadate", "Hosni Moubarak", "Mohamed Morsi"], "r": 1, "x": "Anouar el-Sadate a partagé le prix Nobel de la paix avec Menahem Begin.", "n": 2},
{"id": "DM-078", "c": "Présidents", "s": "", "q": "Qui a été le premier président du Mali indépendant en 1960 ?", "a": ["Moussa Traoré", "Modibo Keïta", "Alpha Oumar Konaré", "Amadou Toumani Touré"], "r": 1, "x": "Modibo Keïta a été président du Mali de 1960 à 1968.", "n": 2},
{"id": "DM-079", "c": "Présidents", "s": "", "q": "Quel président zambien a dirigé le pays de son indépendance en 1964 jusqu'en 1991 ?", "a": ["Frederick Chiluba", "Kenneth Kaunda", "Levy Mwanawasa", "Michael Sata"], "r": 1, "x": "Kenneth Kaunda, surnommé 'KK', fut le père de l'indépendance zambienne.", "n": 2},
{"id": "DM-080", "c": "Présidents", "s": "", "q": "Quel président du Zimbabwe est resté au pouvoir pendant 37 ans (Premier ministre puis président) ?", "a": ["Joshua Nkomo", "Robert Mugabe", "Emmerson Mnangagwa", "Morgan Tsvangirai"], "r": 1, "x": "Robert Mugabe a dirigé le Zimbabwe de 1980 jusqu'à sa démission en 2017.", "n": 1},
{"id": "DM-081", "c": "Présidents", "s": "", "q": "Qui a été le premier président de l'Angola indépendant en 1975 ?", "a": ["José Eduardo dos Santos", "Agostinho Neto", "João Lourenço", "Jonas Savimbi"], "r": 1, "x": "Le poète et médecin Agostinho Neto a présidé l'Angola de 1975 à 1979.", "n": 2},
{"id": "DM-082", "c": "Présidents", "s": "", "q": "Quel président français est à l'origine de la construction de la Pyramide du Louvre ?", "a": ["Georges Pompidou", "François Mitterrand", "Jacques Chirac", "Valéry Giscard d'Estaing"], "r": 1, "x": "François Mitterrand a commandé la pyramide à l'architecte Ieoh Ming Pei.", "n": 2},
{"id": "DM-083", "c": "Présidents", "s": "", "q": "Quel président américain a ordonné le largage des bombes atomiques sur Hiroshima et Nagasaki en 1945 ?", "a": ["Franklin D. Roosevelt", "Harry S. Truman", "Dwight D. Eisenhower", "Herbert Hoover"], "r": 1, "x": "Harry S. Truman a succédé à Roosevelt en avril 1945 et a pris cette décision en août 1945.", "n": 2},
{"id": "DM-084", "c": "Présidents", "s": "", "q": "Qui a été le premier président de la République de Turquie en 1923 ?", "a": ["Recep Tayyip Erdoğan", "Mustafa Kemal Atatürk", "İsmet İnönü", "Turgut Özal"], "r": 1, "x": "Mustafa Kemal Atatürk a fondé et modernisé la République de Turquie.", "n": 1},
{"id": "DM-085", "c": "Présidents", "s": "", "q": "Qui a été le premier président de la Fédération de Russie après la dissolution de l'URSS en 1991 ?", "a": ["Mikhaïl Gorbatchev", "Boris Eltsine", "Vladimir Poutine", "Dmitri Medvedev"], "r": 1, "x": "Boris Eltsine a présidé la Russie de 1991 à fin 1999.", "n": 2},
{"id": "DM-086", "c": "Présidents", "s": "", "q": "Quel président soviétique a lancé les réformes de la Perestroïka et de la Glasnost ?", "a": ["Léonid Brejnev", "Mikhaïl Gorbatchev", "Nikita Khrouchtchev", "Iouri Andropov"], "r": 1, "x": "Mikhaïl Gorbatchev a dirigé l'URSS de 1985 à 1991.", "n": 1},
{"id": "DM-087", "c": "Présidents", "s": "", "q": "Quel président vénézuélien, élu en 1998, a lancé la 'révolution bolivarienne' ?", "a": ["Nicolás Maduro", "Hugo Chávez", "Carlos Andrés Pérez", "Rafael Caldera"], "r": 1, "x": "Hugo Chávez a dirigé le Venezuela de 1999 à sa mort en 2013.", "n": 2},
{"id": "DM-088", "c": "Présidents", "s": "", "q": "Quel ancien ouvrier métallurgiste a été élu président du Brésil en 2002 (puis réélu en 2022) ?", "a": ["Jair Bolsonaro", "Luiz Inácio Lula da Silva", "Dilma Rousseff", "Fernando Henrique Cardoso"], "r": 1, "x": "Surnommé Lula, il a été le 35e puis le 39e président du Brésil.", "n": 1},
{"id": "DM-089", "c": "Présidents", "s": "", "q": "Qui a été la première femme élue présidente du Brésil en 2010 ?", "a": ["Cristina Kirchner", "Dilma Rousseff", "Michelle Bachelet", "Laura Chinchilla"], "r": 1, "x": "Dilma Rousseff a présidé le Brésil de 2011 à 2016.", "n": 2},
{"id": "DM-090", "c": "Présidents", "s": "", "q": "Quel ancien joueur de football international a été élu président du Liberia en 2017 ?", "a": ["Didier Drogba", "George Weah", "Samuel Eto'o", "Roger Milla"], "r": 1, "x": "Ballon d'Or 1995, George Weah a été président du Liberia de 2018 à 2024.", "n": 1},
{"id": "DM-091", "c": "Présidents", "s": "", "q": "Quel président français est à l'origine du passage au quinquennat (mandat de 5 ans) ?", "a": ["François Mitterrand", "Jacques Chirac", "Nicolas Sarkozy", "François Hollande"], "r": 1, "x": "Le quinquennat a été adopté par référendum en 2000 sous Jacques Chirac.", "n": 2},
{"id": "DM-092", "c": "Présidents", "s": "", "q": "Quel président américain a créé le 'New Deal' pour lutter contre la Grande Dépression ?", "a": ["Theodore Roosevelt", "Franklin D. Roosevelt", "Woodrow Wilson", "Calvin Coolidge"], "r": 1, "x": "Franklin D. Roosevelt a lancé le New Deal dès 1933 pour relancer l'économie américaine.", "n": 2},
{"id": "DM-093", "c": "Présidents", "s": "", "q": "Quel président américain figure sur le billet de 1 dollar ?", "a": ["Abraham Lincoln", "George Washington", "Thomas Jefferson", "Benjamin Franklin"], "r": 1, "x": "George Washington apparaît sur le billet de 1 dollar (et Lincoln sur celui de 5 dollars).", "n": 1},
{"id": "DM-094", "c": "Présidents", "s": "", "q": "Quel président américain était un ancien acteur de cinéma à Hollywood ?", "a": ["Jimmy Carter", "Ronald Reagan", "George H. W. Bush", "Gerald Ford"], "r": 1, "x": "Ronald Reagan a été acteur avant de devenir gouverneur de Californie puis 40e président.", "n": 1},
{"id": "DM-095", "c": "Présidents", "s": "", "q": "Qui a été le premier président de l'Algérie indépendante en 1963 ?", "a": ["Houari Boumédiène", "Ahmed Ben Bella", "Abdelaziz Bouteflika", "Chadli Bendjedid"], "r": 1, "x": "Ahmed Ben Bella a été président de l'Algérie de 1963 à 1965.", "n": 2},
{"id": "DM-096", "c": "Présidents", "s": "", "q": "Qui a été le premier président de la Tunisie indépendante ?", "a": ["Zine el-Abidine Ben Ali", "Habib Bourguiba", "Béji Caïd Essebsi", "Moncef Marzouki"], "r": 1, "x": "Habib Bourguiba a proclamé la République en 1957 et a présidé jusqu'en 1987.", "n": 1},
{"id": "DM-097", "c": "Présidents", "s": "", "q": "Quel président du Rwanda est en fonction depuis l'an 2000 ?", "a": ["Pasteur Bizimungu", "Paul Kagame", "Juvénal Habyarimana", "Grégoire Kayibanda"], "r": 1, "x": "Paul Kagame a succédé à Pasteur Bizimungu en 2000.", "n": 1},
{"id": "DM-098", "c": "Présidents", "s": "", "q": "Quel président sud-africain a partagé le prix Nobel de la paix 1993 avec Nelson Mandela ?", "a": ["Pieter Willem Botha", "Frederik de Klerk", "Thabo Mbeki", "Jacob Zuma"], "r": 1, "x": "Frederik de Klerk a été le dernier président de l'ère de l'apartheid et a négocié la transition.", "n": 2},
{"id": "DM-099", "c": "Présidents", "s": "", "q": "Quel président américain a rédigé la Déclaration d'indépendance en 1776 ?", "a": ["George Washington", "Thomas Jefferson", "James Madison", "John Adams"], "r": 1, "x": "Thomas Jefferson, principal rédacteur de la Déclaration, est devenu le 3e président en 1801.", "n": 2},
{"id": "DM-100", "c": "Présidents", "s": "", "q": "Quel est le nom de la résidence officielle du président de la République française ?", "a": ["L'Hôtel Matignon", "Le Palais de l'Élysée", "Le Palais Bourbon", "Le Palais du Luxembourg"], "r": 1, "x": "Le Palais de l'Élysée, à Paris, est le siège de la présidence française depuis 1848.", "n": 1},
{"id": "DM-101", "c": "Littérature", "s": "", "q": "Qui a écrit le roman 'Les Misérables' ?", "a": ["Émile Zola", "Victor Hugo", "Alexandre Dumas", "Gustave Flaubert"], "r": 1, "x": "Victor Hugo a publié 'Les Misérables' en 1862.", "n": 1},
{"id": "DM-102", "c": "Littérature", "s": "", "q": "Quel auteur sénégalais a écrit 'Une si longue lettre' ?", "a": ["Mariama Bâ", "Aminata Sow Fall", "Ousmane Sembène", "Birago Diop"], "r": 0, "x": "Mariama Bâ a publié ce roman épistolaire majeur en 1979.", "n": 1},
{"id": "DM-103", "c": "Littérature", "s": "", "q": "Qui est l'auteur de 'L'Aventure ambiguë' ?", "a": ["Cheikh Hamidou Kane", "Ahmadou Kourouma", "Camara Laye", "Mongo Beti"], "r": 0, "x": "Publié en 1961, ce roman raconte le parcours de Samba Diallo.", "n": 2},
{"id": "DM-104", "c": "Littérature", "s": "", "q": "Quel écrivain guinéen a écrit 'L'Enfant noir' ?", "a": ["Camara Laye", "Sembène Ousmane", "Bernard Dadié", "Ferdinand Oyono"], "r": 0, "x": "Camara Laye a publié ce roman autobiographique en 1953.", "n": 1},
{"id": "DM-105", "c": "Littérature", "s": "", "q": "Qui a écrit 'Les Soleils des indépendances' ?", "a": ["Ahmadou Kourouma", "Sony Labou Tansi", "Henri Lopes", "Alain Mabanckou"], "r": 0, "x": "L'Ivoirien Ahmadou Kourouma a publié ce roman en 1968.", "n": 2},
{"id": "DM-106", "c": "Littérature", "s": "", "q": "Quel dramaturge et poète martiniquais a écrit 'Cahier d'un retour au pays natal' ?", "a": ["Frantz Fanon", "Aimé Césaire", "Édouard Glissant", "Léon-Gontran Damas"], "r": 1, "x": "Aimé Césaire est l'un des fondateurs du mouvement de la Négritude.", "n": 1},
{"id": "DM-107", "c": "Littérature", "s": "", "q": "Qui a écrit le roman 'Le Petit Prince' ?", "a": ["Albert Camus", "Antoine de Saint-Exupéry", "Jean de La Fontaine", "Jules Verne"], "r": 1, "x": "Publié en 1943, 'Le Petit Prince' est l'un des livres les plus traduits au monde.", "n": 1},
{"id": "DM-108", "c": "Littérature", "s": "", "q": "Quel auteur français a écrit 'L'Étranger' ?", "a": ["Jean-Paul Sartre", "Albert Camus", "André Malraux", "François Mauriac"], "r": 1, "x": "Albert Camus a publié 'L'Étranger' en 1942.", "n": 1},
{"id": "DM-109", "c": "Littérature", "s": "", "q": "Qui a écrit 'Madame Bovary' ?", "a": ["Honoré de Balzac", "Gustave Flaubert", "Stendhal", "Guy de Maupassant"], "r": 1, "x": "Gustave Flaubert a publié ce chef-d'œuvre réaliste en 1857.", "n": 1},
{"id": "DM-110", "c": "Littérature", "s": "", "q": "Quel écrivain congolais a écrit 'Verre cassé' ?", "a": ["Sony Labou Tansi", "Alain Mabanckou", "Henri Lopes", "Emmanuel Dongala"], "r": 1, "x": "Alain Mabanckou (Congo-Brazzaville) a publié 'Verre cassé' en 2005.", "n": 2},
{"id": "DM-111", "c": "Littérature", "s": "", "q": "Qui est l'auteur de la pièce de théâtre 'Le Cid' ?", "a": ["Jean Racine", "Pierre Corneille", "Molière", "Beaumarchais"], "r": 1, "x": "Pierre Corneille a présenté 'Le Cid' en 1637.", "n": 2},
{"id": "DM-112", "c": "Littérature", "s": "", "q": "Quel dramaturge français a écrit 'Le Malade imaginaire' et 'L'Avare' ?", "a": ["Molière", "Racine", "Corneille", "Marivaux"], "r": 0, "x": "Molière est le maître incontesté de la comédie française du XVIIe siècle.", "n": 1},
{"id": "DM-113", "c": "Littérature", "s": "", "q": "Qui a écrit 'Germinal' ?", "a": ["Victor Hugo", "Émile Zola", "Honoré de Balzac", "Alphonse Daudet"], "r": 1, "x": "Émile Zola décrit la vie des mineurs dans ce roman naturaliste (1885).", "n": 1},
{"id": "DM-114", "c": "Littérature", "s": "", "q": "Quel écrivain anglais a créé 'Roméo et Juliette' et 'Hamlet' ?", "a": ["Charles Dickens", "William Shakespeare", "George Orwell", "Oscar Wilde"], "r": 1, "x": "William Shakespeare est le plus célèbre dramaturge de la littérature anglaise.", "n": 1},
{"id": "DM-115", "c": "Littérature", "s": "", "q": "Qui a écrit 'Le Rouge et le Noir' ?", "a": ["Stendhal", "Flaubert", "Balzac", "Maupassant"], "r": 0, "x": "Stendhal a publié ce roman d'apprentissage en 1830.", "n": 2},
{"id": "DM-116", "c": "Littérature", "s": "", "q": "Quel poète français est l'auteur du recueil 'Les Fleurs du mal' ?", "a": ["Paul Verlaine", "Charles Baudelaire", "Arthur Rimbaud", "Victor Hugo"], "r": 1, "x": "Charles Baudelaire a publié 'Les Fleurs du mal' en 1857.", "n": 1},
{"id": "DM-117", "c": "Littérature", "s": "", "q": "Qui a écrit 'Le Père Goriot' ?", "a": ["Honoré de Balzac", "Émile Zola", "Alexandre Dumas", "Victor Hugo"], "r": 0, "x": "Ce roman fait partie de 'La Comédie humaine' de Balzac.", "n": 2},
{"id": "DM-118", "c": "Littérature", "s": "", "q": "Quel auteur camerounais a écrit 'Le Vieux Nègre et la Médaille' ?", "a": ["Mongo Beti", "Ferdinand Oyono", "Calixthe Beyala", "Francis Bebey"], "r": 1, "x": "Ferdinand Oyono a publié ce roman satirique en 1956.", "n": 2},
{"id": "DM-119", "c": "Littérature", "s": "", "q": "Qui a écrit 'La Vie et demie' ?", "a": ["Sony Labou Tansi", "Alain Mabanckou", "Tchicaya U Tam'si", "Yambo Ouologuem"], "r": 0, "x": "Sony Labou Tansi a publié ce roman majeur en 1979.", "n": 2},
{"id": "DM-120", "c": "Littérature", "s": "", "q": "Quel écrivain nigérian a écrit 'Le monde s'effondre' ('Things Fall Apart') ?", "a": ["Wole Soyinka", "Chinua Achebe", "Chimamanda Ngozi Adichie", "Ben Okri"], "r": 1, "x": "Chinua Achebe a publié ce classique africain en 1958.", "n": 2},
{"id": "DM-121", "c": "Littérature", "s": "", "q": "Qui a écrit 'Vingt mille lieues sous les mers' ?", "a": ["Alexandre Dumas", "Jules Verne", "H. G. Wells", "Daniel Defoe"], "r": 1, "x": "Jules Verne est un pionnier de la science-fiction et du roman d'aventures.", "n": 1},
{"id": "DM-122", "c": "Littérature", "s": "", "q": "Quel poète français est célèbre pour ses 'Fables' mettant en scène des animaux ?", "a": ["Jean de La Fontaine", "Pierre de Ronsard", "Alphonse de Lamartine", "Guillaume Apollinaire"], "r": 0, "x": "La Fontaine a publié ses célèbres Fables au XVIIe siècle.", "n": 1},
{"id": "DM-123", "c": "Littérature", "s": "", "q": "Qui a écrit 'Le Comte de Monte-Cristo' et 'Les Trois Mousquetaires' ?", "a": ["Victor Hugo", "Alexandre Dumas", "Émile Zola", "Jules Verne"], "r": 1, "x": "Alexandre Dumas père est un maître du roman historique.", "n": 1},
{"id": "DM-124", "c": "Littérature", "s": "", "q": "Quel écrivain espagnol a créé 'Don Quichotte' ?", "a": ["Miguel de Cervantes", "Federico García Lorca", "Lope de Vega", "Gabriel García Márquez"], "r": 0, "x": "Cervantes a publié le premier tome en 1605.", "n": 2},
{"id": "DM-125", "c": "Littérature", "s": "", "q": "Qui a écrit le roman '1984' ?", "a": ["Aldous Huxley", "George Orwell", "Ray Bradbury", "Isaac Asimov"], "r": 1, "x": "George Orwell y décrit une société totalitaire dirigée par Big Brother.", "n": 1},
{"id": "DM-126", "c": "Littérature", "s": "", "q": "Quel auteur sénégalais a écrit 'Les Bouts de bois de Dieu' ?", "a": ["Ousmane Sembène", "Cheikh Hamidou Kane", "Léopold Sédar Senghor", "Boubacar Boris Diop"], "r": 0, "x": "Ce roman retrace la grève des cheminots du Dakar-Niger en 1947-1948.", "n": 2},
{"id": "DM-127", "c": "Littérature", "s": "", "q": "Qui est l'auteur de 'Phèdre' et 'Andromaque' ?", "a": ["Pierre Corneille", "Jean Racine", "Molière", "Voltaire"], "r": 1, "x": "Jean Racine est le grand tragédien classique français.", "n": 2},
{"id": "DM-128", "c": "Littérature", "s": "", "q": "Quel écrivain des Lumières a écrit le conte philosophique 'Candide' ?", "a": ["Jean-Jacques Rousseau", "Voltaire", "Montesquieu", "Diderot"], "r": 1, "x": "Voltaire a publié 'Candide ou l'Optimisme' en 1759.", "n": 1},
{"id": "DM-129", "c": "Littérature", "s": "", "q": "Qui a écrit 'Bel-Ami' ?", "a": ["Guy de Maupassant", "Gustave Flaubert", "Émile Zola", "Honoré de Balzac"], "r": 0, "x": "Guy de Maupassant a publié 'Bel-Ami' en 1885.", "n": 2},
{"id": "DM-130", "c": "Littérature", "s": "", "q": "Quel auteur grec antique est l'auteur traditionnel de 'L'Iliade' et 'L'Odyssée' ?", "a": ["Sophocle", "Homère", "Euripide", "Eschyle"], "r": 1, "x": "Ces deux épopées fondatrices sont attribuées à Homère.", "n": 1},
{"id": "DM-131", "c": "Littérature", "s": "", "q": "Qui a écrit 'Le Pleurer-Rire' ?", "a": ["Henri Lopes", "Sony Labou Tansi", "Ahmadou Kourouma", "V. Y. Mudimbe"], "r": 0, "x": "Le Congolais Henri Lopes a publié 'Le Pleurer-Rire' en 1982.", "n": 2},
{"id": "DM-132", "c": "Littérature", "s": "", "q": "Quel poète et homme d'État sénégalais a écrit le recueil 'Chants d'ombre' ?", "a": ["Birago Diop", "Léopold Sédar Senghor", "David Diop", "Tchicaya U Tam'si"], "r": 1, "x": "Senghor a publié 'Chants d'ombre' en 1945.", "n": 2},
{"id": "DM-133", "c": "Littérature", "s": "", "q": "Qui a écrit 'Le Vieil Homme et la Mer' ?", "a": ["F. Scott Fitzgerald", "Ernest Hemingway", "John Steinbeck", "William Faulkner"], "r": 1, "x": "Ce roman court a valu à Hemingway le prix Pulitzer puis le Nobel.", "n": 1},
{"id": "DM-134", "c": "Littérature", "s": "", "q": "Quel écrivain russe a écrit 'Crime et Châtiment' ?", "a": ["Léon Tolstoï", "Fiodor Dostoïevski", "Anton Tchekhov", "Alexandre Pouchkine"], "r": 1, "x": "Fiodor Dostoïevski a publié ce roman psychologique en 1866.", "n": 2},
{"id": "DM-135", "c": "Littérature", "s": "", "q": "Qui a écrit 'Guerre et Paix' et 'Anna Karénine' ?", "a": ["Fiodor Dostoïevski", "Léon Tolstoï", "Ivan Tourgueniev", "Nicolas Gogol"], "r": 1, "x": "Léon Tolstoï est l'un des géants de la littérature russe.", "n": 2},
{"id": "DM-136", "c": "Littérature", "s": "", "q": "Quel écrivain colombien a écrit 'Cent ans de solitude' ?", "a": ["Mario Vargas Llosa", "Gabriel García Márquez", "Jorge Luis Borges", "Pablo Neruda"], "r": 1, "x": "Chef-d'œuvre du réalisme magique, publié en 1967.", "n": 2},
{"id": "DM-137", "c": "Littérature", "s": "", "q": "Qui a écrit 'Le Mariage de Figaro' ?", "a": ["Molière", "Beaumarchais", "Marivaux", "Alfred de Musset"], "r": 1, "x": "Pierre-Augustin Caron de Beaumarchais a écrit cette comédie en 1784.", "n": 2},
{"id": "DM-138", "c": "Littérature", "s": "", "q": "Quel courant littéraire du XIXe siècle privilégie le sentiment, la nature et l'émotion personnelle ?", "a": ["Le Réalisme", "Le Romantisme", "Le Naturalisme", "Le Classicisme"], "r": 1, "x": "Victor Hugo, Lamartine et Musset sont de grandes figures du romantisme.", "n": 1},
{"id": "DM-139", "c": "Littérature", "s": "", "q": "Qui a écrit 'Notre-Dame de Paris' ?", "a": ["Alexandre Dumas", "Victor Hugo", "Honoré de Balzac", "Gustave Flaubert"], "r": 1, "x": "Publié en 1831, le roman met en scène Quasimodo et Esmeralda.", "n": 1},
{"id": "DM-140", "c": "Littérature", "s": "", "q": "Quel auteur anglais a écrit 'Oliver Twist' ?", "a": ["Charles Dickens", "Arthur Conan Doyle", "Jane Austen", "Mark Twain"], "r": 0, "x": "Charles Dickens y dénonce la pauvreté et le travail des enfants.", "n": 1},
{"id": "DM-141", "c": "Littérature", "s": "", "q": "Qui a créé le célèbre détective Sherlock Holmes ?", "a": ["Agatha Christie", "Arthur Conan Doyle", "Edgar Allan Poe", "Georges Simenon"], "r": 1, "x": "Sir Arthur Conan Doyle a créé Sherlock Holmes en 1887.", "n": 1},
{"id": "DM-142", "c": "Littérature", "s": "", "q": "Quel auteur français a écrit 'Le Tour du monde en quatre-vingts jours' ?", "a": ["Jules Verne", "Victor Hugo", "Marcel Proust", "Alphonse Daudet"], "r": 0, "x": "Le roman suit le pari de Phileas Fogg et de son valet Passepartout.", "n": 1},
{"id": "DM-143", "c": "Littérature", "s": "", "q": "Quel écrivain nigérian a reçu le prix Nobel de littérature en 1986 ?", "a": ["Chinua Achebe", "Wole Soyinka", "Ngũgĩ wa Thiong'o", "Amos Tutuola"], "r": 1, "x": "Wole Soyinka fut le premier auteur africain à recevoir le prix Nobel de littérature.", "n": 2},
{"id": "DM-144", "c": "Littérature", "s": "", "q": "Qui a écrit 'Une saison en enfer' ?", "a": ["Charles Baudelaire", "Arthur Rimbaud", "Paul Verlaine", "Stéphane Mallarmé"], "r": 1, "x": "Arthur Rimbaud a écrit ce texte en prose en 1873.", "n": 2},
{"id": "DM-145", "c": "Littérature", "s": "", "q": "Quel roman de Marcel Proust commence par la célèbre phrase 'Longtemps, je me suis couché de bonne heure' ?", "a": ["Du côté de chez Swann", "Le Grand Meaulnes", "L'Étranger", "La Peste"], "r": 0, "x": "C'est le premier tome de 'À la recherche du temps perdu'.", "n": 2},
{"id": "DM-146", "c": "Littérature", "s": "", "q": "Qui a écrit 'La Peste' ?", "a": ["Jean-Paul Sartre", "Albert Camus", "André Gide", "Louis-Ferdinand Céline"], "r": 1, "x": "Publié en 1947, le roman se déroule à Oran en Algérie.", "n": 1},
{"id": "DM-147", "c": "Littérature", "s": "", "q": "Quel écrivain français a écrit 'Lettres persanes' ?", "a": ["Voltaire", "Montesquieu", "Rousseau", "Diderot"], "r": 1, "x": "Montesquieu critique la société française du XVIIIe siècle via le regard de deux voyageurs persans.", "n": 2},
{"id": "DM-148", "c": "Littérature", "s": "", "q": "Qui a écrit le conte 'Cendrillon' et 'Le Petit Chaperon rouge' (version française classique) ?", "a": ["Jean de La Fontaine", "Charles Perrault", "Voltaire", "Mme de La Fayette"], "r": 1, "x": "Charles Perrault a publié ses 'Contes de ma mère l'Oye' en 1697.", "n": 1},
{"id": "DM-149", "c": "Littérature", "s": "", "q": "Quel auteur ivoirien a écrit 'Allah n'est pas obligé' ?", "a": ["Ahmadou Kourouma", "Bernard Dadié", "Véronique Tadjo", "Kossi Efoui"], "r": 0, "x": "Ce roman a remporté le prix Renaudot en 2000.", "n": 2},
{"id": "DM-150", "c": "Littérature", "s": "", "q": "Quelle est la première femme noire à avoir reçu le prix Nobel de littérature (1993) ?", "a": ["Maya Angelou", "Toni Morrison", "Alice Walker", "Chimamanda Ngozi Adichie"], "r": 1, "x": "L'Américaine Toni Morrison a reçu le Nobel en 1993.", "n": 2},
{"id": "DM-151", "c": "Physique", "s": "", "q": "Quelle est l'unité SI de la force ?", "a": ["Le joule (J)", "Le newton (N)", "Le watt (W)", "Le pascal (Pa)"], "r": 1, "x": "Le newton (N) mesure la force, nommé en hommage à Isaac Newton.", "n": 1},
{"id": "DM-152", "c": "Physique", "s": "", "q": "Quelle est l'unité SI de l'énergie et du travail ?", "a": ["Le watt (W)", "Le joule (J)", "Le newton (N)", "Le volt (V)"], "r": 1, "x": "1 joule correspond au travail d'une force de 1 N sur une distance de 1 m.", "n": 1},
{"id": "DM-153", "c": "Physique", "s": "", "q": "Quelle est l'unité SI de la puissance ?", "a": ["Le joule (J)", "Le watt (W)", "L'ampère (A)", "Le coulomb (C)"], "r": 1, "x": "1 watt équivaut à 1 joule par seconde.", "n": 1},
{"id": "DM-154", "c": "Physique", "s": "", "q": "Quelle est la valeur approchée de la vitesse de la lumière dans le vide ?", "a": ["300 000 m/s", "300 000 km/s", "30 000 km/s", "3 000 km/s"], "r": 1, "x": "La vitesse de la lumière dans le vide est d'environ 3 × 10^8 m/s (300 000 km/s).", "n": 1},
{"id": "DM-155", "c": "Physique", "s": "", "q": "Quelle formule exprime la loi d'Ohm ?", "a": ["U = R / I", "U = R × I", "P = U / I", "F = m × a"], "r": 1, "x": "La tension U (en volts) est égale à la résistance R (en ohms) multipliée par l'intensité I (en ampères).", "n": 1},
{"id": "DM-156", "c": "Physique", "s": "", "q": "Quelle est l'unité SI de la résistance électrique ?", "a": ["Le volt (V)", "L'ohm (Ω)", "L'ampère (A)", "Le farad (F)"], "r": 1, "x": "La résistance électrique se mesure en ohms (Ω).", "n": 1},
{"id": "DM-157", "c": "Physique", "s": "", "q": "Quelle est l'unité SI de l'intensité du courant électrique ?", "a": ["L'ampère (A)", "Le volt (V)", "Le watt (W)", "Le tesla (T)"], "r": 0, "x": "L'ampère (A) est l'unité de base SI de l'intensité électrique.", "n": 1},
{"id": "DM-158", "c": "Physique", "s": "", "q": "Quelle est la deuxième loi de Newton ?", "a": ["F = m × v", "F = m × a", "E = m × c²", "P = m / g"], "r": 1, "x": "La somme des forces appliquées à un corps est égale au produit de sa masse par son accélération.", "n": 1},
{"id": "DM-159", "c": "Physique", "s": "", "q": "Quelle est la valeur moyenne de l'accélération de la pesanteur à la surface de la Terre ?", "a": ["6,67 m/s²", "9,81 m/s²", "12,5 m/s²", "1,62 m/s²"], "r": 1, "x": "On prend couramment g ≈ 9,81 m/s² (ou 10 m/s² en approximation).", "n": 1},
{"id": "DM-160", "c": "Physique", "s": "", "q": "Quelle est l'unité SI de la pression ?", "a": ["Le bar", "Le pascal (Pa)", "Le joule (J)", "Le newton (N)"], "r": 1, "x": "1 pascal (Pa) correspond à une force de 1 newton exercée sur une surface de 1 m².", "n": 1},
{"id": "DM-161", "c": "Physique", "s": "", "q": "Quelle formule célèbre relie la masse et l'énergie selon Albert Einstein ?", "a": ["E = m × v²", "E = m × c²", "F = G × m1 × m2 / r²", "P = U × I"], "r": 1, "x": "Cette équation de la relativité restreinte exprime l'équivalence masse-énergie.", "n": 1},
{"id": "DM-162", "c": "Physique", "s": "", "q": "Quelle est l'unité SI de la fréquence ?", "a": ["Le hertz (Hz)", "Le décibel (dB)", "Le mètre (m)", "La seconde (s)"], "r": 0, "x": "1 hertz (Hz) correspond à 1 cycle (ou oscillation) par seconde.", "n": 1},
{"id": "DM-163", "c": "Physique", "s": "", "q": "Quel instrument mesure la tension électrique aux bornes d'un dipôle ?", "a": ["L'ampèremètre", "Le voltmètre", "L'ohmmètre", "Le baromètre"], "r": 1, "x": "Le voltmètre se branche toujours en dérivation (parallèle).", "n": 1},
{"id": "DM-164", "c": "Physique", "s": "", "q": "Comment se branche un ampèremètre dans un circuit électrique ?", "a": ["En série", "En dérivation", "Hors du circuit", "Sur la terre"], "r": 0, "x": "L'ampèremètre doit être traversé par le courant qu'il mesure, donc en série.", "n": 1},
{"id": "DM-165", "c": "Physique", "s": "", "q": "Quelle est la formule de la vitesse moyenne v d'un mobile parcourant une distance d pendant un temps t ?", "a": ["v = d × t", "v = d / t", "v = t / d", "v = d + t"], "r": 1, "x": "La vitesse est le quotient de la distance parcourue par la durée du parcours.", "n": 1},
{"id": "DM-166", "c": "Physique", "s": "", "q": "Quelle est l'unité SI de la masse ?", "a": ["Le gramme (g)", "Le kilogramme (kg)", "La tonne (t)", "Le newton (N)"], "r": 1, "x": "Le kilogramme (kg) est l'unité de base SI de la masse.", "n": 1},
{"id": "DM-167", "c": "Physique", "s": "", "q": "Quelle est l'unité SI de la température thermodynamique ?", "a": ["Le degré Celsius (°C)", "Le kelvin (K)", "Le degré Fahrenheit (°F)", "Le joule (J)"], "r": 1, "x": "Le kelvin (K) est l'unité SI ; T(K) = t(°C) + 273,15.", "n": 2},
{"id": "DM-168", "c": "Physique", "s": "", "q": "À quelle température l'eau pure bout-elle sous une pression atmosphérique normale ?", "a": ["0 °C", "50 °C", "100 °C", "212 °C"], "r": 2, "x": "Sous 1 atmosphère (1013,25 hPa), l'eau bout à 100 °C (373,15 K).", "n": 1},
{"id": "DM-169", "c": "Physique", "s": "", "q": "Quelle est la formule de l'énergie cinétique d'un corps de masse m et de vitesse v ?", "a": ["Ec = m × v", "Ec = 1/2 × m × v²", "Ec = m × g × h", "Ec = F × d"], "r": 1, "x": "L'énergie cinétique augmente proportionnellement au carré de la vitesse.", "n": 2},
{"id": "DM-170", "c": "Physique", "s": "", "q": "Quelle est la formule de l'énergie potentielle de pesanteur ?", "a": ["Ep = 1/2 × m × v²", "Ep = m × g × h", "Ep = P × t", "Ep = U × I"], "r": 1, "x": "Elle dépend de la masse m, de l'intensité de pesanteur g et de l'altitude h.", "n": 2},
{"id": "DM-171", "c": "Physique", "s": "", "q": "Quel phénomène optique provoque le changement de direction de la lumière en passant de l'air à l'eau ?", "a": ["La réflexion", "La réfraction", "La diffraction", "L'absorption"], "r": 1, "x": "La réfraction obéit aux lois de Snell-Descartes.", "n": 2},
{"id": "DM-172", "c": "Physique", "s": "", "q": "Quelles sont les trois couleurs primaires de la lumière (synthèse additive) ?", "a": ["Rouge, Jaune, Bleu", "Rouge, Vert, Bleu", "Cyan, Magenta, Jaune", "Noir, Blanc, Gris"], "r": 1, "x": "Le mélange de rouge, vert et bleu donne de la lumière blanche.", "n": 2},
{"id": "DM-173", "c": "Physique", "s": "", "q": "Quelle est la vitesse approximative du son dans l'air à 20 °C ?", "a": ["100 m/s", "340 m/s", "1 500 m/s", "300 000 km/s"], "r": 1, "x": "Le son se propage à environ 340 m/s (1 224 km/h) dans l'air ambiant.", "n": 2},
{"id": "DM-174", "c": "Physique", "s": "", "q": "Le son peut-il se propager dans le vide ?", "a": ["Oui, très vite", "Non, il a besoin d'un milieu matériel", "Oui, mais lentement", "Uniquement dans l'espace"], "r": 1, "x": "Le son est une onde mécanique qui nécessite un milieu (gaz, liquide ou solide).", "n": 1},
{"id": "DM-175", "c": "Physique", "s": "", "q": "Quelle particule subatomique porte une charge électrique négative ?", "a": ["Le proton", "Le neutron", "L'électron", "Le noyau"], "r": 2, "x": "L'électron est chargé négativement (-e), le proton positivement (+e) et le neutron est neutre.", "n": 1},
{"id": "DM-176", "c": "Physique", "s": "", "q": "Quelle est l'unité SI de la charge électrique ?", "a": ["L'ampère (A)", "Le coulomb (C)", "Le volt (V)", "Le farad (F)"], "r": 1, "x": "1 coulomb équivaut à 1 ampère × 1 seconde.", "n": 2},
{"id": "DM-177", "c": "Physique", "s": "", "q": "Quelle est la formule de la puissance électrique en courant continu ?", "a": ["P = U / I", "P = U × I", "P = R / I", "P = U + I"], "r": 1, "x": "La puissance (en watts) est le produit de la tension (en volts) par l'intensité (en ampères).", "n": 1},
{"id": "DM-178", "c": "Physique", "s": "", "q": "Comment s'appelle le passage d'un corps de l'état solide directement à l'état gazeux ?", "a": ["La fusion", "La sublimation", "La vaporisation", "La liquéfaction"], "r": 1, "x": "Exemple : la glace carbonique passe directement de l'état solide à l'état gazeux.", "n": 2},
{"id": "DM-179", "c": "Physique", "s": "", "q": "Quel scientifique a énoncé le principe de la poussée exercée par un fluide sur un corps immergé ?", "a": ["Galilée", "Archimède", "Blaise Pascal", "Isaac Newton"], "r": 1, "x": "La poussée d'Archimède est égale au poids du volume de fluide déplacé.", "n": 1},
{"id": "DM-180", "c": "Physique", "s": "", "q": "Quelle est l'unité SI de la capacité d'un condensateur ?", "a": ["Le henry (H)", "Le farad (F)", "L'ohm (Ω)", "Le weber (Wb)"], "r": 1, "x": "Le farad (F) est nommé d'après Michael Faraday.", "n": 2},
{"id": "DM-181", "c": "Physique", "s": "", "q": "Quelle est l'unité SI du champ magnétique ?", "a": ["Le tesla (T)", "Le volt (V)", "Le joule (J)", "Le lux (lx)"], "r": 0, "x": "Le tesla (T) mesure l'intensité du champ magnétique.", "n": 2},
{"id": "DM-182", "c": "Physique", "s": "", "q": "Que vaut la résistance équivalente de deux résistances R1 et R2 branchées en série ?", "a": ["Req = R1 × R2", "Req = R1 + R2", "1/Req = 1/R1 + 1/R2", "Req = R1 - R2"], "r": 1, "x": "En série, les résistances s'additionnent simplement.", "n": 1},
{"id": "DM-183", "c": "Physique", "s": "", "q": "Quel appareil mesure la pression atmosphérique ?", "a": ["Le thermomètre", "Le baromètre", "L'hygromètre", "L'anémomètre"], "r": 1, "x": "Le baromètre mesure la pression de l'air.", "n": 1},
{"id": "DM-184", "c": "Physique", "s": "", "q": "Quel type de lentille est plus épais au centre qu'au bord ?", "a": ["Une lentille divergente", "Une lentille convergente", "Un miroir plan", "Un prisme"], "r": 1, "x": "Les lentilles convergentes (comme une loupe) font converger les rayons lumineux.", "n": 2},
{"id": "DM-185", "c": "Physique", "s": "", "q": "Quelle est la période T d'un phénomène périodique de fréquence f = 50 Hz ?", "a": ["0,02 s", "0,2 s", "2 s", "50 s"], "r": 0, "x": "T = 1 / f = 1 / 50 = 0,02 seconde.", "n": 2},
{"id": "DM-186", "c": "Physique", "s": "", "q": "Dans un mouvement rectiligne uniforme (MRU), comment évolue la vitesse ?", "a": ["Elle augmente constamment", "Elle reste constante", "Elle diminue", "Elle est nulle"], "r": 1, "x": "Dans un MRU, la trajectoire est une droite et le vecteur vitesse est constant.", "n": 1},
{"id": "DM-187", "c": "Physique", "s": "", "q": "Quelle est la formule de la masse volumique ρ d'un corps de masse m et de volume V ?", "a": ["ρ = m × V", "ρ = m / V", "ρ = V / m", "ρ = m + V"], "r": 1, "x": "La masse volumique s'exprime en kg/m³ dans le Système international.", "n": 1},
{"id": "DM-188", "c": "Physique", "s": "", "q": "Quelle est la masse volumique de l'eau pure liquide ?", "a": ["100 kg/m³", "1 000 kg/m³", "10 000 kg/m³", "1 kg/m³"], "r": 1, "x": "1 litre (1 dm³) d'eau pure a une masse d'environ 1 kg, soit 1 000 kg/m³.", "n": 1},
{"id": "DM-189", "c": "Physique", "s": "", "q": "Quel physicien a découvert la radioactivité naturelle (avec Pierre et Marie Curie) ?", "a": ["Henri Becquerel", "Ernest Rutherford", "Niels Bohr", "Max Planck"], "r": 0, "x": "Henri Becquerel a découvert la radioactivité de l'uranium en 1896.", "n": 2},
{"id": "DM-190", "c": "Physique", "s": "", "q": "Quel métal est le meilleur conducteur électrique parmi les suivants ?", "a": ["Le fer", "L'argent", "Le plomb", "Le zinc"], "r": 1, "x": "L'argent possède la meilleure conductivité électrique, suivi de près par le cuivre.", "n": 2},
{"id": "DM-191", "c": "Physique", "s": "", "q": "Quelle loi indique que l'angle d'incidence est égal à l'angle de réflexion ?", "a": ["La loi de gravitation", "La loi de réflexion", "La loi d'Ohm", "La loi de Boyle-Mariotte"], "r": 1, "x": "Sur un miroir, le rayon réfléchi fait le même angle avec la normale que le rayon incident.", "n": 1},
{"id": "DM-192", "c": "Physique", "s": "", "q": "Quelle est l'unité SI du niveau d'intensité sonore utilisée couramment (bien qu'échelle logarithmique sans dimension) ?", "a": ["Le hertz", "Le décibel (dB)", "Le lumen", "Le watt"], "r": 1, "x": "Le décibel (dB) permet d'exprimer le niveau sonore.", "n": 1},
{"id": "DM-193", "c": "Physique", "s": "", "q": "Quel effet explique qu'une sirène d'ambulance semble plus aiguë en s'approchant et plus grave en s'éloignant ?", "a": ["L'effet Joule", "L'effet Doppler", "L'effet photoélectrique", "L'effet de serre"], "r": 1, "x": "L'effet Doppler modifie la fréquence perçue d'une onde lorsque la source et l'observateur sont en mouvement relatif.", "n": 2},
{"id": "DM-194", "c": "Physique", "s": "", "q": "Quel phénomène transforme l'énergie électrique en énergie thermique dans une résistance ?", "a": ["L'effet Doppler", "L'effet Joule", "L'induction", "La réfraction"], "r": 1, "x": "La puissance dissipée par effet Joule vaut P = R × I².", "n": 2},
{"id": "DM-195", "c": "Physique", "s": "", "q": "Quel est le zéro absolu en degrés Celsius ?", "a": ["-100 °C", "-273,15 °C", "0 °C", "-40 °C"], "r": 1, "x": "0 kelvin correspond à -273,15 °C, la température théorique la plus basse.", "n": 2},
{"id": "DM-196", "c": "Physique", "s": "", "q": "Quelle grandeur physique reste conservée dans un système isolé selon le premier principe de la thermodynamique ?", "a": ["La pression", "L'énergie totale", "La vitesse", "Le volume"], "r": 1, "x": "L'énergie ne peut être ni créée ni détruite, seulement transformée.", "n": 2},
{"id": "DM-197", "c": "Physique", "s": "", "q": "Quel type de rayonnement électromagnétique a la plus courte longueur d'onde ?", "a": ["Les ondes radio", "Les rayons gamma", "L'infrarouge", "La lumière visible"], "r": 1, "x": "Les rayons gamma sont les plus énergétiques et ont la plus courte longueur d'onde.", "n": 2},
{"id": "DM-198", "c": "Physique", "s": "", "q": "Quel instrument transforme l'énergie mécanique en énergie électrique ?", "a": ["Le moteur électrique", "L'alternateur (générateur)", "La résistance", "Le condensateur"], "r": 1, "x": "L'alternateur convertit un mouvement de rotation en courant électrique.", "n": 1},
{"id": "DM-199", "c": "Physique", "s": "", "q": "Quelle relation lie le poids P, la masse m et l'intensité de pesanteur g ?", "a": ["P = m / g", "P = m × g", "P = g / m", "P = m + g"], "r": 1, "x": "Le poids s'exprime en newtons (N) et varie selon l'astre, contrairement à la masse.", "n": 1},
{"id": "DM-200", "c": "Physique", "s": "", "q": "Quel physicien a formulé la loi universelle de la gravitation ?", "a": ["Albert Einstein", "Isaac Newton", "Michael Faraday", "James Clerk Maxwell"], "r": 1, "x": "Isaac Newton a publié sa loi de la gravitation universelle en 1687.", "n": 1},
{"id": "DM-201", "c": "Histoire", "s": "", "q": "En quelle année a eu lieu la chute du mur de Berlin ?", "a": ["1985", "1989", "1991", "1993"], "r": 1, "x": "Le mur de Berlin est tombé dans la nuit du 9 au 10 novembre 1989.", "n": 1},
{"id": "DM-202", "c": "Histoire", "s": "", "q": "Quel empire africain médiéval a atteint son apogée sous Mansa Moussa au XIVe siècle ?", "a": ["L'Empire du Ghana", "L'Empire du Mali", "L'Empire songhaï", "Le Royaume d'Aksoum"], "r": 1, "x": "Mansa Moussa est célèbre pour son pèlerinage à La Mecque en 1324 et le rayonnement de Tombouctou.", "n": 2},
{"id": "DM-203", "c": "Histoire", "s": "", "q": "En quelle année a débuté la Révolution française ?", "a": ["1776", "1789", "1799", "1815"], "r": 1, "x": "La prise de la Bastille a eu lieu le 14 juillet 1789.", "n": 1},
{"id": "DM-204", "c": "Histoire", "s": "", "q": "Quelle civilisation précolombienne a bâti le Machu Picchu dans les Andes ?", "a": ["Les Aztèques", "Les Mayas", "Les Incas", "Les Olmèques"], "r": 2, "x": "Le Machu Picchu a été édifié au XVe siècle par l'Empire inca au Pérou.", "n": 1},
{"id": "DM-205", "c": "Histoire", "s": "", "q": "En quelle année l'homme a-t-il marché sur la Lune pour la première fois ?", "a": ["1965", "1969", "1972", "1975"], "r": 1, "x": "Neil Armstrong et Buzz Aldrin ont aluni avec Apollo 11 le 20 juillet 1969.", "n": 1},
{"id": "DM-206", "c": "Histoire", "s": "", "q": "Quel traité a mis fin à la Première Guerre mondiale en 1919 ?", "a": ["Le traité de Westphalie", "Le traité de Versailles", "Le traité de Rome", "Le traité de Vienne"], "r": 1, "x": "Le traité de Versailles a été signé le 28 juin 1919.", "n": 2},
{"id": "DM-207", "c": "Histoire", "s": "", "q": "Quel navigateur a mené la première expédition ayant réussi le tour du monde (achevé en 1522) ?", "a": ["Vasco de Gama", "Fernand de Magellan", "Christophe Colomb", "Jacques Cartier"], "r": 1, "x": "Magellan a lancé l'expédition en 1519 ; Juan Sebastián Elcano l'a achevée.", "n": 2},
{"id": "DM-208", "c": "Histoire", "s": "", "q": "En quelle année l'apartheid a-t-il officiellement pris fin en Afrique du Sud avec l'élection de Nelson Mandela ?", "a": ["1990", "1994", "1996", "1999"], "r": 1, "x": "Les premières élections multiriales se sont tenues en avril 1994.", "n": 1},
{"id": "DM-209", "c": "Histoire", "s": "", "q": "Quelle ancienne cité égyptienne était réputée pour sa grande bibliothèque ?", "a": ["Thèbes", "Alexandrie", "Memphis", "Louxor"], "r": 1, "x": "La Bibliothèque d'Alexandrie était un centre majeur du savoir antique.", "n": 1},
{"id": "DM-210", "c": "Histoire", "s": "", "q": "Quel empire a construit la Grande Muraille en Chine ?", "a": ["Plusieurs dynasties successives (dont Qin et Ming)", "L'Empire mongol", "L'Empire ottoman", "La dynastie Yamato"], "r": 0, "x": "La Grande Muraille a été bâtie et renforcée sur plusieurs siècles, notamment sous les Ming.", "n": 2},
{"id": "DM-211", "c": "Histoire", "s": "", "q": "En quelle année l'Union soviétique s'est-elle officiellement dissoute ?", "a": ["1989", "1991", "1993", "1995"], "r": 1, "x": "L'URSS a été dissoute en décembre 1991.", "n": 2},
{"id": "DM-212", "c": "Histoire", "s": "", "q": "Quelle reine d'Égypte antique a entretenu des alliances politiques avec Jules César puis Marc Antoine ?", "a": ["Néfertiti", "Cléopâtre VII", "Hatchepsout", "Ânkhsenamon"], "r": 1, "x": "Cléopâtre VII fut la dernière souveraine active de l'Égypte ptolémaïque.", "n": 1},
{"id": "DM-213", "c": "Histoire", "s": "", "q": "En quelle année la Côte d'Ivoire a-t-elle accédé à l'indépendance ?", "a": ["1958", "1960", "1962", "1964"], "r": 1, "x": "La Côte d'Ivoire est devenue indépendante le 7 août 1960.", "n": 1},
{"id": "DM-214", "c": "Histoire", "s": "", "q": "Quel événement a déclenché la Première Guerre mondiale en 1914 ?", "a": ["L'invasion de la Pologne", "L'assassinat de l'archiduc François-Ferdinand à Sarajevo", "La révolution russe", "La crise de Cuba"], "r": 1, "x": "L'attentat de Sarajevo a eu lieu le 28 juin 1914.", "n": 2},
{"id": "DM-215", "c": "Histoire", "s": "", "q": "Quel royaume d'Afrique australe est célèbre pour ses ruines en pierre sèche classées à l'UNESCO ?", "a": ["Le Grand Zimbabwe", "Le Royaume du Kongo", "Le Royaume du Bénin", "L'Empire du Bornou"], "r": 0, "x": "Le Grand Zimbabwe témoigne d'une civilisation prospère entre le XIe et le XVe siècle.", "n": 2},
{"id": "DM-216", "c": "Histoire", "s": "", "q": "En quelle année a été signée la Déclaration universelle des droits de l'homme par l'ONU ?", "a": ["1945", "1948", "1951", "1960"], "r": 1, "x": "Elle a été adoptée à Paris le 10 décembre 1948.", "n": 1},
{"id": "DM-217", "c": "Histoire", "s": "", "q": "Quel général carthaginois a traversé les Alpes avec des éléphants pour affronter Rome ?", "a": ["Scipion", "Hannibal Barca", "Hamilcar", "Jugurtha"], "r": 1, "x": "Hannibal a mené cette traversée pendant la deuxième guerre punique.", "n": 1},
{"id": "DM-218", "c": "Histoire", "s": "", "q": "En quelle année l'euro fiduciaire (billets et pièces) a-t-il été mis en circulation ?", "a": ["1999", "2002", "2004", "2007"], "r": 1, "x": "L'euro scriptural existait depuis 1999, et les pièces/billets sont arrivés le 1er janvier 2002.", "n": 2},
{"id": "DM-219", "c": "Histoire", "s": "", "q": "Quel empire a dominé une grande partie de l'Europe du Sud-Est, du Moyen-Orient et de l'Afrique du Nord jusqu'au XXe siècle ?", "a": ["L'Empire austro-hongrois", "L'Empire ottoman", "L'Empire perse", "L'Empire byzantin"], "r": 1, "x": "L'Empire ottoman a pris fin après la Première Guerre mondiale.", "n": 2},
{"id": "DM-220", "c": "Histoire", "s": "", "q": "Quelle guerre a opposé les États du Nord et les États du Sud aux États-Unis (1861-1865) ?", "a": ["La guerre d'Indépendance", "La guerre de Sécession", "La guerre hispano-américaine", "La guerre de 1812"], "r": 1, "x": "La guerre de Sécession a abouti à la victoire de l'Union et à l'abolition de l'esclavage.", "n": 1},
{"id": "DM-222", "c": "Géographie", "s": "", "q": "Quel est le plus grand désert chaud du monde ?", "a": ["Le Kalahari", "Le Sahara", "Le Namib", "L'Atacama"], "r": 1, "x": "Le Sahara couvre environ 9 millions de km² en Afrique du Nord.", "n": 1},
{"id": "DM-223", "c": "Géographie", "s": "", "q": "Quelle est la capitale de l'Australie ?", "a": ["Sydney", "Melbourne", "Canberra", "Perth"], "r": 2, "x": "Canberra est la capitale fédérale de l'Australie.", "n": 2},
{"id": "DM-224", "c": "Géographie", "s": "", "q": "Quel détroit sépare l'Europe (Espagne) de l'Afrique (Maroc) ?", "a": ["Le Bosphore", "Le détroit de Gibraltar", "Le détroit d'Ormuz", "Le détroit de Béring"], "r": 1, "x": "Le détroit de Gibraltar relie l'océan Atlantique à la mer Méditerranée.", "n": 1},
{"id": "DM-225", "c": "Géographie", "s": "", "q": "Quel pays africain est entouré par l'Afrique du Sud (enclavé) ?", "a": ["Eswatini", "Lesotho", "Botswana", "Namibie"], "r": 1, "x": "Le Lesotho est entièrement entouré par le territoire sud-africain.", "n": 2},
{"id": "DM-226", "c": "Géographie", "s": "", "q": "Quel est le plus haut sommet du monde ?", "a": ["Le K2", "L'Everest", "Le Kangchenjunga", "Le Lhotse"], "r": 1, "x": "L'Everest culmine à 8 848 mètres dans l'Himalaya.", "n": 1},
{"id": "DM-227", "c": "Géographie", "s": "", "q": "Quelle est la capitale du Brésil ?", "a": ["Rio de Janeiro", "São Paulo", "Brasília", "Salvador"], "r": 2, "x": "Brasília est devenue la capitale du Brésil en 1960.", "n": 1},
{"id": "DM-228", "c": "Géographie", "s": "", "q": "Quel océan borde la côte est de l'Afrique ?", "a": ["L'océan Atlantique", "L'océan Indien", "L'océan Pacifique", "L'océan Austral"], "r": 1, "x": "L'océan Indien baigne l'Afrique de l'Est et Madagascar.", "n": 1},
{"id": "DM-229", "c": "Géographie", "s": "", "q": "Quel pays a la plus grande superficie au monde ?", "a": ["Canada", "Russie", "Chine", "États-Unis"], "r": 1, "x": "La Russie dépasse 17 millions de km².", "n": 1},
{"id": "DM-230", "c": "Géographie", "s": "", "q": "Quelle est la capitale du Nigeria ?", "a": ["Lagos", "Abuja", "Kano", "Ibadan"], "r": 1, "x": "Abuja est la capitale fédérale du Nigeria depuis 1991.", "n": 1},
{"id": "DM-231", "c": "Géographie", "s": "", "q": "Quel fleuve traverse Le Caire en Égypte ?", "a": ["Le Tigre", "Le Nil", "L'Euphrate", "Le Jourdain"], "r": 1, "x": "Le Nil irrigue l'Égypte avant de se jeter dans la Méditerranée.", "n": 1},
{"id": "DM-232", "c": "Géographie", "s": "", "q": "Quelle chaîne de montagnes sépare naturellement la France de l'Espagne ?", "a": ["Les Alpes", "Les Pyrénées", "Le Jura", "Les Vosges"], "r": 1, "x": "Les Pyrénées s'étendent de l'Atlantique à la Méditerranée.", "n": 1},
{"id": "DM-233", "c": "Géographie", "s": "", "q": "Quel est le plus grand pays d'Afrique par sa superficie ?", "a": ["RDC", "Algérie", "Soudan", "Libye"], "r": 1, "x": "L'Algérie est le plus vaste pays d'Afrique (environ 2,38 millions de km²).", "n": 2},
{"id": "DM-234", "c": "Géographie", "s": "", "q": "Dans quel pays se trouvent les chutes Victoria (Mosi-oa-Tunya) ?", "a": ["Kenya et Ouganda", "Zambie et Zimbabwe", "Tanzanie et Malawi", "Namibie et Angola"], "r": 1, "x": "Les chutes Victoria sont situées sur le Zambèze, à la frontière entre la Zambie et le Zimbabwe.", "n": 2},
{"id": "DM-236", "c": "Géographie", "s": "", "q": "Quel lac est le plus grand d'Afrique par sa superficie ?", "a": ["Lac Tanganyika", "Lac Victoria", "Lac Malawi", "Lac Tchad"], "r": 1, "x": "Le lac Victoria est partagé entre l'Ouganda, le Kenya et la Tanzanie.", "n": 1},
{"id": "DM-237", "c": "Géographie", "s": "", "q": "Quelle mer sépare l'Égypte de la péninsule arabique ?", "a": ["La mer Noire", "La mer Rouge", "La mer Caspienne", "La mer Égée"], "r": 1, "x": "La mer Rouge est reliée à la Méditerranée par le canal de Suez.", "n": 1},
{"id": "DM-238", "c": "Géographie", "s": "", "q": "Quel pays d'Amérique du Sud parle portugais comme langue officielle ?", "a": ["Argentine", "Brésil", "Colombie", "Chili"], "r": 1, "x": "Le Brésil est le seul pays lusophone des Amériques.", "n": 1},
{"id": "DM-239", "c": "Géographie", "s": "", "q": "Quelle est la capitale de l'Éthiopie ?", "a": ["Nairobi", "Addis-Abeba", "Kampala", "Khartoum"], "r": 1, "x": "Addis-Abeba abrite également le siège de l'Union africaine.", "n": 1},
{"id": "DM-240", "c": "Géographie", "s": "", "q": "Quel isthme relie l'Amérique du Nord et l'Amérique du Sud ?", "a": ["L'isthme de Suez", "L'isthme de Panama", "L'isthme de Kra", "L'isthme de Corinthe"], "r": 1, "x": "Le canal de Panama traverse cet isthme.", "n": 1},
{"id": "DM-241", "c": "Culture générale", "s": "", "q": "Quel est l'organe principal de la photosynthèse chez les plantes ?", "a": ["La racine", "La feuille", "La tige", "La graine"], "r": 1, "x": "La chlorophylle contenue dans les feuilles capte l'énergie lumineuse.", "n": 1},
{"id": "DM-242", "c": "Culture générale", "s": "", "q": "Combien de planètes composent le Système solaire ?", "a": ["7", "8", "9", "10"], "r": 1, "x": "Mercure, Vénus, Terre, Mars, Jupiter, Saturne, Uranus et Neptune.", "n": 1},
{"id": "DM-243", "c": "Culture générale", "s": "", "q": "Qui a peint 'La Joconde' ?", "a": ["Michel-Ange", "Léonard de Vinci", "Raphaël", "Donatello"], "r": 1, "x": "Léonard de Vinci a peint ce portrait exposé au musée du Louvre.", "n": 1},
{"id": "DM-244", "c": "Culture générale", "s": "", "q": "Quel symbole chimique représente l'or ?", "a": ["Ag", "Au", "Fe", "Cu"], "r": 1, "x": "Au vient du latin 'aurum'.", "n": 1},
{"id": "DM-245", "c": "Culture générale", "s": "", "q": "Quel est le métal liquide à température ambiante ?", "a": ["Le plomb", "Le mercure", "Le zinc", "L'aluminium"], "r": 1, "x": "Le mercure (Hg) reste liquide dans les conditions ordinaires.", "n": 1},
{"id": "DM-246", "c": "Culture générale", "s": "", "q": "Combien de côtés possède un hexagone ?", "a": ["5", "6", "7", "8"], "r": 1, "x": "Un hexagone a 6 côtés.", "n": 1},
{"id": "DM-247", "c": "Culture générale", "s": "", "q": "Quelle langue est la plus parlée au monde en nombre total de locuteurs (natifs et non natifs) ?", "a": ["Espagnol", "Anglais", "Arabe", "Russe"], "r": 1, "x": "L'anglais arrive en tête en comptant les locuteurs natifs et secondaires.", "n": 2},
{"id": "DM-248", "c": "Culture générale", "s": "", "q": "Quel est le gaz le plus abondant dans l'atmosphère terrestre ?", "a": ["L'oxygène", "L'azote", "Le dioxyde de carbone", "L'argon"], "r": 1, "x": "L'azote (N2) représente environ 78 % de l'air.", "n": 2},
{"id": "DM-249", "c": "Culture générale", "s": "", "q": "Quel est le plus grand mammifère terrestre actuel ?", "a": ["Le rhinocéros blanc", "L'éléphant d'Afrique", "L'hippopotame", "La girafe"], "r": 1, "x": "L'éléphant de savane d'Afrique est le plus lourd des mammifères terrestres.", "n": 1},
{"id": "DM-250", "c": "Culture générale", "s": "", "q": "Quel instrument permet de mesurer les séismes ?", "a": ["Un baromètre", "Un sismographe", "Un anémomètre", "Un hygromètre"], "r": 1, "x": "Le sismographe enregistre les vibrations du sol.", "n": 1},
{"id": "DM-251", "c": "Culture générale", "s": "", "q": "Quel pays a offert la statue de la Liberté aux États-Unis ?", "a": ["Le Royaume-Uni", "La France", "L'Espagne", "L'Italie"], "r": 1, "x": "Elle a été inaugurée en 1886 à New York.", "n": 1},
{"id": "DM-252", "c": "Culture générale", "s": "", "q": "Quelle est la monnaie officielle du Japon ?", "a": ["Le won", "Le yen", "Le yuan", "Le ringgit"], "r": 1, "x": "Le yen (¥) est la devise japonaise.", "n": 1},
{"id": "DM-253", "c": "Culture générale", "s": "", "q": "Quel organe humain produit l'insuline ?", "a": ["Le foie", "Le pancréas", "La rate", "Le rein"], "r": 1, "x": "Les îlots de Langerhans du pancréas sécrètent l'insuline.", "n": 2},
{"id": "DM-254", "c": "Culture générale", "s": "", "q": "Combien de minutes compte une journée de 24 heures ?", "a": ["1 200", "1 440", "1 600", "1 800"], "r": 1, "x": "24 × 60 = 1 440 minutes.", "n": 1},
{"id": "DM-255", "c": "Culture générale", "s": "", "q": "Quel est l'élément chimique de numéro atomique 1 ?", "a": ["L'hélium", "L'hydrogène", "Le carbone", "L'oxygène"], "r": 1, "x": "L'hydrogène (H) est l'élément le plus léger de l'univers.", "n": 1},
{"id": "DM-256", "c": "Culture générale", "s": "", "q": "Quel peintre espagnol a réalisé 'Guernica' ?", "a": ["Salvador Dalí", "Pablo Picasso", "Joan Miró", "Francisco de Goya"], "r": 1, "x": "Pablo Picasso a peint 'Guernica' en 1937.", "n": 1},
{"id": "DM-257", "c": "Culture générale", "s": "", "q": "Quelle planète est surnommée la 'planète rouge' ?", "a": ["Vénus", "Mars", "Jupiter", "Saturne"], "r": 1, "x": "L'oxyde de fer à sa surface donne à Mars sa teinte rougeâtre.", "n": 1},
{"id": "DM-258", "c": "Culture générale", "s": "", "q": "Quel est le nom de la galaxie dans laquelle se trouve le Système solaire ?", "a": ["Andromède", "La Voie lactée", "Triangulum", "Sombrero"], "r": 1, "x": "Notre Système solaire appartient à la Voie lactée.", "n": 1},
{"id": "DM-259", "c": "Culture générale", "s": "", "q": "Combien de langues officielles compte l'ONU ?", "a": ["4", "6", "8", "10"], "r": 1, "x": "Arabe, chinois, anglais, français, russe et espagnol.", "n": 2},
{"id": "DM-260", "c": "Culture générale", "s": "", "q": "Quel compositeur allemand est l'auteur de la 'Neuvième Symphonie' ('Ode à la joie') ?", "a": ["Johann Sebastian Bach", "Ludwig van Beethoven", "Wolfgang Amadeus Mozart", "Richard Wagner"], "r": 1, "x": "Beethoven a achevé sa 9e Symphonie en 1824.", "n": 1}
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
  $('pop').hidden = true;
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
    $('overScore').textContent = S.i + ' bonne(s) réponse(s) sur 7';
    minuterie = setTimeout(() => { verrou = false; voir('over'); }, 1200);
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
const actions = { nouvelle: nouvellePartie, reprendre, accueil, quitter, manuel: () => voir('manuel'), cadeau, prendre, moitie, changer,
  partager: () => window.CongoPartager('J’ai fait ' + S.i + '/7 au CongoHub Quiz. Tu fais mieux ?', location.origin + '/#quiz'),
  partagerVictoire: () => window.CongoPartager('J’ai réussi les 7 questions du CongoHub Quiz !', location.origin + '/#quiz') };
app.addEventListener('click', e => {
  const b = e.target.closest('[data-jm]');
  if (b) actions[b.dataset.jm]();
});
window.CongoJeu = { ouvrir };
})();
