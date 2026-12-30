# Le terrier de Gribouille

Maquette interactive : [`maquette-terrier.html`](./maquette-terrier.html) (à ouvrir dans un navigateur, de préférence sur téléphone).

## But

Aujourd'hui, les **lueurs** (gagnées en terminant une leçon) et les **étoiles** des contrôles (1, 2 ou 3 étoiles, et l'étoile de platine pour un sans-faute) ne servent qu'au score. Le terrier leur donne un usage : c'est un coin de l'appli où la progression de l'élève se voit et se visite.

Gribouille, la mascotte cochon d'Inde, vit dans un terrier creusé sous terre. Chaque leçon et chaque contrôle réussi agrandit ce terrier, l'éclaire et le remplit de trésors. L'élève y revient pour voir ce qu'il a débloqué et regarder Gribouille s'y promener.

Principe de base : on ne perd jamais rien. Un échec ne retire ni pièce, ni trésor, ni lumière.

## Ce que l'on voit

- **Vue du dessus**, comme un plan de fourmilière. La carte est plus grande que l'écran (environ deux écrans de large sur deux de haut) et se fait glisser au doigt.
- **On ne voit jamais l'extérieur.** L'entrée du terrier est en bas de la carte : on n'en voit que la lumière du jour qui entre, avec des rayons et des poussières qui flottent.
- **La pièce à vivre** existe dès le premier lancement, juste au-dessus de l'entrée. Elle contient le nid de paille, un panier de carottes, une gamelle d'eau, une petite table, un tapis et une plante.
- **Une galerie principale** serpente vers le haut. Les pièces des matières s'ouvrent de part et d'autre, une par matière : maths, français, histoire, géographie, sciences, anglais. Les ramifications restent peu nombreuses pour que le plan reste lisible.
- **Gribouille se promène seul.**
  - Il va d'une pièce à l'autre, s'arrête, renifle, pense à voix haute, avec des bulles liées à la matière de la pièce (« π ? », « 📖 », « 🔬 »…).
  - Il va renifler la lumière de l'entrée (« Ça sent l'herbe… ») et regarder le noir au fond des pièces (« Il y a quoi au fond ? »).
  - Toucher une pièce l'y envoie ; le toucher, lui, le fait réagir (« Wheek wheek ! » et des cœurs).
- **La caméra** suit Gribouille. Si l'élève explore seul, elle revient sur lui après quelques secondes, ou tout de suite avec un bouton. Lors d'un déblocage, elle va montrer l'endroit qui change.

## Les règles de progression

### Ouvrir une pièce : les leçons

La **première leçon terminée** d'une matière creuse la galerie jusqu'à sa pièce. On découvre alors **l'entrée de la pièce** : un sol aux couleurs de la matière, son emblème au centre (π pour les maths, A pour le français, rose des vents pour la géographie…) et une lanterne.

### Agrandir une pièce : les étoiles

Les pièces des matières sont **longues**, et **on n'en voit jamais le fond** : au-delà de la partie découverte, la pièce continue et se perd dans le noir.

- Les étoiles gagnées aux contrôles d'une matière débloquent des **trésors** dans sa pièce.
- Les trésors se rangent dans des **zones** successives, de l'entrée vers le fond.
- Quand un nouveau trésor n'a plus de place, **la pièce s'allonge** :
  1. la caméra va au fond ;
  2. le noir recule ;
  3. une nouvelle zone apparaît avec sa lanterne ;
  4. les trésors y surgissent un par un ;
  5. Gribouille vient les voir.
- Même quand tout est débloqué, le fond reste dans le noir : la pièce donne toujours l'impression qu'il y a encore à découvrir.

### L'étoile de platine

L'étoile de platine (sans-faute) compte comme 3 étoiles et pose un **trophée** argenté, qui luit à l'entrée de la pièce (un π pour les maths).

### Valeurs de la maquette (à calibrer)

Chaque matière a ses propres paliers, son nombre de trésors par zone et, si besoin, un tracé de pièce (catalogue `CAT` dans la maquette).

| Élément | Maths | Autres matières |
|---|---|---|
| Trésors | 18 | 6 |
| Paliers | 1, 3, 5, 8, 11, 14, 18, 22, 26, 30, 35, 40, 45, 50, 56, 62, 68, 75 étoiles | 1, 3, 5, 8, 11, 15 étoiles |
| Trésors par zone | 3 (soit 6 zones, plus une zone toujours dans le noir) | 2 (soit 3 zones, plus une zone dans le noir) |
| Tracé de la pièce | part vers la gauche, tourne et redescend sous la pièce à vivre | ligne droite |
| Platine | +3 étoiles et un trophée π en platine | +3 étoiles et un trophée |

Les paliers des maths sont calculés pour toute l'année, en supposant environ 30 contrôles à 3 étoiles maximum, soit environ 90 étoiles possibles. Les écarts grandissent : 2 ou 3 étoiles entre les premiers trésors, 6 ou 7 entre les derniers. Le dernier trésor (75 étoiles) s'obtient sans faire de sans-faute partout. Il faudra recalculer ces paliers avec le vrai nombre de contrôles. Les autres matières gardent pour l'instant le rythme rapide de la démonstration.

### Fiche d'un trésor

Quand l'élève touche un trésor, une petite fiche s'affiche, comme un cartel de musée : le nom, l'époque, le palier d'étoiles et une anecdote de deux lignes. Gribouille va voir l'objet. Les trésors deviennent ainsi un petit musée de la matière.

### Les trésors des maths : une frise de l'histoire des maths

Plus l'élève gagne d'étoiles, plus il avance dans la pièce et dans le temps : la préhistoire est à l'entrée et la calculatrice de poche au fond, près du noir.

| Zone | ★ | Trésor | Époque | Anecdote de la fiche |
|---|---|---|---|---|
| 1. Les premiers comptes | 1 | Os d'Ishango | il y a environ 20 000 ans, Afrique | Des encoches gravées sur un os pour compter : l'un des plus vieux objets à compter connus. |
| | 3 | Petits cailloux à compter | depuis la préhistoire | En latin, *calculus* veut dire « petit caillou » : c'est l'origine du mot « calcul ». |
| | 5 | Tablette babylonienne | vers 1800 av. J.-C. | Les Babyloniens comptaient par 60 : c'est pour ça qu'une heure a 60 minutes. |
| 2. Égypte et Grèce | 8 | Corde à 13 nœuds | Égypte antique | Tendue en triangle 3-4-5, elle donne un angle droit. On raconte que les bâtisseurs égyptiens s'en servaient. |
| | 11 | Solides de Platon | vers 360 av. J.-C. | Il n'existe que 5 solides dont toutes les faces sont des polygones réguliers identiques. |
| | 14 | Le livre d'Euclide (avec règle et compas) | vers 300 av. J.-C. | *Les Éléments*, un livre de géométrie étudié pendant plus de 2 000 ans. |
| 3. De la Grèce à l'Inde | 18 | Presse-papiers π | vers 250 av. J.-C., Archimède | Archimède a montré que π vaut un peu plus de 3,14. Ses décimales ne s'arrêtent jamais. |
| | 22 | Bâton d'Ératosthène | vers 240 av. J.-C. | Avec l'ombre d'un bâton dans deux villes, il a calculé le tour de la Terre. |
| | 26 | Chiffres indiens et zéro | vers 630, Inde | Nos chiffres viennent d'Inde ; Brahmagupta explique comment calculer avec le zéro. |
| 4. Bagdad et le Moyen Âge | 30 | Livre d'al-Khwarizmi | vers 820, Bagdad | Son nom a donné « algorithme », et le titre de son livre « algèbre ». |
| | 35 | Astrolabe | IXᵉ siècle, monde arabe | En visant une étoile ou le Soleil, on trouve l'heure et on s'oriente. |
| | 40 | Coquillage de Fibonacci | 1202, Italie | 1, 1, 2, 3, 5, 8… : une suite qu'on retrouve dans les pommes de pin et les coquillages. |
| 5. Les machines à calculer | 45 | Boulier chinois | Chine, depuis le Moyen Âge | Certains calculent encore plus vite avec un boulier qu'avec une calculatrice. |
| | 50 | Règle à calcul | vers 1620 | On multiplie en faisant glisser deux règles. Elle a servi jusqu'aux missions vers la Lune. |
| | 56 | Pascaline | 1642, France | Blaise Pascal, 19 ans, invente cette machine pour aider son père à faire ses comptes. |
| 6. Les temps modernes | 62 | Cartes perforées d'Ada Lovelace | 1843 | Elle écrit ce qu'on considère comme le premier programme informatique. |
| | 68 | Ruban de Möbius | 1858 | Un ruban qui n'a qu'une seule face : une fourmi en fait le tour sans passer par le bord. |
| | 75 | Calculatrice de poche | années 1970 | La machine qui remplissait une pièce tient enfin dans la poche. |

À vérifier avant l'intégration :

- **Corde à 13 nœuds** : son usage par les Égyptiens est une tradition discutée par les historiens, d'où le « on raconte ».
- **Boulier chinois** : il est attesté au Moyen Âge, sans date précise.
- **Idées de bibelots hors frise**, à débloquer par exemple avec les lueurs : bâtons de Napier, feuille quadrillée de Descartes, sablier, cube casse-tête, tangram.

### Les trésors des autres matières

Ils restent à refaire sur le même modèle : une frise ou un thème par matière, avec une fiche par trésor.

| Matière | Trésors |
|---|---|
| Français | bibliothèque, fauteuil, pupitre avec livre ouvert, plume et encrier, lettres, pile de livres |
| Histoire | colonnes, amphore, parchemin, casque de chevalier, bouclier et épée, coffre |
| Géographie | globe, table de cartes, boussole, maquette de montagne, jumelles, valise |
| Sciences | paillasse et fioles, plante, microscope, télescope, aquarium, atome |
| Anglais | table à thé, boîte aux lettres, cabine téléphonique, bus à impériale, parapluie, horloge |

## Style visuel

Le style s'inspire d'une illustration de terrier creusé dans une terre peu profonde.

- **Terre** brun sombre, avec des taches et des petits cailloux.
- **Cavernes** aux formes irrégulières : contour épais très foncé, bordure intérieure brun moyen, sol brun clair légèrement éclairé au centre.
- **Galeries** de même facture, aux bords arrondis.
- **Cailloux** pris dans les parois.
- **Racines** : elles traversent la terre et pendent dans les pièces et les galeries, de grosses racines d'arbres descendant du haut de la carte.
- **Lanternes** accrochées aux murs.
- **Lumière** : le terrier est sombre en dehors des lanternes, de la lumière de l'entrée et d'un petit halo autour de Gribouille. Le noir au fond des pièces fait partie du jeu.
- **Dessin** plat, contours foncés, palette chaude. Les objets sont vus du dessus.

## Pistes d'implémentation

### Données

- La progression est déjà un JSON (`src/lib/progress.ts`) synchronisé dans D1. Le terrier n'a presque rien à stocker : les pièces ouvertes, les étoiles et les platines se **déduisent** de la progression existante (leçons vues, `records`, `exams`, via `bestReward`).
- Seuls des choix de l'élève, si on en ajoute plus tard (placement d'objets, accessoires de Gribouille), demanderaient un champ en plus, fusionné entre appareils comme le reste (union des ensembles, plus récent l'emporte).
- **Catalogue statique** en TypeScript : pièces, zones, seuils et trésors (nom, époque, palier, fiche, dessin), avec des réglages propres à chaque matière.

### Dessin et poids

- Tout est dessiné en **SVG généré par le code**, comme le reste de l'appli (parc, réverbères, mascotte). Il n'y a aucune image à stocker ou à télécharger, et un trésor pèse quelques centaines d'octets.
- Les formes organiques (cavernes, racines, cailloux) sont tirées au hasard avec une graine fixe : le terrier est identique à chaque ouverture et sur tous les appareils.
- L'écran du terrier se charge à la demande (`dynamic import`) et le service worker de la PWA le garde en cache.

### Performances (à traiter avant l'intégration)

En l'état, la maquette rame sur téléphone : trop de SVG animés et d'effets recalculés à chaque image. Causes principales, par ordre de coût probable :

1. **Le masque d'obscurité.** Il est recalculé à chaque image à cause du halo de Gribouille.
2. **La fusion `screen`** des halos lumineux.
3. **La caméra**, qui déplace tout le groupe SVG, ce qui redessine des centaines de chemins.
4. **Les petites animations CSS** (scintillement, poussières, pattes).

Pistes, dans cet ordre :

1. **Mesurer** sur téléphone : afficher un compteur d'images par seconde et des interrupteurs pour chaque effet.
2. **Rastériser le décor fixe.**
   - Terre, cavernes, racines, cailloux, mobilier et obscurité deviennent une image dessinée dans un `<canvas>`. On ne la recalcule qu'au déblocage d'une pièce, d'une zone ou d'un trésor.
   - La caméra devient un simple `translate3d` CSS sur cette image, presque gratuit pour la carte graphique. Seuls Gribouille, quelques halos et les bulles restent animés par-dessus.
   - Attention à la mémoire : rastériser en densité ×1,5 ou ×2, ou découper en tuiles.
   - L'image peut être gardée dans IndexedDB, avec pour clé l'état du terrier.
   - Variante : tout dessiner dans un seul `<canvas>` 2D, avec le décor en image et Gribouille en sprite.
3. **Qualité automatique.**
   - Mesurer la moyenne d'images par seconde et retirer des effets par paliers quand le téléphone peine : poussières et scintillement d'abord, puis la fusion, puis le halo de Gribouille, puis l'obscurité.
   - Remonter de palier rarement, pour éviter que la qualité oscille, et retenir le palier de l'appareil.
4. **Économiser** : arrêter la boucle d'animation quand rien ne bouge ou quand l'écran est caché.

Dans Next.js, la boucle d'animation ne doit pas passer par l'état React, mais par des refs ou le canvas directement.

## Questions ouvertes

- **Rythme** : les paliers des maths visent toute l'année, mais ils reposent sur une estimation (environ 30 contrôles). Combien de contrôles par matière, en vrai ?
- **Place sur la carte** : avec 6 zones, la pièce des maths doit tourner pour tenir dans le plan. Si les autres matières passent aussi à 18 trésors, il faudra un plan plus grand ou des pièces qui tournent toutes.
- **Pièces** : une par matière, comme dans la maquette, ou une par cours ? Une par cours demanderait un plan plus grand.
- **Leçons suivantes** : les leçons après la première ne servent plus dans le terrier. Les **lueurs** pourraient y revenir, par exemple pour allumer davantage de lanternes ou faire reculer un peu le noir.
- **Matières et positions** : elles sont provisoires et devront suivre les matières réelles de l'appli.
- **Dessins** : les trésors sont simples et font encore un peu « icône » à côté du décor. Ils seront à retravailler.
