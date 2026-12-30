---
name: cours-en-notions
description: Découpe un cours complet (PDF, document, photos, texte) sur un même thème en notions, dans un fichier notions.md à valider. À utiliser dès que l'utilisateur fournit un cours ou un chapitre pour ParcCours et veut en tirer les notions, préparer un nouveau chapitre, ou demande « quelles sont les notions », « découpe ce cours », « voici le PDF du cours », même sans dire le mot « notion ». Ne rédige pas les leçons (voir notion-en-lecons) et n'écrit pas de code.
---

# Du cours complet aux notions

ParcCours transforme un cours en trois temps, chacun validé avant le suivant :

1. **Cours → notions** (ce skill) : un fichier `notions.md`.
2. **Une notion → ses leçons** (skill `notion-en-lecons`) : un fichier `.md` par notion.
3. **Leçons validées → code et parcs** (annexe du skill `notion-en-lecons`).

Une erreur de découpage se corrige en une minute dans un tableau, mais coûte des heures une fois les leçons écrites. C'est pourquoi on s'arrête après les notions.

## Ce qu'est une notion

Un seul savoir ou savoir-faire, qu'un élève de collège peut travailler et vérifier à part. Cela vaut pour toutes les matières : une propriété en maths, un accord en français, un événement ou un mécanisme en histoire, un phénomène ou un repère en géographie. Sa taille varie : elle donnera plus ou moins de leçons. Elle passe ces quatre tests :

- **Une phrase** suffit à la dire, avec une seule idée. « Multiplier deux puissances d'un même nombre » en est une ; « multiplier et diviser des puissances » en fait deux.
- **Une erreur ou une confusion identifiable** : ce que l'élève mélange (deux dates, deux homophones, cause et conséquence, a × n et aⁿ). Elle servira de mauvaise réponse.
- **De quoi interroger de plusieurs façons** : plusieurs exemples, phrases, dates, documents ou valeurs.
- **Des prérequis déjà vus** : elle ne s'appuie que sur les notions précédentes ou sur les classes d'avant.

Chaque notion a un type, qui orientera la forme des leçons : **définition**, **règle** (formule, grammaire), **méthode** (calculer, accorder, analyser un document), **vocabulaire** ou **repères** (dates, lieux, personnages, faits).

## Le programme scolaire sert de filtre

Un cours contient souvent plus que ce que l'élève doit retenir. Les références officielles sont dans `references/programmes/`, une par matière, et par classe quand le texte officiel la distingue. Commencer par `references/programmes/README.md` : il dit quel fichier lire, et signale les programmes remplacés ou non fournis.

Identifier d'abord la **matière** et la **classe** du cours ; si l'une des deux est incertaine, la demander. Beaucoup de programmes (maths, français, sciences…) sont écrits pour le cycle 4 entier : le tri porte alors sur « au programme du collège (5e à 3e) », et il faut le dire, sans prétendre qu'une notion est de telle classe.

Lire la référence de la matière et de l'année **avant** de découper. Puis classer chaque élément du cours :

- **Au programme** : il sert un sous-thème, une priorité ou un repère, même s'il n'est pas nommé dans la référence (un exemple ou un événement qui explique un sous-thème en fait partie). Il peut devenir une notion, avec le code du sous-thème (T1.3) ; sans code dans la référence, avec le nom de la partie du programme et la page.
- **Mis de côté** : sans rapport avec le programme de la matière et de la classe visées. Un contenu d'une autre classe est mis de côté en précisant laquelle. Il n'est **pas supprimé** : il va dans la section « Mis de côté » de `notions.md`, avec la page et la raison, et le rapport final l'annonce à l'utilisateur, qui décide.
- **Doute** : le signaler comme tel, avec les mis de côté, plutôt que trancher en silence.

Le filtre marche aussi dans l'autre sens : un sous-thème ou un repère du programme que le cours ne traite pas est un **manque**, à signaler sans l'inventer. Si le cours ne porte que sur une partie d'un thème, ne comparer qu'à cette partie et dire laquelle.

Les fichiers `cycle-4/` sont longs : repérer d'abord la partie concernée (Grep sur les titres), puis la lire en entier.

S'il n'existe **pas de référence** à jour pour la matière ou l'année, le dire clairement dans le rapport (« aucun tri par rapport au programme »), ne rien mettre de côté sur ta seule mémoire du programme, et proposer à l'utilisateur de fournir le document. Quand il en fournit un, en tirer un fichier pour cette matière et cette classe, et l'ajouter au tableau du README.

## Étapes

1. **Lire tout le cours** avant de découper. Pour un PDF, le lire page à page avec l'outil Read (20 pages par appel au plus ; s'il échoue faute de `pdftoppm`, extraire le texte avec `pdftotext -layout -enc UTF-8 fichier.pdf -` et dire que les images n'ont pas été vues) et regarder les formules, cartes, frises et documents : l'extraction de texte les abîme ou les ignore.
2. **Faire l'inventaire** de ce que le cours enseigne : définitions, propriétés, méthodes, vocabulaire, avec la page. Les exemples et exercices ne sont pas des notions, mais ils révèlent les attentes et les pièges.
3. **Filtrer par le programme** (section précédente), puis **découper** ce qui reste avec les quatre tests, et **ordonner** par prérequis.
4. **Regrouper en blocs** de 3 à 8 notions. Dans l'appli, un bloc est un « cours » (un panneau), donc un parc, et chaque notion en est une partie.
5. **Situer** le cours : matière, année, chapitre. Lire `src/components/chapters/data.ts` et `src/components/courses/data.ts` pour proposer un chapitre existant ou signaler qu'il faut en créer un. Ne pas modifier ces fichiers à ce stade.
6. **Écrire `docs/cours/<niveau>/<matière>/<thème>/notions.md`** (par exemple `docs/cours/3eme/histoire/guerres-totales/notions.md`).
7. **S'arrêter** et faire le rapport final (ci-dessous). Attendre la validation.

## Rapport final

Dans la réponse, pas seulement dans le fichier :

- le nombre de blocs et de notions ;
- **ce qui a été mis de côté** et pourquoi (ou « rien ») ;
- les sous-thèmes et repères du programme absents du cours ;
- les hésitations de découpage.

## Rester fidèle au cours

Le professeur reconnaît son cours : on ne rajoute pas en silence une notion absente du document. Ce qui manque ou semble faux va dans « Écarts et questions », et l'utilisateur tranche. Les pièges, eux, peuvent venir de ton expérience des erreurs d'élèves quand le cours n'en cite pas.

## Format de `notions.md`

```markdown
---
statut: brouillon
source: <nom du fichier du cours>
emplacement: <matière> · <année> · <chapitre> (`<clé, ex. math/3ème/1>`)
---

# <Titre du cours> : les notions

## Bloc A : <titre> (parc `<clé>/0`)

| N° | Notion | Programme | Type | Piège principal | Prérequis | Pages | Taille | Leçons |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| N1 | La révolution russe de 1917 | T1.2, repère 1917 | repères | confondre février et octobre | aucun | 2-3 | moyenne | à faire |
| N2 | Ce qu'est un régime totalitaire | T1.2 | définition | confondre dictature et totalitarisme | N1 | 4 | grande | à faire |

## Mis de côté (hors programme)

| Contenu | Pages | Pourquoi |
| --- | --- | --- |

## Écarts et questions

- <sous-thème ou repère non traité, erreur possible, hésitation de découpage>
```

- La numérotation est continue sur tout le chapitre (N1, N2… d'un bloc à l'autre).
- « Programme » : codes ou partie de la référence, ou « sans référence ».
- « Taille » (petite, moyenne, grande) estime le nombre de leçons à prévoir.
- La colonne « Leçons » suit l'avancement : `à faire`, `brouillon`, `validé`, `en ligne`.
- `statut` ne passe à `validé` que lorsque l'utilisateur le dit.

Si l'utilisateur donne déjà sa liste de notions, la reprendre telle quelle dans ce format et se limiter à signaler les anomalies.
