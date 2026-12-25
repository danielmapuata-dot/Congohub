CONGO HUB — structure des cours

DOSSIERS PDF :
- cours/informatique/
- cours/chimie/
- cours/anglais/
- cours/items-exetat/

Le catalogue du site est data/cours.json.
Pour ajouter un PDF :
1. Déposer le PDF dans le dossier de sa catégorie.
2. Ajouter une entrée dans data/cours.json en respectant cet exemple :

{
  "matiere": "informatique",
  "groupe": "Cours généraux",
  "type": "Cours PDF",
  "titre": "Introduction à l'informatique",
  "fichier": "cours/informatique/introduction-informatique.pdf"
}

Valeurs possibles pour "matiere" : informatique, chimie, anglais, examens.
Pour les items d'Exétat, utilisez "groupe" pour l'année (ex. "Exétat 2024")
ou la matière (ex. "Chimie") selon le classement souhaité.

IMPORTANT : garder les noms de fichiers et les chemins exactement identiques.
Le site doit être ouvert depuis un hébergement web (GitHub Pages, Cloudflare Pages, etc.)
car le navigateur bloque souvent fetch(data/cours.json) lorsque index.html est ouvert
comme simple fichier local.

Le lecteur affiche les PDF sans bouton de téléchargement, mais cela ne bloque pas
techniquement toute récupération du fichier par un visiteur.
