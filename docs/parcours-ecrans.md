# ParcCours — le parcours de l'élève, écran par écran

Ce document décrit comment l'élève avance dans l'application, du menu jusqu'à la leçon,
et comment le contenu pédagogique est organisé. Il sert de référence pour ajouter des
matières, des chapitres, des cours et des leçons en gardant un ensemble cohérent.

---

## 1. La structure du contenu

Tout le contenu suit une seule arborescence, de la plus large à la plus fine :

```
Matière + année            ex. MATH · 3ème                → une planète
 └─ Chapitre               ex. Divisibilité et nombres premiers → une île (un continent)
     └─ Cours              ex. Rechercher des diviseurs   → un panneau en bois
         └─ Partie         (groupe de leçons)             → une portion du parc, entre deux rivières
             └─ Leçon      (une séance)                   → un réverbère
```

Chaque niveau correspond à un écran (ou à un élément d'un écran) :

| Niveau | Ce que l'élève voit | Écran |
|---|---|---|
| Matière + année | une planète | Choix de la matière |
| Chapitre | une île sur la planète | Choix du chapitre |
| Cours | un panneau sur le poteau indicateur | Choix du cours |
| Partie | une zone du parc, séparée de la suivante par une rivière | Le parc |
| Leçon | un réverbère au bord du sentier | Le parc |

### Matières et années

- **Matières actuelles** : MATH, FRANÇAIS, HISTOIRE-GÉO, ANGLAIS, SVT, PHYSIQUE-CHIMIE.
- **Années** : 6ème, 5ème, 4ème, 3ème.
- Chaque **couple matière + année est une planète distincte**. MATH 6ème et MATH 3ème sont deux
  planètes différentes, avec leurs propres chapitres.

### Repères de taille (pour que tout reste lisible)

| Élément | Nombre conseillé | Remarques |
|---|---|---|
| Chapitres par planète | 4 à 7 | 4 tiennent à l'écran ; au-delà, on fait défiler vers le bas. |
| Cours par chapitre | 3 ou 4 | Au-delà de 4, le poteau devient trop long pour l'écran. |
| Parties par cours | 2 ou 3 | Chaque partie supplémentaire ajoute une rivière et un pont. |
| Leçons par partie | 3 à 5 | |

### Rédaction des titres

- **Matière** : en majuscules, court (MATH, SVT, HISTOIRE-GÉO).
- **Chapitre** : quelques mots, idéalement moins de 50 caractères
  (« Proportionnalité et pourcentages »). Il s'affiche sur l'étiquette de l'île et dans le titre
  de l'écran des cours.
- **Cours** : une action, formulée avec un verbe à l'infinitif quand c'est possible
  (« Rechercher des diviseurs », « Simplifier une fraction pour la rendre irréductible »).
  Il doit tenir sur un panneau : 3 lignes au maximum, environ 60 caractères.
- **Partie, leçon** : aucun nom n'est affiché dans le parc. On peut leur en donner un dans le
  contenu, mais l'élève ne le voit pas sur cet écran.

---

## 2. Le cheminement, écran par écran

### Écran 1 — Le menu (le portail)

- Décor : l'espace, la nuit, avec des étoiles qui scintillent et des planètes qui flottent.
- Au centre, une grande arche dorée en fer forgé portant le nom **PARCCOURS**, surmontée d'un
  médaillon aux deux C entrelacés (un C pour *parc*, un C pour *cours*).
- Sous l'arche, une grille fermée, et devant elle la mascotte : **un cochon d'Inde avec un sac à
  dos**, qui montre le portail du doigt.
- En bas : « Touche l'écran pour entrer ».

**Pour avancer** : toucher l'écran. La grille s'ouvre, le portail s'illumine d'une spirale
violette, le cochon d'Inde saute dedans, puis la caméra plonge dans le portail avec un flash
lumineux.

### Écran 2 — Le choix de la matière (les planètes)

- On arrive dans l'espace. Au centre, **une grande planète = une matière pour une année**.
- Au-dessus, un cartouche avec seulement le nom de la matière et l'année : « MATH · 3ème ».
- Chaque planète a sa propre géographie (continents, îles, parfois une calotte polaire ou un
  anneau). Une matière garde sa **palette de couleurs** d'une année à l'autre, ce qui permet de
  la reconnaître.
- Les planètes des matières voisines dépassent des bords de l'écran.

**Navigation** :
- **Gauche / droite** : changer de matière (en boucle).
- **Haut / bas** : changer d'année ; la 6ème est en haut, la 3ème en bas.
- Flèches à l'écran, glissement du doigt ou flèches du clavier.
- L'application s'ouvre sur MATH · 3ème.

**Pour avancer** : toucher la planète. La caméra zoome dessus.

### Écran 3 — Le choix du chapitre (les îles)

- On est « descendu » sur la planète : une mer sombre et étoilée, avec des vaguelettes.
- **Chaque chapitre est une île**, avec son étiquette crème bordée d'or. Les îles alternent à
  droite et à gauche, du haut vers le bas, et des pointillés les relient dans l'ordre.
- Chaque île a sa propre forme et sa propre couleur (tons doux : turquoise, terracotta, sauge,
  lavande, sable, rose, bleu ciel). **Cette couleur suit l'élève dans les écrans suivants.**
- En-tête fixe : retour, cartouche « MATH · Chapitres », maison.
- Au-delà de 4 chapitres, on fait défiler vers le bas.

**Pour avancer** : toucher une île. La caméra zoome dessus.
**Retour** : on remonte vers la planète (dézoom).

### Écran 4 — Le choix du cours (le poteau indicateur)

- On a atterri sur le continent : un ciel clair avec des nuages qui défilent doucement, une
  prairie **de la couleur de l'île choisie**, des arbres et buissons dans une teinte plus foncée
  de cette même couleur, et des sentiers en pointillés qui convergent vers le centre.
- Au centre, **un poteau indicateur en bois : chaque panneau est un cours** du chapitre.
  Les panneaux pointent alternativement à gauche et à droite. Ils sont présents dès l'arrivée.
- En-tête : retour, cartouche « MATIÈRE · nom du chapitre », maison.

**Pour avancer** : toucher un panneau. La caméra part en traveling **dans la direction indiquée
par le panneau** (un panneau qui pointe à gauche → la caméra part vers la gauche), et la scène
s'efface en fondu.
**Retour** : on revient aux îles, la caméra dézoome depuis l'île d'où l'on vient.

### Écran 5 — Le parc (les leçons)

C'est le cœur du parcours : **un parc = un cours**.

- Le parc arrive dans la continuité du traveling : si l'on est parti vers la gauche, la caméra
  continue vers la gauche et le parc entre par ce côté.
- La prairie, les feuillages et le sentier reprennent **la couleur du continent**, comme
  l'écran précédent. Il n'y a aucun texte, seulement les boutons retour et maison.
- **Un sentier serpente du bas vers le haut.** On le parcourt en montant : **la première leçon
  est en bas**, la dernière en haut.
- **Chaque leçon est un réverbère** planté au bord du sentier, alternativement à gauche et à
  droite. Sa lumière forme une flaque claire sur le sentier.
- **Les parties du cours sont séparées par une rivière**, que le sentier traverse par un pont
  en bois. Un cours en 3 parties a donc 2 rivières et 2 ponts.
- L'état d'avancement se lit sur les réverbères :
  - **allumé** : leçon déjà vue ;
  - **éteint** : leçon pas encore vue (on ne peut pas la choisir) ;
  - **qui clignote**, comme une ampoule sur le point de claquer : **la prochaine leçon à faire**.
    C'est **la seule leçon sélectionnable**.
- Le parc s'ouvre centré sur la prochaine leçon. S'il est plus haut que l'écran, on fait
  défiler.

**Pour avancer** : toucher le réverbère qui clignote (l'écran de leçon reste à construire).
**Retour** : la caméra repart dans le sens inverse de l'arrivée, et l'écran des panneaux revient
en traveling.

### Écran 6 — La leçon (à venir)

Ouvert en touchant le réverbère qui clignote. Son contenu et sa forme restent à définir.
Une fois la leçon terminée, son réverbère devrait s'allumer et le suivant se mettre à clignoter.

---

## 3. Règles de navigation communes

- **Retour** (flèche en haut à gauche, ou Échap) : revient toujours au niveau précédent, avec la
  transition inverse de celle de l'arrivée.
- **Maison** (en haut à droite) : revient au menu, devant le portail.
- **Couleurs** : la palette d'une matière se reconnaît d'une année à l'autre ; la couleur d'une
  île se retrouve dans la prairie de ses cours et dans ses parcs.
- **Écrans larges** (ordinateur) : le décor s'étend sur toute la largeur ; le contenu
  (planète, îles, poteau, sentier) reste centré.

---

## 4. État actuel du contenu

| Niveau | État |
|---|---|
| Matières, années | Définitives pour l'instant (6 matières × 4 années). |
| Chapitres | Provisoires, inspirés des programmes du collège, 5 à 7 par planète. À relire. |
| Cours | Seuls les 7 chapitres de **MATH · 3ème** ont de vrais cours. Partout ailleurs, 3 panneaux génériques : « Découvrir le chapitre », « S'entraîner », « Faire le bilan ». |
| Parties et leçons | Provisoires : 2 ou 3 parties de 3 à 5 leçons, tirées au hasard (toujours les mêmes pour un cours donné). |
| Progression (leçons vues) | En dur : 5 leçons vues pour « Rechercher des diviseurs », 2 pour tous les autres cours. Pas encore liée au compte de l'élève. |

### Où se trouve le contenu (pour la personne qui l'ajoute)

| Contenu | Fichier |
|---|---|
| Matières, palettes de couleurs, années | `src/components/subjects/data.ts` |
| Chapitres de chaque planète | `src/components/chapters/data.ts` |
| Cours de chaque chapitre | `src/components/courses/data.ts` |
| Parties, leçons, progression | `src/components/park/data.ts` |

Un cours est repéré par sa place dans l'arborescence : matière, année, numéro du chapitre
(à partir de 0) et numéro du cours (à partir de 0). **Changer l'ordre des chapitres ou des cours
change donc ces repères** : à faire avant d'enregistrer une vraie progression d'élèves, ou en
prévoyant un identifiant stable pour chaque cours.
