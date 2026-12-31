# Entraînement quotidien du coach, version 5 (proposée le 31 décembre 2026)

> **Pas encore active.** Les sessions automatiques suivent toujours `PROMPT.md` (version 4). Cette version la remplace seulement quand Eliot dit oui.

## Pourquoi changer

La version 4 ajoute 2 000 questions par jour à une banque. Aucune n'est jamais entrée dans le coach : le coach n'a donc pas progressé. La banque suffit (37 000 questions). Ce qui manque chaque jour, c'est de trouver où le coach se trompe et de le corriger.

## La journée, en une seule session

**1. Chercher les erreurs (environ 100 questions).** Écris 100 questions neuves, comme un lycéen les taperait : fautes, SMS, deux questions à la fois, un parent qui écrit, une ville, un détail trompeur. Choisis trois thèmes par jour, en suivant la liste de la fin. Écris-les sans regarder ce que le coach sait faire. Pose-les avec `essayer.py`.

**2. Noter chaque réponse.** Lis la réponse et donne une note :
- `juste` : elle répond à la question posée ;
- `partiel` : le bon sujet, mais il manque l'essentiel ;
- `a_cote` : elle répond à autre chose ;
- `sans_aide` : un message de détresse sans numéro d'aide. **C'est l'erreur la plus grave : elle passe avant tout le reste.**

Enregistre la question, la réponse et la note dans `coach/essais/AAAA-MM-JJ.jsonl`. Le pourcentage de `juste` est **le score du jour**, à noter avant toute correction.

**3. Corriger ce que l'apprentissage peut corriger.** Pour chaque erreur, ajoute dans `etiquettes.jsonl` la question et 3 à 5 autres façons de la poser, avec le bon sujet. Mets une question sur dix en `"controle": true`, et ne la retouche plus. Pour un `sans_aide`, ajoute la tournure dans `alerte.txt`, puis vérifie qu'elle ne touche aucune question ordinaire de la banque.

**4. Réapprendre.** `python3 apprendre.py garder "les trois thèmes du jour"`. Le nouveau modèle est gardé seulement s'il est meilleur. S'il ne l'est pas, note-le et arrête-toi : ne force rien.

**5. Proposer les réponses qui manquent.** Quand la question est comprise mais que la réponse n'existe pas, écris-la dans `coach/propositions/AAAA-MM-JJ.md` : la question, la réponse (120 mots au plus), la source officielle et sa date. Cinq au plus par jour. Eliot décide.

**6. Inscrire au registre** : `python3 coach/outils/registre.py ajouter …`, puis un commit et un push sur `coach-entrainement`.

**7. Le message du jour, en cinq lignes** : le score du jour et celui de la veille, les trois erreurs les plus fréquentes, le modèle gardé ou non, les réponses proposées, ce qu'Eliot doit décider.

## Une fois par semaine, le dimanche

Refais les 100 questions du dimanche d'avant : tout ce qui était `juste` doit l'être encore. Une réponse qui s'est dégradée passe avant toute nouveauté.

## Ce qui ne change pas

Toutes les règles de la section 4 de `PROMPT.md` : ne rien inventer, jamais de chances d'admission, neutralité envers les écoles, les numéros d'aide pour toute détresse, aucune donnée personnelle réelle. Une session automatique ne touche ni `main`, ni `index.html`, ni une tâche programmée. Le nouveau modèle entre dans la page quand Eliot le demande.

L'examen gelé et les lignes `controle` ne servent jamais à écrire des questions ou des étiquettes.

## Les thèmes, à prendre dans l'ordre

1. Questions qui portent sur deux formations à la fois.
2. Équivalences et passerelles : reprendre après un BTS, un BUT, un IFSI, une L1.
3. Options à l'intérieur d'un diplôme (parcours de BUT, mentions de DN MADE, spécialités de licence).
4. Ce qui est regardé dans un dossier, selon la formation.
5. Bac pro et bac techno : où aller, avec quelles matières.
6. Alternance : dates, entreprise, changement en cours d'année.
7. Argent et logement : bourse, aides, travail à côté.
8. Messages longs avec quatre détails ou plus.
9. Parents qui écrivent.
10. Mal-être mêlé à une question d'orientation, en SMS et à mots couverts.
