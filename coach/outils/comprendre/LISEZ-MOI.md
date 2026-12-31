# Apprendre au coach à comprendre une question

Depuis le 31 décembre 2026, le coach lit une question écrite avec les mots de l'élève, trouve son sujet, puis donne une réponse préparée. Ce dossier contient tout ce qu'il faut pour le rendre meilleur.

## Ce qui rend le coach meilleur

1. Des questions **étiquetées** avec leur bon sujet, dans `etiquettes.jsonl`. C'est ce qui compte le plus.
2. De nouvelles façons de demander un sujet, dans `sujets.txt`.
3. De nouvelles réponses, quand un sujet n'en a pas : elles s'écrivent dans `sources/plateforme/demande.js` (branche de la refonte).

Ajouter des questions à la banque sans étiquette de sujet n'apporte presque plus rien : la banque en a déjà 37 000.

## Les commandes

```
pip install playwright scikit-learn numpy scipy        # une seule fois
python3 essayer.py "jpeux faire un bts avec 9 de moyenne ?"      # voir ce que répond le coach
python3 essayer.py questions.txt reponses.json                   # une question par ligne
python3 apprendre.py                                             # apprend et compare, sans rien garder
python3 apprendre.py garder "200 questions sur les spécialités"  # garde le modèle seulement s'il est meilleur
```

`apprendre.py` compare le coach actuel et le nouveau sur trois choses qu'ils n'ont jamais apprises : l'examen gelé (300 questions), les questions de contrôle, et 600 messages de détresse tirés de la banque. S'il n'est pas meilleur, rien ne change.

## Ce que le premier essai a montré

Le 31 décembre, réapprendre avec 300 questions de plus dans la banque, sans étiquette nouvelle, a donné un modèle un peu moins bon (examen : 86,0 → 85,3 %). L’outil l’a refusé. Il faut des étiquettes, pas du volume.

## Les fichiers

- `sujets.txt` : 115 sujets, l'intention de chacun, la réponse liée, et des façons de le demander.
- `etiquettes.jsonl` : une question par ligne, `{"q", "sujet", "intention", "controle"}`. Avec `"controle": true`, la question sert à noter et jamais à apprendre.
- `gabarits.json` : des phrases types avec des noms de formations.
- `ecartees.txt` : les questions de la banque dont l'étiquette est douteuse, laissées de côté.
- `vecteurs.npz` : le sens de 26 000 mots français (spaCy `fr_core_news_lg`, réduit à 48 nombres par mot).
- `alerte.txt` : les phrases qui doivent toujours recevoir les numéros d'aide. Une copie vit dans la page.
- `modele.py`, `page.py` : le modèle, et la vraie page ouverte dans Chrome sans réseau.
