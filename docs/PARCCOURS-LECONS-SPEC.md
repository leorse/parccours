# ParcCours — Écrans de leçon : demandes, consignes, idées et recommandations

Document de passation pour implémenter « en vrai » sur la branche `ui` ce qui a été maquetté.

- **Maquette interactive (canevas)** : https://claude.ai/artifact/Xocd6GeTemHqF35d1Nsyqa — 8 pages, 58 écrans, chaque écran fonctionne en mode Play.
- **Export statique** : `ParcCours-maquettes.pdf` (tous les écrans dans leur état de départ).
- **Point d'entrée dans le code** : `src/components/AppFlow.tsx`, `onSelectLesson` du `ParkScreen` (aujourd'hui un `TODO`).

---

## 1. Contexte et intention

- Application de révision du collège (6ème → 3ème), **inspirée de Duolingo**.
- Navigation existante : Menu → Planètes (matières × années) → Îles (chapitres) → Panneaux (cours) → **Parc** (leçons = réverbères sur un sentier).
- Un clic sur le **réverbère qui clignote** (la prochaine leçon) ouvre l'écran de leçon. C'est ce qui manquait et qui a été maquetté.
- Le réverbère s'allume quand la leçon est terminée. C'est le fil rouge visuel de toute l'appli.

---

## 2. Demandes et consignes exprimées (à respecter)

Dans l'ordre où elles ont été formulées :

1. Une leçon peut prendre **plusieurs formes** :
   - un cours ;
   - une série d'exercices ;
   - des dialogues mis en scène ;
   - des monologues.
2. **Répétition dans les exercices** : redonner la même information, ou poser la même question, **de différentes manières** (QCM, saisie de texte, glisser-déposer…).
3. Garder **le thème, le rendu et le visuel** de la maquette, que l'utilisateur adore. Garder **la luciole Lumi**.
4. Ajouter une **couche ludique** :
   - plus d'exemples ;
   - des explications portées par Lumi, pour que « ça ne fasse pas trop lourd ».
5. Des **exercices de cours** du type « a est le ___ de b ? », où l'on choisit « diviseur » dans une liste.
6. Garder **les étapes dans une même leçon, avec la barre de progression**.
7. Pouvoir **revenir une étape en arrière**.
8. Les **dialogues** :
   - **introduisent une nouvelle leçon** ;
   - Lumi et un autre personnage évoquent un problème, et Lumi le résout en évoquant l'objet de la leçon, à la façon de *C'est pas sorcier* : l'un se pose la question, l'autre apporte la réponse.
9. Les **monologues** :
   - en plein milieu d'une leçon, c'est un **petit bilan de Lumi** ;
   - ils peuvent contenir des **questions ouvertes** (« c'est quoi un diviseur ? ») dont la **réponse est analysée par une IA** (simulée dans la maquette).
10. La **saisie au clavier** sert à trouver **le mot juste**, **sans IA derrière**.
11. **Deux types de dialogue** :
    - **à lire seulement** (ils ouvrent une leçon) ;
    - **interactifs en plein cours**.
12. **Les dialogues et les monologues se lancent dès l'arrivée** : la première réplique est déjà là, les suivantes apparaissent au fur et à mesure.
13. Une version **Histoire (Seconde Guerre mondiale)**, **sobre**, avec **un autre ami que Noisette**.
14. Les leçons maquettées sont trop **expéditives**. En vrai, il faudra :
    - une leçon rien que pour le début d'un chapitre ;
    - beaucoup d'autres leçons, différents chapitres, des exercices, des examens.

    C'est noté, mais ce n'était pas à maquetter.
15. **Examens** :
    - **gentils sur 5** : pas de note, des lueurs ;
    - **plus durs sur 10**, et **sur 20**, avec des **récompenses** :
      - lueur de **bronze**, d'**argent** et d'**or** ;
      - **platine** si **20/20** ;
    - **la couleur de la récompense est la couleur de la lumière du réverbère**.
16. Une maquette **Géométrie**, avec les mêmes formats (dialogues, monologue, exercices), qui s'inspire du script `droite_parallele.html` (manipulation de droite).
17. Les **maths avancées** (factorisations, développements, identités remarquables), avec `engine.js` (moteur d'analyse) et `ui.js` (saisie de formules, interface à adapter, ce n'est qu'une inspiration).

---

## 3. Identité visuelle (à reprendre telle quelle)

### 3.1 Style
- Le même style dessiné que le parc et les panneaux : **contours foncés épais**, formes rondes, couleurs dérivées de l'île du chapitre (`landPalette()` dans `space/color.ts`).
- **Couleur de l'île = couleur de la leçon.** Dans la maquette, elle est réglable (« Tweak » `ground`). En vrai, elle vient de `islandColor(subjectIndex, chapterIndex)`.

### 3.2 Couleurs utilisées

| Rôle | Valeur |
|---|---|
| Contour | `#14102a` |
| Encre (texte) | `#1d2a4a` |
| Fond des écrans | `#fbf6ea` (crème) |
| Séparateurs, cases vides | `#ebe3cf` |
| Jaune lumière (barre de progression, pastilles) | `#ffd84a` |
| Verre allumé, halo | `#fff1a8`, `#fff3b0` |
| Bulle de Lumi | `#fff6c8` |
| Bouton principal | `mix(ground, noir, 0.45)` — garantit un contraste ≥ 4,5:1 avec le blanc pour toutes les îles |
| Succès | texte `#2c6b55`, fond `#d7efe6` |
| Erreur | bordure `#b4541a`, texte `#a2481a`, fond `#fde3cf` |
| Mode sobre | fond `#eef1f5`, ardoise `#4a5a73`, traits `#d5dbe4` |

### 3.3 Typographie
- **Fredoka 600** : titres, boutons, nombres, formules.
- **Nunito 600–800** : texte courant.

### 3.4 Boutons
- Effet « 3D » : bordure 2,5 px et ombre `0 5px 0 #14102a`.
- Coins arrondis à 16 px, libellé en MAJUSCULES espacées.
- **Zone tactile ≥ 44 px** partout.

### 3.5 Animations
- `flicker` : réverbère qui clignote pour la prochaine leçon.
- `bob` : Lumi qui flotte.
- `pop` : apparition des bulles.
- **Recommandation** : respecter `prefers-reduced-motion`.

---

> **Mise à jour (30 décembre 2026) : Lumi est remplacée.** Façon *C'est pas sorcier*, **Gribouille** (le cochon d'Inde) joue Fred : elle parcourt les leçons et pose les questions. **L'ami de la leçon** (Rainette, Noisette, Pio, Fil, Bruno) joue Jamy : c'est le **prof**, il a les réponses et s'adresse à l'élève (explications, indices, corrections, questions ouvertes). Cette règle remplace les demandes 3, 4, 8 et 9 ci-dessus.

## 4. Structure commune d'une leçon

### 4.1 Écran d'ouverture (avant l'étape 1)
- Une scène du parc, avec le réverbère qui clignote et Gribouille.
- Une **bulle de Gribouille** d'accroche (« Salut, moi c'est Gribouille ! On allume ce réverbère ensemble ? »).
- L'étiquette du type (COURS), puis « MATIÈRE · année · chapitre », le titre, une phrase de résumé.
- Des puces : nombre d'étapes, nombre de défis, durée.
- Le bouton **COMMENCER**.

### 4.2 En-tête de chaque étape
`[←] [barre de progression] [lanterne n/N] [✕]`
- **←** : étape précédente. C'est la demande n°7.
- **Barre jaune** : la progression dans la leçon (n/N).
- **Lanterne n/N** : le compteur d'étapes.
- **✕** : quitter la leçon et revenir au parc.

### 4.3 Bas d'écran
- **CONTINUER** sur les cartes de cours.
- **VÉRIFIER** sur les défis. Il est grisé tant qu'aucune réponse n'est choisie.

### 4.4 Bandeau de réponse (façon Duolingo)
- **Juste** : fond vert, prof ravi, « Bien vu ! », pastille **+10 lueurs**, une explication courte, bouton **CONTINUER**.
- **Faux** : fond orange, prof « oups », « Pas tout à fait… », **une explication propre à la mauvaise réponse choisie**, bouton **RÉESSAYER**.
- Une fois la bonne réponse validée, on ne peut plus changer sa réponse.

### 4.5 Bilan de fin de leçon
- Le réverbère allumé et « Réverbère allumé ! ».
- Trois tuiles : étapes, défis, lueurs.
- Une carte « À retenir » de 3 à 4 points.
- Le bouton **RETOUR AU PARC**.

---

## 5. Les types de leçon et d'étape

### 5.1 Carte de cours (notion, exemple, méthode)
- **Une seule idée par écran**, peu de texte.
- **Le prof porte l'explication dans une bulle**, pour que ce ne soit pas lourd.
- Une **illustration manipulable ou parlante**. Exemples :
  - les lucioles rangées en rangées égales (12 = 3 × 4), puis celles qui restent seules avec 5 ;
  - les arcs qui relient les paires de diviseurs ;
  - le carré (x + 3)² découpé en morceaux.
- Le mot-clé surligné en jaune.

### 5.2 Dialogue « à lire » (ouvre une leçon)
- Une scène en haut avec les deux personnages et leurs étiquettes de nom.
- En dessous, des bulles façon messagerie :
  - l'ami (le prof) à gauche, sur fond jaune ;
  - Gribouille à droite, sur fond blanc.
- **Démarre tout de suite** : la première réplique est affichée dès l'arrivée, sans bouton de lancement. Une réplique s'ajoute à chaque **SUITE**.
- **←** retire la dernière réplique.
- La dernière réplique annonce le sujet de la leçon, puis vient **COMMENCER LA LEÇON** ou **CONTINUER**.
- Gribouille change d'humeur (pensive, puis contente) une fois que le prof a donné la réponse.
- La forme suit *C'est pas sorcier* : **Gribouille pose la question naïve, l'ami explique**.

### 5.3 Dialogue interactif (en plein cours)
- La même présentation, mais certaines répliques sont des **questions posées à l'élève**.
- Elles apparaissent sous forme de carte « À TOI », avec 2 ou 3 boutons de réponse.
- **SUITE est bloqué** tant que l'élève n'a pas répondu (bouton « AIDE GRIBOUILLE »).
- Le retour s'affiche dans la carte, en vert ou en orange.
- **←** annule aussi la réponse si l'on revient avant la question.
- **Démarre tout de suite**, sur la première réplique.
- Le scénario type : l'ami interroge Gribouille, qui se trompe ou se bloque, et **l'élève l'aide** (« Aide Gribouille »).

### 5.4 Monologue « Rainette fait le point » (en plein cours)
- Le prof en grand, avec un bouton **Écouter** (synthèse vocale à prévoir).
- **Démarre tout de suite** : la première bulle est affichée dès l'arrivée, les autres viennent une par une avec SUITE, puis **À MOI DE JOUER**.
- Il enchaîne sur une **question ouverte**.

### 5.5 Question ouverte analysée par l'IA
- La question, puis une bulle du prof : « Explique avec tes mots, comme si tu parlais à Gribouille. Pas besoin d'une phrase parfaite ».
- Une zone de texte (200 caractères), un bouton **Dicter** (micro) et un compteur.
- **ENVOYER À RAINETTE**, puis « Rainette lit ta réponse… » avec des points animés.
- Le résultat affiché :
  - la réponse de l'élève, en citation ;
  - un **verdict** (« Parfait », « Tu as compris l'idée », « C'est un bon début ») ;
  - **0 à 3 lueurs** ;
  - **3 critères** cochés ✓ ou à revoir ! ;
  - « **RAINETTE TE PROPOSE** » : une reformulation correcte.
- **Mention obligatoire** : « Réponse analysée par Rainette (IA). Elle peut se tromper : en cas de doute, demande à ton prof. »
- **Modifier ma réponse** permet de recommencer.
- Dans la maquette, l'analyse est **simulée par des mots-clés** (voir la partie 9).

### 5.6 Mode « sobre » (sujets graves : Shoah, déportation, crimes de guerre)
- C'est un réglage sur une leçon ou une étape, par exemple `ton: "sobre"`.
- **Couleurs** : fond gris-bleu, texte ardoise, bordures fines, plus de jaune, une icône bougie.
- **Le prof « calme »** : visage neutre, sans rebond.
- Elle prévient : « On prend le temps de lire. Ici, pas de jeu ni de points. »
- **Aucune lueur, aucune mimique, aucun « Bien vu ! »**. Seulement « C'est exact. » ou « Ce n'est pas cela. », avec une explication neutre.
- **Documents d'archive réels uniquement** (photo, témoignage), issus d'un fonds reconnu, **avec la source et la date**.
- **Jamais de citation inventée** attribuée à une personne réelle, **jamais d'image générée** d'un événement réel.
- Le bilan peut rester ludique, mais reste discret (« Réverbère allumé », sans point d'exclamation).

---

## 6. Catalogue des exercices (pour la répétition « de différentes manières »)

| Type | Description | Maquette |
|---|---|---|
| QCM grille | 4 grosses tuiles (nombres) en 2 × 2 | Défi l'intrus (36) |
| QCM liste + phrase à trou | La phrase affiche le choix en direct dans le trou ; options A–D | « 3 est ___ de 12 », Résistance, droites |
| Phrase à trous, banque de mots | **On touche un mot pour le placer** dans le prochain trou, on touche un trou pour le vider ; le mot utilisé devient grisé. C'est le « glisser-déposer » de Duolingo, plus fiable au doigt | « 4 est un ___ de 20, et 20 est un ___ de 4 » |
| Remettre dans l'ordre | On touche les événements dans l'ordre pour remplir les cases 1 à 4 ; les dates s'affichent à la vérification | Frise 1939 → 1945 |
| Saisie au clavier (mot juste) | Voir 6.1 | diviseur / perpendiculaires / différence |
| Tracé géométrique | On fait glisser deux poignées (lucioles) pour placer une droite | Parallèle, perpendiculaire |
| Calcul guidé ligne par ligne | Saisie de formules + moteur `engine.js` | 9x² − 25, piège du signe |
| Question dans un dialogue | 2 ou 3 boutons dans le fil de la conversation | Aide Noisette, Fil, Bruno |
| Question ouverte IA | Voir 5.5 | « C'est quoi un diviseur ? » |
| Oui / Non, Vrai / Faux | 2 boutons | Dialogue (5 boîtes ?) |

**Idées pas encore maquettées** : placer un lieu sur une carte, toucher un détail d'un document pour l'expliquer (« hotspot »), associer des paires date ↔ événement.

### 6.1 Saisie au clavier : règles (sans IA)
- Normalisation avant comparaison :
  - minuscules ;
  - accents retirés (NFD) ;
  - espaces en trop retirés ;
  - article « un » au début ignoré.
- Mot exact : **juste**.
- **Distance de Levenshtein ≤ 2** (si le mot fait au moins 6 lettres) : **juste avec une remarque d'orthographe** (« Presque parfait ! On écrit… »).
- **Confusion fréquente** : message dédié. Exemples :
  - « multiple » au lieu de « diviseur » → « c'est l'inverse » ;
  - « parallèles » au lieu de « perpendiculaires ».
- Toute autre réponse : faux, avec une piste.
- **Un indice, Rainette ?** : nombre de lettres et première lettre.
- Le clavier AZERTY dessiné dans la maquette sert à l'illustration. En vrai, c'est le clavier du système.

---

## 7. Les personnages

| Personnage | Rôle | Matière dans la maquette | Repères visuels |
|---|---|---|---|
| **Gribouille** (cochon d'Inde) | Celle qui pose les questions naïves. Présente partout. | Toutes | Roux et blanc, sac à dos bleu (modèle : `documentations/accueil.jpg`) |
| **Noisette** (écureuil) | La prof | Maths : divisibilité (36 noisettes à mettre en boîtes) | Roux, grande queue, tient une noisette |
| **Pio** (pigeon voyageur) | Le prof | Histoire (monument aux morts « 1939-1945 ») | Gris-bleu, cou irisé, sacoche à courrier |
| **Fil** (araignée) | La prof | Géométrie (pont de fils entre deux branches) | Violet foncé, grands yeux, pend à un fil |
| **Bruno** (castor) | Le prof | Algèbre (radeau carré de côté x + 3) | Brun, queue plate quadrillée, grandes dents |

### 7.1 Humeurs de Gribouille et des profs
- **contente** : sourire ;
- **pensive** : yeux en l'air et un « ? », pour les pièges et les indices ;
- **oups** : bouche en « o », pour les erreurs ;
- **ravie** : yeux plissés, bouche ouverte, petits traits, pour les réussites et l'or ou le platine ;
- **calme** : pour le mode sobre.

### 7.2 Pour les amis
- Les cinq mêmes humeurs que Gribouille.
- **Un ami par matière (ou par grand thème)** : c'est une bonne règle pour la suite.

---

## 8. Examens et récompenses

### 8.1 Trois niveaux par chapitre
1. **Petit défi**
   - 5 questions, **sans note** ;
   - chaque bonne réponse allume une lanterne (des lueurs) ;
   - le résultat est affiché **sans aucun chiffre**, seulement les lanternes ;
   - les questions manquées « reviendront dans une prochaine leçon » (révision espacée à prévoir).
2. **Épreuve** sur 10.
3. **Grand examen** sur 20.

### 8.2 Paliers (proposition, à valider)

| Lumière | Sur 10 | Sur 20 | Verre de la lanterne / halo |
|---|---|---|---|
| Éteint | < 5 | < 10 | `#565a70` / aucun |
| Bronze | ≥ 5 | ≥ 10 | `#f0b27a` / `#f3a868` |
| Argent | ≥ 7 | ≥ 14 | `#eef3f9` / `#d3e3f7` |
| Or | ≥ 9 | ≥ 17 | `#ffd23f` / `#ffc93c` |
| Platine | — | **20/20** | `#f6fbff` / `#c6e4ff`, avec des étincelles |

- Lueurs du petit défi : `#fff1a8` / `#fff3b0`.

### 8.3 Règles
- **La lumière du réverbère prend la couleur de la récompense.**
- Un « **grand réverbère du chapitre** » garde **la meilleure lumière obtenue**.
- **Pendant un examen** :
  - **aucune correction** (« tu verras tout à la fin ») ;
  - une rangée de **20 pastilles** pour sauter à n'importe quelle question (répondue, en cours, à faire) ;
  - **←** pour la question précédente ;
  - **TERMINER L'EXAMEN** à la dernière question.
- **Écran de résultat** :
  - une scène de **nuit** pour faire ressortir la couleur ;
  - Gribouille réagit selon le palier ;
  - la note en grand ;
  - **une jauge avec les paliers** ;
  - le message « encore N points pour la lumière d'or » ;
  - une liste « **À revoir** » (3 sujets au maximum, puis « + N autres ») ;
  - « Voir la correction ».
- Un écran « **Comment gagner les lumières ?** » explique la règle.
- Ne pas afficher de notes chiffrées dans le petit défi.

---

## 9. Briques techniques déjà prototypées

### 9.1 Tracé de droite (adapté de `droite_parallele.html`)
- **Même logique de calcul** :
  - angle entre les droites (modulo 180°) ;
  - distance d'un point à une droite ;
  - droite prolongée jusqu'aux bords de la figure ;
  - point d'intersection nommé avec la prochaine lettre libre (D) ;
  - symboles `//` placés sur les deux droites quand elles sont parallèles ;
  - **carré d'angle droit** quand elles sont perpendiculaires ;
  - le point C qui grossit et passe au vert quand la droite y passe.
- Tolérances reprises du script : **1°** et **0,8 % de la diagonale**.
  - ⚠️ **Probablement trop strict au doigt** : prévoir 2–3°, ou un **aimantage** quand on est proche.
- Un seul composant pour les deux exercices : `mode: "par" | "perp"`.
- **Pointer Events** avec `setPointerCapture`, et `touch-action: none` sur le SVG.
- Les deux poignées sont des **lucioles** avec une zone de prise d'environ 44 px.
- Papier quadrillé en fond.
- Une **ligne d'état en direct** (« Parallèle à (AB) ✓ · ne passe pas par C »). Elle aide l'élève, mais donne presque la réponse avant la validation. **À décider**.

### 9.2 Calcul guidé (moteur `engine.js` + idées de `ui.js`)
- **`engine.js` est utilisé tel quel**. Il est en JS pur, sans dépendance, et peut tourner dans un Worker. Son API :
  - `parse` ;
  - `render(ast, html)` ;
  - `renderPoly` ;
  - `checkStep(prev, cur)`, qui renvoie la règle appliquée (développement, carrés, identité, mise en facteur, réduction…) ou un diagnostic (signe, double produit, facteur constant, terme perdu, facteur juste mais le reste faux…) ;
  - `analyseFinale` ;
  - `checkJalons`.
- **Ce qui a été repris de `ui.js`** :
  - les lignes « A = … », « = … », avec **le badge de la règle** (vert juste, orange avertissement, gris info) et sa note ;
  - **« effacer »** sur la dernière ligne ;
  - **l'aperçu en direct** de la saisie, avec le message d'erreur de lecture (« Il manque une parenthèse fermante ») ;
  - **3 indices progressifs**, affichés dans une bulle du prof pensive ;
  - **les erreurs** affichées avec le prof « oups » ;
  - **« J'ai fini »**, qui force le bilan ;
  - **le bilan à trois états** :
    - `ok` : « Bravo, c'est factorisé ! », +10 lueurs, CONTINUER ;
    - `partial` : « Résultat juste, détaille davantage » quand une étape attendue manque, avec RECOMMENCER EN DÉTAILLANT ;
    - `no` : « Pas encore terminé », avec CONTINUER À CHERCHER ;
  - **le clavier mathématique** de 24 touches, en 6 colonnes : `7 8 9 ( ) ⌫ / 4 5 6 [ ] × / 1 2 3 + − ² / 0 x x² ◀ ▶ C`. Il insère au curseur.
- **Le champ a `inputMode="none"`** pour que le clavier du téléphone ne recouvre pas le clavier mathématique. Sur ordinateur, on peut taper au clavier.
- Le compteur d'essais refusés apparaît dans le bilan.
- **Dans la maquette, les messages du moteur sont affichés en texte simple** : les balises sont retirées et les exposants convertis en x².
  - **En vrai** : afficher le HTML du moteur (gras, italique, `<sup>`) avec une liste blanche de balises.
- La zone du calcul **défile** si un message est long, pour ne jamais passer sous le clavier.
- **Les exercices viennent de `ui.js`** (`EXOS`) : chaque exercice a un énoncé de départ, des **étapes attendues** (« jalons », éventuellement obligatoires) et **3 indices**. Exercices disponibles :
  - différence de carrés ;
  - (a + b)² ;
  - (a − b)² ;
  - facteur commun (monôme) ;
  - facteur commun (expression) ;
  - piège du signe ;
  - a² − b² avec une expression ;
  - factorisation en deux temps.

### 9.3 Analyse IA des questions ouvertes
- **Dans la maquette** : 3 critères par question, testés par **expressions régulières**. Exemple pour « diviseur » :
  - `divis` ;
  - `reste|rond|juste|pile|zéro|tombe` ;
  - un chiffre.

  Le score de 0 à 3 donne le verdict et les lueurs. La reformulation est fixe.
- **En vrai** : passer par la route existante (`src/lib/oneMinAi.ts`, `/api/chat`), avec **une grille de critères par question** fournie au modèle et **une sortie JSON imposée** :
  ```json
  { "score": 0, "criteres": [{ "ok": true, "texte": "Tu parles de division" }],
    "verdict": "Tu as compris l'idée !", "suggestion": "Un diviseur de 12, c'est…" }
  ```
- Quelques garde-fous :
  - limiter la longueur de la réponse ;
  - ne jamais renvoyer de texte libre non contrôlé à l'élève ;
  - garder la mention « elle peut se tromper » ;
  - prévoir **une réponse de secours** si l'IA est indisponible (les critères par mots-clés de la maquette).

---

## 10. Contenus maquettés (les 8 pages du canevas)

1. **Cours — « Rechercher des diviseurs »** (MATH 3ème), 7 étapes :
   - notion (12 lucioles) ;
   - exemple (rangées de 5) ;
   - défi « le mot juste » ;
   - défi « phrase à trous » ;
   - méthode des paires (arcs) ;
   - défi « l'intrus » ;
   - bilan.
2. **Dialogue** :
   - A, histoire à lire : les 36 noisettes de Noisette ;
   - B, dialogue interactif : les diviseurs de 24 (« 24 = 3 × ? », « 5 divise-t-il 24 ? »).
3. **Monologue** : Le prof fait le point, puis « C'est quoi, un diviseur ? » avec l'analyse simulée.
4. **Saisie** : « 7 est un ___ de 21 », en cours de frappe, puis avec une petite faute (« divizeur »).
5. **Histoire — « Une guerre mondiale (1939-1945) »** avec Pio :
   - histoire du monument aux morts ;
   - frise de 7 dates ;
   - défi d'ordre ;
   - défi « Résistance » ;
   - **moment de mémoire sur la Shoah (mode sobre)** ;
   - question sobre ;
   - bilan.
6. **Examens** :
   - choix du niveau (grand réverbère d'argent) ;
   - règle des lumières ;
   - grand examen en cours ;
   - résultat du petit défi ;
   - épreuve 8/10 (argent) ;
   - grand examen 20/20 (platine).
7. **Géométrie — « Droites parallèles et perpendiculaires »** (MATH 6ème) avec Fil, 10 étapes :
   - histoire ;
   - trois cas ;
   - reconnaître le codage ;
   - **tracer la parallèle** ;
   - dialogue (« des fils qui se rapprochent ne sont pas parallèles ; l'équerre ») ;
   - **tracer la perpendiculaire** ;
   - monologue ;
   - question ouverte ;
   - saisie « perpendiculaires » ;
   - bilan.
8. **Algèbre — « Factoriser avec les identités remarquables »** (MATH 3ème) avec Bruno, 11 étapes :
   - histoire du radeau ;
   - le double produit (carré découpé) ;
   - les 3 identités (« développer » / « factoriser ») ;
   - QCM (x + 3)² ;
   - dialogue (9x² − 25) ;
   - **calcul guidé 9x² − 25** ;
   - **calcul guidé piège du signe** ;
   - saisie « différence » ;
   - monologue ;
   - question ouverte (« développer ou factoriser ») ;
   - bilan.

**Idées pour l'histoire, au-delà de la maquette** :
- une **carte de l'Europe qui évolue** de 1939 à 1945 ;
- des **documents avec des détails à toucher** ;
- l'association de dates et d'événements ;
- un dialogue où Pio confond la France libre et Vichy ;
- une question ouverte dans l'esprit du brevet (« Pourquoi parle-t-on de guerre totale ? »), avec comme critères : une idée juste, un exemple daté, le vocabulaire du cours.

---

## 11. Modèle de données proposé

```ts
type Ton = "normal" | "sobre";
type Humeur = "contente" | "pensive" | "oups" | "ravie" | "calme";

type Lecon = {
  id: string;                 // "math/3ème/0/0/5" (clé du parc + index de la leçon)
  type: "cours" | "exercices" | "histoire" | "examen";
  titre: string;
  ami?: "noisette" | "pio" | "fil" | "bruno";
  ton?: Ton;                  // valeur par défaut pour toutes les étapes
  etapes: Etape[];
};

type Etape =
  | { k: "carte"; tag: "NOTION" | "EXEMPLE" | "MÉTHODE" | "FRISE"; titre: string; bulle?: Bulle; corps: Bloc[]; ton?: Ton }
  | { k: "dialogue"; interactif: boolean; repliques: Replique[] }          // démarre sur la 1re réplique
  | { k: "monologue"; bulles: string[]; suite?: QuestionOuverte }          // démarre sur la 1re bulle
  | { k: "qcm"; enonce: string; phrase?: string; options: Option[]; bonne: number; ton?: Ton }
  | { k: "trous"; phrase: string[]; mots: string[]; attendus: string[] }
  | { k: "ordre"; items: { id: string; texte: string; date?: string }[]; ordre: string[] }
  | { k: "saisie"; phrase: [string, string]; attendu: string; confusions?: Record<string, string>; indice?: string }
  | { k: "trace"; mode: "par" | "perp"; A: Pt; B: Pt; C: Pt; tolAngle?: number }
  | { k: "calcul"; exo: string }                                          // id d'un EXOS du moteur
  | { k: "ouverte"; question: string; criteres: string[]; suggestion: string }
  | { k: "bilan"; points: string[] };

type Replique = { qui: "prof" | "gribouille"; texte: string }
  | { qui: "question"; texte: string; options: string[]; bonne: number; ok: string; ko: string };
type Option = { texte: string; pourquoi?: string };   // `pourquoi` = explication si l'élève choisit cette option fausse

type Examen = { niveau: "doux" | "sur10" | "sur20"; questions: Etape[] };
type Recompense = "lueur" | "bronze" | "argent" | "or" | "platine";
```

- Les **réponses fausses ont chacune leur explication** (`pourquoi`). C'est ce qui rend les retours utiles.
- La **progression par utilisateur** (dans D1) doit stocker :
  - les leçons vues (aujourd'hui `SEEN` est écrit en dur dans `park/data.ts`) ;
  - la meilleure récompense par examen et par chapitre ;
  - le total de lueurs ;
  - les questions manquées, pour la révision.

---

## 12. Recommandations techniques (revue de la branche `ui`)

### 12.1 Bugs et dette repérés au départ
- **Parcs identiques** : `ParkScreen` initialise le hasard avec `parkKey.length`, au lieu d'un vrai hash de la clé. Deux cours avec une clé de même longueur et le même découpage en parties ont le même décor. **Réutiliser `hash()` de `park/data.ts`.**
- **ESLint plante** : `eslint.config.mjs` utilise `FlatCompat` avec `eslint-config-next` 16 (« Converting circular structure to JSON »). Il faut passer à la config native (flat config). De plus, **`next lint` n'existe plus dans Next 16**, donc il faut corriger le script `lint`.
- **Code SVG dupliqué** : `RoundTree`, `ConeTree`, `Bush` et `OUTLINE` sont redéfinis dans plusieurs écrans. Il faut les rassembler dans `space/`, et y mettre **aussi Gribouille, les amis et le réverbère paramétrable** (couleur de lumière, simple ou double).
- **README** : c'est encore celui du modèle OpenNext.
- **Progression écrite en dur** (`SEEN`, `DEFAULT_SEEN`) : la brancher sur D1 et `/api/progress`.

### 12.2 Navigation
- Tout passe aujourd'hui par un `useState` dans `AppFlow`. **Un rafraîchissement renvoie au menu**, et **le bouton retour d'Android ferme la PWA**.
- **Recommandation** : refléter l'écran courant dans l'URL (route ou `?l=…&e=3`) et gérer `popstate`. **← (étape précédente) et le retour système doivent faire la même chose.**
- Au sein d'une leçon : garder la position (étape et réplique) pour pouvoir reprendre après une interruption.

### 12.3 Architecture des écrans de leçon (suggestion)
```
src/components/lesson/
  LessonScreen.tsx        // ouverture, en-tête, enchaînement des étapes, bilan
  LessonHeader.tsx        // ← barre lanterne ✕
  AnswerBanner.tsx        // juste / faux / +lueurs (+ variante sobre)
  steps/                  // Carte, Dialogue, Monologue, Qcm, Trous, Ordre, Saisie, Trace, Calcul, Ouverte, Bilan
  characters/             // Gribouille (humeurs), Noisette, Pio, Fil, Bruno
src/components/exam/      // ExamHub, ExamQuestion (pastilles), ExamResult (scène de nuit + jauge)
src/lib/facto/engine.js   // moteur de factorisation, tel quel (éventuellement dans un Worker)
src/lib/levenshtein.ts    // saisie tolérante
```
- Les **tokens** (couleurs, ombres, rayons) doivent être centralisés.
- Le bouton 3D, la pastille d'étiquette, la bulle du prof et le bandeau de réponse doivent être des composants.

### 12.4 Accessibilité (déjà respectée dans la maquette, à conserver)
- De vrais `<button>`, `<a>`, `<input>` + `<label>`. `aria-pressed` sur les choix, `role="progressbar"` sur la barre de progression.
- `aria-label` sur les icônes (←, ✕, touches du clavier), et sur les figures SVG porteuses de sens.
- Contraste ≥ 4,5:1, y compris sur les petits libellés. Les couleurs à distinguer **diffèrent aussi par la luminosité** (par exemple bleu/orange plutôt que rouge/vert).
- Zones tactiles ≥ 44 px, poignées de tracé comprises.
- **À ajouter** : `prefers-reduced-motion`, et la lecture vocale réelle des bulles du prof.

---

## 13. Décisions encore ouvertes

1. **Progression affichée dans un dialogue** : réplique par réplique (0/8, comme dans la maquette) ou étape de la leçon (1/7) ?
2. **Platine sur 10/10** ? Pour l'instant, le platine est réservé au 20/20, et l'or est le maximum sur 10.
3. **Grand réverbère du chapitre** : il garde la meilleure lumière toutes épreuves confondues (c'est ce qui est supposé), ou bien une lumière par épreuve ?
4. **Paliers bronze, argent, or** : confirmer 5/7/9 et 10/14/17.
5. **Ligne d'état du tracé** en direct : utile, mais elle donne presque la réponse. On la garde, on la retire, ou on la limite à « passe par C » ?
6. **Tolérance du tracé** au doigt : 1° (comme le script), 2–3°, ou un aimantage ?
7. **Lueurs** : faut-il les mettre en retrait aussi dans un **bilan** qui contient un passage sobre ?
8. **Seuil de tolérance d'orthographe** (Levenshtein ≤ 2, à partir de 6 lettres) : à ajuster selon le niveau ?
9. **Questions manquées** du petit défi : quel mécanisme de révision (leçon suivante, révision espacée) ?
10. **Découpage réel des chapitres** : une leçon d'introduction par chapitre (dialogue à lire), puis cours, séries d'exercices, monologues, et un examen en fin de chapitre.

---

## 14. Contenus à faire relire avant la mise en ligne

- **Tous les contenus sont provisoires.** Les chapitres et les cours viennent de `chapters/data.ts` et `courses/data.ts`, et seule MATH · 3ème est détaillée.
- **Chiffres de l'histoire à vérifier par un enseignant**, ils n'ont pas été vérifiés sur une source :
  - près de 6 millions de Juifs assassinés ;
  - environ 76 000 Juifs déportés depuis la France, dont environ 2 500 revenus ;
  - plus de 60 millions de morts dans le monde, en majorité des civils.
- Le **document d'archive** de la page Mémoire est un emplacement réservé : à choisir dans un fonds reconnu (par exemple le Mémorial de la Shoah), avec sa source et sa date.
- Les **réponses de l'IA** aux questions ouvertes doivent être relues sur un échantillon de vraies réponses d'élèves avant l'ouverture au public.
