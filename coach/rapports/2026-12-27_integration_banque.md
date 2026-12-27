# 27/12/2026 · Relier la banque d'entraînement au coach de la bêta (essai, non publié)

Demande d'Eliot : que le coach de la bêta ait les réponses aux questions entraînées. Essai fait sur la branche `coach-integration-beta` ; `index.html` n'est pas modifié, rien n'est publié.

## Ce qui a été essayé
Une couche « banque » placée juste après le cadre (détresse et hors sujet gardent la main) : le coach cherche dans les formulations de la banque la plus proche de la question et, si elle est assez proche, donne la réponse relue. Gardes-fous : même lieu, même formation, mot rare commun, marge sur la deuxième meilleure entrée.
Outils : `outils/publier_banque.py` (fabrique `banque_publique.json`, 7 244 entrées publiables, 9,5 Mo, environ 2,3 Mo compressé ; écarte détresse, hors périmètre, non validées, jetons `{…}`), `outils/experience_couche_banque.html` (la couche), `outils/test_banque_loo.js` (test à blanc), `SL_BANQUE=…` dans `banc.js`.

## Mesures
- **Examen gelé, 300 cas**, couche souple : 71 réponses servies, 40 justes (56 %) ; 18 cas améliorés, 16 dégradés. Intention principale 51 % → 51,7 %, questions multiples 41,9 % → 37,8 %.
- **Examen gelé, couche stricte** : 1 à 10 réponses servies sur 300, quasi aucun gain.
- **Test à blanc** (une formulation retirée de la banque, puis retrouvée) sur des entrées génériques : 63 servies sur 600 ; bonne entrée 8 %, même intention 68 %.

## Pourquoi ça ne marche pas
1. 5 601 entrées sur 7 592 sont des situations personnelles (« je suis en terminale à Brive… ») : leurs réponses sont sur mesure et ne servent pas à quelqu'un d'autre.
2. Les entrées génériques se chevauchent : plusieurs entrées répondent à presque la même question.
3. La ressemblance de mots se trompe avec aplomb : « un BTS pour technico-commercial ? » reçoit la réponse du BTSA technico-commercial ; « ça dure combien ? » (sans contexte) a reçu une réponse sur les sous-officiers dans une version précédente. Pour un coach d'orientation, une réponse fausse sûre d'elle est pire que « je n'ai pas de réponse fiable ».

## Conclusion et suite possible
La banque est un jeu d'entraînement et de test, pas une table de réponses à servir telle quelle. Pour que la bêta profite de l'entraînement, deux voies sérieuses :
- **Corriger le moteur** (`V46_FAQ`, `V46_FACTS`, règles) là où le banc d'essai montre qu'il échoue (intention principale 51 % à l'examen), puis mesurer avec `examen.js` avant de publier. C'est le chantier « modifications du moteur » prévu par Eliot ; chaque correction se publie par fusion de la PR après validation.
- **Activer le relais IA** (`IA_RELAIS_ACTIF`), en lui donnant la banque comme exemples, derrière le cadre. Cela demande une clé d'API et une décision d'Eliot (coût, données envoyées) ; aucune clé n'a été ajoutée.
