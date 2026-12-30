---
name: notion-en-lecons
description: Rédige les leçons (réverbères) d'une seule notion ParcCours dans un fichier .md à valider, puis, une fois validé, les intègre au code et aux parcs. À utiliser dès que l'utilisateur demande les leçons, les exercices, le DM ou le contrôle d'une notion (« fais la notion N2 », « les leçons sur a⁰ »), la spec d'une notion, la correction d'un tel fichier, ou de mettre une notion validée dans l'appli ou dans un parc.
---

# D'une notion à ses leçons

Prérequis : un `docs/cours/<niveau>/<matière>/<thème>/notions.md` validé (skill `cours-en-notions`). S'il n'existe pas, le dire et proposer de commencer par là. Si l'utilisateur veut avancer quand même, noter la notion et son piège dans le fichier de leçons.

Il y a deux phases, séparées par la validation de l'utilisateur :

1. **Rédaction** (ci-dessous) : uniquement un fichier `.md`.
2. **Intégration** : seulement si le fichier porte `statut: validé`. Lire alors `references/integration.md`.

La raison : le contenu pédagogique se relit et se corrige bien dans un document (par l'utilisateur, un enseignant), très mal dans du TypeScript.

## Phase 1 : rédiger

### Une seule notion

Travailler une notion à la fois, à partir de sa ligne dans `notions.md` et des pages du cours qui la concernent. On peut s'appuyer sur les notions précédentes, jamais sur les suivantes : une question qui les exige serait injuste. Écrire ce qui est exclu dans « Périmètre ».

Un contenu rangé dans « Mis de côté » de `notions.md` n'entre dans aucune leçon sans demande de l'utilisateur. Pour les repères et les écueils à éviter, relire la référence du programme (voir `../cours-en-notions/references/programmes/README.md`) si elle existe.

### Étapes

1. Relire la ligne de la notion, ses pages et son piège.
2. Lire `docs/ParcCours — Spec de la notion N1 les puissances.md`, l'exemple de référence validé, pour le ton et la densité.
3. Choisir l'**amie ou l'ami** et son problème concret.
4. Décider du plan (nombre et type de réverbères), puis écrire chacun, avec les gabarits.
5. Vérifier (liste plus bas).
6. Écrire `docs/cours/<niveau>/<matière>/<thème>/N<numéro>-<slug>.md` d'après `references/modele-lecons.md`, passer la notion à `brouillon` dans `notions.md`, et s'arrêter pour relecture.

### Combien de réverbères ?

Autant que la notion en demande : il n'y a pas de nombre imposé. Un repère de vocabulaire peut tenir en 3, une méthode riche en demander 9 ou plus. Partir des besoins, pas d'un gabarit à remplir :

| Brique | But | Combien |
| --- | --- | --- |
| Cours | Découvrir (environ 12 étapes, 10 min) | 1, ou 2 et plus si les idées ne tiennent pas en un |
| Exercices | S'entraîner (environ 8 défis) | autant que de savoir-faire distincts, de 1 à plusieurs |
| Mise en situation | Utiliser : problème, texte à corriger, document à lire | 0 ou plus |
| DM sur 10 | S'entraîner sans limite de temps | 0 ou 1 |
| Contrôle sur 10 | Vérifier sans aide | 1, à la fin |

Présenter le plan en tête du fichier, avec une phrase qui justifie le nombre. N1 en compte 6 : c'est un exemple, pas une règle. En revanche, un DM ou un contrôle compte **exactement 10 questions** (la note, les étoiles et les lueurs sont calculées sur 10). S'il n'y a pas de quoi en poser 10 différentes, le signaler et proposer de regrouper le contrôle avec une notion voisine.

### Adapter à la matière

| Matière | Entraînement typique | Mise en situation | Valeurs qui changent |
| --- | --- | --- | --- |
| Maths, sciences | calculer, comparer, compléter | problème | nombres, bornés |
| Français, langues | reconnaître, accorder, corriger | texte à compléter ou corriger | banque de phrases ou de mots |
| Histoire | dater, ordonner, relier causes et effets | document à lire | banque de faits et de dates |
| Géographie | situer, nommer, comparer | étude de cas | banque de lieux et de données |

Hors maths, les valeurs ne se calculent pas : elles viennent d'une **banque écrite à la main**, où chaque entrée porte sa réponse et ses explications. Écrire la banque en entier dans le fichier, pour qu'elle soit relue. Les faits, dates, citations et documents viennent du cours ; ne rien inventer, et marquer « à vérifier » ce qui vient d'ailleurs.

### Écrire pour l'élève

- **Une histoire d'abord**, façon *C'est pas sorcier* : Gribouille (la mascotte) joue Fred : elle rend visite à l'ami de la notion et pose les questions naïves. L'ami joue Jamy : c'est lui le prof, il a les réponses. Ne jamais inverser, et ne plus utiliser Lumi. Le dialogue finit en nommant la notion.
- **Une idée par carte**, peu de texte, portée par une bulle de l'ami, qui s'adresse à l'élève et si possible une illustration.
- **Un défi juste après chaque idée**, et la même idée redemandée sous des formats différents.
- Au moins un **dialogue interactif** « Aide Gribouille », où l'ami interroge Gribouille, qui se trompe (sur le piège principal) et que l'élève aide.
- En fin de cours : un monologue court, une question ouverte à 3 critères avec la formulation attendue, puis « À retenir » en 3 ou 4 points.
- **Chaque mauvaise réponse a sa propre explication**, qui dit pourquoi c'est faux sans seulement donner la réponse.
- Phrases courtes, tutoiement, vocabulaire du collège.
- Sujets graves (histoire) : mode sobre, voir `docs/PARCCOURS-LECONS-SPEC.md` § 5.6.

Amis déjà dessinés : Noisette (écureuil, divisibilité), Pio (pigeon, histoire), Fil (araignée, géométrie), Bruno (castor, algèbre), Rainette (grenouille, puissances). Un ami par grand thème ; un nouveau demande un dessin, le signaler.

### Formats disponibles

Rester dans ce que l'appli sait afficher : carte, dialogue (à lire ou interactif), monologue, QCM (liste, grille, intrus), vrai/faux, phrase à trous, remettre dans l'ordre, saisie d'un mot, saisie d'un nombre (aussi en exposant), problème (écrire une puissance puis la calculer, aide en 3 paliers), question ouverte, tracé de droite, calcul littéral guidé, bilan. La liste exacte et les illustrations sont dans `src/components/lesson/types.ts`.

Un format ou un dessin nouveau est permis s'il apporte vraiment, mais il faut le lister dans « À développer » : c'est du code en plus.

### Gabarits (valeurs générées)

Hors du cours, chaque essai tire de nouvelles valeurs : nombres, ou entrées d'une banque (phrases, dates, lieux). Pour chaque gabarit, donner la question, l'ensemble **fini** des tirages (bornes et exclusions, ou banque complète), la réponse et les pièges avec leur message.

- Un piège n'est jamais égal à la bonne réponse : exclure les valeurs où il le devient (2² pour « a × n »).
- Les propositions d'un QCM sont toutes différentes.
- Assez de tirages pour plusieurs essais : viser au moins 6, et signaler quand la notion n'en offre pas autant plutôt que d'en inventer.
- Deux questions d'un même essai ne doivent pas se donner la réponse.
- Les questions restent faisables au niveau visé (nombres calculables à la main, vocabulaire connu).

Numéroter les gabarits avec le numéro de la notion (`N2-G1`, `N2-P1`) pour qu'ils ne se confondent pas avec ceux d'une autre.

### Vérifier avant de rendre

- Chaque réponse est juste, exemples et pièges compris : calculs (avec un petit script en cas de doute), orthographe, dates et faits confrontés au cours. Aucune question n'admet deux bonnes réponses.
- Chaque gabarit reste valable aux **bornes** de ses tirages.
- Le nombre d'étapes et de défis annoncé correspond aux tableaux.
- Rien n'utilise une notion suivante.
- Chaque DM et contrôle compte exactement 10 questions, et le nombre de réverbères correspond au plan.

Présenter ensuite le fichier avec les choix discutables à trancher. Rappeler que le contenu reste à faire relire par un enseignant.
