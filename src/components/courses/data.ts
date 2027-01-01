import { YEARS } from "../subjects/data";

// Cours de chaque chapitre, indexés par "matière/année/n° de chapitre".
// Contenu provisoire : seuls les chapitres de MATH · 3ème sont détaillés.
const COURSES: Record<string, string[]> = {
  "math/3ème/0": [
    "Rechercher des diviseurs",
    "Décomposer un nombre en produit de facteurs premiers",
    "Simplifier une fraction pour la rendre irréductible",
  ],
  // Les 4 blocs de notions du chapitre (22 notions ; N1 à N8 sont rédigées, cf. lesson/notion/).
  "math/3ème/1": ["Comprendre les puissances", "La notation scientifique", "Utiliser les grandeurs", "Les priorités opératoires"],
  "math/3ème/2": [
    "Reconnaître une situation de proportionnalité",
    "Calculer une quatrième proportionnelle",
    "Appliquer un pourcentage",
    "Calculer une évolution en pourcentage",
  ],
  "math/3ème/3": [
    "Calculer une moyenne et une médiane",
    "Déterminer l'étendue d'une série",
    "Calculer une probabilité",
  ],
  "math/3ème/4": [
    "Énoncer le théorème de Thalès",
    "Calculer une longueur",
    "Montrer que deux droites sont parallèles",
  ],
  "math/3ème/5": ["Notion de fonction", "Image et antécédent", "Fonctions linéaires et affines"],
  "math/3ème/6": ["Cosinus, sinus et tangente", "Calculer une longueur", "Calculer un angle"],
  "math/3ème/7": ["Développer et réduire", "Factoriser avec les identités remarquables", "Résoudre une équation produit"],
  "math/6ème/3": ["Droites parallèles et perpendiculaires", "Tracer des cercles", "Mesurer et construire des angles"],
  "histoire-geo/3ème/2": ["Une guerre mondiale (1939-1945)", "La France dans la guerre", "Génocides et crimes de masse"],
};

// En attendant le vrai contenu des autres chapitres.
const FALLBACK = ["Découvrir le chapitre", "S'entraîner", "Faire le bilan"];

export function getCourses(subjectId: string, year: string, chapterIndex: number): string[] {
  const y = YEARS.includes(year) ? year : YEARS[YEARS.length - 1];
  return COURSES[`${subjectId}/${y}/${chapterIndex}`] ?? FALLBACK;
}
