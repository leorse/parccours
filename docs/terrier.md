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

L'étoile de platine (sans-faute) compte comme 3 étoiles et pose un **trophée** argenté, qui luit à l'entrée de la pièce.

### Valeurs de la maquette (à calibrer)

| Élément | Valeur dans la maquette |
|---|---|
| Trésors par matière | 6 |
| Seuils des trésors | 1, 3, 5, 8, 11, 15 étoiles |
| Trésors par zone | 2 (soit 3 zones, plus une zone toujours dans le noir) |
| Platine | +3 étoiles et un trophée |

Ce rythme est volontairement rapide pour la démonstration : dans l'appli, il faudra l'étaler pour que la pièce grandisse sur toute l'année.

### Les trésors de chaque matière

| Matière | Trésors |
|---|---|
| Maths | bureau, boulier, cubes, compas, tableau noir, solides géométriques |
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
- **Catalogue statique** en TypeScript : pièces, zones, seuils et trésors.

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

- **Rythme** : combien d'étoiles par trésor, et combien de zones par matière, pour que la pièce grandisse sur toute l'année ?
- **Pièces** : une par matière, comme dans la maquette, ou une par cours ? Une par cours demanderait un plan plus grand.
- **Leçons suivantes** : les leçons après la première ne servent plus dans le terrier. Les **lueurs** pourraient y revenir, par exemple pour allumer davantage de lanternes ou faire reculer un peu le noir.
- **Matières et positions** : elles sont provisoires et devront suivre les matières réelles de l'appli.
- **Dessins** : les trésors sont simples et font encore un peu « icône » à côté du décor. Ils seront à retravailler.
