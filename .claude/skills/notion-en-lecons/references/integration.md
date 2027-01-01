# Intégrer une notion validée

Condition : le fichier de la notion porte `statut: validé`, ou l'utilisateur vient de le valider explicitement (dans ce cas, mettre le statut à jour). Sinon, s'arrêter.

Le code fait foi : si la spec demande quelque chose d'incohérent avec lui, corriger la spec et le signaler.

## Où va quoi (`src/components/`)

| Quoi | Fichier |
| --- | --- |
| Cours en dur et composition des réverbères | `lesson/notion/n<numéro>.ts`, sur le modèle de `n1.ts` |
| Gabarits | `lesson/notion/gabarits.ts` |
| Ajout au parc | `lesson/notion/index.ts` (`PARCS_NOTIONS`) |
| Types de gabarits, formats | `lesson/notion/types.ts` |
| Illustrations, personnages | `lesson/illustrations.tsx`, `lesson/characters.tsx` |
| Chapitres et cours affichés | `chapters/data.ts`, `courses/data.ts` |

## Points d'attention

- **Identifiants de gabarits.** Ceux de N1 sont `G1`…`G13`, `P1`…`P4`, dans un registre unique `GABARITS`, et la progression de l'élève (`vus`) est indexée par ces identifiants. Une nouvelle notion utilise donc des identifiants préfixés (`N2-G1`) : élargir le type `GabaritId`, et mettre ses gabarits dans leur propre fichier ajouté à `GABARITS`. Ne pas renommer ceux de N1, la progression enregistrée serait perdue. Pas de « : » dans un identifiant (séparateur des clés).
- **Ordre des notions dans un parc.** La progression compte les réverbères par position : ajouter une notion **à la fin** du parc. En insérer une au milieu décalerait les réverbères déjà allumés ; le signaler avant de le faire.
- **Parc partagé.** Si l'utilisateur veut la notion dans plusieurs parcs, l'ajouter à chacun dans `PARCS_NOTIONS`.
- `/dev/lecons` liste tout le contenu rédigé, avec les réponses et les critères des questions IA. Une notion ajoutée à `PARCS_NOTIONS` y apparaît toute seule.

## Ce que le code ne sait pas encore faire

Le moteur est né avec les maths. Pour une autre matière ou une autre forme, vérifier avant de promettre, et annoncer le travail à prévoir :

- Le format « problème » ne sait corriger qu'une puissance (base, exposant, résultat). Une mise en situation d'une autre nature utilise les formats existants ou demande un nouveau format.
- Un gabarit déclare `couples` (les puissances utilisées, pour ne pas les répéter dans un essai) : hors puissances, y mettre l'identifiant du fait ou de la phrase.
- Une banque écrite à la main est un gabarit dont `tirages()` renvoie la liste.
- `Source.n` et `exposant` sont propres à N1.
- Les notes sont calculées sur 10 (`evaluation/lueurs.ts`, `Evaluation.tsx`).
- Le nombre de réverbères d'une notion est libre ; avec une forme très courte ou très longue, regarder le rendu du parc.
- Certains messages par défaut parlent de calcul et ne conviennent pas hors maths.

## Vérifications

1. Contrôle des types, puis `npm run build`. Utiliser le `next dev` de l'utilisateur sur :3000 s'il tourne, ne pas en lancer un second.
2. Parcourir **tous les tirages** de chaque gabarit dans un script temporaire (hors du dépôt) : pas d'exception, réponse juste, aucun piège égal à la réponse, propositions distinctes.
3. Ouvrir au moins le cours et un réverbère généré dans le navigateur.

Terminer en passant la notion à `en ligne` dans `notions.md`. Ne pas committer sans demande.
