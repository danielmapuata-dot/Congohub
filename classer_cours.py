import os
import re
import json
import unicodedata
from pathlib import Path
from pypdf import PdfReader

BASE = Path(__file__).resolve().parent
COURSES = BASE / "cours"
DATA = BASE / "data"
DATA.mkdir(exist_ok=True)

RULES = {
    "informatique": {
        "Bureautique": ["word", "excel", "powerpoint", "bureautique", "tableur"],
        "Programmation": ["python", "javascript", "java", "programmation", "coder"],
        "Développement web": ["html", "css", "web", "site internet"],
        "Réseaux et Internet": ["reseau", "internet", "navigation"],
        "Ordinateur et systèmes": ["ordinateur", "windows", "linux", "systeme", "architecture"],
        "Intelligence artificielle": ["intelligence artificielle", "ia", "prompt engineering"]
    },
    "chimie": {
        "Chimie organique": ["organique", "hydrocarbure", "carbone", "petrole"],
        "Cinétique et catalyse": ["cinetique", "catalyse", "catalyseur"],
        "Thermodynamique": ["thermodynamique", "thermochimie", "gaz", "compression"],
        "Chimie générale": ["liaison chimique", "acide", "reaction chimique", "equation chimique"],
        "Chimie analytique": ["analytique", "separation", "dosage"],
        "Polymères et matériaux": ["plastique", "plasturgie", "polymere"]
    },
    "anglais": {
        "Cours d'anglais": ["anglais", "english", "grammar", "vocabulary"]
    },
    "items-exetat": {
        "Mathématiques": ["math", "mathematique"],
        "Physique": ["physique", "formulaire physique"],
        "Chimie": ["chimie"],
        "Biologie": ["biologie"],
        "Histoire": ["histoire"],
        "Géographie": ["geographie"],
        "Français et anglais": ["francais", "anglais"],
        "Culture générale": ["culture generale"],
        "ECM et civisme": ["ecm", "civisme"],
        "Philosophie": ["philosophie"]
    }
}

def normalize(text):
    text = unicodedata.normalize("NFD", text.lower())
    text = "".join(c for c in text if unicodedata.category(c) != "Mn")
    return re.sub(r"[^a-z0-9]+", " ", text).strip()

catalogue = []
rapport = []

for category in RULES:
    folder = COURSES / category
    if not folder.exists():
        continue

    for pdf in sorted(folder.rglob("*.pdf")):
        name = normalize(pdf.stem)
        text = ""
        try:
            reader = PdfReader(str(pdf))
            for page in reader.pages[:3]:
                text += " " + (page.extract_text() or "")
        except Exception:
            pass

        searchable = name + " " + normalize(text[:5000])
        scores = {}

        for subcategory, keywords in RULES[category].items():
            score = sum(2 if normalize(k) in name else 1
                        for k in keywords
                        if normalize(k) and normalize(k) in searchable)
            if score:
                scores[subcategory] = score

        if scores:
            chosen = max(scores, key=scores.get)
        else:
            chosen = "A vérifier"

        relative = pdf.relative_to(BASE).as_posix()

        catalogue.append({
            "titre": pdf.stem,
            "categorie": category,
            "sousCategorie": chosen,
            "fichier": relative
        })

        rapport.append(f"{category} | {chosen} | {pdf.name}")

output = DATA / "cours.json"
output.write_text(
    json.dumps(catalogue, ensure_ascii=False, indent=2),
    encoding="utf-8"
)

(DATA / "rapport-classement.txt").write_text(
    "\n".join(rapport), encoding="utf-8"
)

print("Classement terminé.")
print("PDF analysés :", len(catalogue))
print("Catalogue :", output)
print("Rapport :", DATA / "rapport-classement.txt")
print("Les PDF originaux n'ont pas été déplacés.")
