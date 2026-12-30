# ParcCours — Spec de la notion N1 : les puissances

Dec 4, 2026 · @Damien

## 1. Périmètre et parcours

La notion N1, « le sens de aⁿ », se travaille sur 6 réverbères, de la découverte au contrôle. Ce document complète PARCCOURS-LECONS-SPEC.md. En cas d'écart avec le code, **le code fait foi**.

- **Emplacement :** MATH · 3ème · chapitre « Calculs numériques » (`math/3ème/1`), cours « Comprendre les puissances » (bloc A, notions N1 à N8). Les 6 réverbères de N1 forment la première partie du parc.

- **Inclus :** aⁿ comme produit de n facteurs égaux, base, exposant, « au carré », « au cube », calcul et comparaison.
- **Exclus :** a⁰, a¹, exposants négatifs, bases négatives, règles de calcul sur les puissances.
- **Hors sujet :** ni calculatrice, ni brevet.
- **Amie de la notion (la prof) :** Rainette, une grenouille (nouveau personnage à dessiner, humeurs inquiète et contente).

| Réverbère | Type | But | Contenu | Valeurs |
| --- | --- | --- | --- | --- |
| 1 | Cours | Découvrir | 12 étapes, 6 défis, environ 10 min | en dur |
| 2 | Exercices | Écrire et lire | 8 défis | générées |
| 3 | Exercices | Calculer et comparer | 8 défis | générées |
| 4 | Problèmes | Utiliser en situation | 4 problèmes | générées |
| 5 | DM sur 10 | S'entraîner sans limite de temps | 10 questions | générées |
| 6 | Contrôle sur 10 | Vérifier sans aide | 10 questions | générées |

Rythme proposé : réverbères 1 et 2 le premier jour, 3 le lendemain, 4 à 6 vers le septième jour.

## 2. Réverbère 1 : « Les puissances, un raccourci »

Le cours est entièrement écrit en dur, défis compris. L'écran d'ouverture montre le réverbère qui clignote et Gribouille : « Rainette connaît un super raccourci. On va la voir ? »

| Étape | Format | Contenu | Réponse |
| --- | --- | --- | --- |
| 1 | Dialogue à lire | L'histoire des nénuphars |  |
| 2 | Carte NOTION | 2 × 2 × 2 × 2 × 2 = 2⁵, les nénuphars se multiplient à l'écran |  |
| 3 | Carte NOTION | Dans aⁿ, a est la base, n l'exposant (le nombre de facteurs) |  |
| 4 | Saisie | « Dans 3⁴, 4 est l'\_\_\_ » | exposant |
| 5 | Carte EXEMPLE | 3⁴ = 81 ; 10³ = 1 000 ; 0,5² = 0,25 |  |
| 6 | QCM liste | « 5⁴ est égal à \_\_\_ » | 5 × 5 × 5 × 5 |
| 7 | Phrase à trous | 7 × 7 × 7 = ▢ puissance ▢ ; mots : 7, 3, 21 | 7 puissance 3 |
| 8 | Dialogue interactif | Gribouille écrit 3⁴ = 12. « Aide Gribouille » : 12 ou 81 | 3 × 3 × 3 × 3 = 81 |
| 9 | Carte NOTION | 5² « au carré » (un carré), 5³ « au cube » (un cube) |  |
| 10 | QCM grille, l'intrus | 2⁴ ; 4² ; 2 × 2 × 2 × 2 ; 2 × 4 | 2 × 4 |
| 11 | Monologue et question ouverte | « Que veut dire 5³ ? » | analyse IA |
| 12 | Bilan | Réverbère allumé, carte « À retenir » |  |

### Répliques proposées

**Étape 1**

1. Gribouille : « Rainette, il paraît que tes nénuphars sont un peu magiques ? »
2. Rainette : « Presque ! Leur nombre double chaque jour. Aujourd'hui, j'en ai un seul. »
3. Gribouille : « Et dans 5 jours, tu en auras combien ? »
4. Rainette : « On multiplie : 2 × 2 × 2 × 2 × 2. »
5. Gribouille : « Que c'est long à écrire… »
6. Rainette : « Il existe un raccourci : les puissances. »

**Étape 8**

- Rainette : « À toi, Gribouille : combien vaut 3⁴ ? »
- Gribouille : « 3⁴, c'est 3 × 4, donc 12 ! »
- Si l'élève choisit 81 : « Oui ! Quatre facteurs égaux à 3. »
- Si l'élève choisit 12 : « L'exposant compte les facteurs, on ne multiplie pas par lui. »

**Étape 11, monologue de Rainette**

- « Une puissance, c'est une multiplication répétée. »
- « La base dit quel nombre on répète. »
- « L'exposant dit combien de fois il apparaît. »

### Retours sur les erreurs

| Étape | Réponse | Message |
| --- | --- | --- |
| 4 | base | « C'est l'inverse : la base est 3. » Indice : 8 lettres, commence par E. |
| 6 | 4 × 4 × 4 × 4 × 4 | « Tu as échangé la base et l'exposant. » |
| 6 | 5 × 4 | « L'exposant compte les facteurs, on ne multiplie pas par lui. » |
| 6 | 5 + 4 | « Une puissance est une multiplication répétée. » |
| 7 | 21 | « 21, c'est 7 × 3. Ici on compte les 7. » |
| 10 | une des trois autres | « Celle-ci vaut bien 16. Cherche celle qui vaut autre chose. » |

### Question ouverte

- **Critères :** parle de multiplication ; dit que 5 est répété ; indique 3 facteurs.
- **Suggestion de Rainette :** « 5³, c'est 5 × 5 × 5 : trois facteurs égaux à 5. »

### À retenir

- aⁿ est le produit de n facteurs égaux à a.
- a est la base, n est l'exposant.
- a² se lit « a au carré », a³ « a au cube ».
- 2³ vaut 8, et non 6.

## 3. Réverbères 2 à 4 : exercices et problèmes

Les valeurs ci-dessous sont des exemples : l'appli les tire à chaque passage à partir du gabarit indiqué (section 4).

### Réverbère 2 : « Écrire et lire les puissances »

| Défi | Format | Exemple | Réponse | Gabarit |
| --- | --- | --- | --- | --- |
| 1 | QCM | 6 × 6 × 6 × 6 = ? | 6⁴ | G2 |
| 2 | Phrase à trous | 9⁵ a pour base ▢ et pour exposant ▢ | 9 et 5 | G3 |
| 3 | Saisie | 7² : « 7 au \_\_\_ » | carré | G4 |
| 4 | Saisie | 4³ : « 4 au \_\_\_ » | cube | G4 |
| 5 | Vrai ou faux | 5³ = 5 × 3 | faux | G5 |
| 6 | QCM | 3⁵ = ? en produit | 3 × 3 × 3 × 3 × 3 | G1 |
| 7 | Dialogue interactif | Gribouille écrit 8 × 8 × 8 = 3⁸ | 8³ | G5 |
| 8 | L'intrus | 10³ ; 10 × 10 × 10 ; 1 000 ; 30 | 30 | G6 |

### Réverbère 3 : « Calculer et comparer »

| Défi | Format | Exemple | Réponse | Gabarit |
| --- | --- | --- | --- | --- |
| 1 | QCM | 2⁴ = ? | 16 | G7 |
| 2 | Saisie | 5³ = ? | 125 | G7 |
| 3 | Compléter | 2^▢ = 32 | 5 | G8 |
| 4 | Compléter | ▢³ = 27 | 3 | G9 |
| 5 | Compléter | ▢² = 49 | 7 | G9 |
| 6 | QCM | Le plus grand : 2⁵ ou 5² ? | 2⁵ | G10 |
| 7 | Remettre dans l'ordre | Ordre croissant : 5², 2³, 2⁴, 3² | 2³, 3², 2⁴, 5² | G11 |
| 8 | Monologue et question ouverte | « Pourquoi 2⁵ et 5² sont-ils différents ? » | analyse IA | G10 |

### Réverbère 4 : « Les problèmes de Rainette »

Pour chaque problème, l'élève écrit la puissance puis la calcule.

| Problème | Énoncé (exemple) | Réponse | Gabarit |
| --- | --- | --- | --- |
| Nénuphars | 1 au départ, le nombre double chaque jour. Combien après 6 jours ? | 2⁶ = 64 | P1 |
| Secret | Rainette le dit à 3 amis, chacun à 3 nouveaux, et ainsi de suite. Combien l'apprennent au 4e tour ? | 3⁴ = 81 | P2 |
| Billes | 4 coffres contiennent 4 sacs de 4 billes. Combien de billes ? | 4³ = 64 | P3 |
| Cube | Un grand cube a 3 petits cubes par arête. Combien de petits cubes ? | 3³ = 27 | P4 |

L'aide est progressive : un dessin, puis la multiplication à compléter, puis la solution expliquée. Les bandeaux de réponse et les lueurs suivent la spec des écrans de leçon.

## 4. Génération des valeurs

Hors du cours, chaque nouveau passage change les chiffres, les réponses, les pièges et les explications.

**Couples de calcul (C) :** a de 2 à 10, n au moins 2, aⁿ ≤ 1 000, sans le couple 2².

| Gabarit | Question | Tirage | Réponse | Pièges |
| --- | --- | --- | --- | --- |
| G1 | Écrire aⁿ en produit | a de 2 à 9, n de 2 à 5, a ≠ n, sans 2⁴ ni 4² | n facteurs a | a facteurs n ; a × n ; a + n |
| G2 | Écrire un produit en puissance | comme G1 | aⁿ | nᵃ ; a × n |
| G3 | Nommer base et exposant | comme G1 | a et n | les deux inversés |
| G4 | Dire « a au carré / au cube » | a de 2 à 12, n = 2 ou 3 | carré ou cube | l'autre mot |
| G5 | Juger ou corriger une écriture | comme G1, vraie ou fausse au hasard | selon le tirage | aⁿ = a × n ; nᵃ |
| G6 | Trouver l'intrus | un couple de C | l'écriture a × n | trois écritures égales à aⁿ |
| G7 | Calculer aⁿ | C | aⁿ | a × n ; a + n |
| G8 | Trouver l'exposant | C | n | n − 1 ; n + 1 |
| G9 | Trouver la base | C, avec n = 2 ou 3 | a | a − 1 ; a + 1 |
| G10 | Comparer aⁿ et nᵃ | paires {2 ; 3}, {2 ; 5} à {2 ; 9}, {3 ; 4} à {3 ; 6} | la plus grande | l'autre ; « égales » |
| G11 | Ranger 4 puissances | 4 couples de C aux résultats différents | ordre croissant |  |
| G12 | Calculer « a au carré / au cube » | a de 2 à 12 (carré) ou à 10 (cube), sans 2² | aⁿ | a × n ; a + n |
| G13 | Calculer une puissance de 10 | 10ⁿ, n de 2 à 6 | 10ⁿ | 10 × n ; 10 + n ; un zéro de trop ou de moins |
| P1 | Nénuphars (double ou triple) | facteur 2 ou 3, 3 à 6 jours | aⁿ | a × n |
| P2 | Secret | a de 2 à 5, tour 2 à 5, aⁿ ≤ 1 000, sans a = 2 au tour 2 (a × n donnerait la bonne réponse) | aⁿ | a × n ; total cumulé |
| P3 | Coffres, sacs, billes | a de 2 à 9 | a³ | a × 3 ; a² |
| P4 | Cube de petits cubes | arête de 2 à 9 | a³ | a × 3 ; a² |

### Règles de tirage

- Un nouvel essai évite les valeurs déjà vues par l'élève, gabarit par gabarit.
- Quand toutes les possibilités sont épuisées, la plus ancienne revient en premier.
- Un piège n'est jamais égal à la bonne réponse. Dans un QCM, les propositions sont toutes différentes. Pour une réponse saisie, deux pièges qui tombent sur le même nombre partagent leur explication (cas de P3 et P4 avec a = 3 : a × 3 = a² = 9).
- Deux questions d'un même essai n'utilisent jamais la même puissance : aucune ne donne la réponse d'une autre.
- Chaque essai enregistre sa graine : les valeurs restent fixes tant que l'essai dure.
- L'ordre des propositions est mélangé à chaque essai.
- Chaque piège a sa propre explication, remplie avec les valeurs tirées.

## 5. Réverbères 5 et 6 : DM et contrôle

Le DM se fait à son rythme ; le contrôle se fait d'une traite. Les deux comptent 10 questions à 1 point, et se refont à volonté.

| Question | DM | Contrôle |
| --- | --- | --- |
| 1 | Écrire en produit (G1, QCM) | Écrire en produit (G1, QCM) |
| 2 | Écrire en puissance (G2, trous) | Écrire en puissance (G2, trous) |
| 3 | Base et exposant (G3, trous) | Base et exposant (G3, trous) |
| 4 | Calculer (G7, saisie) | Calculer (G7, saisie) |
| 5 | Calculer (G7, saisie) | Calculer (G7, saisie) |
| 6 | Trouver l'exposant (G8, saisie) | « Au carré / au cube » à calculer (G12, saisie) |
| 7 | Ranger (G11, ordre) | Puissance de 10 (G13, saisie) |
| 8 | Problème (P1 ou P2) | Trouver la base (G9, saisie) |
| 9 | Problème (P3 ou P4) | Comparer (G10, QCM) |
| 10 | Explication rédigée (G1, question ouverte) | Problème (P4) |

Question 10 du DM : le point est acquis à partir de 2 critères sur 3 (proposition). L'analyse a lieu au rendu, avec la mention « elle peut se tromper » et le secours par mots-clés.

### Règles

| Situation | DM | Contrôle |
| --- | --- | --- |
| Durée | libre | libre, mais en une seule fois |
| Revenir et modifier | oui, jusqu'au rendu | oui, jusqu'à TERMINER |
| Aller sur une autre appli, appel, écran verrouillé | rien ne change | rien ne change |
| Toucher ✕ | sauvegarde et sortie | confirmation, puis tout est perdu |
| Appli fermée complètement ou coupée | reprise avec les mêmes valeurs | retour à la question 1, nouvelles valeurs |
| Validation | RENDRE MON DM, avec confirmation | TERMINER L'EXAMEN |
| Correction | après le rendu | après la fin |
| Nouvel essai | nouvelles valeurs | nouvelles valeurs |

Avant le contrôle, Rainette dit : « Une fois entré dans le contrôle, tu dois aller jusqu'au bout. Si tu le quittes, tu recommenceras depuis le début. »

- Les écrans reprennent ceux des examens : pastilles pour sauter à une question, ←, scène de nuit, jauge, liste « À revoir ».
- Aucun chronomètre ni surveillance des sorties de l'appli.
- Les réponses du contrôle restent en mémoire, sans sauvegarde de reprise.
- Le retour Android revient à la question précédente ; à la première, il demande confirmation avant de quitter.
- Un téléphone peut fermer seul une appli en arrière-plan : le contrôle est alors perdu. À tester sur de vrais appareils.

## 6. Lumières et lueurs

Le réverbère garde son meilleur niveau : 1, 2 ou 3 étoiles, et le platine avec 10 sur 10. Sur le sentier, le halo lumineux du réverbère prend la forme d'étoiles projetées au sol, centrées sur le chemin ; le platine est une seule étoile plus grosse, de couleur platine. Les montants sont des propositions.

| Niveau | Note sur 10 | 1er essai | Essai sans progrès |
| --- | --- | --- | --- |
| Éteint | 0 à 4 | 10 | 2 |
| 1 étoile | 5 ou 6 | 40 | 8 |
| 2 étoiles | 7 ou 8 | 70 | 14 |
| 3 étoiles | 9 | 100 | 20 |
| Platine | 10 | 150 | 30 |

- **Progrès :** l'élève gagne l'écart entre la nouvelle et la meilleure lumière, plus 15 lueurs.
- **Sans progrès** (même lumière ou moins bien) : il gagne 20 % de la valeur du premier essai.
- Le progrès se mesure à la lumière : passer de 5 à 6 reste à 1 étoile.
- Refaire n'enlève jamais de lueurs ni de lumière.
- Un contrôle abandonné ne rapporte rien et ne change pas le record.
- La règle vaut pour le DM et pour le contrôle.
- Le platine à 10/10 vaut pour les notions ; les examens de chapitre le gardent au 20/20.
- Le DM et le contrôle gardent chacun leur record.

Exemple : 1 étoile (40), puis 2 étoiles (45), puis 1 étoile (8), puis le platine (95), puis le platine (30).

| Cas | Message de Rainette |
| --- | --- |
| Progrès | « Ton réverbère passe à 2 étoiles ! » (ou « Tu gagnes l'étoile de platine ! ») |
| Même lumière | « Tu confirmes ! » |
| Moins bien | « Ta meilleure lumière reste allumée. Bel entraînement ! » |

## 7. Rappels espacés de N1 (reportés)

**Non implémenté** : la répétition sera traitée plus tard. Le contenu ci-dessous reste une intention.

Chaque rappel monte d'une marche, avec des valeurs nouvelles tirées des mêmes gabarits.

| Rappel | Marche | Exemple | Gabarit |
| --- | --- | --- | --- |
| J0 | Reconnaître | Choisir l'écriture de 9² en produit | G1 |
| J1 | Compléter | 8 × 8 × 8 × 8 = ▢^▢ | G2 |
| J7 | Saisir | Calculer 2⁴ | G7 |
| J30 | Utiliser en contexte | Un problème de nénuphars ou de secret | P1, P2 |
| J180 | Expliquer | « Pourquoi 2³ n'est-il pas égal à 3² ? » | G10 |

| Résultat | Effet |
| --- | --- |
| Réussi du premier coup | intervalle et marche suivants |
| Réussi avec aide ou après hésitation | même intervalle, même marche |
| Raté | retour à J1, une marche plus bas, cours consultable |

- Le mini-quiz J0 se joue à la sortie du réverbère 1.
- Les intervalles partent du dernier rappel (proposition).
- Les questions ratées au DM ou au contrôle rejoignent les rappels.

## 8. Modèle de données

Le modèle est celui du code (`src/components/lesson/notion/`).

| Élément | Rôle | Fichier |
| --- | --- | --- |
| `Notion`, `Reverbere`, `Source` | Une notion est une liste de réverbères ; chaque étape est fixe ou tirée d'un gabarit dans un format donné | `notion/types.ts` |
| `Gabarit` | Liste **finie** de tirages, clé, puissances utilisées, un générateur par format | `notion/gabarits.ts` |
| `choisir`, `construire` | Choix des valeurs (graine, valeurs déjà vues), puis reconstruction à l'identique | `notion/tirage.ts` |
| Contenu de N1 | Cours en dur et composition des 6 réverbères | `notion/n1.ts` |
| Parcs de notions | Clé du parc vers la liste des notions | `notion/index.ts` |
| DM et contrôle | Écrans, correction, lumières et lueurs | `components/evaluation/` |
| Progression | `vus` (valeurs par gabarit), `records` (meilleure lumière), `dm` (essai en cours ou rendu) | `lib/progress.ts` |

- Le contrôle n'est gardé qu'en mémoire : le fermer suffit à le perdre. Ses valeurs sont marquées vues dès l'entrée.
- Ajouter une notion : écrire ses gabarits et son fichier, puis l'ajouter à son parc.

## 9. Critères d'acceptation et points ouverts

La notion est prête quand ces vérifications passent.

- [ ] Le réverbère 1 affiche toujours le même contenu.
- [ ] Deux passages d'un réverbère 2 à 6 donnent des valeurs différentes.
- [ ] Réponses, pièges et explications correspondent aux valeurs tirées, testés sur tous les tirages possibles.
- [ ] Un DM fermé puis rouvert garde ses valeurs et ses réponses.
- [ ] Un contrôle survit à un passage sur une autre appli, hors coupure par le téléphone.
- [ ] Un contrôle fermé repart à la question 1 avec de nouvelles valeurs.
- [ ] Aucune correction n'apparaît avant le rendu ou la fin.
- [ ] Les lueurs suivent l'exemple de la section 6.

### Tranché

- Les lueurs du DM s'appliquent aussi au contrôle.
- Paliers confirmés : 5, 7, 9, et platine à 10.
- Les réverbères se débloquent dans l'ordre ; un DM rendu ou un contrôle terminé débloque la suite, quelle que soit la note. Les réverbères allumés restent rejouables.

### À trancher

- Faut-il réduire la consolation après plusieurs essais le même jour ?
- Combien de lueurs rapporte un réverbère 1 à 4 refait ? Aujourd'hui : autant que la première fois.
- Les répliques de la section 2 conviennent-elles ?
- Le contenu est à faire relire par un enseignant.
