# Les puissances (3ème) : document de relecture

Ce document rassemble le premier bloc du chapitre « Calculs numériques » de ParcCours, « Comprendre les puissances » : 8 notions, soit 42 leçons, exercices, devoirs maison (DM) et contrôles, puis un examen final sur 20. Il correspond au contenu de l'application au 1er janvier 2027, après une première relecture.

**La suite du chapitre n'est pas encore rédigée**, et n'est donc pas dans ce document : notation scientifique (N9 à N13), grandeurs et ordres de grandeur (N14 à N19), priorités opératoires (N20 à N22). Les mentions « N9 » ou « N20 » dans les périmètres y renvoient.

## Comment lire ce document

- **Les cours** sont reproduits mot pour mot.
- **Les exercices, DM, contrôles et l'examen** changent de valeurs à chaque essai. Ils sont montrés ici avec **un exemple tiré au sort par l'application**. Les valeurs possibles sont dans l'annexe, à la fin.
- **Le code gris** après une question, comme `N5-G2`, désigne le modèle de question. Il permet de la retrouver dans l'annexe.
- **Les messages d'erreur** d'un modèle sont donnés la première fois qu'il apparaît dans une leçon. En DM, en contrôle et à l'examen, l'élève ne voit que le corrigé, à la fin.
- **▢** est la case à remplir.
- **Rainette**, une grenouille, est la prof. **Gribouille**, la mascotte, pose les questions et se trompe parfois exprès : l'élève doit l'aider.

### Ce qu'il faut vérifier

- l'exactitude mathématique et le vocabulaire ;
- le niveau : est-ce adapté à une classe de 3ème ?
- les erreurs d'élèves choisies et la clarté des messages ;
- l'ordre des notions, et ce qui manque.

### Notation

| | DM et contrôle (sur 10) | Examen (sur 20) |
| --- | --- | --- |
| 1 étoile | à partir de 5 | à partir de 10 |
| 2 étoiles | à partir de 7 | à partir de 14 |
| 3 étoiles | à partir de 9 | à partir de 17 |
| Étoile de platine | 10 | 20 |

Chaque question vaut 1 point. Une question à rédiger est corrigée par une IA : elle est réussie à partir de 2 critères sur 3, dont le premier (le raisonnement), et seulement si la réponse ne contient pas d'erreur. Pour un problème, la puissance **et** son résultat doivent être justes, et la puissance doit traduire l'énoncé : 2⁴ n'est pas accepté à la place de 4².

## Sommaire

- **N1. Le sens de aⁿ** : Les puissances, un raccourci ; Écrire et lire les puissances ; Calculer et comparer ; Les problèmes de Rainette ; DM ; contrôle
- **N2. Les exposants 1 et 0** : Remonter le temps dans la mare ; Un facteur, ou aucun ? ; Petit retour en arrière ; DM ; contrôle
- **N3. Les exposants négatifs** : Avant le premier jour ; Du signe moins à la fraction ; Tout petit, mais positif ; Petit retour en arrière ; DM ; contrôle
- **N4. Les puissances de 10 en écriture décimale** : La loupe de Rainette ; Le bon nombre de zéros ; Petit retour en arrière ; DM ; contrôle
- **N5. Multiplier deux puissances de même base** : Trois jours, puis quatre ; Tous les facteurs bout à bout ; Petit retour en arrière ; DM ; contrôle
- **N6. Diviser deux puissances de même base** : Deux photos de la mare ; Haut moins bas ; Petit retour en arrière ; DM ; contrôle
- **N7. La puissance d'une puissance** : Des paquets de trois jours ; Des paquets de facteurs ; Petit retour en arrière ; DM ; contrôle
- **N8. Multiplier ou diviser avec le même exposant** : Feuilles et gouttes de rosée ; Même exposant, bases différentes ; Petit retour en arrière ; DM ; contrôle
- **L'examen des puissances** : Examen sur 20
- **Annexe** : les valeurs possibles de chaque modèle de question

---

## N1. Le sens de aⁿ

- **Inclus :** aⁿ comme produit de n facteurs égaux, base, exposant, « au carré », « au cube », calcul et comparaison.
- **Exclus :** a⁰, a¹, exposants négatifs, bases négatives, règles de calcul sur les puissances.
- **Piège principal :** multiplier la base par l'exposant (2³ = 6)

### 1. Cours : Les puissances, un raccourci

*Les nénuphars de Rainette doublent chaque jour : il faut un raccourci pour l'écrire.*

Phrase d'accueil : « Rainette connaît un super raccourci. On va la voir ? »

**Étape 1 · Dialogue à lire : L'histoire des nénuphars**

- Gribouille : « Rainette, il paraît que tes nénuphars sont un peu magiques ? »
- Rainette : « Presque ! Leur nombre double chaque jour. Aujourd'hui, j'en ai un seul. »
- Gribouille : « Et dans 5 jours, tu en auras combien ? »
- Rainette : « On multiplie : 2 × 2 × 2 × 2 × 2. »
- Gribouille : « Que c'est long à écrire… »
- Rainette : « Il existe un raccourci : les **puissances**. »

**Étape 2 · Carte notion : Un raccourci : la puissance**

- Rainette : « Regarde les nénuphars se multiplier, jour après jour ! »
- *(dessin animé : des nénuphars multipliés par 2 chaque jour, pendant 5 jours)*
- 2 × 2 × 2 × 2 × 2 s'écrit **2⁵** : 5 facteurs égaux à 2.

**Étape 3 · Carte notion : Base et exposant**

- Rainette : « Dans aⁿ, **a** est la base et **n** l'exposant : le nombre de facteurs. »
- *(dessin : 3⁴, avec la base et l'exposant légendés)*

**Étape 4 · Mot à écrire**

- **Question :** 3⁴ = 3 × 3 × 3 × 3. Dans 3⁴, 4 est l'▢
- **Réponse : exposant** → « 4 est l'exposant : il compte les facteurs égaux à 3. »
- Messages d'erreur :
  - base → « C'est l'inverse : la base est 3. »

**Étape 5 · Carte exemple : Trois exemples**

- Rainette : « La base peut être un petit nombre, 10, ou même un nombre à virgule ! »
- 3⁴ = 3 × 3 × 3 × 3 = **81**
- 10³ = 10 × 10 × 10 = **1 000**
- 0,5² = 0,5 × 0,5 = **0,25**

**Étape 6 · Choix multiple**

- **Question :** Complète : 5⁴ est égal à ▢
- Choix : 5 × 5 × 5 × 5 ; 4 × 4 × 4 × 4 × 4 ; 5 × 4 ; 5 + 4
- **Réponse : 5 × 5 × 5 × 5** → « 5⁴, c'est 4 facteurs égaux à 5. »
- Messages d'erreur :
  - 4 × 4 × 4 × 4 × 4 → « Tu as échangé la base et l'exposant. »
  - 5 × 4 → « L'exposant compte les facteurs, on ne multiplie pas par lui. »
  - 5 + 4 → « Une puissance est une multiplication répétée. »

**Étape 7 · Phrase à trous**

- **Question :** Dis-le avec une puissance : 7 × 7 × 7 = ▢ puissance ▢
- Mots proposés : 3 ; 21 ; 7
- **Réponse : 7, puis 3** → « 7 × 7 × 7, c'est « 7 puissance 3 », qu'on écrit 7³. »
- Indice : « D'abord le nombre répété, puis le nombre de facteurs. »
- Messages d'erreur :
  - 21 → « 21, c'est 7 × 3. Ici on compte les 7. »

**Étape 8 · Dialogue avec question : Aide Gribouille**

- Rainette : « À toi, Gribouille : combien vaut 4³ ? »
- Gribouille : « 4³, c'est 4 × 3, donc 12 ! »
- **Question :** « Aide Gribouille : combien vaut 4³ ? »
  - Choix : 12 ; 64
  - **Réponse : 64** → « Oui ! Trois facteurs égaux à 4. »
  - Si l'élève choisit 12 → « L'exposant compte les facteurs, on ne multiplie pas par lui. »
- Gribouille : « 4 × 4 × 4 = 64. J'ai compris ! »

**Étape 9 · Carte notion : Au carré, au cube**

- Rainette : « 5² se lit « 5 **au carré** » et 5³ « 5 **au cube** ». Les dessins disent pourquoi ! »
- *(dessin : un carré et un cube de côté 5)*

**Étape 10 · L'intrus**

- **Question :** Trouve l'intrus
- Choix : 3³ ; 27 ; 3 × 3 × 3 ; 3 × 3
- **Réponse : 3 × 3** → « 3 × 3 = 9, alors que les trois autres valent 27. »
- Messages d'erreur :
  - toute autre réponse → « Celle-ci vaut bien 27. Cherche celle qui vaut autre chose. »

**Étape 11 · Rainette fait le point**

- Rainette : « Une puissance, c'est une **multiplication répétée**. »
- Rainette : « La **base** dit quel nombre on répète. »
- Rainette : « L'**exposant** dit combien de fois il apparaît. »
- **Question à rédiger :** « Que veut dire 5³ ? »
- Critères vérifiés : Tu parles de multiplication ; Tu dis que 5 est répété ; Tu indiques 3 facteurs
- **Réponse proposée :** « 5³, c'est 5 × 5 × 5 : trois facteurs égaux à 5. »

**Étape 12 · À retenir**

- Pour n entier au moins égal à 2, aⁿ est le produit de n facteurs égaux à a.
- a est la **base**, n est l'**exposant**.
- a² se lit « a au carré », a³ « a au cube ».
- 2³ vaut **8**, et non 6.

### 2. Exercices : Écrire et lire les puissances

*Passer du produit à la puissance, et retour. Les valeurs changent à chaque passage.*

Phrase d'accueil : « On s'entraîne à lire les puissances ? »

**Défi 1 · Choix multiple** `G2`

- **Question :** 7 × 7 × 7 = ?
- Choix : 7 × 3 ; 7³ ; 3⁷
- **Réponse : 7³** → « Il y a 3 facteurs égaux à 7 : c'est 7³. »
- Messages d'erreur :
  - 7 × 3 → « L'exposant compte les facteurs, on ne multiplie pas par lui. »
  - 3⁷ → « Tu as échangé la base et l'exposant. »

**Défi 2 · Phrase à trous** `G3`

- **Question :** Base ou exposant ? 8⁵ a pour base ▢ et pour exposant ▢
- Mots proposés : 8 ; 40 ; 5
- **Réponse : 8, puis 5** → « La base 8 est le nombre répété, l'exposant 5 compte les facteurs. »
- Indice : « La base est en bas, l'exposant en haut à droite. »
- Messages d'erreur :
  - 5 → « 5 compte les facteurs : c'est l'exposant. »
  - 8 → « 8 est le nombre répété : c'est la base. »
  - 40 → « 40 n'apparaît pas dans 8⁵. »

**Défi 3 · Mot à écrire** `G4`

- **Question :** Comment lire 5² ? « 5 au ▢ »
- **Réponse : carré** → « 5² se lit « 5 au carré ». »
- Messages d'erreur :
  - cube → « « Au cube », c'est l'exposant 3. Ici l'exposant est 2. »

**Défi 4 · Mot à écrire** `G4`

- **Question :** Comment lire 12³ ? « 12 au ▢ »
- **Réponse : cube** → « 12³ se lit « 12 au cube ». »

**Défi 5 · Vrai ou faux** `G5`

- **Question :** Cette égalité est-elle vraie ? 2³ = 2 × 3
- **Réponse : Faux** → « 2³ = 2 × 2 × 2, et non 2 × 3. »

**Défi 6 · Choix multiple** `G1`

- **Question :** Quelle écriture est égale à 3² ?
- Choix : 2 × 2 × 2 ; 3 + 2 ; 3 × 2 ; 3 × 3
- **Réponse : 3 × 3** → « 3², c'est 2 facteurs égaux à 3. »
- Messages d'erreur :
  - 2 × 2 × 2 → « Tu as échangé la base et l'exposant. »
  - 3 + 2 → « Une puissance est une multiplication répétée, pas une addition. »
  - 3 × 2 → « L'exposant compte les facteurs, on ne multiplie pas par lui. »

**Défi 7 · Dialogue avec question : Aide Gribouille** `G5`

- Gribouille : « Rainette, j'ai écrit : 4 × 4 × 4 = 3⁴. C'est bon ? »
- **Question :** « Quelle est la bonne écriture ? »
  - Choix : 3⁴ ; 4³ ; 4 × 3
  - **Réponse : 4³** → « Oui ! 3 facteurs égaux à 4. »
  - Si l'élève choisit 3⁴ → « Tu as échangé la base et l'exposant. C'est 4 qui est répété. »
  - Si l'élève choisit 4 × 3 → « L'exposant compte les facteurs, on ne multiplie pas par lui. »
- Gribouille : « Merci ! La base, c'est le nombre que je répète. »

**Défi 8 · L'intrus** `G6`

- **Question :** Trouve l'intrus
- Choix : 3 × 3 × 3 × 3 × 3 × 3 ; 3⁶ ; 729 ; 3 × 6
- **Réponse : 3 × 6** → « 3 × 6 = 18, alors que les trois autres valent 729. »
- Messages d'erreur :
  - toute autre réponse → « Celle-ci vaut bien 729. Cherche celle qui vaut autre chose. »

**À retenir**

- aⁿ s'écrit en produit avec n facteurs égaux à a.
- La base est le nombre répété, l'exposant compte les facteurs.
- « Au carré » : exposant 2. « Au cube » : exposant 3.

### 3. Exercices : Calculer et comparer

*Calculer des puissances, retrouver un nombre caché et ranger les résultats.*

Phrase d'accueil : « Maintenant, on calcule ! »

**Défi 1 · Choix multiple** `G7`

- **Question :** 4² = ?
- Choix : 8 ; 16 ; 6
- **Réponse : 16** → « 4² = 4 × 4 = 16. »
- Messages d'erreur :
  - 8 → « L'exposant compte les facteurs, on ne multiplie pas par lui. »
  - 6 → « Une puissance est une multiplication répétée, pas une addition. »

**Défi 2 · Nombre à écrire** `G7`

- **Question :** Calcule : 5³ = ▢
- **Réponse : 125** → « 5³ = 5 × 5 × 5 = 125. »
- Indice : « Écris d'abord les 3 facteurs égaux à 5, puis multiplie de gauche à droite. »
- Messages d'erreur :
  - 8 → « Une puissance est une multiplication répétée, pas une addition. »
  - 15 → « L'exposant compte les facteurs, on ne multiplie pas par lui. »

**Défi 3 · Nombre à écrire** `G8`

- **Question :** Trouve l'exposant : 5<sup>▢</sup> = 625
- **Réponse : 4** → « 5 × 5 × 5 × 5 = 625 : 4 facteurs. »
- Indice : « Multiplie 5 par lui-même jusqu'à 625, en comptant les facteurs. »
- Messages d'erreur :
  - 3 → « Avec 3, on obtient 125 : il manque un facteur. »
  - 5 → « Avec 5, on obtient 3 125 : il y a un facteur de trop. »

**Défi 4 · Nombre à écrire** `G9`

- **Question :** Trouve la base : ▢³ = 64
- **Réponse : 4** → « 4³ = 4 × 4 × 4 = 64. »
- Indice : « Cherche un nombre qui, répété 3 fois dans une multiplication, donne 64. »
- Messages d'erreur :
  - 3 → « 3³ = 27 : c'est un peu trop petit. »
  - 5 → « 5³ = 125 : c'est un peu trop grand. »

**Défi 5 · Nombre à écrire** `G9`

- **Question :** Trouve la base : ▢² = 64
- **Réponse : 8** → « 8² = 8 × 8 = 64. »

**Défi 6 · Choix multiple** `G10`

- **Question :** Lequel est le plus grand ?
- Choix : 2³ ; Ils sont égaux ; 3²
- **Réponse : 3²** → « 3² = 9 et 2³ = 8. »
- Messages d'erreur :
  - 2³ → « Calcule les deux : 3² = 9 et 2³ = 8. »
  - Ils sont égaux → « Base et exposant ne s'échangent pas : 3² = 9 et 2³ = 8. »

**Défi 7 · À remettre dans l'ordre** `G11`

- **Question :** Range dans l'ordre croissant : 4⁴ ; 8³ ; 6³ ; 10³
- **Réponse : 6³ (= 216) ; 4⁴ (= 256) ; 8³ (= 512) ; 10³ (= 1 000)** → « 216 < 256 < 512 < 1 000. »
- Indice : « Calcule chaque puissance, puis range les résultats du plus petit au plus grand. »

**Défi 8 · Rainette fait le point** `G10`

- Rainette : « Attention : échanger la base et l'exposant change presque toujours le résultat. »
- Rainette : « Pour comparer, on écrit les multiplications, puis on calcule. »
- **Question à rédiger :** « Pourquoi 2⁶ et 6² sont-ils différents ? »
- Critères vérifiés : Tu parles de multiplications ; Tu dis que le nombre répété ou le nombre de facteurs change ; Tu compares les deux résultats
- **Réponse proposée :** « 2⁶ = 2 × 2 × 2 × 2 × 2 × 2 = 64, alors que 6² = 6 × 6 = 36. »

**À retenir**

- Pour calculer aⁿ, on multiplie n facteurs égaux à a.
- En général, aⁿ n'est pas égal à a × n.
- aⁿ et nᵃ sont en général différents.

### 4. Problèmes : Les problèmes de Rainette

*Quatre situations : écrire la bonne puissance, puis la calculer.*

Phrase d'accueil : « Rainette nous a préparé des problèmes. On les résout ensemble ? »

**Défi 1 · Problème** `P1`

- **Énoncé :** Il y a **1 nénuphar** au départ. Leur nombre **double** chaque jour. Combien y en a-t-il après **5 jours** ? *(avec un dessin)*
- L'élève écrit la puissance, puis la calcule.
- **Réponse : 2⁵** → « 2⁵ = 2 × 2 × 2 × 2 × 2 = 32 nénuphars. »
- Messages d'erreur :
  - 10 → « Chaque jour on multiplie par 2 : on n'ajoute pas 2 nénuphars. »

**Défi 2 · Problème** `P2`

- **Énoncé :** Rainette dit un secret à **4 amis**. Chacun le répète à 4 nouveaux amis, et ainsi de suite. Combien d'amis l'apprennent au **3ᵉ tour** ? *(avec un dessin)*
- L'élève écrit la puissance, puis la calcule.
- **Réponse : 4³** → « 4³ = 4 × 4 × 4 = 64 amis. »
- Messages d'erreur :
  - 12 → « À chaque tour, le nombre est multiplié par 4. »
  - 84 → « Là, tu as compté tous les tours. On demande seulement le 3ᵉ. »

**Défi 3 · Problème** `P3`

- **Énoncé :** **7 coffres** contiennent chacun **7 sacs** de **7 billes**. Combien y a-t-il de billes ? *(avec un dessin)*
- L'élève écrit la puissance, puis la calcule.
- **Réponse : 7³** → « 7³ = 7 × 7 × 7 = 343 billes. »
- Messages d'erreur :
  - 21 → « L'exposant compte les facteurs, on ne multiplie pas par lui. »
  - 49 → « Il manque un étage : les coffres, les sacs et les billes. »

**Défi 4 · Problème** `P4`

- **Énoncé :** Un grand cube a **2 petits cubes** sur chaque arête. Combien de petits cubes contient-il ? *(avec un dessin)*
- L'élève écrit la puissance, puis la calcule.
- **Réponse : 2³** → « 2³ = 2 × 2 × 2 = 8 petits cubes. »
- Messages d'erreur :
  - 4 → « Là, tu n'as compté qu'une seule couche. »
  - 6 → « L'exposant compte les facteurs, on ne multiplie pas par lui. »

**À retenir**

- Quand on multiplie plusieurs fois par le même nombre, on écrit une puissance.
- On cherche d'abord le nombre répété, puis le nombre de facteurs.
- On calcule à la fin.

### 5. DM : Devoir maison sur 10

*Dix questions, à ton rythme. Tes réponses sont gardées jusqu'à ce que tu rendes le devoir.*

Phrase d'accueil : « Prends ton temps, tu peux t'arrêter et revenir. »

**Question 1 · Choix multiple** `G1`

- **Question :** Quelle écriture est égale à 6⁴ ?
- Choix : 4 × 4 × 4 × 4 × 4 × 4 ; 6 × 6 × 6 × 6 ; 6 × 4 ; 6 + 4
- **Réponse : 6 × 6 × 6 × 6** → « 6⁴, c'est 4 facteurs égaux à 6. »

**Question 2 · Phrase à trous** `G2`

- **Question :** Écris ce produit avec une puissance : 6 × 6 × 6 = ▢ <sup>▢</sup>
- Mots proposés : 3 ; 6 ; 18
- **Réponse : 6, puis 3** → « 6 est répété 3 fois : 6³. »

**Question 3 · Phrase à trous** `G3`

- **Question :** Base ou exposant ? 5² a pour base ▢ et pour exposant ▢
- Mots proposés : 2 ; 5 ; 10
- **Réponse : 5, puis 2** → « La base 5 est le nombre répété, l'exposant 2 compte les facteurs. »

**Question 4 · Nombre à écrire** `G7`

- **Question :** Calcule : 3⁵ = ▢
- **Réponse : 243** → « 3⁵ = 3 × 3 × 3 × 3 × 3 = 243. »

**Question 5 · Nombre à écrire** `G12`

- **Question :** Calcule : 8 au carré = ▢
- **Réponse : 64** → « 8² = 8 × 8 = 64. »

**Question 6 · Nombre à écrire** `G8`

- **Question :** Trouve l'exposant : 9<sup>▢</sup> = 81
- **Réponse : 2** → « 9 × 9 = 81 : 2 facteurs. »

**Question 7 · À remettre dans l'ordre** `G11`

- **Question :** Range dans l'ordre croissant : 6² ; 3⁴ ; 2⁷ ; 7²
- **Réponse : 6² (= 36) ; 7² (= 49) ; 3⁴ (= 81) ; 2⁷ (= 128)** → « 36 < 49 < 81 < 128. »

**Question 8 · Problème** `P2`

- **Énoncé :** Rainette dit un secret à **5 amis**. Chacun le répète à 5 nouveaux amis, et ainsi de suite. Combien d'amis l'apprennent au **4ᵉ tour** ? *(avec un dessin)*
- L'élève écrit la puissance, puis la calcule.
- **Réponse : 5⁴** → « 5⁴ = 5 × 5 × 5 × 5 = 625 amis. »
- *Question tirée au sort parmi 2 modèles : `P1` des quantités qui se multiplient ; `P2` un secret qui se répand.*

**Question 9 · Problème** `P4`

- **Énoncé :** Un grand cube a **8 petits cubes** sur chaque arête. Combien de petits cubes contient-il ? *(avec un dessin)*
- L'élève écrit la puissance, puis la calcule.
- **Réponse : 8³** → « 8³ = 8 × 8 × 8 = 512 petits cubes. »
- *Question tirée au sort parmi 2 modèles : `P3` des groupes dans des groupes ; `P4` le volume d'un cube.*

**Question 10 · Question à rédiger** `G1`

- **Question à rédiger :** « Explique avec tes mots ce que veut dire 3². »
- Critères vérifiés : Tu parles de multiplication ; Tu dis que 3 est répété ; Tu indiques 2 facteurs
- **Réponse proposée :** « 3², c'est 3 × 3 : 2 facteurs égaux à 3. »

### 6. Contrôle : Contrôle sur 10

*Dix questions d'une traite, sans aide. La correction vient à la fin.*

Phrase d'accueil : « Une fois entré dans le contrôle, tu dois aller jusqu'au bout. Si tu le quittes, tu recommenceras depuis le début. »

**Question 1 · Choix multiple** `G1`

- **Question :** Quelle écriture est égale à 2³ ?
- Choix : 2 + 3 ; 3 × 3 ; 2 × 3 ; 2 × 2 × 2
- **Réponse : 2 × 2 × 2** → « 2³, c'est 3 facteurs égaux à 2. »

**Question 2 · Phrase à trous** `G2`

- **Question :** Écris ce produit avec une puissance : 3 × 3 = ▢ <sup>▢</sup>
- Mots proposés : 3 ; 2 ; 6
- **Réponse : 3, puis 2** → « 3 est répété 2 fois : 3². »

**Question 3 · Phrase à trous** `G3`

- **Question :** Base ou exposant ? 9⁴ a pour base ▢ et pour exposant ▢
- Mots proposés : 9 ; 36 ; 4
- **Réponse : 9, puis 4** → « La base 9 est le nombre répété, l'exposant 4 compte les facteurs. »

**Question 4 · Nombre à écrire** `G7`

- **Question :** Calcule : 9² = ▢
- **Réponse : 81** → « 9² = 9 × 9 = 81. »

**Question 5 · Nombre à écrire** `G7`

- **Question :** Calcule : 5² = ▢
- **Réponse : 25** → « 5² = 5 × 5 = 25. »

**Question 6 · Nombre à écrire** `G12`

- **Question :** Calcule : 5 au cube = ▢
- **Réponse : 125** → « 5³ = 5 × 5 × 5 = 125. »

**Question 7 · Nombre à écrire** `G8`

- **Question :** Trouve l'exposant : 10<sup>▢</sup> = 100
- **Réponse : 2** → « 10 × 10 = 100 : 2 facteurs. »

**Question 8 · Nombre à écrire** `G9`

- **Question :** Trouve la base : ▢³ = 729
- **Réponse : 9** → « 9³ = 9 × 9 × 9 = 729. »

**Question 9 · Choix multiple** `G10`

- **Question :** Lequel est le plus grand ?
- Choix : Ils sont égaux ; 2⁶ ; 6²
- **Réponse : 2⁶** → « 2⁶ = 64 et 6² = 36. »

**Question 10 · Problème** `P4`

- **Énoncé :** Un grand cube a **7 petits cubes** sur chaque arête. Combien de petits cubes contient-il ? *(avec un dessin)*
- L'élève écrit la puissance, puis la calcule.
- **Réponse : 7³** → « 7³ = 7 × 7 × 7 = 343 petits cubes. »

> **Remarques du relecteur sur N1 :**
>
> …

---

## N2. Les exposants 1 et 0

- **Inclus :** a¹ = a ; a⁰ = 1 pour a non nul ; retrouver un exposant 0, 1 ou 2
- **Exclus :** exposants négatifs (N3), règles de calcul sur les puissances (N5 à N8), calculs à plusieurs opérations (N20), bases négatives (N22), le cas 0⁰ (on dit seulement « a non nul »)
- **Piège principal :** croire que a⁰ = 0. Pièges secondaires : a⁰ = a et a¹ = 1

### 7. Cours : Remonter le temps dans la mare

*Que se passe-t-il quand l'exposant vaut 1 ou 0 ? Les nénuphars de Rainette donnent la réponse.*

Phrase d'accueil : « Et si on remontait le temps dans la mare de Rainette ? »

**Étape 1 · Dialogue à lire : Remonter le temps**

- Gribouille : « Rainette, tes nénuphars doublent toujours chaque jour ? »
- Rainette : « Oui ! Après 3 jours, j'en avais 2³, c'est-à-dire 8. »
- Gribouille : « Et après un seul jour ? »
- Rainette : « 2¹. L'exposant 1 dit qu'il y a un seul facteur. »
- Gribouille : « Et au tout début, après 0 jour ? 2⁰… il n'y avait rien ? »
- Rainette : « Si, souviens-toi : j'avais déjà un nénuphar ! Remontons le temps pour comprendre les **exposants 1 et 0**. »

**Étape 2 · Carte notion : Un seul facteur**

- Rainette : « Au jour 1, il n'y a qu'un seul facteur ! »
- *(dessin animé : des nénuphars multipliés par 2 chaque jour, pendant 3 jours)*
- 2¹ = 2. Pour tout nombre a, **a¹ est égal à a**.

**Étape 3 · Choix multiple**

- **Question :** 7¹ = ?
- Choix : 1 ; 7 ; 8 ; 0
- **Réponse : 7** → « 7¹, c'est un seul facteur égal à 7. »
- Messages d'erreur :
  - 1 → « 1, c'est l'exposant : il compte les facteurs. Ici, le seul facteur est 7. »
  - 8 → « 8, c'est 7 + 1. L'exposant ne s'ajoute pas à la base. »
  - 0 → « Il y a bien un facteur : 7. Le résultat n'est pas nul. »

**Étape 4 · Carte exemple : On remonte le temps**

- Rainette : « Un jour en arrière, l'exposant perd 1 et le nombre de nénuphars est **divisé par 2**. »
- Jour 3 : 2³ = **8**
- Jour 2 : 2² = 8 ÷ 2 = **4**
- Jour 1 : 2¹ = 4 ÷ 2 = **2**
- Départ : 2⁰ = 2 ÷ 2 = **1**

**Étape 5 · Phrase à trous**

- **Question :** À toi de descendre les marches : 3² = 9, puis 3¹ = ▢, puis 3⁰ = ▢
- Mots proposés : 0 ; 1 ; 3
- **Réponse : 3, puis 1** → « 9 ÷ 3 = 3, puis 3 ÷ 3 = 1. »
- Indice : « Quand l'exposant perd 1, on divise par 3. »
- Messages d'erreur :
  - 0 → « On divise par 3 à chaque marche : 9 ÷ 3, puis 3 ÷ 3. On n'arrive jamais à 0. »

**Étape 6 · Carte notion : L'exposant 0**

- Rainette : « Ça marche avec tous les nombres, sauf 0 : on dit « a **non nul** ». »
- Pour tout nombre a non nul, **a⁰ est égal à 1**.
- 5⁰ = **1**
- 10⁰ = **1**
- 0,5⁰ = **1**

**Étape 7 · Dialogue avec question : Aide Gribouille**

- Rainette : « À toi, Gribouille : combien vaut 9⁰ ? »
- Gribouille : « Zéro facteur, donc zéro. 9⁰ = 0 ! »
- **Question :** « Aide Gribouille : combien vaut 9⁰ ? »
  - Choix : 0 ; 1 ; 9
  - **Réponse : 1** → « Oui ! Un nombre non nul à la puissance 0 vaut 1. »
  - Si l'élève choisit 0 → « Pour passer de 9¹ à 9⁰, on divise par 9 : 9 ÷ 9 ne fait pas 0. »
  - Si l'élève choisit 9 → « 9, c'est 9¹ : un facteur. Avec l'exposant 0, il n'y en a plus. »
- Gribouille : « 81, puis 9, puis 1 : on divise par 9 à chaque fois. J'ai compris ! »

**Étape 8 · Nombre à écrire**

- **Question :** Calcule : 10⁰ = ▢
- **Réponse : 1** → « 10⁰ = 1, comme pour tout nombre non nul. »
- Indice : « Pars de 10¹ = 10, puis divise par 10. »
- Messages d'erreur :
  - 0 → « L'exposant est 0, mais pas le résultat. Pense à 10 ÷ 10. »
  - 10 → « 10, c'est 10¹. Ici, l'exposant est 0. »

**Étape 9 · L'intrus**

- **Question :** Trouve l'intrus
- Choix : 8⁰ ; 15⁰ ; 8¹ ; 100⁰
- **Réponse : 8¹** → « 8¹ = 8, alors que les trois autres valent 1. »
- Messages d'erreur :
  - toute autre réponse → « Celle-ci vaut 1, comme deux autres. Cherche celle qui vaut autre chose. »

**Étape 10 · Carte notion : Ne les confonds pas**

- Rainette : « Pense à la mare : au départ, il y a **1** nénuphar, pas 0 ! »
- 6¹ = **6** : un seul facteur.
- 6⁰ = **1** : aucun facteur, on reste au 1 de départ.

**Étape 11 · Rainette fait le point**

- Rainette : « Quand l'exposant perd 1, on **divise par la base**. »
- Rainette : « Avec l'exposant 1, il reste **un seul facteur** : le nombre lui-même. »
- Rainette : « Divise encore une fois : un nombre non nul divisé par lui-même donne **1**. »
- **Question à rédiger :** « Pourquoi 2⁰ vaut-il 1, et pas 0 ? »
- Critères vérifiés : Tu parles de diviser par 2, ou du nénuphar de départ ; Tu pars de 2¹ = 2, ou du jour 0 ; Tu conclus que le résultat est 1
- **Réponse proposée :** « 2¹ = 2. Pour passer à 2⁰, on divise par 2 : 2 ÷ 2 = 1. C'est le nénuphar du départ ! »

**Étape 12 · À retenir**

- a¹ est égal à a : un seul facteur.
- a⁰ est égal à **1**, pour tout nombre a non nul.
- Quand l'exposant perd 1, on divise par a.
- 5⁰ vaut **1**, et non 0.

### 8. Exercices : Un facteur, ou aucun ?

*Calculer avec les exposants 1 et 0, sans tomber dans le piège du zéro.*

Phrase d'accueil : « Exposant 1, exposant 0… cette fois, je ne me trompe plus ! »

**Défi 1 · Choix multiple** `N2-G1`

- **Question :** 7¹ = ?
- Choix : 7 ; 0 ; 8 ; 1
- **Réponse : 7** → « Un seul facteur : 7¹ = 7. »
- Messages d'erreur :
  - 0 → « Il y a bien un facteur : 7. »
  - 8 → « L'exposant ne s'ajoute pas à la base. »
  - 1 → « 1, c'est l'exposant. Le seul facteur est 7. »

**Défi 2 · Choix multiple** `N2-G2`

- **Question :** 3⁰ = ?
- Choix : 0 ; 3 ; 1
- **Réponse : 1** → « 3⁰ = 1. Un nombre non nul à la puissance 0 vaut 1. »
- Messages d'erreur :
  - 0 → « L'exposant est 0, mais pas le résultat : 3 ÷ 3 = 1. »
  - 3 → « 3, c'est 3¹. Ici, l'exposant est 0. »

**Défi 3 · Vrai ou faux** `N2-G4`

- **Question :** Cette égalité est-elle vraie ? 6⁰ = 0
- **Réponse : Faux** → « 6⁰ = 1, et non 0. »

**Défi 4 · Phrase à trous** `N2-G6`

- **Question :** Descends les marches : 5² = 25, puis 5¹ = ▢, puis 5⁰ = ▢
- Mots proposés : 1 ; 0 ; 5
- **Réponse : 5, puis 1** → « 25 ÷ 5 = 5, puis 5 ÷ 5 = 1. »
- Indice : « Quand l'exposant perd 1, on divise par 5. »
- Messages d'erreur :
  - 0 → « On divise par 5 à chaque marche : on n'arrive jamais à 0. »

**Défi 5 · Nombre à écrire** `N2-G3`

- **Question :** Trouve l'exposant : 4<sup>▢</sup> = 1
- **Réponse : 0** → « 4⁰ = 1. »
- Indice : « Descends les marches : 4² = 16, puis divise par 4 à chaque marche. »
- Messages d'erreur :
  - 1 → « Avec 1, on obtient 4. »
  - 2 → « Avec 2, on obtient 16. »

**Défi 6 · Dialogue avec question : Aide Gribouille** `N2-G7`

- Rainette : « Gribouille, combien vaut 10⁰ ? »
- Gribouille : « Zéro facteur, donc 10⁰ = 0 ! »
- **Question :** « Aide Gribouille : combien vaut 10⁰ ? »
  - Choix : 10 ; 0 ; 1
  - **Réponse : 1** → « Oui ! Un nombre non nul à la puissance 0 vaut 1. »
  - Si l'élève choisit 10 → « 10, c'est 10¹. Ici, l'exposant est 0. »
  - Si l'élève choisit 0 → « Zéro facteur ne veut pas dire résultat zéro : 10 ÷ 10 = 1. »
- Gribouille : « 10 ÷ 10 = 1. Merci, j'ai compris ! »

**Défi 7 · L'intrus** `N2-G5`

- **Question :** Trouve l'intrus
- Choix : 11¹ ; 2⁰ ; 12⁰ ; 7⁰
- **Réponse : 11¹** → « 11¹ = 11, alors que les trois autres valent 1. »
- Messages d'erreur :
  - toute autre réponse → « Celle-ci vaut 1, comme deux autres. Cherche celle qui vaut autre chose. »

**Défi 8 · Choix multiple** `N2-P1`

- **Question :** Il y a 1 nénuphar au départ. Chaque jour, leur nombre est multiplié par 4. Quelle puissance donne leur nombre **après 1 jour** ?
- Choix : 4⁰ ; 4² ; 4¹
- **Réponse : 4¹** → « Après 1 jour, on a multiplié une seule fois par 4 : 4¹ = 4 nénuphars. »
- Messages d'erreur :
  - 4⁰ → « Celle-ci donne le nombre de nénuphars au départ. »
  - 4² → « Celle-ci donne le nombre de nénuphars après 2 jours. »

**À retenir**

- Exposant 1 : le nombre lui-même.
- Exposant 0 : toujours 1, si le nombre n'est pas nul.
- L'exposant 0 ne donne jamais 0.

### 9. Exercices : Petit retour en arrière

*Quelques défis sur le sens de a puissance n, vu juste avant.*

Phrase d'accueil : « Avant le devoir, on vérifie qu'on n'a rien oublié ? »

**Défi 1 · Phrase à trous** `G3`

- **Question :** Base ou exposant ? 3⁵ a pour base ▢ et pour exposant ▢
- Mots proposés : 5 ; 15 ; 3
- **Réponse : 3, puis 5** → « La base 3 est le nombre répété, l'exposant 5 compte les facteurs. »

**Défi 2 · Vrai ou faux** `G5`

- **Question :** Cette égalité est-elle vraie ? 6⁵ = 6 × 6 × 6 × 6 × 6
- **Réponse : Vrai** → « Oui : 5 facteurs égaux à 6. »

**Défi 3 · Nombre à écrire** `G7`

- **Question :** Calcule : 10² = ▢
- **Réponse : 100** → « 10² = 10 × 10 = 100. »

**Défi 4 · L'intrus** `G6`

- **Question :** Trouve l'intrus
- Choix : 2 × 7 ; 128 ; 2 × 2 × 2 × 2 × 2 × 2 × 2 ; 2⁷
- **Réponse : 2 × 7** → « 2 × 7 = 14, alors que les trois autres valent 128. »

**Défi 5 · Nombre à écrire** `G8`

- **Question :** Trouve l'exposant : 2<sup>▢</sup> = 64
- **Réponse : 6** → « 2 × 2 × 2 × 2 × 2 × 2 = 64 : 6 facteurs. »

**Défi 6 · Choix multiple** `G10`

- **Question :** Lequel est le plus grand ?
- Choix : 2³ ; 3² ; Ils sont égaux
- **Réponse : 3²** → « 3² = 9 et 2³ = 8. »

**À retenir**

- Pour n entier au moins égal à 2, aⁿ est le produit de n facteurs égaux à a.
- En général, aⁿ n'est pas égal à a × n.
- Échanger la base et l'exposant change presque toujours le résultat.

### 10. DM : Devoir maison sur 10

*Dix questions sur cette notion et sur les précédentes, à ton rythme. Tes réponses sont gardées jusqu'à ce que tu rendes le devoir.*

Phrase d'accueil : « Prends ton temps, tu peux t'arrêter et revenir. »

**Question 1 · Phrase à trous** `G2`

- **Question :** Écris ce produit avec une puissance : 9 × 9 × 9 × 9 × 9 = ▢ <sup>▢</sup>
- Mots proposés : 45 ; 5 ; 9
- **Réponse : 9, puis 5** → « 9 est répété 5 fois : 9⁵. »

**Question 2 · Nombre à écrire** `G7`

- **Question :** Calcule : 5⁴ = ▢
- **Réponse : 625** → « 5⁴ = 5 × 5 × 5 × 5 = 625. »

**Question 3 · Nombre à écrire** `G8`

- **Question :** Trouve l'exposant : 7<sup>▢</sup> = 49
- **Réponse : 2** → « 7 × 7 = 49 : 2 facteurs. »

**Question 4 · Nombre à écrire** `G9`

- **Question :** Trouve la base : ▢² = 100
- **Réponse : 10** → « 10² = 10 × 10 = 100. »

**Question 5 · Choix multiple** `G10`

- **Question :** Lequel est le plus grand ?
- Choix : 6³ ; 3⁶ ; Ils sont égaux
- **Réponse : 3⁶** → « 3⁶ = 729 et 6³ = 216. »

**Question 6 · Problème** `P2`

- **Énoncé :** Rainette dit un secret à **3 amis**. Chacun le répète à 3 nouveaux amis, et ainsi de suite. Combien d'amis l'apprennent au **5ᵉ tour** ? *(avec un dessin)*
- L'élève écrit la puissance, puis la calcule.
- **Réponse : 3⁵** → « 3⁵ = 3 × 3 × 3 × 3 × 3 = 243 amis. »
- *Question tirée au sort parmi 2 modèles : `P1` des quantités qui se multiplient ; `P2` un secret qui se répand.*

**Question 7 · Phrase à trous** `N2-G6`

- **Question :** Descends les marches : 4² = 16, puis 4¹ = ▢, puis 4⁰ = ▢
- Mots proposés : 0 ; 1 ; 4
- **Réponse : 4, puis 1** → « 16 ÷ 4 = 4, puis 4 ÷ 4 = 1. »

**Question 8 · Nombre à écrire** `N2-G3`

- **Question :** Trouve l'exposant : 3<sup>▢</sup> = 9
- **Réponse : 2** → « 3² = 9. »

**Question 9 · À remettre dans l'ordre** `N2-G8`

- **Question :** Range dans l'ordre croissant : 12⁰ ; 11¹ ; 5²
- **Réponse : 12⁰ (= 1) ; 11¹ (= 11) ; 5² (= 25)** → « 1 < 11 < 25. »

**Question 10 · Question à rédiger** `N2-G2`

- **Question à rédiger :** « Pourquoi 7⁰ est-il égal à 1, et pas à 0 ? »
- Critères vérifiés : Tu parles de diviser par 7, ou du nénuphar de départ ; Tu pars de 7¹ = 7, ou du jour 0 ; Tu conclus que le résultat est 1
- **Réponse proposée :** « 7¹ = 7. Pour passer à 7⁰, on divise par 7 : 7 ÷ 7 = 1. »

### 11. Contrôle : Contrôle sur 10

*Dix questions d'une traite, sans aide. La correction vient à la fin.*

Phrase d'accueil : « Une fois entré dans le contrôle, tu dois aller jusqu'au bout. Si tu le quittes, tu recommenceras depuis le début. »

**Question 1 · Nombre à écrire** `N2-G1`

- **Question :** Calcule : 8¹ = ▢
- **Réponse : 8** → « Un seul facteur : 8¹ = 8. »

**Question 2 · Nombre à écrire** `N2-G2`

- **Question :** Calcule : 13⁰ = ▢
- **Réponse : 1** → « 13⁰ = 1. Un nombre non nul à la puissance 0 vaut 1. »

**Question 3 · Vrai ou faux** `N2-G4`

- **Question :** Cette égalité est-elle vraie ? 4⁰ = 0
- **Réponse : Faux** → « 4⁰ = 1, et non 0. »

**Question 4 · Phrase à trous** `N2-G6`

- **Question :** Descends les marches : 10² = 100, puis 10¹ = ▢, puis 10⁰ = ▢
- Mots proposés : 10 ; 1 ; 0
- **Réponse : 10, puis 1** → « 100 ÷ 10 = 10, puis 10 ÷ 10 = 1. »

**Question 5 · Nombre à écrire** `N2-G3`

- **Question :** Trouve l'exposant : 9<sup>▢</sup> = 9
- **Réponse : 1** → « 9¹ = 9. »

**Question 6 · L'intrus** `N2-G5`

- **Question :** Trouve l'intrus
- Choix : 3¹ ; 11⁰ ; 7⁰ ; 12⁰
- **Réponse : 3¹** → « 3¹ = 3, alors que les trois autres valent 1. »

**Question 7 · Choix multiple** `N2-G2`

- **Question :** 2⁰ = ?
- Choix : 1 ; 2 ; 0
- **Réponse : 1** → « 2⁰ = 1. Un nombre non nul à la puissance 0 vaut 1. »

**Question 8 · Nombre à écrire** `N2-G3`

- **Question :** Trouve l'exposant : 4<sup>▢</sup> = 4
- **Réponse : 1** → « 4¹ = 4. »

**Question 9 · À remettre dans l'ordre** `N2-G8`

- **Question :** Range dans l'ordre croissant : 6¹ ; 8⁰ ; 5²
- **Réponse : 8⁰ (= 1) ; 6¹ (= 6) ; 5² (= 25)** → « 1 < 6 < 25. »

**Question 10 · Choix multiple** `N2-P1`

- **Question :** Il y a 1 nénuphar au départ. Chaque jour, leur nombre est multiplié par 6. Quelle puissance donne leur nombre **au départ** ?
- Choix : 6² ; 6¹ ; 6⁰
- **Réponse : 6⁰** → « Au départ, 0 jour est passé : 6⁰ = 1 nénuphar. »

> **Remarques du relecteur sur N2 :**
>
> …

---

## N3. Les exposants négatifs

- **Inclus :** a⁻ⁿ = 1/aⁿ pour a non nul ; a⁻¹ = 1/a (l'inverse de a) ; passer d'une écriture à l'autre, calculer, comparer à 0 et à 1
- **Exclus :** écriture décimale des puissances de 10, comme 10⁻³ = 0,001 (N4) ; règles de calcul sur les puissances (N5 à N8) ; bases négatives (N22)
- **Piège principal :** croire que le résultat est négatif (2⁻³ = −8). Pièges secondaires : 2⁻³ = −6 et 2⁻³ = 1/6

### 12. Cours : Avant le premier jour

*Que se passe-t-il quand l'exposant passe sous zéro ? La feuille de Rainette donne la réponse.*

Phrase d'accueil : « On a remonté le temps jusqu'au départ. Et si on allait encore avant ? »

**Étape 1 · Dialogue à lire : La feuille d'avant le départ**

- Gribouille : « Rainette, au départ tu avais 2⁰, donc 1 nénuphar. Et avant ? »
- Rainette : « Avant, sa feuille grandissait encore. Sa surface doublait chaque jour ! »
- Gribouille : « Donc la veille, il n'y avait qu'une moitié de feuille ? »
- Rainette : « Exactement. Et le jour d'avant, la moitié de cette moitié : un quart. »
- Gribouille : « Un jour avant 0, c'est −1… On peut écrire 2⁻¹ ? »
- Rainette : « Oui ! Ce sont les **exposants négatifs**. Continuons à descendre. »

**Étape 2 · Carte exemple : On continue à descendre**

- Rainette : « Quand l'exposant perd 1, on **divise par 2**. Même sous zéro ! »
- 2² = **4**
- 2¹ = 4 ÷ 2 = **2**
- 2⁰ = 2 ÷ 2 = **1**
- 2⁻¹ = 1 ÷ 2 = **1/2**
- 2⁻² = 1/2 ÷ 2 = **1/4**

**Étape 3 · Phrase à trous**

- **Question :** À toi de descendre sous zéro : 3⁰ = 1, puis 3⁻¹ = ▢, puis 3⁻² = ▢
- Mots proposés : 1/9 ; −3 ; 1/3
- **Réponse : 1/3, puis 1/9** → « 1 ÷ 3 = 1/3, puis 1/3 ÷ 3 = 1/9. »
- Indice : « Quand l'exposant perd 1, on divise par 3. »
- Messages d'erreur :
  - −3 → « On divise par 3 à chaque marche : 1 ÷ 3 est petit, mais positif. »
  - 1/3 → « Descends une marche à la fois : 1 ÷ 3, puis encore ÷ 3. »
  - 1/9 → « Descends une marche à la fois : 1 ÷ 3, puis encore ÷ 3. »

**Étape 4 · Carte notion : L'exposant négatif**

- Rainette : « Le signe moins de l'exposant veut dire « **1 divisé par** ». »
- Pour tout nombre a non nul, **a⁻ⁿ est égal à 1/aⁿ**.

**Étape 5 · Choix multiple**

- **Question :** Complète : 5⁻² est égal à ▢
- Choix : −5² ; 5² ; 1/5² ; 1/(5 × 2)
- **Réponse : 1/5²** → « 5⁻², c'est 1 divisé par 5². »
- Messages d'erreur :
  - −5² → « Le signe moins est dans l'exposant : il ne rend pas le résultat négatif. »
  - 5² → « Tu as oublié le signe moins : il veut dire 1 divisé par 5². »
  - 1/(5 × 2) → « L'exposant compte les facteurs : 5² = 5 × 5, et non 5 × 2. »

**Étape 6 · Carte exemple : Trois exemples**

- Rainette : « D'abord la puissance, puis **1 divisé par** le résultat. »
- 2⁻³ = 1/2³ = **1/8**
- 10⁻² = 1/10² = **1/100**
- 7⁻¹ = **1/7** : c'est l'**inverse** de 7.

**Étape 7 · Nombre à écrire**

- **Question :** Complète la fraction : 4⁻² = 1/▢
- **Réponse : 16** → « 4⁻² = 1/4² = 1/16. »
- Indice : « Calcule 4² : c'est le nombre sous la barre. »
- Messages d'erreur :
  - 6 → « 6, c'est 4 + 2. Une puissance est une multiplication répétée. »
  - 8 → « 8, c'est 4 × 2. Ici, 4² = 4 × 4. »

**Étape 8 · Dialogue avec question : Aide Gribouille**

- Rainette : « À toi, Gribouille : combien vaut 6⁻² ? »
- Gribouille : « Il y a un signe moins, donc 6⁻² = −36 ! »
- **Question :** « Aide Gribouille : combien vaut 6⁻² ? »
  - Choix : −36 ; 1/36 ; −12
  - **Réponse : 1/36** → « Oui ! Le signe moins de l'exposant veut dire 1 divisé par 6². »
  - Si l'élève choisit −36 → « 1 ÷ 36 est un nombre positif. Le signe moins n'est que dans l'exposant. »
  - Si l'élève choisit −12 → « On ne multiplie pas 6 par −2. Calcule 6², puis 1 divisé par le résultat. »
- Gribouille : « Une feuille peut être minuscule, mais jamais négative. J'ai compris ! »

**Étape 9 · Carte notion : Petit, mais positif**

- Rainette : « Plus on remonte le temps, plus la feuille est petite. Mais elle n'est **jamais négative** ! »
- 2⁻¹ = **1/2**
- 2⁻² = **1/4**
- 2⁻³ = **1/8**
- Le résultat se rapproche de 0, sans devenir négatif.

**Étape 10 · L'intrus**

- **Question :** Trouve l'intrus
- Choix : 3⁻² ; −9 ; 1/3² ; 1/9
- **Réponse : −9** → « −9 est négatif, alors que les trois autres valent 1/9. »
- Messages d'erreur :
  - toute autre réponse → « Celle-ci vaut bien 1/9. Cherche celle qui vaut autre chose. »

**Étape 11 · Rainette fait le point**

- Rainette : « Quand l'exposant perd 1, on **divise par la base**. Même sous zéro ! »
- Rainette : « Le signe moins de l'exposant veut dire **1 divisé par**. »
- Rainette : « Diviser 1 par un nombre positif donne toujours un nombre **positif**. »
- **Question à rédiger :** « Pourquoi 2⁻³ n'est-il pas un nombre négatif ? »
- Critères vérifiés : Tu dis que le signe moins veut dire « 1 divisé par » ; Tu donnes 1/2³ ou 1/8 ; Tu conclus que le résultat est positif
- **Réponse proposée :** « 2⁻³, c'est 1 divisé par 2³, donc 1/8. En divisant 1 par 8, on obtient un nombre positif. »

**Étape 12 · À retenir**

- a⁻ⁿ est égal à 1/aⁿ, pour tout nombre a non nul.
- a⁻¹ est égal à 1/a : c'est l'**inverse** de a.
- Le signe moins de l'exposant ne rend pas le résultat négatif.
- 2⁻³ vaut **1/8**, et non −8.

### 13. Exercices : Du signe moins à la fraction

*Passer de l'exposant négatif à la fraction, et retour.*

Phrase d'accueil : « Un signe moins dans l'exposant ? Je sais quoi en faire ! »

**Défi 1 · Choix multiple** `N3-G1`

- **Question :** 6⁻⁵ = ?
- Choix : −6⁵ ; 6⁵ ; 1/6⁵ ; 1/(6 × 5)
- **Réponse : 1/6⁵** → « Le signe moins de l'exposant veut dire 1 divisé par 6⁵. »
- Messages d'erreur :
  - −6⁵ → « Le signe moins est dans l'exposant : il ne rend pas le résultat négatif. »
  - 6⁵ → « Tu as oublié le signe moins : il veut dire 1 divisé par 6⁵. »
  - 1/(6 × 5) → « L'exposant compte les facteurs, on ne multiplie pas par lui. »

**Défi 2 · Choix multiple** `N3-G2`

- **Question :** 1/5³ = ?
- Choix : 3⁻⁵ ; 5³ ; −5³ ; 5⁻³
- **Réponse : 5⁻³** → « 1 divisé par 5³ s'écrit 5⁻³. »
- Messages d'erreur :
  - 3⁻⁵ → « Tu as échangé la base et l'exposant. »
  - 5³ → « Il manque le « 1 divisé par » : l'exposant doit être négatif. »
  - −5³ → « Ce nombre est négatif, alors que 1/5³ est positif. »

**Défi 3 · Phrase à trous** `N3-G7`

- **Question :** Descends sous zéro : 10⁰ = 1, puis 10⁻¹ = ▢, puis 10⁻² = ▢
- Mots proposés : 1/100 ; 1/10 ; −10
- **Réponse : 1/10, puis 1/100** → « 1 ÷ 10 = 1/10, puis 1/10 ÷ 10 = 1/100. »
- Indice : « Quand l'exposant perd 1, on divise par 10. »
- Messages d'erreur :
  - −10 → « On divise par 10 à chaque marche : le résultat reste positif. »
  - 1/10 → « Descends une marche à la fois : 1 ÷ 10, puis encore ÷ 10. »
  - 1/100 → « Descends une marche à la fois : 1 ÷ 10, puis encore ÷ 10. »

**Défi 4 · Nombre à écrire** `N3-G3`

- **Question :** Complète la fraction : 4⁻⁴ = 1/▢
- **Réponse : 256** → « 4⁻⁴ = 1/4⁴ = 1/256. »
- Indice : « Calcule 4⁴ : c'est le nombre sous la barre. »
- Messages d'erreur :
  - 8 → « Une puissance est une multiplication répétée, pas une addition. »
  - 16 → « L'exposant compte les facteurs, on ne multiplie pas par lui. »

**Défi 5 · Vrai ou faux** `N3-G5`

- **Question :** Cette égalité est-elle vraie ? 4⁻³ = −64
- **Réponse : Faux** → « 4⁻³ = 1/4³ = 1/64. C'est un nombre positif. »

**Défi 6 · Dialogue avec question : Aide Gribouille** `N3-G8`

- Rainette : « Gribouille, combien vaut 5⁻² ? »
- Gribouille : « Il y a un signe moins, donc 5⁻² = −25 ! »
- **Question :** « Aide Gribouille : combien vaut 5⁻² ? »
  - Choix : 1/25 ; −10 ; −25
  - **Réponse : 1/25** → « Oui ! 5⁻² = 1/5² = 1/25. »
  - Si l'élève choisit −10 → « On ne multiplie pas 5 par −2. »
  - Si l'élève choisit −25 → « Le signe moins est dans l'exposant : il ne rend pas le résultat négatif. »
- Gribouille : « Le signe moins de l'exposant veut dire « 1 divisé par ». J'ai compris ! »

**Défi 7 · Choix multiple** `N3-G9`

- **Question :** 1/243 = 3 puissance ?
- Choix : −5 ; −4 ; 5
- **Réponse : −5** → « 3⁻⁵ = 1/3⁵ = 1/243. »
- Messages d'erreur :
  - −4 → « Il manque un facteur : cela donne 1/81. »
  - 5 → « 3⁵ = 243. Ici, on a 1 divisé par 243. »

**Défi 8 · L'intrus** `N3-G6`

- **Question :** Trouve l'intrus
- Choix : −32 ; 2⁻⁵ ; 1/2⁵ ; 1/32
- **Réponse : −32** → « −32 est négatif, alors que les trois autres valent 1/32. »
- Messages d'erreur :
  - toute autre réponse → « Celle-ci vaut bien 1/32. Cherche celle qui vaut autre chose. »

**À retenir**

- a⁻ⁿ s'écrit 1/aⁿ.
- Quand l'exposant perd 1, on divise par a.
- On calcule aⁿ, puis on écrit 1 divisé par le résultat.

### 14. Exercices : Tout petit, mais positif

*Calculer avec des exposants négatifs, puis comparer et ranger les résultats.*

Phrase d'accueil : « Plus on remonte le temps, plus la feuille est petite. On compare ? »

**Défi 1 · Choix multiple** `N3-G4`

- **Question :** 2⁻⁸ = ?
- Choix : 1/16 ; 1/256 ; −256 ; −16
- **Réponse : 1/256** → « 2⁻⁸ = 1/2⁸ = 1/256. »
- Messages d'erreur :
  - 1/16 → « L'exposant compte les facteurs, on ne multiplie pas par lui. »
  - −256 → « Le signe moins est dans l'exposant : il ne rend pas le résultat négatif. »
  - −16 → « On ne multiplie pas 2 par −8. »

**Défi 2 · Nombre à écrire** `N3-G3`

- **Question :** Complète la fraction : 3⁻¹ = 1/▢
- **Réponse : 3** → « 3⁻¹ = 1/3 : c'est l'inverse de 3. »

**Défi 3 · Nombre à écrire** `N3-G3`

- **Question :** Complète la fraction : 5⁻² = 1/▢
- **Réponse : 25** → « 5⁻² = 1/5² = 1/25. »

**Défi 4 · Choix multiple** `N3-G11`

- **Question :** Compare 2⁻⁶ et 1 : 2⁻⁶ est ▢
- Choix : plus petit que 1 ; égal à 1 ; plus grand que 1
- **Réponse : plus petit que 1** → « 2⁻⁶ = 1/64 : c'est entre 0 et 1. »
- Messages d'erreur :
  - toute autre réponse → « 2⁻⁶ = 1/64 : c'est entre 0 et 1. »

**Défi 5 · À remettre dans l'ordre** `N3-G10`

- **Question :** Range dans l'ordre croissant : 5² ; 5⁰ ; 5⁻¹ ; 5¹
- **Réponse : 5⁻¹ (= 1/5) ; 5⁰ (= 1) ; 5¹ (= 5) ; 5² (= 25)** → « 1/5 < 1 < 5 < 25. »
- Indice : « Écris chaque valeur. Celles qui ont un exposant négatif sont plus petites que 1. »

**Défi 6 · Choix multiple** `N3-G9`

- **Question :** 1/512 = 8 puissance ?
- Choix : −2 ; 3 ; −3
- **Réponse : −3** → « 8⁻³ = 1/8³ = 1/512. »

**Défi 7 · Choix multiple** `N3-P1`

- **Question :** Aujourd'hui, une feuille de nénuphar est entière. Sa surface est multipliée par 2 chaque jour. Quelle fraction de feuille y avait-il **3 jours avant** ?
- Choix : 1/6 ; −8 ; 1/8
- **Réponse : 1/8** → « On divise 3 fois par 2 : 2⁻³ = 1/8. »
- Messages d'erreur :
  - 1/6 → « Chaque jour en arrière, on divise par 2. »
  - −8 → « Une surface n'est jamais négative. »

**Défi 8 · Choix multiple** `N3-G11`

- **Question :** Compare 4⁻³ et 0 : 4⁻³ est ▢
- Choix : plus petit que 0 ; plus grand que 0 ; égal à 0
- **Réponse : plus grand que 0** → « 4⁻³ = 1/64 : c'est entre 0 et 1. »

**À retenir**

- a⁻ⁿ est positif quand a est positif.
- Si a est plus grand que 1, a⁻ⁿ est plus petit que 1.
- Si a est plus grand que 1, plus l'exposant est petit, plus le résultat est petit.

### 15. Exercices : Petit retour en arrière

*Quelques défis sur les puissances et sur les exposants 1 et 0.*

Phrase d'accueil : « Avant le devoir, on vérifie qu'on n'a rien oublié ? »

**Défi 1 · Choix multiple** `G2`

- **Question :** 2 × 2 × 2 = ?
- Choix : 3² ; 2 × 3 ; 2³
- **Réponse : 2³** → « Il y a 3 facteurs égaux à 2 : c'est 2³. »

**Défi 2 · Vrai ou faux** `N2-G4`

- **Question :** Cette égalité est-elle vraie ? 9⁰ = 0
- **Réponse : Faux** → « 9⁰ = 1, et non 0. »

**Défi 3 · Nombre à écrire** `G7`

- **Question :** Calcule : 3⁶ = ▢
- **Réponse : 729** → « 3⁶ = 3 × 3 × 3 × 3 × 3 × 3 = 729. »

**Défi 4 · Nombre à écrire** `N2-G3`

- **Question :** Trouve l'exposant : 3<sup>▢</sup> = 1
- **Réponse : 0** → « 3⁰ = 1. »

**Défi 5 · Nombre à écrire** `G8`

- **Question :** Trouve l'exposant : 3<sup>▢</sup> = 81
- **Réponse : 4** → « 3 × 3 × 3 × 3 = 81 : 4 facteurs. »

**Défi 6 · À remettre dans l'ordre** `N2-G8`

- **Question :** Range dans l'ordre croissant : 2² ; 10¹ ; 12⁰
- **Réponse : 12⁰ (= 1) ; 2² (= 4) ; 10¹ (= 10)** → « 1 < 4 < 10. »
- Indice : « Calcule chaque puissance. La plus grande base ne donne pas toujours le plus grand résultat. »

**À retenir**

- Pour n entier au moins égal à 2, aⁿ est le produit de n facteurs égaux à a.
- a¹ est égal à a : un seul facteur.
- a⁰ est égal à 1, pour tout nombre a non nul.

### 16. DM : Devoir maison sur 10

*Dix questions sur cette notion et sur les précédentes, à ton rythme. Tes réponses sont gardées jusqu'à ce que tu rendes le devoir.*

Phrase d'accueil : « Prends ton temps, tu peux t'arrêter et revenir. »

**Question 1 · Nombre à écrire** `G7`

- **Question :** Calcule : 4² = ▢
- **Réponse : 16** → « 4² = 4 × 4 = 16. »

**Question 2 · À remettre dans l'ordre** `G11`

- **Question :** Range dans l'ordre croissant : 2⁸ ; 3⁴ ; 5⁴ ; 8²
- **Réponse : 8² (= 64) ; 3⁴ (= 81) ; 2⁸ (= 256) ; 5⁴ (= 625)** → « 64 < 81 < 256 < 625. »

**Question 3 · Problème** `P3`

- **Énoncé :** **5 coffres** contiennent chacun **5 sacs** de **5 billes**. Combien y a-t-il de billes ? *(avec un dessin)*
- L'élève écrit la puissance, puis la calcule.
- **Réponse : 5³** → « 5³ = 5 × 5 × 5 = 125 billes. »
- *Question tirée au sort parmi 2 modèles : `P3` des groupes dans des groupes ; `P4` le volume d'un cube.*

**Question 4 · Nombre à écrire** `N2-G1`

- **Question :** Calcule : 2¹ = ▢
- **Réponse : 2** → « Un seul facteur : 2¹ = 2. »

**Question 5 · Nombre à écrire** `N2-G2`

- **Question :** Calcule : 17⁰ = ▢
- **Réponse : 1** → « 17⁰ = 1. Un nombre non nul à la puissance 0 vaut 1. »

**Question 6 · Vrai ou faux** `N2-G4`

- **Question :** Cette égalité est-elle vraie ? 6¹ = 1
- **Réponse : Faux** → « 6¹ = 6, et non 1. »

**Question 7 · Phrase à trous** `N3-G7`

- **Question :** Descends sous zéro : 9⁰ = 1, puis 9⁻¹ = ▢, puis 9⁻² = ▢
- Mots proposés : 1/9 ; −9 ; 1/81
- **Réponse : 1/9, puis 1/81** → « 1 ÷ 9 = 1/9, puis 1/9 ÷ 9 = 1/81. »

**Question 8 · Nombre à écrire** `N3-G3`

- **Question :** Complète la fraction : 9⁻³ = 1/▢
- **Réponse : 729** → « 9⁻³ = 1/9³ = 1/729. »

**Question 9 · Choix multiple** `N3-P1`

- **Question :** Aujourd'hui, une feuille de nénuphar est entière. Sa surface est multipliée par 2 chaque jour. Quelle fraction de feuille y avait-il **3 jours avant** ?
- Choix : 1/8 ; 1/6 ; −8
- **Réponse : 1/8** → « On divise 3 fois par 2 : 2⁻³ = 1/8. »

**Question 10 · Question à rédiger** `N3-G4`

- **Question à rédiger :** « Pourquoi 10⁻³ n'est-il pas un nombre négatif ? »
- Critères vérifiés : Tu dis que le signe moins veut dire « 1 divisé par » ; Tu donnes la valeur 1/1 000 ; Tu conclus que le résultat est positif
- **Réponse proposée :** « 10⁻³ = 1/10³ = 1/1 000. En divisant 1 par 1 000, on obtient un nombre positif. »

### 17. Contrôle : Contrôle sur 10

*Dix questions d'une traite, sans aide. La correction vient à la fin.*

Phrase d'accueil : « Une fois entré dans le contrôle, tu dois aller jusqu'au bout. Si tu le quittes, tu recommenceras depuis le début. »

**Question 1 · Choix multiple** `N3-G1`

- **Question :** 6⁻⁴ = ?
- Choix : 1/(6 × 4) ; −6⁴ ; 1/6⁴ ; 6⁴
- **Réponse : 1/6⁴** → « Le signe moins de l'exposant veut dire 1 divisé par 6⁴. »

**Question 2 · Choix multiple** `N3-G2`

- **Question :** 1/9⁵ = ?
- Choix : 5⁻⁹ ; −9⁵ ; 9⁻⁵ ; 9⁵
- **Réponse : 9⁻⁵** → « 1 divisé par 9⁵ s'écrit 9⁻⁵. »

**Question 3 · Nombre à écrire** `N3-G3`

- **Question :** Complète la fraction : 8⁻² = 1/▢
- **Réponse : 64** → « 8⁻² = 1/8² = 1/64. »

**Question 4 · Vrai ou faux** `N3-G5`

- **Question :** Cette égalité est-elle vraie ? 7⁻³ = −343
- **Réponse : Faux** → « 7⁻³ = 1/7³ = 1/343. C'est un nombre positif. »

**Question 5 · Phrase à trous** `N3-G7`

- **Question :** Descends sous zéro : 3⁰ = 1, puis 3⁻¹ = ▢, puis 3⁻² = ▢
- Mots proposés : 1/9 ; −3 ; 1/3
- **Réponse : 1/3, puis 1/9** → « 1 ÷ 3 = 1/3, puis 1/3 ÷ 3 = 1/9. »

**Question 6 · Choix multiple** `N3-G9`

- **Question :** 1/128 = 2 puissance ?
- Choix : −7 ; −6 ; 7
- **Réponse : −7** → « 2⁻⁷ = 1/2⁷ = 1/128. »

**Question 7 · Nombre à écrire** `N3-G3`

- **Question :** Complète la fraction : 10⁻³ = 1/▢
- **Réponse : 1 000** → « 10⁻³ = 1/10³ = 1/1 000. »

**Question 8 · Choix multiple** `N3-G11`

- **Question :** Compare 7⁻² et 0 : 7⁻² est ▢
- Choix : plus grand que 0 ; plus petit que 0 ; égal à 0
- **Réponse : plus grand que 0** → « 7⁻² = 1/49 : c'est entre 0 et 1. »

**Question 9 · À remettre dans l'ordre** `N3-G10`

- **Question :** Range dans l'ordre croissant : 5⁻¹ ; 5⁻³ ; 5¹ ; 5²
- **Réponse : 5⁻³ (= 1/125) ; 5⁻¹ (= 1/5) ; 5¹ (= 5) ; 5² (= 25)** → « 1/125 < 1/5 < 5 < 25. »

**Question 10 · Choix multiple** `N3-P1`

- **Question :** Aujourd'hui, une feuille de nénuphar est entière. Sa surface est multipliée par 4 chaque jour. Quelle fraction de feuille y avait-il **4 jours avant** ?
- Choix : −256 ; 1/16 ; 1/256
- **Réponse : 1/256** → « On divise 4 fois par 4 : 4⁻⁴ = 1/256. »

> **Remarques du relecteur sur N3 :**
>
> …

---

## N4. Les puissances de 10 en écriture décimale

- **Inclus :** 10ⁿ et 10⁻ⁿ en écriture décimale, dans les deux sens ; ranger des puissances de 10
- **Exclus :** règles de calcul (N5 à N8) ; notation scientifique et produits comme 6,5 × 10³ (N9 à N13) ; préfixes et mots « million », « millième » (N14, N15)
- **Piège principal :** croire que 10⁻³ = −1 000. Piège secondaire : se tromper d'un zéro

### 18. Cours : La loupe de Rainette

*Des très grands nombres aux très petits : les puissances de 10 se lisent en comptant les rangs.*

Phrase d'accueil : « Rainette a une loupe magique. On regarde de plus près ? »

**Étape 1 · Dialogue à lire : La loupe à crans**

- Gribouille : « Rainette, c'est quoi cette drôle de loupe ? »
- Rainette : « À chaque cran, elle montre une longueur 10 fois plus petite. »
- Gribouille : « Je pars d'une tige de 1 mètre. Un cran : 0,1 mètre ! »
- Rainette : « Encore un cran : 0,01 mètre. C'est 1 centimètre, la taille d'un haricot sec. »
- Gribouille : « Après six crans, je vais me perdre dans les zéros… »
- Rainette : « Les **puissances de 10** comptent les crans à ta place. »

**Étape 2 · Carte exemple : Les grands nombres**

- Rainette : « L'exposant donne le **nombre de zéros**. »
- 10³ = **1 000**
- 10² = **100**
- 10¹ = **10**
- 10⁰ = **1**

**Étape 3 · Nombre à écrire**

- **Question :** Calcule : 10⁵ = ▢
- **Réponse : 100 000** → « 10⁵ s'écrit 1 suivi de 5 zéros : 100 000. »
- Indice : « L'exposant donne le nombre de zéros. »
- Messages d'erreur :
  - 50 → « 50, c'est 10 × 5. Ici, on multiplie cinq facteurs 10. »
  - 10000 → « Il manque un zéro : l'exposant est 5. »
  - 1000000 → « Il y a un zéro de trop : l'exposant est 5. »

**Étape 4 · Carte exemple : On passe sous 1**

- Rainette : « À chaque cran, on **divise par 10**. »
- 10⁻¹ = 1/10 = **0,1**
- 10⁻² = 1/100 = **0,01**
- 10⁻³ = 1/1 000 = **0,001**

**Étape 5 · Phrase à trous**

- **Question :** À toi de passer sous 1 : 10⁻¹ = ▢ et 10⁻² = ▢
- Mots proposés : 0,01 ; −10 ; 0,1
- **Réponse : 0,1, puis 0,01** → « 1 ÷ 10 = 0,1 et 1 ÷ 100 = 0,01. »
- Indice : « 10⁻¹ = 1/10 et 10⁻² = 1/100. »
- Messages d'erreur :
  - −10 → « Le signe moins de l'exposant veut dire 1 divisé par : 1 ÷ 10 = 0,1. »
  - 0,1 → « 10⁻¹, c'est un dixième. 10⁻², c'est un centième. »
  - 0,01 → « 10⁻¹, c'est un dixième. 10⁻², c'est un centième. »

**Étape 6 · Carte notion : La règle des rangs**

- Rainette : « Regarde où se place le **1**. »
- 10ⁿ s'écrit **1 suivi de n zéros**.
- Dans 10⁻ⁿ, **le 1 est au n-ième rang** après la virgule.
- 10⁻³ = 0,00**1** : le 1 est au 3ᵉ rang.

**Étape 7 · Choix multiple**

- **Question :** 10⁻⁴ = ?
- Choix : 0,001 ; 0,0001 ; 0,00001 ; −10 000
- **Réponse : 0,0001** → « Le 1 est au 4ᵉ rang après la virgule : 0,0001. »
- Messages d'erreur :
  - 0,001 → « Ici le 1 est au 3ᵉ rang. Il doit être au 4ᵉ. »
  - 0,00001 → « Ici le 1 est au 5ᵉ rang. Il doit être au 4ᵉ. »
  - −10 000 → « Un exposant négatif ne rend pas le résultat négatif. »

**Étape 8 · Dialogue avec question : Aide Gribouille**

- Rainette : « À toi, Gribouille : combien vaut 10⁻⁵ ? »
- Gribouille : « 10⁵ = 100 000, donc 10⁻⁵ = −100 000 ! »
- **Question :** « Aide Gribouille : combien vaut 10⁻⁵ ? »
  - Choix : −100 000 ; 0,0001 ; 0,00001
  - **Réponse : 0,00001** → « Oui ! C'est 1 divisé par 100 000. »
  - Si l'élève choisit −100 000 → « 1 ÷ 100 000 est un nombre positif. Le signe moins n'est que dans l'exposant. »
  - Si l'élève choisit 0,0001 → « 0,0001, c'est 10⁻⁴ : le 1 est au 4ᵉ rang. »
- Gribouille : « Cinq crans de loupe : c'est tout petit, mais pas négatif. J'ai compris ! »

**Étape 9 · Carte méthode : Dans l'autre sens**

- Rainette : « Pour retrouver l'exposant, **compte les chiffres** après la virgule. »
- 0,000001 a 6 chiffres après la virgule : 0,000001 = **10⁻⁶**
- 10 000 000 a 7 zéros : 10 000 000 = **10⁷**

**Étape 10 · L'intrus**

- **Question :** Trouve l'intrus
- Choix : 10⁻² ; 1/100 ; 0,01 ; −100
- **Réponse : −100** → « −100 est négatif, alors que les trois autres valent 0,01. »
- Messages d'erreur :
  - toute autre réponse → « Celle-ci vaut bien 0,01. Cherche celle qui vaut autre chose. »

**Étape 11 · Rainette fait le point**

- Rainette : « Avec un exposant positif, on écrit 1 puis **autant de zéros** que l'exposant. »
- Rainette : « Avec un exposant négatif, le 1 passe **après la virgule**. »
- Rainette : « L'exposant donne le **rang du 1** après la virgule. »
- **Question à rédiger :** « Comment écrire 10⁻⁴ en nombre décimal sans se tromper ? »
- Critères vérifiés : Tu parles du rang après la virgule, ou de diviser ; Tu utilises le nombre 4 ; Tu donnes 0,0001
- **Réponse proposée :** « L'exposant est −4, donc le 1 est au 4ᵉ rang après la virgule : 0,0001. »

**Étape 12 · À retenir**

- 10ⁿ s'écrit 1 suivi de n zéros.
- Dans 10⁻ⁿ, le 1 est au n-ième rang après la virgule.
- 10⁰ = 1.
- 10⁻³ vaut **0,001**, et non −1 000.

### 19. Exercices : Le bon nombre de zéros

*Passer des puissances de 10 aux nombres décimaux, et retour.*

Phrase d'accueil : « Je compte les zéros, et je ne me perds plus ! »

**Défi 1 · Nombre à écrire** `N4-G1`

- **Question :** Calcule : 10⁵ = ▢
- **Réponse : 100 000** → « 10⁵ s'écrit 1 suivi de 5 zéros : 100 000. »
- Indice : « L'exposant donne le nombre de zéros. »
- Messages d'erreur :
  - 50 → « On ne multiplie pas par l'exposant. »
  - 10000 → « Il manque un zéro : il en faut 5. »
  - 1000000 → « Il y a un zéro de trop : il en faut 5. »

**Défi 2 · Choix multiple** `N4-G2`

- **Question :** 10⁻³ = ?
- Choix : −1 000 ; 0,001 ; 0,0001 ; 0,01
- **Réponse : 0,001** → « Dans 10⁻³, le 1 est au 3ᵉ rang après la virgule : 0,001. »
- Messages d'erreur :
  - −1 000 → « Un exposant négatif ne rend pas le résultat négatif. »
  - 0,0001 → « Ici le 1 est au 4ᵉ rang. Il doit être au 3ᵉ. »
  - 0,01 → « Ici le 1 est au 2ᵉ rang. Il doit être au 3ᵉ. »

**Défi 3 · Nombre à écrire** `N4-G4`

- **Question :** Trouve l'exposant : 1 000 000 000 = 10<sup>▢</sup>
- **Réponse : 9** → « Il y a 9 zéros : c'est 10⁹. »
- Indice : « Compte les zéros. »
- Messages d'erreur :
  - 8 → « Il manque un zéro dans ton compte. »
  - 10 → « Compte seulement les zéros, pas le 1. »

**Défi 4 · Vrai ou faux** `N4-G5`

- **Question :** Cette égalité est-elle vraie ? 10⁻⁶ = −1 000 000
- **Réponse : Faux** → « Dans 10⁻⁶, le 1 est au 6ᵉ rang après la virgule : 0,000001. »

**Défi 5 · Choix multiple** `N4-G3`

- **Question :** 0,00001 = 10 puissance ?
- Choix : −5 ; −4 ; 5
- **Réponse : −5** → « Dans 10⁻⁵, le 1 est au 5ᵉ rang après la virgule : 0,00001. »
- Messages d'erreur :
  - −4 → « Compte aussi le 1 : il y a 5 chiffres après la virgule. »
  - 5 → « Ce nombre est plus petit que 1 : l'exposant est négatif. »

**Défi 6 · Dialogue avec question : Aide Gribouille** `N4-G8`

- Rainette : « Gribouille, combien vaut 10⁻² ? »
- Gribouille : « 10² = 100, donc 10⁻² = −100 ! »
- **Question :** « Aide Gribouille : combien vaut 10⁻² ? »
  - Choix : −20 ; −100 ; 0,01
  - **Réponse : 0,01** → « Oui ! Dans 10⁻², le 1 est au 2ᵉ rang après la virgule : 0,01. »
  - Si l'élève choisit −20 → « 10⁻², c'est 1 divisé par 10² : un nombre positif. »
  - Si l'élève choisit −100 → « 10⁻², c'est 1 divisé par 10² : un nombre positif. »
- Gribouille : « C'est tout petit, mais pas négatif. J'ai compris ! »

**Défi 7 · À remettre dans l'ordre** `N4-G9`

- **Question :** Range dans l'ordre croissant : 10⁻³ ; 10⁻⁴ ; 10⁻¹ ; 10²
- **Réponse : 10⁻⁴ (= 0,0001) ; 10⁻³ (= 0,001) ; 10⁻¹ (= 0,1) ; 10² (= 100)** → « 0,0001 < 0,001 < 0,1 < 100. »
- Indice : « Plus l'exposant est petit, plus le nombre est petit. »

**Défi 8 · Choix multiple** `N4-P1`

- **Question :** À chaque cran, la loupe de Rainette montre une longueur 10 fois plus petite. On part de 1 mètre. Quelle longueur observe-t-on après **4 crans** ?
- Choix : 0,0001 m ; 0,00001 m ; 0,001 m
- **Réponse : 0,0001 m** → « On divise 4 fois par 10 : 10⁻⁴ = 0,0001. »
- Messages d'erreur :
  - 0,00001 m → « Compte les crans : il y en a 4, pas 5. »
  - 0,001 m → « Compte les crans : il y en a 4, pas 3. »

**À retenir**

- 10ⁿ : 1 suivi de n zéros.
- 10⁻ⁿ : le 1 est au n-ième rang après la virgule.
- 10⁻ⁿ est petit, mais positif.

### 20. Exercices : Petit retour en arrière

*Quelques défis sur les puissances, avec des exposants positifs, nuls et négatifs.*

Phrase d'accueil : « Avant le devoir, on vérifie qu'on n'a rien oublié ? »

**Défi 1 · Nombre à écrire** `G7`

- **Question :** Calcule : 2⁹ = ▢
- **Réponse : 512** → « 2⁹ = 2 × 2 × 2 × 2 × 2 × 2 × 2 × 2 × 2 = 512. »

**Défi 2 · Choix multiple** `N2-G2`

- **Question :** 10⁰ = ?
- Choix : 10 ; 1 ; 0
- **Réponse : 1** → « 10⁰ = 1. Un nombre non nul à la puissance 0 vaut 1. »

**Défi 3 · Choix multiple** `N3-G1`

- **Question :** 2⁻⁵ = ?
- Choix : −2⁵ ; 1/(2 × 5) ; 2⁵ ; 1/2⁵
- **Réponse : 1/2⁵** → « Le signe moins de l'exposant veut dire 1 divisé par 2⁵. »

**Défi 4 · Nombre à écrire** `N2-G3`

- **Question :** Trouve l'exposant : 7<sup>▢</sup> = 1
- **Réponse : 0** → « 7⁰ = 1. »

**Défi 5 · Nombre à écrire** `N3-G3`

- **Question :** Complète la fraction : 3⁻³ = 1/▢
- **Réponse : 27** → « 3⁻³ = 1/3³ = 1/27. »

**Défi 6 · À remettre dans l'ordre** `N3-G10`

- **Question :** Range dans l'ordre croissant : 2⁰ ; 2⁻² ; 2⁻³ ; 2¹
- **Réponse : 2⁻³ (= 1/8) ; 2⁻² (= 1/4) ; 2⁰ (= 1) ; 2¹ (= 2)** → « 1/8 < 1/4 < 1 < 2. »

**À retenir**

- Pour n entier au moins égal à 2, aⁿ est le produit de n facteurs égaux à a.
- a⁰ est égal à 1, pour tout nombre a non nul.
- a⁻ⁿ est égal à 1/aⁿ.

### 21. DM : Devoir maison sur 10

*Dix questions sur cette notion et sur les précédentes, à ton rythme. Tes réponses sont gardées jusqu'à ce que tu rendes le devoir.*

Phrase d'accueil : « Prends ton temps, tu peux t'arrêter et revenir. »

**Question 1 · Nombre à écrire** `G8`

- **Question :** Trouve l'exposant : 9<sup>▢</sup> = 81
- **Réponse : 2** → « 9 × 9 = 81 : 2 facteurs. »

**Question 2 · Problème** `P2`

- **Énoncé :** Rainette dit un secret à **3 amis**. Chacun le répète à 3 nouveaux amis, et ainsi de suite. Combien d'amis l'apprennent au **4ᵉ tour** ? *(avec un dessin)*
- L'élève écrit la puissance, puis la calcule.
- **Réponse : 3⁴** → « 3⁴ = 3 × 3 × 3 × 3 = 81 amis. »
- *Question tirée au sort parmi 2 modèles : `P1` des quantités qui se multiplient ; `P2` un secret qui se répand.*

**Question 3 · Phrase à trous** `N2-G6`

- **Question :** Descends les marches : 10² = 100, puis 10¹ = ▢, puis 10⁰ = ▢
- Mots proposés : 0 ; 1 ; 10
- **Réponse : 10, puis 1** → « 100 ÷ 10 = 10, puis 10 ÷ 10 = 1. »

**Question 4 · Nombre à écrire** `N2-G3`

- **Question :** Trouve l'exposant : 2<sup>▢</sup> = 2
- **Réponse : 1** → « 2¹ = 2. »

**Question 5 · Nombre à écrire** `N3-G3`

- **Question :** Complète la fraction : 7⁻³ = 1/▢
- **Réponse : 343** → « 7⁻³ = 1/7³ = 1/343. »

**Question 6 · Choix multiple** `N3-G9`

- **Question :** 1/100 = 10 puissance ?
- Choix : 2 ; −1 ; −2
- **Réponse : −2** → « 10⁻² = 1/10² = 1/100. »

**Question 7 · Nombre à écrire** `N4-G1`

- **Question :** Calcule : 10³ = ▢
- **Réponse : 1 000** → « 10³ s'écrit 1 suivi de 3 zéros : 1 000. »

**Question 8 · Choix multiple** `N4-G3`

- **Question :** 0,0000001 = 10 puissance ?
- Choix : 7 ; −6 ; −7
- **Réponse : −7** → « Dans 10⁻⁷, le 1 est au 7ᵉ rang après la virgule : 0,0000001. »

**Question 9 · Choix multiple** `N4-P1`

- **Question :** À chaque cran, la loupe de Rainette montre une longueur 10 fois plus petite. On part de 1 mètre. Quelle longueur observe-t-on après **5 crans** ?
- Choix : 0,00001 m ; 0,0001 m ; 0,000001 m
- **Réponse : 0,00001 m** → « On divise 5 fois par 10 : 10⁻⁵ = 0,00001. »

**Question 10 · Question à rédiger** `N4-G2`

- **Question à rédiger :** « Explique comment écrire 10⁻³ en nombre décimal. »
- Critères vérifiés : Tu parles du rang après la virgule, ou de diviser ; Tu utilises le nombre 3 ; Tu donnes 0,001
- **Réponse proposée :** « L'exposant est −3, donc le 1 est au 3ᵉ rang après la virgule : 0,001. »

### 22. Contrôle : Contrôle sur 10

*Dix questions d'une traite, sans aide. La correction vient à la fin.*

Phrase d'accueil : « Une fois entré dans le contrôle, tu dois aller jusqu'au bout. Si tu le quittes, tu recommenceras depuis le début. »

**Question 1 · Nombre à écrire** `N4-G1`

- **Question :** Calcule : 10³ = ▢
- **Réponse : 1 000** → « 10³ s'écrit 1 suivi de 3 zéros : 1 000. »

**Question 2 · Choix multiple** `N4-G2`

- **Question :** 10⁻⁷ = ?
- Choix : 0,0000001 ; 0,000001 ; 0,00000001 ; −10 000 000
- **Réponse : 0,0000001** → « Dans 10⁻⁷, le 1 est au 7ᵉ rang après la virgule : 0,0000001. »

**Question 3 · Nombre à écrire** `N4-G4`

- **Question :** Trouve l'exposant : 100 000 = 10<sup>▢</sup>
- **Réponse : 5** → « Il y a 5 zéros : c'est 10⁵. »

**Question 4 · Choix multiple** `N4-G3`

- **Question :** 0,01 = 10 puissance ?
- Choix : 2 ; −2 ; −1
- **Réponse : −2** → « Dans 10⁻², le 1 est au 2ᵉ rang après la virgule : 0,01. »

**Question 5 · Vrai ou faux** `N4-G5`

- **Question :** Cette égalité est-elle vraie ? 10⁻¹ = 0,01
- **Réponse : Faux** → « Dans 10⁻¹, le 1 est au 1ᵉʳ rang après la virgule : 0,1. »

**Question 6 · Phrase à trous** `N4-G7`

- **Question :** Complète les deux écritures : 10⁶ = ▢ et 10⁻⁶ = ▢
- Mots proposés : 0,000001 ; −1 000 000 ; 1 000 000
- **Réponse : 1 000 000, puis 0,000001** → « 10⁶ = 1 000 000 et 10⁻⁶ = 0,000001. »

**Question 7 · L'intrus** `N4-G6`

- **Question :** Trouve l'intrus
- Choix : 1/100 000 ; 0,00001 ; −100 000 ; 10⁻⁵
- **Réponse : −100 000** → « −100 000 est négatif, alors que les trois autres valent 0,00001. »

**Question 8 · Choix multiple** `N4-G2`

- **Question :** 10⁻³ = ?
- Choix : 0,0001 ; 0,01 ; 0,001 ; −1 000
- **Réponse : 0,001** → « Dans 10⁻³, le 1 est au 3ᵉ rang après la virgule : 0,001. »

**Question 9 · À remettre dans l'ordre** `N4-G9`

- **Question :** Range dans l'ordre croissant : 10⁴ ; 10⁻¹ ; 10² ; 10⁻⁴
- **Réponse : 10⁻⁴ (= 0,0001) ; 10⁻¹ (= 0,1) ; 10² (= 100) ; 10⁴ (= 10 000)** → « 0,0001 < 0,1 < 100 < 10 000. »

**Question 10 · Choix multiple** `N4-P1`

- **Question :** À chaque cran, la loupe de Rainette montre une longueur 10 fois plus petite. On part de 1 mètre. Quelle longueur observe-t-on après **4 crans** ?
- Choix : 0,00001 m ; 0,001 m ; 0,0001 m
- **Réponse : 0,0001 m** → « On divise 4 fois par 10 : 10⁻⁴ = 0,0001. »

> **Remarques du relecteur sur N4 :**
>
> …

---

## N5. Multiplier deux puissances de même base

- **Inclus :** aᵐ × aⁿ = aᵐ⁺ⁿ, retrouvé en comptant les facteurs ; a × aⁿ ; exposant négatif avec la base 10 ; calculer une somme comme 2⁵ + 2⁷, qui n'a pas de règle ; reconnaître quand la règle ne s'applique pas
- **Exclus :** mise en facteur d'une somme (calcul littéral), quotient (N6), puissance de puissance (N7), même exposant et bases différentes (N8)
- **Piège principal :** multiplier les exposants (3² × 3⁵ = 3¹⁰). Piège secondaire : multiplier les bases (9⁷)

### 23. Cours : Trois jours, puis quatre

*Pour multiplier deux puissances de même base, on compte tous les facteurs.*

Phrase d'accueil : « Les nénuphars ont encore doublé ! On recompte avec Rainette ? »

**Étape 1 · Dialogue à lire : Trois jours, puis quatre**

- Gribouille : « Rainette, après 3 jours tu avais 2³ nénuphars. Et maintenant ? »
- Rainette : « Ils ont encore doublé pendant 4 jours. »
- Gribouille : « Donc on multiplie encore par 2⁴ ? »
- Rainette : « Oui : 2³ × 2⁴. Combien de fois ont-ils doublé en tout ? »
- Gribouille : « Euh… 3 fois 4, ça fait 12 ? »
- Rainette : « 3 jours puis 4 jours, ça fait 7 jours ! C'est le secret du **produit de deux puissances**. »

**Étape 2 · Carte exemple : On compte les facteurs**

- Rainette : « On met tous les facteurs **bout à bout**. »
- 2³ = 2 × 2 × 2 : **3 facteurs**
- 2⁴ = 2 × 2 × 2 × 2 : **4 facteurs**
- 2³ × 2⁴ = 2 × 2 × 2 × 2 × 2 × 2 × 2 = **2⁷**

**Étape 3 · Nombre à écrire**

- **Question :** Trouve l'exposant : 5² × 5³ = 5<sup>▢</sup>
- **Réponse : 5** → « 2 facteurs puis 3 facteurs : 5 facteurs égaux à 5. »
- Indice : « Compte tous les facteurs, bout à bout. »
- Messages d'erreur :
  - 6 → « 6, c'est 2 × 3. Compte plutôt les facteurs : 2, puis encore 3. »

**Étape 4 · Carte notion : On additionne les exposants**

- Rainette : « La base, elle, **ne change pas**. »
- Même base : **aᵐ × aⁿ est égal à aᵐ⁺ⁿ**.
- Les exposants sont des nombres entiers.

**Étape 5 · Choix multiple**

- **Question :** 3² × 3⁵ = ?
- Choix : 3¹⁰ ; 9⁷ ; 3⁷ ; 9¹⁰
- **Réponse : 3⁷** → « 2 facteurs puis 5 facteurs : 7 facteurs égaux à 3. »
- Messages d'erreur :
  - 3¹⁰ → « On ne multiplie pas les exposants : 2 facteurs et 5 facteurs, ça fait 7. »
  - 9⁷ → « On répète toujours le nombre 3 : la base reste 3. »
  - 9¹⁰ → « La base reste 3, et les exposants s'additionnent. »

**Étape 6 · Carte exemple : Deux cas à connaître**

- Rainette : « Un nombre tout seul a l'**exposant 1**. »
- 4 × 4³ = 4¹ × 4³ = **4⁴**
- 10⁵ × 10⁻² = **10³**, car 5 + (−2) = 3

**Étape 7 · Nombre à écrire**

- **Question :** Trouve l'exposant : 7 × 7⁴ = 7<sup>▢</sup>
- **Réponse : 5** → « 7 = 7¹, donc 1 + 4 = 5 facteurs. »
- Indice : « 7 tout seul, c'est 7¹. »
- Messages d'erreur :
  - 4 → « Le premier 7 compte aussi : 7 = 7¹. »

**Étape 8 · Dialogue avec question : Aide Gribouille**

- Rainette : « À toi, Gribouille : combien vaut 3² × 3⁴ ? »
- Gribouille : « 3 × 3 = 9 et 2 + 4 = 6, donc 9⁶ ! »
- **Question :** « Aide Gribouille : combien vaut 3² × 3⁴ ? »
  - Choix : 9⁶ ; 3⁶ ; 3⁸
  - **Réponse : 3⁶** → « Oui ! Six facteurs égaux à 3. »
  - Si l'élève choisit 9⁶ → « Chaque facteur est un 3, pas un 9. La base ne change pas. »
  - Si l'élève choisit 3⁸ → « 2 facteurs puis 4 facteurs : on additionne, on ne multiplie pas. »
- Gribouille : « On répète toujours 3, donc la base reste 3. J'ai compris ! »

**Étape 9 · Carte notion : Et pour une addition ?**

- Rainette : « Il n'y a **pas de règle** pour l'addition : on calcule chaque puissance, puis on additionne. »
- 2⁵ × 2⁷ = **2¹²**
- 2⁵ + 2⁷ = 32 + 128 = **160**

**Étape 10 · Choix multiple**

- **Question :** 2³ + 2⁴ = ?
- Choix : 2⁷ ; 2¹² ; 4⁷ ; 24
- **Réponse : 24** → « 8 + 16 = 24. »
- Messages d'erreur :
  - 2⁷ → « 2⁷, c'est 2³ × 2⁴. Ici, c'est une addition : 8 + 16. »
  - 2¹² → « On ne multiplie pas les exposants. Calcule 2³, puis 2⁴, et additionne. »
  - 4⁷ → « On n'additionne ni les bases ni les exposants. Calcule 8 + 16. »

**Étape 11 · Rainette fait le point**

- Rainette : « Une puissance, c'est une multiplication répétée. »
- Rainette : « Quand on multiplie aᵐ par aⁿ, on met **tous les facteurs bout à bout**. »
- Rainette : « On **additionne** donc les exposants, et la base ne change pas. »
- **Question à rédiger :** « Pourquoi 3² × 3⁵ est-il égal à 3⁷, et pas à 3¹⁰ ? »
- Critères vérifiés : Tu parles des facteurs, ou des multiplications ; Tu additionnes 2 et 5 ; Tu conclus à 7 facteurs égaux à 3
- **Réponse proposée :** « 3², c'est 2 facteurs 3, et 3⁵, c'est 5 facteurs 3. En tout, 2 + 5 = 7 facteurs : 3⁷. »

**Étape 12 · À retenir**

- Même base : aᵐ × aⁿ est égal à aᵐ⁺ⁿ.
- La base ne change pas, et a = a¹.
- 3² × 3⁵ vaut **3⁷**, et non 3¹⁰ ni 9⁷.
- Pour une addition, on calcule chaque puissance : 2⁵ + 2⁷ = 32 + 128 = **160**.

### 24. Exercices : Tous les facteurs bout à bout

*Multiplier des puissances de même base, sans confondre avec une addition.*

Phrase d'accueil : « Je compte tous les facteurs, et la base ne bouge pas ! »

**Défi 1 · Choix multiple** `N5-G2`

- **Question :** 7⁵ × 7⁵ = ?
- Choix : 7¹⁰ ; 7²⁵ ; 49¹⁰
- **Réponse : 7¹⁰** → « 5 facteurs puis 5 facteurs : 10 facteurs égaux à 7. »
- Messages d'erreur :
  - 7²⁵ → « On ne multiplie pas les exposants : 5 facteurs puis 5 facteurs. »
  - 49¹⁰ → « On répète toujours 7 : la base ne change pas. »

**Défi 2 · Nombre à écrire** `N5-G10`

- **Question :** Calcule cette addition : 2³ + 2⁴ = ▢
- **Réponse : 24** → « 8 + 16 = 24. »
- Indice : « Il n'y a pas de règle pour l'addition : calcule chaque puissance, puis additionne. »
- Messages d'erreur :
  - 128 → « C'est le résultat de 2³ × 2⁴. Ici, on additionne. »
  - 4096 → « Il n'y a pas de règle pour l'addition : calcule chaque puissance, puis additionne. »
  - 16384 → « Il n'y a pas de règle pour l'addition : calcule chaque puissance, puis additionne. »

**Défi 3 · Nombre à écrire** `N5-G5`

- **Question :** Trouve l'exposant : 6 × 6² = 6<sup>▢</sup>
- **Réponse : 3** → « 6 = 6¹, donc 1 + 2 = 3 facteurs. »
- Indice : « 6 tout seul, c'est 6¹. »
- Messages d'erreur :
  - 2 → « Le premier 6 compte aussi : 6 = 6¹. »

**Défi 4 · Dialogue avec question : Aide Gribouille** `N5-G4`

- Rainette : « Gribouille, combien vaut 4⁶ × 4⁵ ? »
- Gribouille : « 6 × 5 = 30, donc 4³⁰ ! »
- **Question :** « Aide Gribouille : combien vaut 4⁶ × 4⁵ ? »
  - Choix : 4¹¹ ; 16¹¹ ; 4³⁰
  - **Réponse : 4¹¹** → « Oui ! 6 facteurs puis 5 facteurs : 11 facteurs égaux à 4. »
  - Si l'élève choisit 16¹¹ → « On répète toujours 4 : la base ne change pas. »
  - Si l'élève choisit 4³⁰ → « On ne multiplie pas les exposants : 6 facteurs puis 5 facteurs. »
- Gribouille : « On met tous les facteurs bout à bout. J'ai compris ! »

**Défi 5 · Nombre à écrire** `N5-G6`

- **Question :** Trouve l'exposant : 10⁷ × 10⁻³ = 10<sup>▢</sup>
- **Réponse : 4** → « 7 + (−3) = 4. »
- Indice : « On additionne les exposants, avec leur signe. »
- Messages d'erreur :
  - 10 → « L'exposant −3 est négatif : 7 + (−3). »
  - 21 → « On additionne les exposants, on ne les multiplie pas. »

**Défi 6 · Nombre à écrire** `N5-G7`

- **Question :** Trouve l'exposant manquant : 5⁵ × 5<sup>▢</sup> = 5¹⁰
- **Réponse : 5** → « 5 + 5 = 10. »
- Indice : « Il faut 10 facteurs en tout, et il y en a déjà 5. »
- Messages d'erreur :
  - 10 → « Il y a déjà 5 facteurs. »
  - 15 → « Cherche combien il manque pour arriver à 10. »

**Défi 7 · Choix multiple** `N5-G9`

- **Question :** Lequel s'écrit avec une seule puissance de 3 ?
- Choix : 3⁴ × 3⁵ ; 3⁴ + 3⁵ ; 3⁴ × 2⁵
- **Réponse : 3⁴ × 3⁵** → « Même base et multiplication : 3⁴ × 3⁵ = 3⁹. »
- Messages d'erreur :
  - 3⁴ + 3⁵ → « C'est une addition : la règle ne s'applique pas. »
  - 3⁴ × 2⁵ → « Les bases sont différentes : 3 et 2. »

**Défi 8 · Choix multiple** `N5-P1`

- **Question :** Le nombre de nénuphars est multiplié par 3 chaque jour, pendant **5 jours**, puis encore pendant **3 jours**. Par combien est-il multiplié en tout ?
- Choix : 3⁵ + 3³ ; 3⁸ ; 3¹⁵
- **Réponse : 3⁸** → « 5 + 3 = 8 jours : 3⁵ × 3³ = 3⁸. »
- Messages d'erreur :
  - 3⁵ + 3³ → « Chaque jour on multiplie : on n'additionne pas. »
  - 3¹⁵ → « On compte les jours : 5 + 3. »

**À retenir**

- Même base : on additionne les exposants.
- a tout seul, c'est a¹.
- La règle ne marche pas pour une addition : on calcule chaque puissance.

### 25. Exercices : Petit retour en arrière

*Quelques défis sur les exposants nuls et négatifs, et sur les puissances de 10.*

Phrase d'accueil : « Avant le devoir, on vérifie qu'on n'a rien oublié ? »

**Défi 1 · Phrase à trous** `G2`

- **Question :** Écris ce produit avec une puissance : 8 × 8 = ▢ <sup>▢</sup>
- Mots proposés : 2 ; 16 ; 8
- **Réponse : 8, puis 2** → « 8 est répété 2 fois : 8². »
- Indice : « En bas, le nombre répété. En haut, le nombre de facteurs. »
- Messages d'erreur :
  - 16 → « 16, c'est 8 × 2. Ici on compte les 8. »

**Défi 2 · Nombre à écrire** `N2-G1`

- **Question :** Calcule : 17¹ = ▢
- **Réponse : 17** → « Un seul facteur : 17¹ = 17. »
- Indice : « L'exposant compte les facteurs. Combien y en a-t-il ici ? »
- Messages d'erreur :
  - 0 → « Il y a bien un facteur : 17. »
  - 1 → « 1, c'est l'exposant. Le seul facteur est 17. »
  - 18 → « L'exposant ne s'ajoute pas à la base. »

**Défi 3 · Choix multiple** `N3-G2`

- **Question :** 1/9² = ?
- Choix : 9² ; 2⁻⁹ ; −9² ; 9⁻²
- **Réponse : 9⁻²** → « 1 divisé par 9² s'écrit 9⁻². »

**Défi 4 · Nombre à écrire** `N3-G3`

- **Question :** Complète la fraction : 8⁻¹ = 1/▢
- **Réponse : 8** → « 8⁻¹ = 1/8 : c'est l'inverse de 8. »

**Défi 5 · Nombre à écrire** `N4-G1`

- **Question :** Calcule : 10³ = ▢
- **Réponse : 1 000** → « 10³ s'écrit 1 suivi de 3 zéros : 1 000. »

**Défi 6 · Choix multiple** `N4-G2`

- **Question :** 10⁻⁶ = ?
- Choix : 0,0000001 ; −1 000 000 ; 0,000001 ; 0,00001
- **Réponse : 0,000001** → « Dans 10⁻⁶, le 1 est au 6ᵉ rang après la virgule : 0,000001. »

**À retenir**

- a¹ est égal à a, et a⁰ est égal à 1 si a n'est pas nul.
- a⁻ⁿ est égal à 1/aⁿ.
- 10ⁿ s'écrit 1 suivi de n zéros.

### 26. DM : Devoir maison sur 10

*Dix questions sur cette notion et sur les précédentes, à ton rythme. Tes réponses sont gardées jusqu'à ce que tu rendes le devoir.*

Phrase d'accueil : « Prends ton temps, tu peux t'arrêter et revenir. »

**Question 1 · Nombre à écrire** `G9`

- **Question :** Trouve la base : ▢² = 16
- **Réponse : 4** → « 4² = 4 × 4 = 16. »

**Question 2 · Problème** `P4`

- **Énoncé :** Un grand cube a **6 petits cubes** sur chaque arête. Combien de petits cubes contient-il ? *(avec un dessin)*
- L'élève écrit la puissance, puis la calcule.
- **Réponse : 6³** → « 6³ = 6 × 6 × 6 = 216 petits cubes. »
- *Question tirée au sort parmi 2 modèles : `P3` des groupes dans des groupes ; `P4` le volume d'un cube.*

**Question 3 · À remettre dans l'ordre** `N2-G8`

- **Question :** Range dans l'ordre croissant : 5² ; 10¹ ; 12⁰
- **Réponse : 12⁰ (= 1) ; 10¹ (= 10) ; 5² (= 25)** → « 1 < 10 < 25. »

**Question 4 · Choix multiple** `N3-G1`

- **Question :** 3⁻⁴ = ?
- Choix : 1/3⁴ ; 1/(3 × 4) ; 3⁴ ; −3⁴
- **Réponse : 1/3⁴** → « Le signe moins de l'exposant veut dire 1 divisé par 3⁴. »

**Question 5 · Choix multiple** `N4-G2`

- **Question :** 10⁻³ = ?
- Choix : 0,01 ; 0,0001 ; 0,001 ; −1 000
- **Réponse : 0,001** → « Dans 10⁻³, le 1 est au 3ᵉ rang après la virgule : 0,001. »

**Question 6 · Nombre à écrire** `N4-G4`

- **Question :** Trouve l'exposant : 1 000 000 = 10<sup>▢</sup>
- **Réponse : 6** → « Il y a 6 zéros : c'est 10⁶. »

**Question 7 · Nombre à écrire** `N5-G1`

- **Question :** Trouve l'exposant : 6³ × 6⁶ = 6<sup>▢</sup>
- **Réponse : 9** → « 3 facteurs puis 6 facteurs : 9 facteurs égaux à 6. »

**Question 8 · Nombre à écrire** `N5-G10`

- **Question :** Calcule cette addition : 3² + 3³ = ▢
- **Réponse : 36** → « 9 + 27 = 36. »

**Question 9 · Choix multiple** `N5-P1`

- **Question :** Le nombre de nénuphars est multiplié par 3 chaque jour, pendant **4 jours**, puis encore pendant **6 jours**. Par combien est-il multiplié en tout ?
- Choix : 3⁴ + 3⁶ ; 3¹⁰ ; 3²⁴
- **Réponse : 3¹⁰** → « 4 + 6 = 10 jours : 3⁴ × 3⁶ = 3¹⁰. »

**Question 10 · Question à rédiger** `N5-G2`

- **Question à rédiger :** « Explique pourquoi 9² × 9³ est égal à 9⁵. »
- Critères vérifiés : Tu parles des facteurs, ou des multiplications ; Tu additionnes 2 et 3 ; Tu conclus à 5 facteurs égaux à 9
- **Réponse proposée :** « 9², c'est 2 facteurs 9, et 9³, c'est 3 facteurs 9. En tout, 2 + 3 = 5 facteurs : 9⁵. »

### 27. Contrôle : Contrôle sur 10

*Dix questions d'une traite, sans aide. La correction vient à la fin.*

Phrase d'accueil : « Une fois entré dans le contrôle, tu dois aller jusqu'au bout. Si tu le quittes, tu recommenceras depuis le début. »

**Question 1 · Nombre à écrire** `N5-G1`

- **Question :** Trouve l'exposant : 6⁴ × 6⁶ = 6<sup>▢</sup>
- **Réponse : 10** → « 4 facteurs puis 6 facteurs : 10 facteurs égaux à 6. »

**Question 2 · Choix multiple** `N5-G2`

- **Question :** 4³ × 4³ = ?
- Choix : 16⁶ ; 4⁶ ; 4⁹
- **Réponse : 4⁶** → « 3 facteurs puis 3 facteurs : 6 facteurs égaux à 4. »

**Question 3 · Vrai ou faux** `N5-G3`

- **Question :** Cette égalité est-elle vraie ? 10² × 10⁵ = 10¹⁰
- **Réponse : Faux** → « 2 facteurs puis 5 facteurs : 7 facteurs égaux à 10. »

**Question 4 · Nombre à écrire** `N5-G5`

- **Question :** Trouve l'exposant : 9 × 9⁴ = 9<sup>▢</sup>
- **Réponse : 5** → « 9 = 9¹, donc 1 + 4 = 5 facteurs. »

**Question 5 · Nombre à écrire** `N5-G6`

- **Question :** Trouve l'exposant : 10⁴ × 10⁻¹ = 10<sup>▢</sup>
- **Réponse : 3** → « 4 + (−1) = 3. »

**Question 6 · Nombre à écrire** `N5-G7`

- **Question :** Trouve l'exposant manquant : 3³ × 3<sup>▢</sup> = 3⁷
- **Réponse : 4** → « 3 + 4 = 7. »

**Question 7 · L'intrus** `N5-G8`

- **Question :** Trouve l'intrus
- Choix : 7² × 7⁶ ; 7 × 7⁷ ; 7³ × 7⁵ ; 7² × 7⁷
- **Réponse : 7² × 7⁷** → « 2 + 7 = 9 : celle-ci vaut 7⁹, les autres 7⁸. »

**Question 8 · Choix multiple** `N5-G9`

- **Question :** Lequel s'écrit avec une seule puissance de 5 ?
- Choix : 5⁵ + 5² ; 5⁵ × 5² ; 5⁵ × 2²
- **Réponse : 5⁵ × 5²** → « Même base et multiplication : 5⁵ × 5² = 5⁷. »

**Question 9 · Nombre à écrire** `N5-G10`

- **Question :** Calcule cette addition : 2³ + 2⁴ = ▢
- **Réponse : 24** → « 8 + 16 = 24. »

**Question 10 · Choix multiple** `N5-P1`

- **Question :** Le nombre de nénuphars est multiplié par 3 chaque jour, pendant **3 jours**, puis encore pendant **5 jours**. Par combien est-il multiplié en tout ?
- Choix : 3⁸ ; 3³ + 3⁵ ; 3¹⁵
- **Réponse : 3⁸** → « 3 + 5 = 8 jours : 3³ × 3⁵ = 3⁸. »

> **Remarques du relecteur sur N5 :**
>
> …

---

## N6. Diviser deux puissances de même base

- **Inclus :** aᵐ / aⁿ = aᵐ⁻ⁿ, retrouvé en simplifiant les facteurs ; résultat avec un exposant négatif ; aⁿ / aⁿ = a⁰ = 1 ; aᵐ / a
- **Exclus :** puissance de puissance (N7), bases différentes (N8), quotient avec un exposant négatif au départ
- **Piège principal :** oublier l'ordre de la soustraction (2⁴ / 2⁶ = 2²). Piège secondaire : diviser les exposants (10⁸ / 10² = 10⁴)

### 28. Cours : Deux photos de la mare

*Pour diviser deux puissances de même base, on simplifie les facteurs communs.*

Phrase d'accueil : « J'ai retrouvé deux photos de la mare. Combien de fois plus de nénuphars ? »

**Étape 1 · Dialogue à lire : Deux photos de la mare**

- Gribouille : « Regarde, Rainette : une photo du jour 2 et une du jour 6 ! »
- Rainette : « Au jour 2, il y avait 2² nénuphars. Au jour 6, il y en avait 2⁶. »
- Gribouille : « Combien de fois plus ? Il faut diviser ? »
- Rainette : « Oui : 2⁶ divisé par 2². »
- Gribouille : « 64 divisé par 4… Et avec des puissances, comment on fait ? »
- Rainette : « On simplifie les facteurs communs. C'est le **quotient de deux puissances** ! »

**Étape 2 · Carte exemple : On simplifie**

- Rainette : « Deux facteurs se simplifient en haut et en bas. Il en reste **4**. »
- 2⁶ / 2² = (2 × 2 × 2 × 2 × 2 × 2) / (2 × 2)
- = 2 × 2 × 2 × 2 = **2⁴**
- Il y a 2⁴, donc 16 fois plus de nénuphars.

**Étape 3 · Nombre à écrire**

- **Question :** Trouve l'exposant : 3⁷ / 3² = 3<sup>▢</sup>
- **Réponse : 5** → « 2 facteurs se simplifient : 7 − 2 = 5. »
- Indice : « Simplifie les facteurs communs, puis compte ceux qui restent. »
- Messages d'erreur :
  - 9 → « 9, c'est 7 + 2 : ce serait pour une multiplication. Ici, on divise. »

**Étape 4 · Carte notion : On soustrait les exposants**

- Rainette : « Toujours celui du **haut** moins celui du **bas**. »
- Pour a non nul, **aᵐ / aⁿ est égal à aᵐ⁻ⁿ**.
- Les exposants sont des nombres entiers.

**Étape 5 · Choix multiple**

- **Question :** 10⁸ / 10² = ?
- Choix : 10⁴ ; 10⁶ ; 10¹⁰ ; 1⁶
- **Réponse : 10⁶** → « 8 − 2 = 6 : il reste 6 facteurs égaux à 10. »
- Messages d'erreur :
  - 10⁴ → « On ne divise pas les exposants : 2 facteurs se simplifient sur 8. »
  - 10¹⁰ → « On additionne les exposants pour une multiplication. Ici, on divise. »
  - 1⁶ → « Ce sont les facteurs qui se simplifient, pas les bases. »

**Étape 6 · Carte exemple : Plus de facteurs en bas**

- Rainette : « S'il reste des facteurs **en bas**, l'exposant est **négatif**. »
- 2⁴ / 2⁶ = 1/2² = **2⁻²**, car 4 − 6 = −2
- 5³ / 5³ = 5⁰ = **1** : un nombre divisé par lui-même

**Étape 7 · Choix multiple**

- **Question :** 3² / 3⁵ = ?
- Choix : 3³ ; 3⁷ ; 3⁻³
- **Réponse : 3⁻³** → « 2 − 5 = −3 : il reste 3 facteurs en bas. »
- Messages d'erreur :
  - 3³ → « Il y a plus de facteurs en bas : 2 − 5 = −3. »
  - 3⁷ → « On additionne les exposants pour une multiplication. Ici, on divise. »

**Étape 8 · Dialogue avec question : Aide Gribouille**

- Rainette : « À toi, Gribouille : combien vaut 5³ / 5⁷ ? »
- Gribouille : « 7 − 3 = 4, donc 5⁴ ! »
- **Question :** « Aide Gribouille : combien vaut 5³ / 5⁷ ? »
  - Choix : 5⁻⁴ ; 5⁴ ; 5¹⁰
  - **Réponse : 5⁻⁴** → « Oui ! 3 − 7 = −4 : il reste quatre facteurs en bas. »
  - Si l'élève choisit 5⁴ → « Attention à l'ordre : celui du haut moins celui du bas, 3 − 7. »
  - Si l'élève choisit 5¹⁰ → « On additionne les exposants pour une multiplication. Ici, on divise. »
- Gribouille : « On divise par plus grand que soi : c'est plus petit que 1. J'ai compris ! »

**Étape 9 · Carte méthode : Haut moins bas**

- Rainette : « Un nombre tout seul a toujours l'**exposant 1**. »
- 7⁴ / 7 = 7⁴ / 7¹ = **7³**
- Plus de facteurs en haut : l'exposant est positif.
- Plus de facteurs en bas : l'exposant est négatif.

**Étape 10 · L'intrus**

- **Question :** Trouve l'intrus
- Choix : 5⁶ / 5⁴ ; 5⁸ / 5⁴ ; 5³ / 5 ; 5²
- **Réponse : 5⁸ / 5⁴** → « 8 − 4 = 4 : celle-ci vaut 5⁴, les autres 5². »
- Messages d'erreur :
  - toute autre réponse → « Celle-ci vaut bien 5². Cherche celle qui vaut autre chose. »

**Étape 11 · Rainette fait le point**

- Rainette : « Dans un quotient, les facteurs du haut et du bas se **simplifient**. »
- Rainette : « On **soustrait** donc les exposants : celui du haut moins celui du bas. »
- Rainette : « S'il reste des facteurs **en bas**, l'exposant est **négatif**. »
- **Question à rédiger :** « Pourquoi 2⁴ / 2⁶ est-il égal à 2⁻², et pas à 2² ? »
- Critères vérifiés : Tu parles de simplifier, ou de 4 − 6 ; Tu dis qu'il reste 2 facteurs en bas ; Tu conclus que l'exposant est −2
- **Réponse proposée :** « On simplifie 4 facteurs en haut et en bas. Il reste 2 facteurs en bas : 1/2², donc 2⁻². »

**Étape 12 · À retenir**

- Pour a non nul, aᵐ / aⁿ est égal à aᵐ⁻ⁿ.
- On fait l'exposant du haut moins celui du bas.
- aⁿ / aⁿ = a⁰ = **1**.
- 2⁴ / 2⁶ vaut **2⁻²**, et non 2².

### 29. Exercices : Haut moins bas

*Diviser des puissances de même base, même quand il y a plus de facteurs en bas.*

Phrase d'accueil : « En haut, en bas… je simplifie et je compte ce qui reste ! »

**Défi 1 · Nombre à écrire** `N6-G1`

- **Question :** Trouve l'exposant : 2⁹ / 2⁴ = 2<sup>▢</sup>
- **Réponse : 5** → « 4 facteurs se simplifient : 9 − 4 = 5, il reste 2⁵. »
- Indice : « Simplifie les facteurs communs, puis compte ceux qui restent. »
- Messages d'erreur :
  - 13 → « On additionne les exposants pour une multiplication. Ici, on divise. »

**Défi 2 · Choix multiple** `N6-G2`

- **Question :** 7⁸ / 7⁴ = ?
- Choix : 7¹² ; 1⁴ ; 7⁴ ; 7²
- **Réponse : 7⁴** → « 4 facteurs se simplifient : 8 − 4 = 4, il reste 7⁴. »
- Messages d'erreur :
  - 7¹² → « On additionne les exposants pour une multiplication. Ici, on divise. »
  - 1⁴ → « Ce sont les facteurs qui se simplifient, pas les bases. »
  - 7² → « On ne divise pas les exposants : 4 facteurs se simplifient sur 8. »

**Défi 3 · Choix multiple** `N6-G3`

- **Question :** 7⁴ / 7⁷ = ?
- Choix : 7⁻³ ; 7³ ; 7¹¹
- **Réponse : 7⁻³** → « 4 − 7 = −3 : il reste 3 facteurs en bas, donc 7⁻³. »
- Messages d'erreur :
  - 7³ → « Il y a plus de facteurs en bas : 4 − 7, l'exposant est négatif. »
  - 7¹¹ → « On additionne les exposants pour une multiplication. Ici, on divise. »

**Défi 4 · Nombre à écrire** `N6-G6`

- **Question :** Trouve l'exposant : 8⁷ / 8 = 8<sup>▢</sup>
- **Réponse : 6** → « 7 − 1 = 6. »
- Indice : « 8 tout seul, c'est 8¹. »
- Messages d'erreur :
  - 7 → « Un facteur se simplifie : 8 = 8¹. »
  - 8 → « On divise : on enlève un facteur. »

**Défi 5 · Dialogue avec question : Aide Gribouille** `N6-G5`

- Rainette : « Gribouille, combien vaut 5² / 5⁴ ? »
- Gribouille : « 4 − 2 = 2, donc 5² ! »
- **Question :** « Aide Gribouille : combien vaut 5² / 5⁴ ? »
  - Choix : 5⁶ ; 5⁻² ; 5²
  - **Réponse : 5⁻²** → « Oui ! 2 − 4 = −2 : il reste 2 facteurs en bas, donc 5⁻². »
  - Si l'élève choisit 5⁶ → « On additionne les exposants pour une multiplication. Ici, on divise. »
  - Si l'élève choisit 5² → « Il y a plus de facteurs en bas : 2 − 4, l'exposant est négatif. »
- Gribouille : « Toujours celui du haut moins celui du bas. J'ai compris ! »

**Défi 6 · Nombre à écrire** `N6-G7`

- **Question :** Calcule : 4⁴ / 4⁴ = ▢
- **Réponse : 1** → « 4 − 4 = 0, et 4⁰ = 1. »
- Indice : « On divise un nombre par lui-même. »
- Messages d'erreur :
  - 0 → « L'exposant est 0, mais le résultat est 1. »
  - 4 → « Tous les facteurs se simplifient. »

**Défi 7 · Nombre à écrire** `N6-G8`

- **Question :** Trouve l'exposant manquant : 3<sup>▢</sup> / 3⁴ = 3⁵
- **Réponse : 9** → « 9 − 4 = 5. »
- Indice : « On enlève 4 facteurs, et il en reste 5. »
- Messages d'erreur :
  - 5 → « C'est ce qui reste après avoir simplifié 4 facteurs. »
  - 20 → « Il en reste 5 après en avoir enlevé 4. »

**Défi 8 · Choix multiple** `N6-P1`

- **Question :** Le nombre de nénuphars est multiplié par 3 chaque jour. Gribouille prend une photo au **jour 5**, puis au **jour 8**. Combien de fois plus de nénuphars y a-t-il sur la deuxième ?
- Choix : 3³ ; 3⁸ − 3⁵ ; 3¹³
- **Réponse : 3³** → « 3⁸ / 3⁵ = 3³. »
- Messages d'erreur :
  - 3⁸ − 3⁵ → « C'est combien de plus, pas combien de fois plus. »
  - 3¹³ → « Entre les deux photos, il y a 8 − 5 jours. »

**À retenir**

- Même base : on soustrait les exposants.
- Toujours celui du haut moins celui du bas.
- Un nombre non nul divisé par lui-même donne 1.

### 30. Exercices : Petit retour en arrière

*Quelques défis sur les exposants, les puissances de 10 et les produits de puissances.*

Phrase d'accueil : « Avant le devoir, on vérifie qu'on n'a rien oublié ? »

**Défi 1 · Nombre à écrire** `G8`

- **Question :** Trouve l'exposant : 9<sup>▢</sup> = 81
- **Réponse : 2** → « 9 × 9 = 81 : 2 facteurs. »

**Défi 2 · Choix multiple** `N2-G2`

- **Question :** 12⁰ = ?
- Choix : 12 ; 0 ; 1
- **Réponse : 1** → « 12⁰ = 1. Un nombre non nul à la puissance 0 vaut 1. »

**Défi 3 · Choix multiple** `N3-G9`

- **Question :** 1/64 = 2 puissance ?
- Choix : −6 ; 6 ; −5
- **Réponse : −6** → « 2⁻⁶ = 1/2⁶ = 1/64. »

**Défi 4 · Choix multiple** `N4-G3`

- **Question :** 0,0000001 = 10 puissance ?
- Choix : 7 ; −6 ; −7
- **Réponse : −7** → « Dans 10⁻⁷, le 1 est au 7ᵉ rang après la virgule : 0,0000001. »

**Défi 5 · Nombre à écrire** `N5-G1`

- **Question :** Trouve l'exposant : 5³ × 5² = 5<sup>▢</sup>
- **Réponse : 5** → « 3 facteurs puis 2 facteurs : 5 facteurs égaux à 5. »
- Indice : « Compte tous les facteurs, bout à bout. »
- Messages d'erreur :
  - 6 → « On ne multiplie pas les exposants : 3 facteurs puis 2 facteurs. »

**Défi 6 · Choix multiple** `N5-G2`

- **Question :** 4³ × 4⁵ = ?
- Choix : 4⁸ ; 16⁸ ; 4¹⁵
- **Réponse : 4⁸** → « 3 facteurs puis 5 facteurs : 8 facteurs égaux à 4. »

**À retenir**

- a⁻ⁿ est égal à 1/aⁿ.
- Dans 10⁻ⁿ, le 1 est au n-ième rang après la virgule.
- Même base : aᵐ × aⁿ est égal à aᵐ⁺ⁿ.

### 31. DM : Devoir maison sur 10

*Dix questions sur cette notion et sur les précédentes, à ton rythme. Tes réponses sont gardées jusqu'à ce que tu rendes le devoir.*

Phrase d'accueil : « Prends ton temps, tu peux t'arrêter et revenir. »

**Question 1 · Nombre à écrire** `G7`

- **Question :** Calcule : 4³ = ▢
- **Réponse : 64** → « 4³ = 4 × 4 × 4 = 64. »

**Question 2 · Nombre à écrire** `N2-G3`

- **Question :** Trouve l'exposant : 6<sup>▢</sup> = 36
- **Réponse : 2** → « 6² = 36. »

**Question 3 · Choix multiple** `N3-P1`

- **Question :** Aujourd'hui, une feuille de nénuphar est entière. Sa surface est multipliée par 5 chaque jour. Quelle fraction de feuille y avait-il **2 jours avant** ?
- Choix : 1/10 ; 1/25 ; −25
- **Réponse : 1/25** → « On divise 2 fois par 5 : 5⁻² = 1/25. »

**Question 4 · À remettre dans l'ordre** `N4-G9`

- **Question :** Range dans l'ordre croissant : 10³ ; 10⁻² ; 10⁴ ; 10¹
- **Réponse : 10⁻² (= 0,01) ; 10¹ (= 10) ; 10³ (= 1 000) ; 10⁴ (= 10 000)** → « 0,01 < 10 < 1 000 < 10 000. »

**Question 5 · Nombre à écrire** `N5-G5`

- **Question :** Trouve l'exposant : 8 × 8⁸ = 8<sup>▢</sup>
- **Réponse : 9** → « 8 = 8¹, donc 1 + 8 = 9 facteurs. »

**Question 6 · Nombre à écrire** `N5-G10`

- **Question :** Calcule cette addition : 2⁵ + 2⁷ = ▢
- **Réponse : 160** → « 32 + 128 = 160. »

**Question 7 · Nombre à écrire** `N6-G1`

- **Question :** Trouve l'exposant : 8³ / 8² = 8<sup>▢</sup>
- **Réponse : 1** → « 2 facteurs se simplifient : 3 − 2 = 1, il reste 8¹. »

**Question 8 · Choix multiple** `N6-G3`

- **Question :** 8⁵ / 8⁸ = ?
- Choix : 8³ ; 8⁻³ ; 8¹³
- **Réponse : 8⁻³** → « 5 − 8 = −3 : il reste 3 facteurs en bas, donc 8⁻³. »

**Question 9 · Choix multiple** `N6-P1`

- **Question :** Le nombre de nénuphars est multiplié par 3 chaque jour. Gribouille prend une photo au **jour 6**, puis au **jour 7**. Combien de fois plus de nénuphars y a-t-il sur la deuxième ?
- Choix : 3⁷ − 3⁶ ; 3¹³ ; 3¹
- **Réponse : 3¹** → « 3⁷ / 3⁶ = 3¹. »

**Question 10 · Question à rédiger** `N6-G5`

- **Question à rédiger :** « Explique pourquoi 10³ / 10⁶ est égal à 10⁻³. »
- Critères vérifiés : Tu parles de simplifier, ou de 3 − 6 ; Tu dis qu'il reste 3 facteurs en bas ; Tu conclus que l'exposant est −3
- **Réponse proposée :** « On simplifie 3 facteurs en haut et en bas. Il reste 3 facteurs en bas : 1/10³, donc 10⁻³. »

### 32. Contrôle : Contrôle sur 10

*Dix questions d'une traite, sans aide. La correction vient à la fin.*

Phrase d'accueil : « Une fois entré dans le contrôle, tu dois aller jusqu'au bout. Si tu le quittes, tu recommenceras depuis le début. »

**Question 1 · Nombre à écrire** `N6-G1`

- **Question :** Trouve l'exposant : 2⁸ / 2³ = 2<sup>▢</sup>
- **Réponse : 5** → « 3 facteurs se simplifient : 8 − 3 = 5, il reste 2⁵. »

**Question 2 · Choix multiple** `N6-G2`

- **Question :** 5⁸ / 5² = ?
- Choix : 5¹⁰ ; 1⁶ ; 5⁴ ; 5⁶
- **Réponse : 5⁶** → « 2 facteurs se simplifient : 8 − 2 = 6, il reste 5⁶. »

**Question 3 · Choix multiple** `N6-G3`

- **Question :** 4⁴ / 4⁷ = ?
- Choix : 4⁻³ ; 4³ ; 4¹¹
- **Réponse : 4⁻³** → « 4 − 7 = −3 : il reste 3 facteurs en bas, donc 4⁻³. »

**Question 4 · Vrai ou faux** `N6-G4`

- **Question :** Cette égalité est-elle vraie ? 10⁹ / 10⁷ = 10²
- **Réponse : Vrai** → « 7 facteurs se simplifient : 9 − 7 = 2, il reste 10². »

**Question 5 · Nombre à écrire** `N6-G6`

- **Question :** Trouve l'exposant : 8⁴ / 8 = 8<sup>▢</sup>
- **Réponse : 3** → « 4 − 1 = 3. »

**Question 6 · Nombre à écrire** `N6-G7`

- **Question :** Calcule : 4⁶ / 4⁶ = ▢
- **Réponse : 1** → « 6 − 6 = 0, et 4⁰ = 1. »

**Question 7 · Nombre à écrire** `N6-G8`

- **Question :** Trouve l'exposant manquant : 9<sup>▢</sup> / 9⁵ = 9²
- **Réponse : 7** → « 7 − 5 = 2. »

**Question 8 · L'intrus** `N6-G9`

- **Question :** Trouve l'intrus
- Choix : 8³ / 8 ; 8⁴ / 8² ; 8² ; 8⁸ / 8⁴
- **Réponse : 8⁸ / 8⁴** → « 8 − 4 = 4 : celle-ci vaut 8⁴, les autres 8². »

**Question 9 · Choix multiple** `N6-G3`

- **Question :** 2² / 2⁷ = ?
- Choix : 2⁵ ; 2⁹ ; 2⁻⁵
- **Réponse : 2⁻⁵** → « 2 − 7 = −5 : il reste 5 facteurs en bas, donc 2⁻⁵. »

**Question 10 · Choix multiple** `N6-P1`

- **Question :** Le nombre de nénuphars est multiplié par 2 chaque jour. Gribouille prend une photo au **jour 8**, puis au **jour 9**. Combien de fois plus de nénuphars y a-t-il sur la deuxième ?
- Choix : 2¹⁷ ; 2⁹ − 2⁸ ; 2¹
- **Réponse : 2¹** → « 2⁹ / 2⁸ = 2¹. »

> **Remarques du relecteur sur N6 :**
>
> …

---

## N7. La puissance d'une puissance

- **Inclus :** (aᵐ)ⁿ = aᵐˣⁿ, retrouvé en comptant les facteurs ; exposant négatif à l'intérieur ; ne pas confondre avec aᵐ × aⁿ
- **Exclus :** (a × b)ⁿ (N8) ; exposant négatif à l'extérieur des parenthèses
- **Piège principal :** additionner les exposants ((10²)⁵ = 10⁷). Piège secondaire : calculer une puissance d'exposants ((5²)³ = 5⁸)

### 33. Cours : Des paquets de trois jours

*Quand on répète une puissance, on multiplie les exposants.*

Phrase d'accueil : « Rainette compte par paquets de trois jours. C'est plus rapide ? »

**Étape 1 · Dialogue à lire : Des paquets de trois jours**

- Gribouille : « Rainette, tu ne comptes plus tes nénuphars chaque jour ? »
- Rainette : « Non, tous les 3 jours. En 3 jours, leur nombre est multiplié par 2³. »
- Gribouille : « Et après 4 paquets de 3 jours ? »
- Rainette : « On multiplie 4 fois par 2³ : cela s'écrit (2³)⁴. »
- Gribouille : « Une puissance dans une puissance ? J'ai la tête qui tourne… »
- Rainette : « 4 paquets de 3 jours, ça fait 12 jours. C'est la **puissance d'une puissance** ! »

**Étape 2 · Carte exemple : On déplie**

- Rainette : « **4 paquets** de 3 facteurs. »
- (2³)⁴ = 2³ × 2³ × 2³ × 2³
- 3 + 3 + 3 + 3 = 12 facteurs
- (2³)⁴ = **2¹²**

**Étape 3 · Nombre à écrire**

- **Question :** Trouve l'exposant : (5²)³ = 5<sup>▢</sup>
- **Réponse : 6** → « 3 paquets de 2 facteurs : 6 facteurs. »
- Indice : « 5² est répété 3 fois. »
- Messages d'erreur :
  - 5 → « 5, c'est 2 + 3 : ce serait pour 5² × 5³. Ici, il y a 3 paquets de 2 facteurs. »
  - 8 → « 8, c'est 2³. On multiplie les exposants : 2 × 3. »

**Étape 4 · Carte notion : On multiplie les exposants**

- Rainette : « C'est **n paquets** de m facteurs. »
- **(aᵐ)ⁿ est égal à a<sup>m×n</sup>**.
- Les exposants sont des nombres entiers.

**Étape 5 · Choix multiple**

- **Question :** (10²)⁵ = ?
- Choix : 10⁷ ; 10³² ; 10¹⁰
- **Réponse : 10¹⁰** → « 5 paquets de 2 facteurs : 10 facteurs. »
- Messages d'erreur :
  - 10⁷ → « 2 + 5, ce serait pour 10² × 10⁵. Ici, il y a 5 paquets de 2. »
  - 10³² → « 32, c'est 2⁵. On multiplie les exposants : 2 × 5. »

**Étape 6 · Carte exemple : Deux cas à connaître**

- Rainette : « La règle marche aussi avec un exposant **négatif** dans la parenthèse. »
- (3⁻²)³ = **3⁻⁶**, car (−2) × 3 = −6
- (7⁴)¹ = **7⁴** : un seul paquet

**Étape 7 · Phrase à trous**

- **Question :** Additionner ou multiplier ? 2³ × 2⁴ = 2<sup>▢</sup> et (2³)⁴ = 2<sup>▢</sup>
- Mots proposés : 12 ; 34 ; 7
- **Réponse : 7, puis 12** → « Produit : 3 + 4 = 7. Puissance de puissance : 3 × 4 = 12. »
- Indice : « Un produit met les facteurs bout à bout. Les parenthèses font des paquets. »
- Messages d'erreur :
  - 7 → « Un produit met les facteurs bout à bout. Les parenthèses font des paquets. »
  - 12 → « Un produit met les facteurs bout à bout. Les parenthèses font des paquets. »
  - 34 → « On ne colle pas les exposants : on les additionne ou on les multiplie. »

**Étape 8 · Dialogue avec question : Aide Gribouille**

- Rainette : « À toi, Gribouille : combien vaut (4³)⁵ ? »
- Gribouille : « 3 + 5 = 8, donc 4⁸ ! »
- **Question :** « Aide Gribouille : combien vaut (4³)⁵ ? »
  - Choix : 4¹⁵ ; 4⁸ ; 4³⁵
  - **Réponse : 4¹⁵** → « Oui ! 5 paquets de 3 facteurs : 15 facteurs. »
  - Si l'élève choisit 4⁸ → « Écris 4³ cinq fois : 3 + 3 + 3 + 3 + 3 = 15. »
  - Si l'élève choisit 4³⁵ → « On ne colle pas les exposants. Compte les paquets : 5 paquets de 3. »
- Gribouille : « Des paquets, ça se multiplie. J'ai compris ! »

**Étape 9 · Carte méthode : Quelle règle choisir ?**

- Rainette : « Un doute ? **Écris les facteurs** et compte-les. »
- aᵐ × aⁿ : on **additionne** les exposants.
- aᵐ / aⁿ : on **soustrait** les exposants.
- (aᵐ)ⁿ : on **multiplie** les exposants.
- Deux règles à la suite ? On avance **pas à pas** : (2³)⁴ × 2² = 2¹² × 2² = **2¹⁴**

**Étape 10 · L'intrus**

- **Question :** Trouve l'intrus
- Choix : 2³ × 2² ; (2³)² ; (2²)³ ; 2⁶
- **Réponse : 2³ × 2²** → « 3 + 2 = 5 : celle-ci vaut 2⁵, les autres 2⁶. »
- Messages d'erreur :
  - toute autre réponse → « Celle-ci vaut bien 2⁶. Cherche celle qui vaut autre chose. »

**Étape 11 · Rainette fait le point**

- Rainette : « (aᵐ)ⁿ, c'est la puissance aᵐ **répétée n fois**. »
- Rainette : « On a donc **n paquets de m facteurs**. »
- Rainette : « Pour compter des paquets, on **multiplie** les exposants. »
- **Question à rédiger :** « Pourquoi (10²)⁵ est-il égal à 10¹⁰, et pas à 10⁷ ? »
- Critères vérifiés : Tu dis que 10² est répété 5 fois ; Tu multiplies 2 par 5 ; Tu conclus à 10 facteurs
- **Réponse proposée :** « (10²)⁵, c'est 10² répété 5 fois : 5 paquets de 2 facteurs, donc 10 facteurs. C'est 10¹⁰. »

**Étape 12 · À retenir**

- (aᵐ)ⁿ est égal à a<sup>m×n</sup> : on multiplie les exposants.
- Pour aᵐ × aⁿ, on additionne les exposants.
- Un doute ? On écrit les facteurs.
- (10²)⁵ vaut **10¹⁰**, et non 10⁷.

### 34. Exercices : Des paquets de facteurs

*Calculer la puissance d'une puissance, choisir la bonne règle, puis en enchaîner deux.*

Phrase d'accueil : « Des paquets dans des paquets… je sais les compter ! »

**Défi 1 · Nombre à écrire** `N7-G1`

- **Question :** Trouve l'exposant : (2³)⁵ = 2<sup>▢</sup>
- **Réponse : 15** → « 5 paquets de 3 facteurs : 15 facteurs. »
- Indice : « 2³ est répété 5 fois. »
- Messages d'erreur :
  - 8 → « On additionne pour un produit. Ici, il y a 5 paquets de 3. »
  - 35 → « On ne colle pas les exposants, on les multiplie : 3 × 5. »

**Défi 2 · Choix multiple** `N7-G2`

- **Question :** (7²)⁵ = ?
- Choix : 7⁷ ; 7¹⁰ ; 7³²
- **Réponse : 7¹⁰** → « 5 paquets de 2 facteurs : 10 facteurs. »
- Messages d'erreur :
  - 7⁷ → « On additionne pour un produit. Ici, il y a 5 paquets de 2. »
  - 7³² → « 32, c'est 2⁵. On multiplie les exposants : 2 × 5. »

**Défi 3 · Phrase à trous** `N7-G5`

- **Question :** Additionner ou multiplier ? 2² × 2⁵ = 2<sup>▢</sup> et (2²)⁵ = 2<sup>▢</sup>
- Mots proposés : 7 ; 25 ; 10
- **Réponse : 7, puis 10** → « Produit : 2 + 5 = 7. Puissance de puissance : 2 × 5 = 10. »
- Indice : « Un produit met les facteurs bout à bout. Les parenthèses font des paquets. »
- Messages d'erreur :
  - 7 → « Un produit met les facteurs bout à bout. Les parenthèses font des paquets. »
  - 10 → « Un produit met les facteurs bout à bout. Les parenthèses font des paquets. »
  - 25 → « On ne colle pas les exposants : on les additionne ou on les multiplie. »

**Défi 4 · Dialogue avec question : Aide Gribouille** `N7-G4`

- Rainette : « Gribouille, combien vaut (7³)⁴ ? »
- Gribouille : « 3 + 4 = 7, donc 7⁷ ! »
- **Question :** « Aide Gribouille : combien vaut (7³)⁴ ? »
  - Choix : 7³⁴ ; 7⁷ ; 7¹²
  - **Réponse : 7¹²** → « Oui ! 4 paquets de 3 facteurs : 12 facteurs. »
  - Si l'élève choisit 7³⁴ → « On ne colle pas les exposants, on les multiplie : 3 × 4. »
  - Si l'élève choisit 7⁷ → « On additionne pour un produit. Ici, il y a 4 paquets de 3. »
- Gribouille : « Des paquets, ça se multiplie. J'ai compris ! »

**Défi 5 · Choix multiple** `N7-G6`

- **Question :** (6⁻³)³ = ?
- Choix : 6⁻⁹ ; 6⁰ ; 6⁹
- **Réponse : 6⁻⁹** → « (−3) × 3 = −9. »
- Messages d'erreur :
  - 6⁰ → « On multiplie les exposants, on ne les additionne pas. »
  - 6⁹ → « Chaque paquet a un exposant négatif : le résultat aussi. »

**Défi 6 · Nombre à écrire** `N7-G7`

- **Question :** Trouve l'exposant manquant : (6⁵)<sup>▢</sup> = 6²⁰
- **Réponse : 4** → « 5 × 4 = 20. »
- Indice : « Combien de paquets de 5 dans 20 ? »
- Messages d'erreur :
  - 15 → « Cherche combien de paquets de 5 il faut pour faire 20. »
  - 20 → « Chaque paquet contient déjà 5 facteurs. »

**Défi 7 · Choix multiple** `N7-G9`

- **Question :** Laquelle vaut 9¹⁵ ?
- Choix : (9⁵)³ ; 9⁵ / 9³ ; 9⁵ × 9³
- **Réponse : (9⁵)³** → « 3 paquets de 5 facteurs : 15 facteurs. »
- Messages d'erreur :
  - 9⁵ / 9³ → « Pour un quotient, on soustrait les exposants : 9². »
  - 9⁵ × 9³ → « Pour un produit, on additionne les exposants : 9⁸. »

**Défi 8 · Nombre à écrire** `EX-G1`

- **Question :** Trouve l'exposant : (7⁵ × 7⁴) / 7² = 7<sup>▢</sup>
- **Réponse : 7** → « 5 + 4 = 9, puis 9 − 2 = 7. »
- Indice : « Commence par la parenthèse. »
- Messages d'erreur :
  - 11 → « Pour diviser, on soustrait l'exposant du bas. »
  - 18 → « Pour un produit, on additionne les exposants. »

**Défi 9 · Nombre à écrire** `EX-G2`

- **Question :** Trouve l'exposant : (6²)³ × 6⁴ = 6<sup>▢</sup>
- **Réponse : 10** → « 2 × 3 = 6, puis 6 + 4 = 10. »
- Indice : « Commence par la puissance de puissance. »
- Messages d'erreur :
  - 9 → « (6²)³, ce sont 3 paquets de 2 facteurs : on multiplie. »
  - 24 → « Ensuite, c'est un produit : on ajoute les exposants. »

**Défi 10 · Choix multiple** `N7-P1`

- **Question :** En 3 jours, le nombre de nénuphars est multiplié par 2³. Par combien est-il multiplié après **2 paquets de 3 jours** ?
- Choix : 2 × 2³ ; 2⁵ ; 2⁶
- **Réponse : 2⁶** → « 2 × 3 = 6 jours : (2³)² = 2⁶. »
- Messages d'erreur :
  - 2 × 2³ → « À chaque paquet, on multiplie : on n'additionne pas. »
  - 2⁵ → « Compte les jours : 2 paquets de 3. »

**À retenir**

- Une puissance de puissance : on multiplie les exposants.
- Un produit : on additionne les exposants.
- Un quotient : on soustrait les exposants.

### 35. Exercices : Petit retour en arrière

*Quelques défis sur les puissances de 10, les produits et les quotients.*

Phrase d'accueil : « Avant le devoir, on vérifie qu'on n'a rien oublié ? »

**Défi 1 · Nombre à écrire** `G7`

- **Question :** Calcule : 2⁸ = ▢
- **Réponse : 256** → « 2⁸ = 2 × 2 × 2 × 2 × 2 × 2 × 2 × 2 = 256. »

**Défi 2 · Choix multiple** `N3-G4`

- **Question :** 3⁻² = ?
- Choix : 1/6 ; −9 ; 1/9 ; −6
- **Réponse : 1/9** → « 3⁻² = 1/3² = 1/9. »

**Défi 3 · Nombre à écrire** `N4-G4`

- **Question :** Trouve l'exposant : 1 000 = 10<sup>▢</sup>
- **Réponse : 3** → « Il y a 3 zéros : c'est 10³. »

**Défi 4 · Nombre à écrire** `N5-G1`

- **Question :** Trouve l'exposant : 3⁴ × 3² = 3<sup>▢</sup>
- **Réponse : 6** → « 4 facteurs puis 2 facteurs : 6 facteurs égaux à 3. »

**Défi 5 · Nombre à écrire** `N6-G1`

- **Question :** Trouve l'exposant : 9⁸ / 9² = 9<sup>▢</sup>
- **Réponse : 6** → « 2 facteurs se simplifient : 8 − 2 = 6, il reste 9⁶. »

**Défi 6 · Choix multiple** `N6-G3`

- **Question :** 3³ / 3⁶ = ?
- Choix : 3⁹ ; 3³ ; 3⁻³
- **Réponse : 3⁻³** → « 3 − 6 = −3 : il reste 3 facteurs en bas, donc 3⁻³. »

**À retenir**

- a⁻ⁿ est égal à 1/aⁿ.
- Même base : aᵐ × aⁿ est égal à aᵐ⁺ⁿ.
- Pour a non nul, aᵐ / aⁿ est égal à aᵐ⁻ⁿ.

### 36. DM : Devoir maison sur 10

*Dix questions sur cette notion et sur les précédentes, à ton rythme. Tes réponses sont gardées jusqu'à ce que tu rendes le devoir.*

Phrase d'accueil : « Prends ton temps, tu peux t'arrêter et revenir. »

**Question 1 · Problème** `P2`

- **Énoncé :** Rainette dit un secret à **2 amis**. Chacun le répète à 2 nouveaux amis, et ainsi de suite. Combien d'amis l'apprennent au **4ᵉ tour** ? *(avec un dessin)*
- L'élève écrit la puissance, puis la calcule.
- **Réponse : 2⁴** → « 2⁴ = 2 × 2 × 2 × 2 = 16 amis. »
- *Question tirée au sort parmi 2 modèles : `P1` des quantités qui se multiplient ; `P2` un secret qui se répand.*

**Question 2 · Phrase à trous** `N3-G7`

- **Question :** Descends sous zéro : 9⁰ = 1, puis 9⁻¹ = ▢, puis 9⁻² = ▢
- Mots proposés : 1/9 ; −9 ; 1/81
- **Réponse : 1/9, puis 1/81** → « 1 ÷ 9 = 1/9, puis 1/9 ÷ 9 = 1/81. »

**Question 3 · Choix multiple** `N4-G3`

- **Question :** 0,01 = 10 puissance ?
- Choix : −1 ; 2 ; −2
- **Réponse : −2** → « Dans 10⁻², le 1 est au 2ᵉ rang après la virgule : 0,01. »

**Question 4 · Nombre à écrire** `N5-G7`

- **Question :** Trouve l'exposant manquant : 5⁴ × 5<sup>▢</sup> = 5⁸
- **Réponse : 4** → « 4 + 4 = 8. »

**Question 5 · Nombre à écrire** `N5-G10`

- **Question :** Calcule cette addition : 2² + 2⁷ = ▢
- **Réponse : 132** → « 4 + 128 = 132. »

**Question 6 · Nombre à écrire** `N6-G8`

- **Question :** Trouve l'exposant manquant : 8<sup>▢</sup> / 8⁴ = 8²
- **Réponse : 6** → « 6 − 4 = 2. »

**Question 7 · Nombre à écrire** `N7-G1`

- **Question :** Trouve l'exposant : (2²)³ = 2<sup>▢</sup>
- **Réponse : 6** → « 3 paquets de 2 facteurs : 6 facteurs. »

**Question 8 · Phrase à trous** `N7-G5`

- **Question :** Additionner ou multiplier ? 6⁴ × 6³ = 6<sup>▢</sup> et (6⁴)³ = 6<sup>▢</sup>
- Mots proposés : 7 ; 12 ; 43
- **Réponse : 7, puis 12** → « Produit : 4 + 3 = 7. Puissance de puissance : 4 × 3 = 12. »

**Question 9 · Choix multiple** `N7-P1`

- **Question :** En 5 jours, le nombre de nénuphars est multiplié par 3⁵. Par combien est-il multiplié après **4 paquets de 5 jours** ?
- Choix : 4 × 3⁵ ; 3²⁰ ; 3⁹
- **Réponse : 3²⁰** → « 4 × 5 = 20 jours : (3⁵)⁴ = 3²⁰. »

**Question 10 · Question à rédiger** `N7-G2`

- **Question à rédiger :** « Explique pourquoi (9⁵)⁵ est égal à 9²⁵. »
- Critères vérifiés : Tu dis que 9⁵ est répété 5 fois ; Tu multiplies 5 par 5 ; Tu conclus à 25 facteurs égaux à 9
- **Réponse proposée :** « (9⁵)⁵, c'est 9⁵ répété 5 fois : 5 paquets de 5 facteurs, donc 25 facteurs. C'est 9²⁵. »

### 37. Contrôle : Contrôle sur 10

*Dix questions d'une traite, sans aide. La correction vient à la fin.*

Phrase d'accueil : « Une fois entré dans le contrôle, tu dois aller jusqu'au bout. Si tu le quittes, tu recommenceras depuis le début. »

**Question 1 · Nombre à écrire** `N7-G1`

- **Question :** Trouve l'exposant : (6⁵)² = 6<sup>▢</sup>
- **Réponse : 10** → « 2 paquets de 5 facteurs : 10 facteurs. »

**Question 2 · Choix multiple** `N7-G2`

- **Question :** (7⁵)⁵ = ?
- Choix : 7²⁵ ; 7¹⁰ ; 7⁵⁵
- **Réponse : 7²⁵** → « 5 paquets de 5 facteurs : 25 facteurs. »

**Question 3 · Vrai ou faux** `N7-G3`

- **Question :** Cette égalité est-elle vraie ? (4³)⁵ = 4¹⁵
- **Réponse : Vrai** → « 5 paquets de 3 facteurs : 15 facteurs. »

**Question 4 · Phrase à trous** `N7-G5`

- **Question :** Additionner ou multiplier ? 10³ × 10² = 10<sup>▢</sup> et (10³)² = 10<sup>▢</sup>
- Mots proposés : 32 ; 5 ; 6
- **Réponse : 5, puis 6** → « Produit : 3 + 2 = 5. Puissance de puissance : 3 × 2 = 6. »

**Question 5 · Choix multiple** `N7-G6`

- **Question :** (6⁻³)³ = ?
- Choix : 6⁹ ; 6⁰ ; 6⁻⁹
- **Réponse : 6⁻⁹** → « (−3) × 3 = −9. »

**Question 6 · Nombre à écrire** `N7-G7`

- **Question :** Trouve l'exposant manquant : (10⁴)<sup>▢</sup> = 10²⁰
- **Réponse : 5** → « 4 × 5 = 20. »

**Question 7 · L'intrus** `N7-G8`

- **Question :** Trouve l'intrus
- Choix : (2³)⁵ ; (2⁵)³ ; 2¹⁵ ; 2³ × 2⁵
- **Réponse : 2³ × 2⁵** → « 3 + 5 = 8 : celle-ci vaut 2⁸, les autres 2¹⁵. »

**Question 8 · Choix multiple** `N7-G9`

- **Question :** Laquelle vaut 3¹⁰ ?
- Choix : 3⁵ / 3² ; 3² × 3⁵ ; (3²)⁵
- **Réponse : (3²)⁵** → « 5 paquets de 2 facteurs : 10 facteurs. »

**Question 9 · Nombre à écrire** `N7-G1`

- **Question :** Trouve l'exposant : (3⁴)³ = 3<sup>▢</sup>
- **Réponse : 12** → « 3 paquets de 4 facteurs : 12 facteurs. »

**Question 10 · Choix multiple** `N7-P1`

- **Question :** En 7 jours, le nombre de nénuphars est multiplié par 2⁷. Par combien est-il multiplié après **4 paquets de 7 jours** ?
- Choix : 2²⁸ ; 4 × 2⁷ ; 2¹¹
- **Réponse : 2²⁸** → « 4 × 7 = 28 jours : (2⁷)⁴ = 2²⁸. »

> **Remarques du relecteur sur N7 :**
>
> …

---

## N8. Multiplier ou diviser avec le même exposant

- **Inclus :** (a × b)ⁿ = aⁿ × bⁿ, dans les deux sens ; l'astuce 2ⁿ × 5ⁿ = 10ⁿ ; la division aⁿ / bⁿ = (a / b)ⁿ quand elle tombe juste ; reconnaître quand la règle ne s'applique pas
- **Exclus :** puissance d'une somme, comme (5 + 2)² (N21) ; calcul littéral
- **Piège principal :** additionner les exposants quand les bases sont différentes (2⁵ × 3⁵ = 6¹⁰). Piège secondaire : additionner les bases (5⁵)

### 38. Cours : Feuilles et gouttes de rosée

*Même exposant, bases différentes : on peut regrouper les bases.*

Phrase d'accueil : « Il y a de la rosée partout ! On compte les gouttes ? »

**Étape 1 · Dialogue à lire : Les gouttes de rosée**

- Gribouille : « Oh, Rainette ! Tes feuilles sont couvertes de gouttes de rosée ! »
- Rainette : « Au départ, il y avait 1 feuille et 1 goutte. Chaque jour, les feuilles doublent. »
- Gribouille : « Et les gouttes ? »
- Rainette : « Sur chaque feuille, leur nombre triple. Après 5 jours : 2⁵ feuilles, avec 3⁵ gouttes chacune. »
- Gribouille : « 2⁵ × 3⁵… Les bases sont différentes, je suis bloquée ! »
- Rainette : « Chaque jour, le total est multiplié par 2 × 3, donc par 6. C'est la **puissance d'un produit** ! »

**Étape 2 · Carte exemple : On range par paires**

- Rainette : « Chaque 2 trouve un 3 : on forme **3 paires**. »
- 2³ × 3³ = 2 × 2 × 2 × 3 × 3 × 3
- = (2 × 3) × (2 × 3) × (2 × 3)
- = 6 × 6 × 6 = **6³**

**Étape 3 · Nombre à écrire**

- **Question :** Trouve la base : 2³ × 5³ = ▢³
- **Réponse : 10** → « 3 paires (2 × 5), donc 3 facteurs égaux à 10 : 10³. »
- Indice : « Chaque 2 trouve un 5. »
- Messages d'erreur :
  - 7 → « 7, c'est 2 + 5. On forme des paires 2 × 5. »

**Étape 4 · Carte notion : Même exposant**

- Rainette : « On **multiplie les bases**, et l'exposant ne change pas. »
- **aⁿ × bⁿ est égal à (a × b)ⁿ**.
- L'exposant est un nombre entier.

**Étape 5 · Choix multiple**

- **Question :** 2⁵ × 3⁵ = ?
- Choix : 6⁵ ; 6¹⁰ ; 5⁵
- **Réponse : 6⁵** → « 5 paires (2 × 3), donc 5 facteurs égaux à 6. »
- Messages d'erreur :
  - 6¹⁰ → « On additionne les exposants quand la base est la même. Ici, on forme 5 paires (2 × 3). »
  - 5⁵ → « On multiplie les bases, on ne les additionne pas : 2 × 3 = 6. »

**Étape 6 · Carte exemple : L'astuce du 10**

- Rainette : « Quand tu vois des 2 et des 5, pense au **10** ! »
- 2⁴ × 5⁴ = (2 × 5)⁴
- = 10⁴ = **10 000**

**Étape 7 · Nombre à écrire**

- **Question :** Calcule astucieusement : 2⁶ × 5⁶ = ▢
- **Réponse : 1 000 000** → « (2 × 5)⁶ = 10⁶ = 1 000 000. »
- Indice : « 2 × 5 = 10. »
- Messages d'erreur :
  - 60 → « 60, c'est 10 × 6. Ici, on calcule 10⁶. »
  - 100000 → « Il manque un zéro : 10⁶ a 6 zéros. »

**Étape 8 · Carte notion : Et pour une division ?**

- Rainette : « Même exposant : on **divise les bases**, et l'exposant ne change pas. »
- 6⁵ / 3⁵ = (2⁵ × 3⁵) / 3⁵ = **2⁵**
- Pour b non nul, **aⁿ / bⁿ est égal à (a / b)ⁿ**.

**Étape 9 · Nombre à écrire**

- **Question :** Trouve la base : 12⁴ / 4⁴ = ▢⁴
- **Réponse : 3** → « 12 ÷ 4 = 3, et l'exposant reste 4. »
- Indice : « L'exposant est le même en haut et en bas : divise les bases. »
- Messages d'erreur :
  - 8 → « 8, c'est 12 − 4. On divise les bases. »
  - 48 → « 48, c'est 12 × 4. Ici, c'est une division. »

**Étape 10 · Dialogue avec question : Aide Gribouille**

- Rainette : « À toi, Gribouille : combien vaut 3⁴ × 5⁴ ? »
- Gribouille : « 3 × 5 = 15 et 4 + 4 = 8, donc 15⁸ ! »
- **Question :** « Aide Gribouille : combien vaut 3⁴ × 5⁴ ? »
  - Choix : 15⁸ ; 8⁴ ; 15⁴
  - **Réponse : 15⁴** → « Oui ! Quatre paires (3 × 5), donc quatre facteurs 15. »
  - Si l'élève choisit 15⁸ → « Quatre 3 et quatre 5, ça fait 4 paires, donc 4 facteurs 15. »
  - Si l'élève choisit 8⁴ → « On multiplie les bases : 3 × 5 = 15. »
- Gribouille : « Chaque 3 prend un 5 : ça fait 4 paires, pas 8. J'ai compris ! »

**Étape 11 · Carte méthode : Quelle règle choisir ?**

- Rainette : « Regarde d'abord ce qui est **pareil** : la base ou l'exposant ? »
- Même base, on additionne les exposants : 2³ × 2⁴ = **2⁷**
- Même exposant, on multiplie ou on divise les bases : 2³ × 5³ = **10³**
- Ni l'un ni l'autre, aucune de ces deux règles ne s'applique : 2³ × 5²

**Étape 12 · L'intrus**

- **Question :** Trouve l'intrus
- Choix : 2³ × 3³ ; 6³ ; 6⁶ ; 216
- **Réponse : 6⁶** → « Les trois autres valent 216, c'est-à-dire 6³. »
- Messages d'erreur :
  - toute autre réponse → « Celle-ci vaut bien 216. Cherche celle qui vaut autre chose. »

**Étape 13 · Rainette fait le point**

- Rainette : « Quand les exposants sont égaux, chaque facteur a **trouve un facteur b**. »
- Rainette : « On forme **n paires** (a × b). »
- Rainette : « On **multiplie les bases**, et l'exposant ne change pas. »
- **Question à rédiger :** « Pourquoi 2⁵ × 3⁵ est-il égal à 6⁵, et pas à 6¹⁰ ? »
- Critères vérifiés : Tu parles des paires 2 × 3 ; Tu dis qu'il y en a 5 ; Tu conclus à 5 facteurs égaux à 6
- **Réponse proposée :** « On range les facteurs par paires : 2 × 3 = 6. Il y a 5 paires, donc 5 facteurs 6 : 6⁵. »

**Étape 14 · À retenir**

- aⁿ × bⁿ est égal à (a × b)ⁿ.
- Pour b non nul, aⁿ / bⁿ est égal à (a / b)ⁿ.
- L'exposant ne change pas.
- 2ⁿ × 5ⁿ = 10ⁿ : pratique pour calculer vite.
- 2⁵ × 3⁵ vaut **6⁵**, et non 6¹⁰.

### 39. Exercices : Même exposant, bases différentes

*Regrouper ou séparer les bases, et choisir la bonne règle.*

Phrase d'accueil : « Un 2, un 3… je forme des paires ! »

**Défi 1 · Nombre à écrire** `N8-G1`

- **Question :** Trouve la base : 4² × 5² = ▢²
- **Réponse : 20** → « 2 paires (4 × 5), donc 2 facteurs égaux à 20 : 20². »
- Indice : « Chaque 4 trouve un 5. »
- Messages d'erreur :
  - 9 → « On multiplie les bases : on forme des paires 4 × 5. »

**Défi 2 · Choix multiple** `N8-G2`

- **Question :** 5⁵ × 8⁵ = ?
- Choix : 13⁵ ; 40⁵ ; 40¹⁰
- **Réponse : 40⁵** → « 5 paires (5 × 8), donc 5 facteurs égaux à 40 : 40⁵. »
- Messages d'erreur :
  - 13⁵ → « On multiplie les bases, on ne les additionne pas : 5 × 8 = 40. »
  - 40¹⁰ → « On n'additionne pas les exposants ici : il y a 5 paires, donc 5 facteurs. »

**Défi 3 · Choix multiple** `N8-G3`

- **Question :** (5 × 6)⁵ = ?
- Choix : 5⁵ × 6⁵ ; 5⁵ × 6 ; 5 × 6⁵ ; 5⁵ + 6⁵
- **Réponse : 5⁵ × 6⁵** → « Chaque facteur est répété 5 fois : 5⁵ × 6⁵. »
- Messages d'erreur :
  - 5⁵ × 6 → « L'exposant s'applique aux deux facteurs. »
  - 5 × 6⁵ → « L'exposant s'applique aux deux facteurs. »
  - 5⁵ + 6⁵ → « Cela reste une multiplication. »

**Défi 4 · Dialogue avec question : Aide Gribouille** `N8-G5`

- Rainette : « Gribouille, combien vaut 2⁴ × 3⁴ ? »
- Gribouille : « 2 × 3 = 6 et 4 + 4 = 8, donc 6⁸ ! »
- **Question :** « Aide Gribouille : combien vaut 2⁴ × 3⁴ ? »
  - Choix : 6⁴ ; 5⁴ ; 6⁸
  - **Réponse : 6⁴** → « Oui ! 4 paires (2 × 3), donc 4 facteurs égaux à 6 : 6⁴. »
  - Si l'élève choisit 5⁴ → « On multiplie les bases, on ne les additionne pas : 2 × 3 = 6. »
  - Si l'élève choisit 6⁸ → « On n'additionne pas les exposants ici : il y a 4 paires, donc 4 facteurs. »
- Gribouille : « Chaque 2 prend un 3 : ça fait 4 paires. J'ai compris ! »

**Défi 5 · Nombre à écrire** `N8-G6`

- **Question :** Calcule astucieusement : 2⁵ × 5⁵ = ▢
- **Réponse : 100 000** → « (2 × 5)⁵ = 10⁵ = 100 000. »
- Indice : « 2 × 5 = 10. »
- Messages d'erreur :
  - 50 → « On ne multiplie pas par l'exposant : calcule 10⁵. »
  - 10000 → « Il manque un zéro. »
  - 16807 → « On multiplie les bases : 2 × 5 = 10. »
  - 1000000 → « Il y a un zéro de trop. »

**Défi 6 · Nombre à écrire** `N8-G10`

- **Question :** Trouve la base : 15⁶ / 5⁶ = ▢⁶
- **Réponse : 3** → « On divise les bases : 15 ÷ 5 = 3. »
- Indice : « L'exposant est le même en haut et en bas : regarde les bases. »
- Messages d'erreur :
  - 10 → « On divise les bases, on ne les soustrait pas. »
  - 75 → « C'est une division, pas une multiplication. »

**Défi 7 · Choix multiple** `N8-G7`

- **Question :** 14⁴ = ?
- Choix : (2 + 7)⁴ ; 2⁴ × 7 ; 2⁴ × 7⁴
- **Réponse : 2⁴ × 7⁴** → « 14 = 2 × 7, donc 14⁴ = 2⁴ × 7⁴. »
- Messages d'erreur :
  - (2 + 7)⁴ → « 2 + 7 ne fait pas 14. »
  - 2⁴ × 7 → « L'exposant s'applique aux deux facteurs. »

**Défi 8 · Choix multiple** `N8-G9`

- **Question :** Lequel s'écrit avec une seule puissance de 10 ?
- Choix : 5³ + 2³ ; 5³ × 2³ ; 5³ × 2⁴
- **Réponse : 5³ × 2³** → « Même exposant et multiplication : 5³ × 2³ = 10³. »
- Messages d'erreur :
  - 5³ + 2³ → « C'est une addition : la règle ne s'applique pas. »
  - 5³ × 2⁴ → « Les exposants sont différents : il reste un 2 sans paire. »

**Défi 9 · Choix multiple** `N8-P1`

- **Question :** Au départ, il y a 1 feuille avec 1 goutte. Chaque jour, le nombre de feuilles est multiplié par 4, et le nombre de gouttes par feuille est multiplié par 5. Combien y a-t-il de gouttes en tout après **4 jours** ?
- Choix : 9⁴ ; 20⁸ ; 20⁴
- **Réponse : 20⁴** → « 4⁴ × 5⁴ = 20⁴. »
- Messages d'erreur :
  - 9⁴ → « On multiplie les deux nombres : 4 × 5. »
  - 20⁸ → « Chaque jour, le total est multiplié une seule fois par 20. »

**À retenir**

- Même exposant : on multiplie, ou on divise, les bases.
- Même base : on additionne les exposants.
- Ni l'un ni l'autre : aucune de ces deux règles ne s'applique.

### 40. Exercices : Petit retour en arrière

*Quelques défis sur toutes les règles vues jusqu'ici.*

Phrase d'accueil : « Avant le devoir, on vérifie qu'on n'a rien oublié ? »

**Défi 1 · Choix multiple** `G10`

- **Question :** Lequel est le plus grand ?
- Choix : 6³ ; 3⁶ ; Ils sont égaux
- **Réponse : 3⁶** → « 3⁶ = 729 et 6³ = 216. »

**Défi 2 · Choix multiple** `N3-G1`

- **Question :** 6⁻² = ?
- Choix : 1/(6 × 2) ; −6² ; 6² ; 1/6²
- **Réponse : 1/6²** → « Le signe moins de l'exposant veut dire 1 divisé par 6². »

**Défi 3 · Choix multiple** `N4-G2`

- **Question :** 10⁻⁵ = ?
- Choix : 0,00001 ; −100 000 ; 0,0001 ; 0,000001
- **Réponse : 0,00001** → « Dans 10⁻⁵, le 1 est au 5ᵉ rang après la virgule : 0,00001. »

**Défi 4 · Choix multiple** `N5-G2`

- **Question :** 8⁵ × 8² = ?
- Choix : 64⁷ ; 8¹⁰ ; 8⁷
- **Réponse : 8⁷** → « 5 facteurs puis 2 facteurs : 7 facteurs égaux à 8. »

**Défi 5 · Choix multiple** `N6-G3`

- **Question :** 6⁶ / 6⁷ = ?
- Choix : 6¹³ ; 6⁻¹ ; 6¹
- **Réponse : 6⁻¹** → « 6 − 7 = −1 : il reste 1 facteur en bas, donc 6⁻¹. »

**Défi 6 · Nombre à écrire** `N7-G1`

- **Question :** Trouve l'exposant : (3³)⁵ = 3<sup>▢</sup>
- **Réponse : 15** → « 5 paquets de 3 facteurs : 15 facteurs. »

**À retenir**

- Un produit de même base : on additionne les exposants.
- Un quotient de même base : on soustrait les exposants.
- Une puissance de puissance : on multiplie les exposants.

### 41. DM : Devoir maison sur 10

*Dix questions sur cette notion et sur les précédentes, à ton rythme. Tes réponses sont gardées jusqu'à ce que tu rendes le devoir.*

Phrase d'accueil : « Prends ton temps, tu peux t'arrêter et revenir. »

**Question 1 · À remettre dans l'ordre** `G11`

- **Question :** Range dans l'ordre croissant : 5³ ; 9² ; 8² ; 3²
- **Réponse : 3² (= 9) ; 8² (= 64) ; 9² (= 81) ; 5³ (= 125)** → « 9 < 64 < 81 < 125. »

**Question 2 · Choix multiple** `N3-G9`

- **Question :** 1/49 = 7 puissance ?
- Choix : 2 ; −2 ; −1
- **Réponse : −2** → « 7⁻² = 1/7² = 1/49. »

**Question 3 · Phrase à trous** `N4-G7`

- **Question :** Complète les deux écritures : 10³ = ▢ et 10⁻³ = ▢
- Mots proposés : 0,001 ; −1 000 ; 1 000
- **Réponse : 1 000, puis 0,001** → « 10³ = 1 000 et 10⁻³ = 0,001. »

**Question 4 · Nombre à écrire** `N5-G10`

- **Question :** Calcule cette addition : 2⁵ + 2⁷ = ▢
- **Réponse : 160** → « 32 + 128 = 160. »

**Question 5 · Choix multiple** `N6-G3`

- **Question :** 5³ / 5⁵ = ?
- Choix : 5⁸ ; 5² ; 5⁻²
- **Réponse : 5⁻²** → « 3 − 5 = −2 : il reste 2 facteurs en bas, donc 5⁻². »

**Question 6 · Choix multiple** `N7-G9`

- **Question :** Laquelle vaut 10¹⁵ ?
- Choix : (10³)⁵ ; 10³ × 10⁵ ; 10⁵ / 10³
- **Réponse : (10³)⁵** → « 5 paquets de 3 facteurs : 15 facteurs. »

**Question 7 · Nombre à écrire** `N8-G1`

- **Question :** Trouve la base : 4² × 7² = ▢²
- **Réponse : 28** → « 2 paires (4 × 7), donc 2 facteurs égaux à 28 : 28². »

**Question 8 · Choix multiple** `N8-G10`

- **Question :** 12² / 3² = ?
- Choix : 4² ; 4⁰ ; 9²
- **Réponse : 4²** → « On divise les bases : 12 ÷ 3 = 4. L'exposant ne change pas : 4². »

**Question 9 · Choix multiple** `N8-P1`

- **Question :** Au départ, il y a 1 feuille avec 1 goutte. Chaque jour, le nombre de feuilles est multiplié par 2, et le nombre de gouttes par feuille est multiplié par 3. Combien y a-t-il de gouttes en tout après **3 jours** ?
- Choix : 6⁶ ; 6³ ; 5³
- **Réponse : 6³** → « 2³ × 3³ = 6³. »

**Question 10 · Question à rédiger** `N8-G2`

- **Question à rédiger :** « Explique pourquoi 2⁵ × 8⁵ est égal à 16⁵. »
- Critères vérifiés : Tu parles des paires 2 × 8 ; Tu dis qu'il y en a 5 ; Tu conclus à 5 facteurs égaux à 16
- **Réponse proposée :** « On range les facteurs par paires : 2 × 8 = 16. Il y a 5 paires, donc 5 facteurs 16 : 16⁵. »

### 42. Contrôle : Contrôle sur 10

*Dix questions d'une traite, sans aide. La correction vient à la fin.*

Phrase d'accueil : « Une fois entré dans le contrôle, tu dois aller jusqu'au bout. Si tu le quittes, tu recommenceras depuis le début. »

**Question 1 · Nombre à écrire** `N8-G1`

- **Question :** Trouve la base : 3⁶ × 7⁶ = ▢⁶
- **Réponse : 21** → « 6 paires (3 × 7), donc 6 facteurs égaux à 21 : 21⁶. »

**Question 2 · Choix multiple** `N8-G2`

- **Question :** 3² × 8² = ?
- Choix : 11² ; 24⁴ ; 24²
- **Réponse : 24²** → « 2 paires (3 × 8), donc 2 facteurs égaux à 24 : 24². »

**Question 3 · Choix multiple** `N8-G3`

- **Question :** (3 × 6)⁵ = ?
- Choix : 3⁵ × 6 ; 3⁵ × 6⁵ ; 3⁵ + 6⁵ ; 3 × 6⁵
- **Réponse : 3⁵ × 6⁵** → « Chaque facteur est répété 5 fois : 3⁵ × 6⁵. »

**Question 4 · Vrai ou faux** `N8-G4`

- **Question :** Cette égalité est-elle vraie ? 2⁵ × 8⁵ = 16¹⁰
- **Réponse : Faux** → « 5 paires (2 × 8), donc 5 facteurs égaux à 16 : 16⁵. »

**Question 5 · Nombre à écrire** `N8-G6`

- **Question :** Calcule astucieusement : 2³ × 5³ = ▢
- **Réponse : 1 000** → « (2 × 5)³ = 10³ = 1 000. »

**Question 6 · Choix multiple** `N8-G7`

- **Question :** 15³ = ?
- Choix : 3³ × 5³ ; 3³ × 5 ; (3 + 5)³
- **Réponse : 3³ × 5³** → « 15 = 3 × 5, donc 15³ = 3³ × 5³. »

**Question 7 · L'intrus** `N8-G8`

- **Question :** Trouve l'intrus
- Choix : 36 ; 2² × 3² ; 6² ; 6⁴
- **Réponse : 6⁴** → « Les trois autres valent 36, c'est-à-dire 6². »

**Question 8 · Choix multiple** `N8-G9`

- **Question :** Lequel s'écrit avec une seule puissance de 14 ?
- Choix : 7⁴ × 2⁴ ; 7⁴ + 2⁴ ; 7⁴ × 2⁵
- **Réponse : 7⁴ × 2⁴** → « Même exposant et multiplication : 7⁴ × 2⁴ = 14⁴. »

**Question 9 · Nombre à écrire** `N8-G10`

- **Question :** Trouve la base : 24⁴ / 3⁴ = ▢⁴
- **Réponse : 8** → « On divise les bases : 24 ÷ 3 = 8. »

**Question 10 · Choix multiple** `N8-P1`

- **Question :** Au départ, il y a 1 feuille avec 1 goutte. Chaque jour, le nombre de feuilles est multiplié par 2, et le nombre de gouttes par feuille est multiplié par 4. Combien y a-t-il de gouttes en tout après **2 jours** ?
- Choix : 8⁴ ; 8² ; 6²
- **Réponse : 8²** → « 2² × 4² = 8². »

> **Remarques du relecteur sur N8 :**
>
> …

---

## L'examen des puissances

### 43. Examen : Examen sur 20

*Tout ce que tu sais sur les puissances, en 20 questions. La correction vient à la fin.*

Phrase d'accueil : « Vingt questions sur tout ce que tu as appris. Prends ton temps, tu peux t'arrêter et revenir. »

**Question 1 · Nombre à écrire** `G7`

- **Question :** Calcule : 2⁵ = ▢
- **Réponse : 32** → « 2⁵ = 2 × 2 × 2 × 2 × 2 = 32. »

**Question 2 · Phrase à trous** `G2`

- **Question :** Écris ce produit avec une puissance : 7 × 7 × 7 × 7 × 7 = ▢ <sup>▢</sup>
- Mots proposés : 35 ; 7 ; 5
- **Réponse : 7, puis 5** → « 7 est répété 5 fois : 7⁵. »

**Question 3 · Choix multiple** `N2-G2`

- **Question :** 2⁰ = ?
- Choix : 2 ; 0 ; 1
- **Réponse : 1** → « 2⁰ = 1. Un nombre non nul à la puissance 0 vaut 1. »

**Question 4 · Nombre à écrire** `N2-G3`

- **Question :** Trouve l'exposant : 4<sup>▢</sup> = 1
- **Réponse : 0** → « 4⁰ = 1. »

**Question 5 · Nombre à écrire** `N3-G3`

- **Question :** Complète la fraction : 3⁻³ = 1/▢
- **Réponse : 27** → « 3⁻³ = 1/3³ = 1/27. »

**Question 6 · Choix multiple** `N3-G1`

- **Question :** 7⁻⁵ = ?
- Choix : 1/(7 × 5) ; 1/7⁵ ; −7⁵ ; 7⁵
- **Réponse : 1/7⁵** → « Le signe moins de l'exposant veut dire 1 divisé par 7⁵. »

**Question 7 · Choix multiple** `N4-G2`

- **Question :** 10⁻⁶ = ?
- Choix : 0,00001 ; 0,000001 ; −1 000 000 ; 0,0000001
- **Réponse : 0,000001** → « Dans 10⁻⁶, le 1 est au 6ᵉ rang après la virgule : 0,000001. »

**Question 8 · Nombre à écrire** `N4-G4`

- **Question :** Trouve l'exposant : 100 000 = 10<sup>▢</sup>
- **Réponse : 5** → « Il y a 5 zéros : c'est 10⁵. »

**Question 9 · Nombre à écrire** `N5-G1`

- **Question :** Trouve l'exposant : 3³ × 3² = 3<sup>▢</sup>
- **Réponse : 5** → « 3 facteurs puis 2 facteurs : 5 facteurs égaux à 3. »

**Question 10 · Nombre à écrire** `N5-G10`

- **Question :** Calcule cette addition : 2³ + 2⁶ = ▢
- **Réponse : 72** → « 8 + 64 = 72. »

**Question 11 · Nombre à écrire** `N6-G1`

- **Question :** Trouve l'exposant : 6⁷ / 6² = 6<sup>▢</sup>
- **Réponse : 5** → « 2 facteurs se simplifient : 7 − 2 = 5, il reste 6⁵. »

**Question 12 · Choix multiple** `N6-G3`

- **Question :** 2³ / 2⁶ = ?
- Choix : 2⁻³ ; 2⁹ ; 2³
- **Réponse : 2⁻³** → « 3 − 6 = −3 : il reste 3 facteurs en bas, donc 2⁻³. »

**Question 13 · Nombre à écrire** `N7-G1`

- **Question :** Trouve l'exposant : (2⁴)⁴ = 2<sup>▢</sup>
- **Réponse : 16** → « 4 paquets de 4 facteurs : 16 facteurs. »

**Question 14 · Choix multiple** `N7-G9`

- **Question :** Laquelle vaut 9¹² ?
- Choix : (9⁴)³ ; 9⁴ × 9³ ; 9⁴ / 9³
- **Réponse : (9⁴)³** → « 3 paquets de 4 facteurs : 12 facteurs. »

**Question 15 · Nombre à écrire** `N8-G1`

- **Question :** Trouve la base : 5² × 9² = ▢²
- **Réponse : 45** → « 2 paires (5 × 9), donc 2 facteurs égaux à 45 : 45². »

**Question 16 · Choix multiple** `N8-G10`

- **Question :** 15⁶ / 3⁶ = ?
- Choix : 5⁰ ; 12⁶ ; 5⁶
- **Réponse : 5⁶** → « On divise les bases : 15 ÷ 3 = 5. L'exposant ne change pas : 5⁶. »
- *Question tirée au sort parmi 2 modèles : `N8-G9` Reconnaître quand on peut regrouper les bases ; `N8-G10` Diviser avec le même exposant.*

**Question 17 · Problème** `P3`

- **Énoncé :** **9 coffres** contiennent chacun **9 sacs** de **9 billes**. Combien y a-t-il de billes ? *(avec un dessin)*
- L'élève écrit la puissance, puis la calcule.
- **Réponse : 9³** → « 9³ = 9 × 9 × 9 = 729 billes. »
- *Question tirée au sort parmi 4 modèles : `P1` des quantités qui se multiplient ; `P2` un secret qui se répand ; `P3` des groupes dans des groupes ; `P4` le volume d'un cube.*

**Question 18 · Nombre à écrire** `EX-G1`

- **Question :** Trouve l'exposant : (10⁵ × 10²) / 10³ = 10<sup>▢</sup>
- **Réponse : 4** → « 5 + 2 = 7, puis 7 − 3 = 4. »

**Question 19 · Nombre à écrire** `EX-G2`

- **Question :** Trouve l'exposant : (9⁴)⁴ × 9² = 9<sup>▢</sup>
- **Réponse : 18** → « 4 × 4 = 16, puis 16 + 2 = 18. »

**Question 20 · Question à rédiger** `N7-G2`

- **Question à rédiger :** « Explique pourquoi (6⁵)⁴ est égal à 6²⁰. »
- Critères vérifiés : Tu dis que 6⁵ est répété 4 fois ; Tu multiplies 5 par 4 ; Tu conclus à 20 facteurs égaux à 6
- **Réponse proposée :** « (6⁵)⁴, c'est 6⁵ répété 4 fois : 4 paquets de 5 facteurs, donc 20 facteurs. C'est 6²⁰. »
- *Question tirée au sort parmi 3 modèles : `N5-G2` Écrire un produit avec une seule puissance ; `N7-G2` Écrire une puissance de puissance ; `N8-G2` Écrire un produit de même exposant.*

> **Remarques du relecteur sur l'examen :**
>
> …

---

## Annexe : les valeurs possibles

Pour chaque modèle de question, ces tableaux donnent les valeurs que l'application peut tirer, la bonne réponse et les erreurs prévues. Les accolades, comme {n}, sont remplacées par la valeur tirée.

### N1. Le sens de aⁿ

Hors du cours, chaque nouveau passage change les chiffres, les réponses, les pièges et les explications.

**Couples de calcul (C) :** a de 2 à 10, n au moins 2, aⁿ ≤ 1 000, sans le couple 2².

| Modèle | Question | Tirage | Réponse | Pièges |
| --- | --- | --- | --- | --- |
| G1 | Écrire aⁿ en produit | a de 2 à 9, n de 2 à 5, a ≠ n, sans 2⁴ ni 4² | n facteurs a | a facteurs n ; a × n ; a + n |
| G2 | Écrire un produit en puissance | comme G1 | aⁿ | nᵃ ; a × n |
| G3 | Nommer base et exposant | comme G1 | a et n | les deux inversés ; a × n |
| G4 | Dire « a au carré / au cube » | a de 2 à 12, n = 2 ou 3 | carré ou cube | l'autre mot |
| G5 | Juger ou corriger une écriture | comme G1, vraie ou fausse au hasard | selon le tirage | aⁿ = a × n ; nᵃ |
| G6 | Trouver l'intrus | un couple de C | l'écriture a × n | trois écritures égales à aⁿ |
| G7 | Calculer aⁿ | C | aⁿ | a × n ; a + n |
| G8 | Trouver l'exposant | C | n | n − 1 ; n + 1 |
| G9 | Trouver la base | C, avec n = 2 ou 3 | a | a − 1 ; a + 1 |
| G10 | Comparer aⁿ et nᵃ | paires {2 ; 3}, {2 ; 5} à {2 ; 9}, {3 ; 4} à {3 ; 6} | la plus grande | l'autre ; « égales » |
| G11 | Ranger 4 puissances | 4 couples de C aux résultats différents | ordre croissant |  |
| G12 | Calculer « a au carré / au cube » | a de 2 à 12 (carré) ou à 10 (cube), sans 2² | aⁿ | a × n ; a + n |
| P1 | Nénuphars (double ou triple) | facteur 2 ou 3, 3 à 6 jours | aⁿ | a × n |
| P2 | Secret | a de 2 à 5, tour 2 à 5, aⁿ ≤ 1 000, sans a = 2 au tour 2 (a × n donnerait la bonne réponse) | aⁿ | a × n ; total cumulé |
| P3 | Coffres, sacs, billes | a de 2 à 9, sauf 3 | a³ | a × 3 ; a² |
| P4 | Cube de petits cubes | arête de 2 à 9, sauf 3 | a³ | a × 3 ; a² |

### N2. Les exposants 1 et 0

| Modèle | Question | Tirages | Réponse | Pièges et messages |
| --- | --- | --- | --- | --- |
| N2-G1 | Calculer a¹ (QCM, nombre) | a de 2 à 20 : 19 | a | 1 : « 1, c'est l'exposant. Le seul facteur est {a}. » ; 0 : « Il y a bien un facteur : {a}. » ; a + 1 : « L'exposant ne s'ajoute pas à la base. » |
| N2-G2 | Calculer a⁰ (QCM, nombre) | a de 2 à 20, puis 25, 50, 100, 1 000, 0,5, 1,5, 2,5 : 26 | 1 | 0 : « L'exposant est 0, mais pas le résultat : {a} ÷ {a} = 1. » ; a : « {a}, c'est {a}¹. Ici, l'exposant est 0. » |
| N2-G3 | Trouver l'exposant : a<sup>▢</sup> = v (nombre en exposant) | a de 2 à 10, exposant 0, 1 ou 2 : 27 | l'exposant | les deux autres : « Avec {x}, on obtient {a<sup>x</sup>}. » |
| N2-G4 | Juger une égalité (vrai ou faux) | a de 2 à 12, parmi a⁰ = 0, a⁰ = 1, a¹ = a, a¹ = 1 : 44 | faux, vrai, vrai, faux | exposant 0 : « Un nombre non nul à la puissance 0 vaut 1. » ; exposant 1 : « Un seul facteur : le résultat est {a}. » |
| N2-G5 | Trouver l'intrus (QCM grille) | a¹, b⁰, c⁰, d⁰ ; bases différentes, de 2 à 12 : 1 320 | a¹ | les trois autres : « Celle-ci vaut 1, comme deux autres. » |
| N2-G6 | Descendre les exposants (trous) : a² donné, a¹ et a⁰ à compléter | a de 2 à 10 ; mots a, 1, 0 : 9 | a puis 1 | 0 : « On divise par {a} à chaque marche : on n'arrive jamais à 0. » |
| N2-G7 | Corriger Gribouille sur a⁰ (dialogue) | a de 2 à 20 ; elle répond 0 ou a : 38 | 1 | 0 : « Zéro facteur ne veut pas dire résultat zéro : {a} ÷ {a} = 1. » ; a : « {a}, c'est {a}¹. » |
| N2-G8 | Ranger a⁰, b¹, c² (ordre croissant) | a et b de 2 à 12, c de 2 à 5, a plus grand que b et c, b ≠ c, b ≠ c² : 165 | selon les valeurs, a⁰ toujours en premier | indice : « Calcule chaque puissance. La plus grande base ne donne pas toujours le plus grand résultat. » |
| N2-P1 | Nénuphars : 1 au départ, multipliés par a chaque jour. Quelle puissance donne leur nombre au départ, ou après 1 jour ? (QCM) | a de 2 à 10, jour 0 ou 1 : 18 | a⁰ ou a¹ | parmi a⁰, a¹, a², les deux autres : « Celle-ci donne le nombre après {x} jour(s). » |

- **Limite propre à la notion :** a⁰ vaut toujours 1. Les valeurs changent, mais la réponse de N2-G2 et N2-G7 reste la même. Les modèles qui mélangent les exposants (N2-G3, N2-G4, N2-G8, N2-P1) évitent qu'un élève réponde 1 partout.

### N3. Les exposants négatifs

**C** désigne les couples de calcul de N1 : a de 2 à 10, n au moins 2, aⁿ ≤ 1 000, sans 2² (28 couples). **C1** y ajoute n = 1 (37 couples). **E** désigne les couples d'écriture de N1 : a de 2 à 9, n de 2 à 5, a ≠ n, sans 2⁴ ni 4² (26 couples).

Messages communs :

- **SIGNE :** « Le signe moins est dans l'exposant : il ne rend pas le résultat négatif. »
- **FACTEURS :** « L'exposant compte les facteurs, on ne multiplie pas par lui. »

| Modèle | Question | Tirages | Réponse | Pièges et messages |
| --- | --- | --- | --- | --- |
| N3-G1 | Écrire a⁻ⁿ en fraction (QCM) | E : 26 | 1/aⁿ | −aⁿ : SIGNE ; aⁿ : « Tu as oublié le signe moins : il veut dire 1 divisé par {aⁿ}. » ; 1/(a × n) : FACTEURS |
| N3-G2 | Écrire 1/aⁿ avec un exposant négatif (QCM) | E : 26 | a⁻ⁿ | −aⁿ : « Ce nombre est négatif, alors que 1/{aⁿ} est positif. » ; aⁿ : « Il manque le 1 divisé par : l'exposant doit être négatif. » ; n⁻ᵃ : « Tu as échangé la base et l'exposant. » |
| N3-G3 | Calculer a⁻ⁿ = 1/▢ (nombre) | C1 : 37 | aⁿ | a × n : FACTEURS ; a + n : « Une puissance est une multiplication répétée, pas une addition. » Un piège égal à la réponse (a × 1) est retiré |
| N3-G4 | Calculer a⁻ⁿ (QCM grille) | C : 28 | 1/valeur | −valeur : SIGNE ; −(a × n) : « On ne multiplie pas {a} par −{n}. » ; 1/(a × n) : FACTEURS |
| N3-G5 | Juger une égalité (vrai ou faux) | C, avec 1/valeur ou −valeur : 56 | vrai ou faux | « {a}⁻ⁿ = 1/{aⁿ} : un nombre positif. » |
| N3-G6 | Trouver l'intrus (QCM grille) : a⁻ⁿ, 1/aⁿ, 1/valeur, −valeur | C : 28 | −valeur | les trois autres : « Celle-ci vaut bien 1/{valeur}. Cherche celle qui vaut autre chose. » |
| N3-G7 | Descendre sous zéro (trous) : a⁰ donné, a⁻¹ et a⁻² à compléter | a de 2 à 10 ; mots 1/a, 1/a², −a : 9 | 1/a puis 1/a² | −a : « On divise par {a} à chaque marche : le résultat reste positif. » |
| N3-G8 | Corriger Gribouille (dialogue) | C ; elle répond −valeur ou −(a × n) : 56 | 1/valeur | −valeur : SIGNE ; −(a × n) : « On ne multiplie pas {a} par −{n}. » |
| N3-G9 | Trouver l'exposant : 1/valeur = a puissance ? (QCM grille) | C : 28 | −n | n : « {a}ⁿ = {valeur}. Ici, on a 1 divisé par {valeur}. » ; −(n − 1) : « Il manque un facteur : cela donne 1/{aⁿ⁻¹}. » |
| N3-G10 | Ranger 4 puissances de même base (ordre croissant) | a de 2 à 5, 4 exposants parmi −3 à 2 : 60 | par exposant croissant | indice : « Écris chaque valeur. Celles qui ont un exposant négatif sont plus petites que 1. » |
| N3-G11 | Comparer a⁻ⁿ à 0 ou à 1 (QCM : plus grand, plus petit, égal) | C1 × 2 : 74 | plus grand que 0, plus petit que 1 | « {a}⁻ⁿ = 1/{valeur} : c'est entre 0 et 1. » |
| N3-P1 | Une feuille est entière aujourd'hui ; sa surface est multipliée par a chaque jour. Quelle fraction de feuille y avait-il n jours avant ? (QCM grille) | a de 2 à 5, n de 2 à 4, sans 2² : 11 | 1/aⁿ calculé | −valeur : « Une surface n'est jamais négative. » ; 1/(a × n) : « Chaque jour en arrière, on divise par {a}. » |

### N4. Les puissances de 10 en écriture décimale

| Modèle | Question | Tirages | Réponse | Pièges et messages |
| --- | --- | --- | --- | --- |
| N4-G1 | Calculer 10ⁿ (nombre) | n de 2 à 6 : 5 | 1 suivi de n zéros | 10 × n : « On ne multiplie pas par l'exposant. » ; un zéro de moins ou de trop : « Compte les zéros : il en faut {n}. » |
| N4-G2 | Calculer 10⁻ⁿ (QCM) | n de 1 à 7 : 7 | le décimal | −10ⁿ : « Un exposant négatif ne rend pas le résultat négatif. » ; un rang de trop ou de moins : « Le 1 doit être au {n}e rang après la virgule. » |
| N4-G3 | Trouver l'exposant d'un décimal (QCM) | n de 2 à 7 : 6 | −n | n : « Ce nombre est plus petit que 1 : l'exposant est négatif. » ; −(n − 1) : « Compte aussi le 1 : il y a {n} chiffres après la virgule. » |
| N4-G4 | Trouver l'exposant d'un grand nombre (nombre) | n de 2 à 9 : 8 | n | n + 1 : « Compte seulement les zéros, pas le 1. » ; n − 1 : « Il manque un zéro dans ton compte. » |
| N4-G5 | Juger une égalité (vrai ou faux) | n de 1 à 6 ; bon décimal, −10ⁿ ou un rang de trop : 18 | selon le tirage | « Dans 10⁻ⁿ, le 1 est au {n}e rang après la virgule. » |
| N4-G6 | Trouver l'intrus : 10⁻ⁿ, 1/10ⁿ, décimal, −10ⁿ (QCM) | n de 1 à 6 : 6 | −10ⁿ | « Celle-ci vaut bien {décimal}. » |
| N4-G7 | Compléter 10ⁿ = ▢ et 10⁻ⁿ = ▢ (trous) | n de 1 à 6 ; un mot piège, −10ⁿ : 6 | 10ⁿ puis 10⁻ⁿ | −10ⁿ : « Aucun des deux n'est négatif. » ; échangés : « Exposant positif : grand nombre. Exposant négatif : petit nombre. » |
| N4-G8 | Corriger Gribouille (dialogue) | n de 2 à 6 ; elle dit −10ⁿ ou −10 × n : 10 | le décimal | « 10⁻ⁿ, c'est 1 divisé par 10ⁿ : un nombre positif. » |
| N4-G9 | Ranger 4 puissances de 10 (ordre croissant) | 4 exposants parmi −4 à 4 : 126 | par exposant croissant | indice : « Plus l'exposant est petit, plus le nombre est petit. » |
| N4-P1 | La loupe : 1 m au départ, n crans (QCM) | n de 2 à 6 : 5 | 10⁻ⁿ m en décimal | un cran de trop ou de moins : « Compte les crans : il y en a {n}. » |

- **Limite propre à la notion :** il n'y a qu'une base, 10. Dans un même essai, une puissance peut donc revenir dans deux questions, surtout au contrôle. Le calcul de 10ⁿ s'arrête à 10⁶, car la case de réponse est limitée à 9 caractères.

### N5. Multiplier deux puissances de même base

| Modèle | Question | Tirages | Réponse | Pièges et messages |
| --- | --- | --- | --- | --- |
| N5-G1 | aᵐ × aⁿ = a<sup>▢</sup> (nombre en exposant) | a de 2 à 10, m et n de 2 à 6, sans m = n = 2 : 216 | m + n | m × n : « On ne multiplie pas les exposants : {m} facteurs puis {n} facteurs. » |
| N5-G2 | aᵐ × aⁿ = ? (QCM) | comme N5-G1 : 216 | aᵐ⁺ⁿ | aᵐˣⁿ : même message ; (a × a)ᵐ⁺ⁿ : « On répète toujours {a} : la base ne change pas. » |
| N5-G3 | Juger une égalité (vrai ou faux) | comme N5-G1, vraie ou fausse (aᵐˣⁿ) : 432 | selon le tirage | « {m} + {n} facteurs égaux à {a}. » |
| N5-G4 | Corriger Gribouille (dialogue) | comme N5-G1 ; elle dit aᵐˣⁿ ou (a × a)ᵐ⁺ⁿ : 432 | aᵐ⁺ⁿ | les messages de N5-G2 |
| N5-G5 | a × aⁿ = a<sup>▢</sup> (nombre en exposant) | a de 2 à 10, n de 2 à 8 : 63 | n + 1 | n : « Le premier {a} compte aussi : {a} = {a}¹. » |
| N5-G6 | 10ᵐ × 10⁻ⁿ = 10<sup>▢</sup> (nombre en exposant) | m de 3 à 9, n de 1 à 6, m plus grand que n : 32 | m − n | m + n : « L'exposant −{n} est négatif : {m} + (−{n}). » ; m × n : « On additionne les exposants. » |
| N5-G7 | aᵐ × a<sup>▢</sup> = aˢ (nombre en exposant) | a de 2 à 10, m et ▢ de 2 à 6, sans m = ▢ = 2 : 216 | s − m | s : « Il y a déjà {m} facteurs. » ; s + m : « Cherche combien il manque pour arriver à {s}. » |
| N5-G8 | Trouver l'intrus : trois produits égaux à aˢ, un égal à aˢ⁺¹ (QCM) | a de 2 à 9, s de 5 à 8 : 32 | le produit égal à aˢ⁺¹ | « Celle-ci vaut bien {a}ˢ. » |
| N5-G9 | Lequel s'écrit avec une seule puissance de a ? (QCM) : aᵐ × aⁿ, aᵐ × bⁿ, aᵐ + aⁿ | a et b parmi 2, 3, 5, 7 ; m et n différents, de 2 à 5 : 144 | aᵐ × aⁿ | aᵐ × bⁿ : « Les bases sont différentes. » ; aᵐ + aⁿ : « C'est une addition : la règle ne s'applique pas. » |
| N5-G10 | aᵐ + aⁿ = ▢ (nombre) | a = 2 (exposants 2 à 7), 3 (2 à 4), 4, 5 ou 6 (2 et 3), 10 (2 à 4) ; m plus petit que n : 24 | aᵐ + aⁿ calculé | aᵐ⁺ⁿ calculé : « C'est le résultat de {a}ᵐ × {a}ⁿ. Ici, on additionne. » ; (2a)ᵐ⁺ⁿ et aᵐˣⁿ calculés : « Calcule chaque puissance, puis additionne. » |
| N5-P1 | Nénuphars multipliés par a pendant m jours, puis n jours (QCM) | a = 2 ou 3, m et n de 2 à 6, sans m = n = 2 : 48 | aᵐ⁺ⁿ | aᵐˣⁿ : « On compte les jours : {m} + {n}. » ; aᵐ + aⁿ : « Chaque jour on multiplie : on n'additionne pas. » |

### N6. Diviser deux puissances de même base

| Modèle | Question | Tirages | Réponse | Pièges et messages |
| --- | --- | --- | --- | --- |
| N6-G1 | aᵐ / aⁿ = a<sup>▢</sup> (nombre en exposant) | a de 2 à 10, m de 3 à 9, n de 2 à m − 1, sans 4 et 2 : 243 | m − n | m + n : « On additionne pour une multiplication. » ; m ÷ n, s'il tombe juste : « On ne divise pas les exposants. » |
| N6-G2 | aᵐ / aⁿ = ? (QCM) | comme N6-G1 : 243 | aᵐ⁻ⁿ | aᵐ⁺ⁿ : même message ; 1ᵐ⁻ⁿ : « Ce sont les facteurs qui se simplifient, pas les bases. » ; aⁿ⁻ᵐ : « Haut moins bas : {m} − {n}. » |
| N6-G3 | aᵐ / aⁿ = ?, avec plus de facteurs en bas (QCM) | a de 2 à 10, m de 2 à 6, n de 3 à 8, m plus petit que n : 180 | aᵐ⁻ⁿ | aⁿ⁻ᵐ : « Il y a plus de facteurs en bas : l'exposant est négatif. » ; aᵐ⁺ⁿ : « On additionne pour une multiplication. » |
| N6-G4 | Juger une égalité (vrai ou faux) | comme N6-G1, vraie ou fausse (aᵐ⁺ⁿ) : 486 | selon le tirage | « {n} facteurs se simplifient : il en reste {m−n}. » |
| N6-G5 | Corriger Gribouille (dialogue) : elle dit aⁿ⁻ᵐ | comme N6-G3 : 180 | aᵐ⁻ⁿ | les messages de N6-G3 |
| N6-G6 | aᵐ / a = a<sup>▢</sup> (nombre en exposant) | a de 2 à 10, m de 3 à 9 : 63 | m − 1 | m : « Un facteur se simplifie : {a} = {a}¹. » ; m + 1 : « On divise : on enlève un facteur. » |
| N6-G7 | aⁿ / aⁿ = ▢ (nombre) | a de 2 à 10, n de 2 à 9 : 72 | 1 | 0 : « L'exposant est 0, mais le résultat est 1. » ; a : « Tous les facteurs se simplifient. » |
| N6-G8 | a<sup>▢</sup> / aⁿ = aᵈ (nombre en exposant) | a de 2 à 10, n et d de 2 à 5, sans n = d = 2 : 135 | n + d | d : « C'est ce qui reste après avoir simplifié {n} facteurs. » ; n × d : « Il en reste {d} après en avoir enlevé {n}. » |
| N6-G9 | Trouver l'intrus : trois écritures de aᵈ et a⁴ᵈ / a⁴ (QCM) | a de 2 à 9, d de 2 à 4 : 24 | a⁴ᵈ / a⁴ | « Celle-ci vaut bien {a}ᵈ. » |
| N6-P1 | Deux photos, jour n et jour m : par combien a-t-on multiplié ? (QCM) | a = 2 ou 3, mêmes m et n que N6-G1 : 54 | aᵐ⁻ⁿ | aᵐ⁺ⁿ : « Entre les deux photos, il y a {m} − {n} jours. » ; aᵐ − aⁿ : « C'est combien de plus, pas combien de fois plus. » |

### N7. La puissance d'une puissance

| Modèle | Question | Tirages | Réponse | Pièges et messages |
| --- | --- | --- | --- | --- |
| N7-G1 | (aᵐ)ⁿ = a<sup>▢</sup> (nombre en exposant) | a de 2 à 10, m et n de 2 à 5, sans m = n = 2 : 135 | m × n | m + n : « On additionne pour un produit. Ici, il y a {n} paquets de {m}. » ; m puissance n (ou les exposants collés si le nombre dépasse 32) : « On multiplie les exposants : {m} × {n}. » |
| N7-G2 | (aᵐ)ⁿ = ? (QCM) | comme N7-G1 : 135 | aᵐˣⁿ | les messages de N7-G1 |
| N7-G3 | Juger une égalité (vrai ou faux) | comme N7-G1, vraie ou fausse (aᵐ⁺ⁿ) : 270 | selon le tirage | « {n} paquets de {m} facteurs : {m×n} facteurs. » |
| N7-G4 | Corriger Gribouille (dialogue) : elle dit aᵐ⁺ⁿ | comme N7-G1 : 135 | aᵐˣⁿ | les messages de N7-G1 |
| N7-G5 | aᵐ × aⁿ = a<sup>▢</sup> et (aᵐ)ⁿ = a<sup>▢</sup> (trous en exposant) | comme N7-G1 ; mot piège, m et n collés : 135 | m + n puis m × n | collés : « On ne colle pas les exposants. » ; échangés : « Un produit additionne, les parenthèses font des paquets. » |
| N7-G6 | (a⁻ᵐ)ⁿ = ? (QCM) | comme N7-G1 : 135 | a⁻ᵐˣⁿ | aᵐˣⁿ : « Chaque paquet a un exposant négatif. » ; aⁿ⁻ᵐ : « On multiplie les exposants, on ne les additionne pas. » |
| N7-G7 | (aᵐ)<sup>▢</sup> = aˢ (nombre en exposant) | comme N7-G1 : 135 | s ÷ m | s − m : « Cherche combien de paquets de {m} il faut pour faire {s}. » ; s : « Chaque paquet contient déjà {m} facteurs. » |
| N7-G8 | Trouver l'intrus : (aᵐ)ⁿ, (aⁿ)ᵐ, aᵐˣⁿ, aᵐ × aⁿ (QCM) | a de 2 à 9, {m ; n} parmi {2 ; 3}, {2 ; 4}, {2 ; 5}, {3 ; 4}, {3 ; 5} : 40 | aᵐ × aⁿ | « Celle-ci vaut bien {a}ᵐˣⁿ. » |
| N7-G9 | Laquelle vaut aᵐˣⁿ ? (QCM) : (aᵐ)ⁿ, aᵐ × aⁿ, quotient des deux | comme N7-G1, m et n différents : 108 | (aᵐ)ⁿ | produit : « Ici, on additionne les exposants. » ; quotient : « Ici, on soustrait les exposants. » |
| N7-P1 | n paquets de m jours (QCM) | facteur 2 ou 3, m de 2 à 7, n de 2 à 4, sans m = n = 2 : 34 | aᵐˣⁿ | aᵐ⁺ⁿ : « Compte les jours : {n} paquets de {m}. » ; n × aᵐ : « À chaque paquet, on multiplie : on n'additionne pas. » |

### N8. Multiplier ou diviser avec le même exposant

| Modèle | Question | Tirages | Réponse | Pièges et messages |
| --- | --- | --- | --- | --- |
| N8-G1 | aⁿ × bⁿ = ▢ⁿ (nombre) | a plus petit que b, de 2 à 9, n de 2 à 6 : 140 | a × b | a + b : « On multiplie les bases : on forme des paires {a} × {b}. » |
| N8-G2 | aⁿ × bⁿ = ? (QCM) | comme N8-G1 : 140 | (a × b)ⁿ, calculé | (a × b)²ⁿ : « Il y a {n} paires, donc {n} facteurs. » ; (a + b)ⁿ : « On multiplie les bases, on ne les additionne pas. » |
| N8-G3 | (a × b)ⁿ = ? (QCM) | comme N8-G1 : 140 | aⁿ × bⁿ | a × bⁿ et aⁿ × b : « L'exposant s'applique aux deux facteurs. » ; aⁿ + bⁿ : « Cela reste une multiplication. » |
| N8-G4 | Juger une égalité (vrai ou faux) | comme N8-G1, vraie ou fausse ((a × b)²ⁿ) : 280 | selon le tirage | « {n} paires {a} × {b} : {n} facteurs. » |
| N8-G5 | Corriger Gribouille (dialogue) : elle dit (a × b)²ⁿ | comme N8-G1 : 140 | (a × b)ⁿ | les messages de N8-G2 |
| N8-G6 | 2ⁿ × 5ⁿ = ▢ (nombre) | n de 2 à 6 : 5 | 10ⁿ | 7ⁿ : « On multiplie les bases : 2 × 5 = 10. » ; 10 × n : « On ne multiplie pas par l'exposant. » ; un zéro de trop ou de moins : « Il y a un zéro de trop. » ou « Il manque un zéro. » |
| N8-G7 | Séparer une puissance : 6ⁿ, 10ⁿ, 14ⁿ, 15ⁿ ou 21ⁿ = ? (QCM) | 5 bases, n de 3 à 6 : 20 | aⁿ × bⁿ | aⁿ × b : « L'exposant s'applique aux deux facteurs. » ; (a + b)ⁿ : « {a} + {b} ne fait pas {a×b}. » |
| N8-G8 | Trouver l'intrus : aⁿ × bⁿ, (a × b)ⁿ, valeur, (a × b)²ⁿ (QCM) | a plus petit que b, a × b ≤ 10, n de 2 à 4 : 9 | (a × b)²ⁿ | « Celle-ci vaut bien {valeur}. » |
| N8-G9 | Lequel s'écrit avec une seule puissance de a × b ? (QCM) : aⁿ × bⁿ, aⁿ × bⁿ⁺¹, aⁿ + bⁿ | a et b parmi 2, 3, 5, 7, n de 2 à 5 : 48 | aⁿ × bⁿ | exposants différents : « Il reste un facteur sans paire. » ; somme : « C'est une addition : la règle ne s'applique pas. » |
| N8-G10 | (ab)ⁿ / bⁿ (nombre : la base ; ou QCM) | a et b de 2 à 9, produit au plus 45, sauf a = b = 2, n de 2 à 6 : 250 | aⁿ | ab − b : « On divise les bases, on ne les soustrait pas. » ; a⁰ : « On soustrait les exposants quand la base est la même. » |
| N8-P1 | Feuilles et gouttes : nombre total après n jours (QCM) | facteurs différents, de 2 à 5, n de 2 à 6 : 30 | (a × b)ⁿ | (a × b)²ⁿ : « Chaque jour, le total est multiplié une seule fois par {a×b}. » ; (a + b)ⁿ : « On multiplie les deux nombres. » |

### L'examen des puissances

| Modèle | Question | Tirages | Réponse | Pièges et message |
| --- | --- | --- | --- | --- |
| EX-G1 | (aᵐ × aⁿ) / aᵖ = a<sup>▢</sup> | a de 2 à 10 ; m et n de 2 à 6, sauf m = n = 2 ; p de 2 à 5, différent de m et de n, avec m + n − p ≥ 2 | m + n − p | m + n + p : « Pour diviser, on soustrait l'exposant du bas. » ; m × n − p : « Pour un produit, on additionne les exposants. » |
| EX-G2 | (aᵐ)ⁿ × aᵖ = a<sup>▢</sup> | a de 2 à 10 ; m et n de 2 à 4, sauf m = n = 2 ; p de 2 à 5 | m × n + p | m + n + p : « (aᵐ)ⁿ, ce sont n paquets de m facteurs : on multiplie. » ; m × n × p : « Ensuite, c'est un produit : on ajoute les exposants. » |

m = n = 2 est exclu car 2 + 2 = 2 × 2 : le piège donnerait la bonne réponse.

