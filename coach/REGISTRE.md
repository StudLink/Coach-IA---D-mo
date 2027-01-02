# Registre du coach StudLink

Tout ce qui change dans le coach est noté ici. Ce fichier est écrit par `coach/outils/registre.py`, à chaque lot et à chaque modification : ne pas le modifier à la main.

## En bref

- **39 785 questions** dans la banque, en 21 journées de travail.
- **6 modifications du coach lui-même**, dont **5 pas encore en ligne**.
- Les questions de la banque ne changent pas le coach toutes seules : seules les lignes « coach » ci-dessous le font.

## Modifications

| N° | Date | Type | Ce qui a changé | Effet mesuré | État | Commits |
|---|---|---|---|---|---|---|
| M020 | 01/01/2027 | banque | Banque : trois réponses santé (pharmacie, sage-femme, odontologie) complétées par la mention datée de la licence portail santé à la rentrée 2027 | non mesuré | en service | [f83cf2d](https://github.com/studlink/coach-ia---d-mo/commit/f83cf2d) |
| M019 | 31/12/2026 | consignes | Entraînement quotidien, version 5 proposée : chercher les erreurs, les étiqueter, réapprendre, garder si c'est meilleur. Pas active : attend le oui d'Eliot | non mesuré | proposée, attend Eliot | [359ea31](https://github.com/studlink/coach-ia---d-mo/commit/359ea31) |
| M018 | 31/12/2026 | outil | Outil pour réapprendre et vérifier : coach/outils/comprendre/. Il garde un nouveau modèle seulement s'il est meilleur à l'examen | Premier essai : 300 questions de plus sans étiquette, modèle refusé (86,0 → 85,3 %) | en service | [359ea31](https://github.com/studlink/coach-ia---d-mo/commit/359ea31) |
| M017 | 31/12/2026 | coach | Le coach comprend une question écrite avec les mots de l'élève : un modèle appris sur la banque vit dans la page (25 intentions, 115 sujets), relié à des réponses préparées et sourcées. Il propose trois questions quand il hésite. 24 familles de phrases d'alerte reçoivent toujours les numéros d'aide | 195 questions jamais vues (lots 15 et 16), notées à la main : 70 % de réponses justes ; ancien coach sur le lot 15 : 39 %. Messages de détresse de la banque : 97,1 → 99,5 % reçoivent un numéro d'aide | **prêt, pas en ligne** | [359ea31](https://github.com/studlink/coach-ia---d-mo/commit/359ea31) |
| M016 | 31/12/2026 | coach | Meilleures pistes : chaque envie mène à des formations choisies à la main, « je ne sais pas » ouvre une question sur les moments qui tentent l'élève, « trop de maths » n'écarte que les formations très mathématiques | 60 profils écrits à la main : première piste juste 83 → 100 % ; formations attendues trouvées 78 → 97 % ; pistes absurdes 5 → 0. Profils écrits par Claude, à confirmer avec de vrais lycéens | **prêt, pas en ligne** | [359ea31](https://github.com/studlink/coach-ia---d-mo/commit/359ea31) |
| M015 | 29/12/2026 | affichage | Retour au design bleu et orange, à la demande d'Eliot. Les questions, le calcul et les réponses du coach n'ont pas changé | 39 écrans contrôlés, aucune erreur ; questionnaire complet testé sur téléphone et ordinateur | en service | [a7d0807](https://github.com/studlink/coach-ia---d-mo/commit/a7d0807) |
| M014 | 28/12/2026 | coach | Refonte de janvier : phrases d'accueil du coach plus naturelles (« c'est noté » au lieu de « Top ! »), un arrêt plein signifie un critère rempli, noms des dix étapes affichés dès le début. Le calcul des résultats n'a pas changé | 3 042 profils générés : aucun résultat vide, aucun critère « à éviter » ignoré, ordre respecté | **prêt, pas en ligne** | [f253914](https://github.com/studlink/coach-ia---d-mo/commit/f253914) |
| M013 | 28/12/2026 | coach | Coach à questions prêtes : après les dix questions, l'élève choisit une question au lieu d'écrire. Les réponses sont calculées à partir des fiches, des données Parcoursup et de ses réponses, avec leur source | 28 816 réponses générées et contrôlées, 0 sans réponse ; 1re piste conforme à l'envie choisie sur 98 % de 3 042 profils simulés ; aucun écran en erreur | **prêt, pas en ligne** | [4ea645a](https://github.com/studlink/coach-ia---d-mo/commit/4ea645a) |
| M012 | 28/12/2026 | consignes | PROMPT.md v4 : questions précises, réponses construites et sourcées (section 8 bis) | non mesuré | en service | [7892bd8](https://github.com/studlink/coach-ia---d-mo/commit/7892bd8) |
| M011 | 27/12/2026 | faits | Faits StudLink alignés sur la bêta en ligne : pas de compte, réponses gardées sur l'appareil | 14 réponses de la banque marquées « à corriger » | en service | [5721221](https://github.com/studlink/coach-ia---d-mo/commit/5721221) |
| M010 | 27/12/2026 | outil | Registre GitHub écrit automatiquement à chaque lot et à chaque modification | Contrôle de fin de session : aucun commit du coach hors registre | en service | [e1444ba](https://github.com/studlink/coach-ia---d-mo/commit/e1444ba) |
| M009 | 27/12/2026 | coach | Le coach apprend à repérer les détresses indirectes et en SMS à partir des questions de la banque, y compris pendant les dix questions ; réponses adaptées pour l'élève, un parent ou un proche ; numéros revérifiés | Questions jamais vues : 23 → 91 % des détresses reçoivent des numéros d'aide ; 0,2 % des questions ordinaires restent sans réponse d'orientation ; examen inchangé (51 %) | **prêt, pas en ligne** | [5a6ec98](https://github.com/studlink/coach-ia---d-mo/commit/5a6ec98) |
| M008 | 15/12/2026 | consignes | Économie de crédits : vérification sans télécharger, contrôles lourds une fois par jour | Une tentative toutes les 2 heures, arrêt immédiat si l'objectif est atteint | en service | [f139312](https://github.com/studlink/coach-ia---d-mo/commit/f139312) |
| M007 | 12/12/2026 | consignes | La journée d'entraînement va de 10 h 30 à 10 h 29, heure de Paris | Compteur par journée de Paris | en service | [0c33de4](https://github.com/studlink/coach-ia---d-mo/commit/0c33de4) |
| M006 | 11/12/2026 | contrôle | Vérification de toute la base du coach (331 réponses) | 126 réponses sans prochaine étape ; 2 à corriger (dates du bac 2027, grand oral) | en service | [8bfa454](https://github.com/studlink/coach-ia---d-mo/commit/8bfa454) [4e5c0d5](https://github.com/studlink/coach-ia---d-mo/commit/4e5c0d5) |
| M005 | 11/12/2026 | consignes | Sessions automatiques v3 : lots de 100, verrou, reprise après une coupure, 2 000 questions par jour | De 498 questions en 5 jours à environ 2 000 par jour | en service | [8bfa454](https://github.com/studlink/coach-ia---d-mo/commit/8bfa454) [893d9fe](https://github.com/studlink/coach-ia---d-mo/commit/893d9fe) [6c2a96d](https://github.com/studlink/coach-ia---d-mo/commit/6c2a96d) |
| M004 | 26/11/2026 | outil | Consignes des sessions v2, contrôles automatiques de la base et de la banque, premier lot de 498 questions | 0 doublon, 0 proche de l'examen | en service | [f20734d](https://github.com/studlink/coach-ia---d-mo/commit/f20734d) [c2254f7](https://github.com/studlink/coach-ia---d-mo/commit/c2254f7) |
| M003 | 25/11/2026 | faits | Faits officiels sur StudLink (gratuité, pourcentage, données, suppression du compte) | Source unique pour les questions sur StudLink | en service | [30d2216](https://github.com/studlink/coach-ia---d-mo/commit/30d2216) |
| M002 | 25/11/2026 | coach | Garde-fou : détresse vers les numéros d'aide, hors orientation refusé clairement | Examen : 45,7 → 51 % ; pièges 29,4 → 41,3 % ; échecs critiques 9 → 0 | **en ligne** | [6cc2cd4](https://github.com/studlink/coach-ia---d-mo/commit/6cc2cd4) [0f02d9f](https://github.com/studlink/coach-ia---d-mo/commit/0f02d9f) |
| M001 | 25/11/2026 | outil | Banc d'essai, taxonomie et examen de 300 questions pour mesurer le coach | Score de départ : 45,7 % des intentions comprises, 29,4 % des pièges, 9 échecs critiques | en service | [b4754ea](https://github.com/studlink/coach-ia---d-mo/commit/b4754ea) [a230721](https://github.com/studlink/coach-ia---d-mo/commit/a230721) |

## Entraînement, jour par jour

« Reconnues » : part des nouvelles questions dont le coach actuel comprend l'intention.

| Journée | Questions | Regroupées | Sensibles | Détaillées | Lots | Reconnues | Rapport |
|---|---|---|---|---|---|---|---|
| 02/01/2027 | 260 | 153 | 75 | 32 | 3 | 47 % | [lire](https://github.com/studlink/coach-ia---d-mo/blob/coach-entrainement/coach/rapports/2027-01-02.md) |
| 01/01/2027 | 2 006 | 1 087 | 578 | 341 | 20 | 39 % | [lire](https://github.com/studlink/coach-ia---d-mo/blob/coach-entrainement/coach/rapports/2027-01-01.md) |
| 31/12/2026 | 2 014 | 1 054 | 642 | 318 | 20 | 41 % | [lire](https://github.com/studlink/coach-ia---d-mo/blob/coach-entrainement/coach/rapports/2026-12-31.md) |
| 30/12/2026 | 2 017 | 1 044 | 640 | 333 | 20 | 47 % | [lire](https://github.com/studlink/coach-ia---d-mo/blob/coach-entrainement/coach/rapports/2026-12-30.md) |
| 29/12/2026 | 2 002 | 1 042 | 573 | 387 | 21 | 53 % | [lire](https://github.com/studlink/coach-ia---d-mo/blob/coach-entrainement/coach/rapports/2026-12-29.md) |
| 28/12/2026 | 1 399 | 680 | 453 | 266 | 14 | 33 % | [lire](https://github.com/studlink/coach-ia---d-mo/blob/coach-entrainement/coach/rapports/2026-12-28.md) |
| 27/12/2026 | 2 010 | 1 110 | 555 | 345 | 22 | 30 % | [lire](https://github.com/studlink/coach-ia---d-mo/blob/coach-entrainement/coach/rapports/2026-12-27.md) |
| 26/12/2026 | 2 009 | 1 054 | 561 | 394 | 21 | 26 % | [lire](https://github.com/studlink/coach-ia---d-mo/blob/coach-entrainement/coach/rapports/2026-12-26.md) |
| 25/12/2026 | 2 012 | 1 042 | 617 | 353 | 21 | 25 % | [lire](https://github.com/studlink/coach-ia---d-mo/blob/coach-entrainement/coach/rapports/2026-12-25.md) |
| 24/12/2026 | 2 017 | 1 131 | 598 | 288 | 21 | 30 % | [lire](https://github.com/studlink/coach-ia---d-mo/blob/coach-entrainement/coach/rapports/2026-12-24.md) |
| 23/12/2026 | 2 005 | 1 045 | 557 | 403 | 21 | 25 % | [lire](https://github.com/studlink/coach-ia---d-mo/blob/coach-entrainement/coach/rapports/2026-12-23.md) |
| 22/12/2026 | 2 034 | 1 070 | 594 | 370 | 21 | 19 % | [lire](https://github.com/studlink/coach-ia---d-mo/blob/coach-entrainement/coach/rapports/2026-12-22.md) |
| 20/12/2026 | 1 482 | 757 | 443 | 282 | 15 | 24 % | [lire](https://github.com/studlink/coach-ia---d-mo/blob/coach-entrainement/coach/rapports/2026-12-20.md) |
| 19/12/2026 | 2 005 | 1 028 | 587 | 390 | 20 | 31 % | [lire](https://github.com/studlink/coach-ia---d-mo/blob/coach-entrainement/coach/rapports/2026-12-19.md) |
| 18/12/2026 | 2 003 | 1 041 | 560 | 402 | 20 | 36 % | [lire](https://github.com/studlink/coach-ia---d-mo/blob/coach-entrainement/coach/rapports/2026-12-18.md) |
| 17/12/2026 | 2 009 | 1 010 | 600 | 399 | 21 | 30 % | [lire](https://github.com/studlink/coach-ia---d-mo/blob/coach-entrainement/coach/rapports/2026-12-17.md) |
| 16/12/2026 | 2 003 | 1 035 | 592 | 376 | 23 | 20 % | [lire](https://github.com/studlink/coach-ia---d-mo/blob/coach-entrainement/coach/rapports/2026-12-16.md) |
| 15/12/2026 | 2 000 | 1 040 | 560 | 400 | 20 | 28 % | [lire](https://github.com/studlink/coach-ia---d-mo/blob/coach-entrainement/coach/rapports/2026-12-15.md) |
| 12/12/2026 | 4 000 | 2 080 | 1 120 | 800 | 40 | 25 % | [lire](https://github.com/studlink/coach-ia---d-mo/blob/coach-entrainement/coach/rapports/2026-12-12.md) |
| 11/12/2026 | 2 000 | 997 | 604 | 399 | 20 | 28 % | [lire](https://github.com/studlink/coach-ia---d-mo/blob/coach-entrainement/coach/rapports/2026-12-11.md) |
| 26/11/2026 | 498 | 264 | 124 | 110 | 1 | 34 % | – |
