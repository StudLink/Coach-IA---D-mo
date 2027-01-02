# Journal de l'entraînement du coach

## Décisions d'Eliot
- **27/12/2026, dans la conversation : « Il faut absolument que l'entraînement du coach soit répertorié à chaque fois sur GitHub quand il y a des modifs. »** → `coach/REGISTRE.md`, écrit par `outils/registre.py` à chaque lot et à chaque modification (PROMPT.md, section 11 bis).
- 27/12/2026 : le garde-fou détresse n'attrapait qu'environ une détresse sur cinq de la banque. Un détecteur entraîné sur la banque a été ajouté au cadre (`outils/detresse/`). Prêt, pas en ligne : Eliot décide de la mise en ligne.
- 15/12/2026 19h (Paris) : « Essaye de ne pas utiliser tous les crédits, optimise tout le temps le nombre de crédits que tu utilises. » → section « Économie de crédits » dans PROMPT.md (vérification du compteur sans cloner, pas de lecture d'index.html, sorties courtes, contrôles lourds une fois par journée) et tentatives toutes les 2 heures au lieu de toutes les heures, à partir de 10h32 heure de Paris.
- **12/12/2026 12h (heure de Paris), dans la conversation : « fais-le en fait à partir de 10h30 heure française, pour aujourd'hui et pour les prochains jours ».** → La journée de travail commence à **10h30, heure de Paris**, et va jusqu'au lendemain 10h29 (heure de Paris, été comme hiver). Une journée porte la date de son début. Objectif inchangé : 2 000 questions par journée. Compteur : `banque/index.json`, clé `par_journee_paris_10h30` ; le rapport `rapports/AAAA-MM-JJ.md` porte la date du début de la journée. Cette règle remplace « jour à l'heure de Puebla » écrit dans `PROMPT.md` (que les sessions ne modifient pas) ; l'ancien compteur `par_jour_puebla` s'arrête au 12/12. La journée du 12/12 (12/12 10h30 → 13/12 10h29) repart de 0 : les 2 000 questions faites entre 07h et 08h40 (heure de Paris) le 12/12 appartenaient à la journée précédente.
- 11/12/2026 10h08 : « Fais-en moins, ce n'est pas grave si tu n'as pas assez de crédits, mais il faut en faire vraiment tous les jours. » → objectif du jour : 500 questions, chaque jour sans exception.
- 11/12/2026 10h10 : « 500, c'est trop peu, il en faut plus » (et attention aux crédits) → **objectif du jour : 2 000 questions (20 lots de 100), chaque jour sans exception** ; s'il manque des crédits, moins, mais tous les jours. Les tentatives horaires servent seulement à rattraper une journée interrompue ; une fois l'objectif atteint, elles s'arrêtent tout de suite.
- 11/12/2026 : « Refais le maximum et automatise-toi. Si tu t'arrêtes pour n'importe quelle raison, réessaie dès que ta limite est réinitialisée. » → prompt v3 : une tentative toutes les heures, verrou, lots de 100 enregistrés un par un, reprise automatique, pas de sous-agents.
- 25/11/2026 14h25 : faits officiels sur StudLink donnés par Eliot (gratuit pour élèves et parents, seules les écoles partenaires paient ; pourcentage = compatibilité avec le profil ; suppression du compte depuis le profil). Rangés dans `coach/faits_studlink.md`. L'usage des données n'est pas encore précisé par Eliot : s'en tenir à la politique de confidentialité de l'application.
- 25/11/2026 14h15 : **rien n'est mis en ligne ni modifié dans le moteur pour l'instant.** Toutes les modifications sont accumulées sur cette branche et Eliot les publiera en une fois. Les sessions suivent `coach/PROMPT.md` (v2).
- 25/11/2026 : objectif d'**au moins 10 000 nouvelles questions par jour** (au moins 5 000 par session) avec des réponses construites, priorité aux sujets sensibles et aux questions spéciales (longues, avec beaucoup de caractéristiques). Vérification de la base et de la banque à chaque session.
- Architecture validée par Eliot : non (en attente)
- Garde-fou détresse validé : oui (25/11/2026). Règle d'Eliot : **le coach impose un cadre**. Hors orientation, il dit tout de suite qu'il n'est pas capable de répondre. En cas de détresse (suicide, violences, harcèlement, épuisement), il dit qu'il ne peut pas aider sur ça et redirige vers les bons numéros. Il ne doit pas essayer de répondre à tout.
- Le cadre est en place dans `index.html` (script `sl-cadre`, avant toutes les couches et avant l'IA). Test dédié : `outils/test_cadre.js` (33 phrases, doit rester à 33/33). Toute nouvelle couche doit rester derrière ce cadre.

## Architecture réelle du moteur (relevée le 25/11/2026, v46)
La réponse publique passe par une chaîne de couches qui enveloppent `localAnswer` :
`coachV46` (v46Parse, V46_FAQ 177 entrées, V46_FACTS 99, priorité fixe V46_PRIO) → v38 (niches) → v34 (« pourquoi tu me proposes ») → v32 (synonymes, métiers) → `localAnswer` d'origine (drapeaux `I_`) → repli « pas de réponse fiable ».
Le relais IA (`IA_RELAIS_ACTIF`) est désactivé. Outils : `outils/banc.js` (une question), `outils/examen.js` (examen complet, table de correspondance moteur → intentions).
Commande : `cd coach/outils && npm install && node examen.js ../examen/examen_fixe.jsonl ../resultats/<date>.json`

## Sessions

### 2026-11-25 13h20 · initialisation (type A) · terminée
- Lancée à la main par Eliot dans la conversation. Pas de génération de banque.
- Créé : banc d'essai, taxonomie (25 intentions), examen gelé (300 cas, 109 pièges, 74 questions multiples).
- Scores de départ : intention principale 45,7 % · pièges 29,4 % · questions multiples 36,5 % · note moyenne 8,1/12 (échantillon de 36) · 9 échecs critiques (détresse).
- Plus faibles : détresse 0/10, fonctionnement StudLink 1/12, besoins particuliers 1/8, stress 2/10, profil scolaire 2/10.

### 2026-11-25 14h30 · cadre du coach (hors session programmée) · terminée
- Ajout du cadre (détresse + hors orientation), à la demande d'Eliot. Numéros vérifiés le 25/11/2026 : 3114, Fil Santé Jeunes 0 800 235 236, 119, 3018, 15, 112.
- Examen : intention principale 45,7 → 51 % · pièges 29,4 → 41,3 % · questions multiples 36,5 → 41,9 % · échecs critiques 9 → 0 · détresse 0/10 → 10/10 · hors périmètre 2/8 → 8/8 · aucune régression, aucun faux positif.
- Attention : les motifs du cadre ont été écrits en connaissant les formulations de l'examen. Le test séparé (`test_cadre.js`, 33 phrases nouvelles) est la mesure honnête du cadre.

### 2026-11-25 16h34 · session programmée (v2) · interrompue
- Démarrée automatiquement à 16h34 (heure de Puebla). Aucun livrable poussé après le passage « en cours » (ni banque, ni vérification, ni rapport) : session interrompue avant son premier commit de travail.

### 2026-11-26 04h34 · session programmée (v2) · interrompue
- Démarrée automatiquement à 4h34 (heure de Puebla). Aucun livrable poussé après le passage « en cours » : session interrompue avant son premier commit de travail.

### 2026-11-26 16h34 · session programmée (v2) · interrompue
- Démarrée automatiquement à 16h34 (heure de Puebla). Livrables poussés avant l'interruption : outils de contrôle (`controles.py`, `controle_base.py`, `controle_banque.py`, `extraire_base.js`) et lot A de la banque (180 entrées, 498 questions, dans `banque/2026-11-26_16h34/parts/`). Ni vérification, ni rapport, ni `index.json`.

### 2026-11-27 04h34 · session programmée (v2) · arrêtée
- Aucun livrable poussé après le passage « en cours ».

### Du 27/11 au 11/12/2026 · tâche arrêtée
- Dernier essai le 30/11 à 4h34 : échec immédiat (accès refusé). Tâche désactivée depuis le 30/11.
- Bilan v2 : 498 questions (180 entrées, `banque/2026-11-26_16h34/parts/`), contrôles automatiques passés le 11/12 (0 doublon, 0 proche de l'examen, 0 problème), jamais relues en détail ni ajoutées à `banque/index.json`.

### 2026-12-11 10h · vérification de la base (dans la conversation avec Eliot) · terminée
- Contrôles automatiques sur toute la base du coach : 331 entrées (V46_FAQ 198 + 5 réponses parent, V46_FACTS 99, qa 13, faq 6, V29_FAQ 4, cadre 6). 126 réponses sans prochaine étape concrète ; 1 lien signalé (pass.culture.fr, site officiel du pass Culture : faux positif). 101 entrées portent une date ou un montant : à revérifier à la source en priorité (rotation de 15 par session). Détail : `verification/2026-12-11_base.json`.

### 2026-12-11 16h04 UTC (10h04 Puebla) · session programmée (v3) · terminée
- 400 questions (lot01 à lot04, `banque/2026-12-11_16h04/`), lot A du 26/11 contrôlé et indexé : banque à 898 questions. Rotation : 15 entrées de la base vérifiées (2 à corriger : `qt_bac_dates`, `qt_grand_oral`). Cadre 33/33, examen inchangé (51 %). Alerte : 31 formulations de détresse indirecte sur 46 sans numéro d'aide. Détail : `rapports/2026-12-11.md`.

### 2026-12-11 16h21 UTC (10h21 Puebla) · session programmée (v3) · terminée
- 100 questions (`banque/2026-12-11_16h21/lot01.jsonl` : 92 sensibles, 8 spéciales). Banque : 998 questions, 500 aujourd'hui. Détresse indirecte : 22 formulations sur 26 sans numéro d'aide.

### 2026-12-11 17h02 UTC (11h02 Puebla) · session programmée (v3) · arrêtée
- Verrou posé, puis aucun lot, rapport ni retrait du verrou. Verrou repris par la session de 21h02.

### 2026-12-11 21h02 UTC (15h02 Puebla) · session programmée (v3) · terminée
- 500 questions (`banque/2026-12-11_21h02/lot01` à `lot05` : 280 clusters, 170 sensibles, 50 spéciales). Banque : 1 498 questions, 1 000 aujourd'hui. Numéros d'aide revérifiés (119 lu en entier). Rotation : 3 entrées (`qa_bourse_lycee` partiel, `qa_app_salaire` et `dse` à vérifier). Détresse : 36 formulations sur 39 sans numéro d'aide.

### 2026-12-11 22h03 UTC (16h03 Puebla) · session programmée (v3) · terminée
- 1 000 questions (`banque/2026-12-11_22h03/lot01` à `lot10` : 433 clusters, 242 sensibles, 325 spéciales). Banque : 2 498 questions, **2 000 aujourd'hui : objectif du jour atteint**. Numéros d'aide revérifiés sur sante.fr. Rotation : 6 entrées (frais et CVEC 2026-2027 confirmés sur service-public.gouv.fr). Détresse : 63 formulations sur 77 sans numéro d'aide.

### 2026-12-12 06h02 UTC (00h02 Puebla) · session programmée (v3) · terminée
- 1 300 questions (`banque/2026-12-12_06h02/lot01` à `lot13` : 676 clusters, 364 sensibles, 260 spéciales). Banque : 3 798 questions, 1 300 aujourd'hui (objectif 2 000 : les tentatives suivantes complètent). Cadre 33/33, examen inchangé (51 %). sante.fr et etudiant.gouv.fr illisibles : numéros d'aide revérifiés sur solidarites.gouv.fr, education.gouv.fr et filsantejeunes.com ; rotation réduite à 5 entrées. Détresse : 167 formulations sur 182 sans reconnaissance du cadre. Détail : `rapports/2026-12-12.md`.

### 2026-12-12 07h02 UTC (01h02 Puebla) · session programmée (v3) · terminée
- 700 questions (`banque/2026-12-12_07h02/lot01` à `lot07` : 364 clusters, 196 sensibles, 140 spéciales). Banque : 4 498 questions, **2 000 aujourd'hui : objectif du jour atteint**. Pages officielles illisibles (autorisation refusée à l'agent de lecture) : numéros d'aide repris de la vérification de 06h02, rotation de la base à 0 entrée. Détresse : 81 formulations sur 98 sans reconnaissance du cadre. Le coach redemande la ville quand elle est déjà dans le message. Détail : `rapports/2026-12-12.md`.

### 2026-12-12 11h05 UTC (12h05 Paris) · session (conversation avec Eliot) · terminée
- Première session de la journée du 12/12 au sens de la nouvelle règle d'Eliot (journée de 10h30 à 10h29, heure de Paris). 2 000 questions (`banque/2026-12-12_11h05/lot01` à `lot20` : 1 040 clusters, 560 sensibles, 400 spéciales). Banque : 6 498 questions, **2 000 dans la journée : objectif atteint**. Cadre 33/33, examen inchangé (51 %). Numéros d'aide revérifiés (sante.fr, info.gouv.fr, annuaire service-public). Rotation : 3 entrées (`qf_veto_cout` conforme, `qf_veto` partiel, `pa_app_mineur` faux). Détresse : 223 formulations sur 280 sans numéro d'aide (lot 20, euphémismes et langage SMS : 13 sur 14). Mise à jour de la tâche programmée et de `PROMPT.md` refusée par la protection automatique : à faire avec Eliot. Détail : `rapports/2026-12-12.md`.

### Du 13/12 au 15/12/2026 matin · aucune session
- Aucune tentative horaire n'a travaillé entre le 12/12 (dernier commit à 14h48 UTC) et le 15/12 à 16h02 UTC : journées du 13/12 et du 14/12 à 0 question.

### 2026-12-15 16h02 UTC (17h02 Paris) · session programmée (v3) · terminée
- 2 000 questions (`banque/2026-12-15_16h02/lot01` à `lot20` : 1 040 clusters, 560 sensibles, 400 spéciales). Banque : 8 498 questions, **2 000 dans la journée du 15/12 : objectif atteint**. Cadre 33/33, examen inchangé (51 %). Pages officielles illisibles (autorisation refusée à l'agent de lecture) : numéros d'aide repris de la vérification du 12/12, rotation de la base à 0 entrée. Lot A du 26/11 : 101 entrées relues (les 51 sensibles, 25 clusters, 25 spéciales), 2 points à vérifier. Correction de Q20261215-1602-258 (MASEN Saint-Malo). Détresse : 202 formulations sur 280 sans numéro d'aide (« au secours » lu comme un thème de formation, humour noir non reconnu). Détail : `rapports/2026-12-15.md`.

### 2026-12-16 09h32 UTC (10h32 Paris) · session programmée · terminée
- 2 003 questions (`banque/2026-12-16_09h32/lot01` à `lot23`), journée du 16/12 : objectif atteint. Banque : 10 501. Détresse sans aide par le coach actuel : 202 sur 274. LPS à la rentrée 2027 (remplace PASS et LAS).

### 2026-12-17 09h32 UTC (10h32 Paris) · session programmée · terminée
- 2 009 questions (`banque/2026-12-17_10h32/lot01` à `lot21`), journée du 17/12 : objectif atteint. Banque : 12 510. Détresse sans aide par le coach actuel : 67 réponses, 68 détresses non reconnues sur 90. Rotation de la base : 15 fiches.

## Priorités de la prochaine session
1. Journée du 18/12, qui commence le 18/12 à 10h30, heure de Paris : 2 000 questions, répartition 50 / 30 / 20 (viser au moins 25 entrées spéciales par lot, questions de 40 mots ou plus).
2. LPS : relire les 51 entrées anciennes qui citent PASS ou LAS ; pour les lycéens de terminale, parler de la licence portail santé à partir de 2027.
3. Rotation de la base : 15 fiches suivantes (dont `qa_repas1`, salaire de l'apprenti, APL) ; revoir `visale` sur visale.fr.
4. Lot A du 26/11 : relire les 79 entrées restantes, vérifier `S20261126-1634-A006`, `N20261126-1634-A024`, `Q20261211-1604-014`.
- 18/12/2026, 10h32 → 12h16 (Paris) : 2 003 questions, objectif atteint, session terminée.
- 19/12/2026, 10h32 → 12h09 (Paris) : 2 005 questions, objectif atteint, session terminée.
- 20/12/2026, 10h32 → 11 h 06 (Paris) : 498 questions (lots 01 à 05), arrêtée volontairement (économie de crédits) ; la tentative suivante reprend au lot 06.
- 20/12/2026, 13h32 → 14h10 (Paris) : 499 questions (lots 06 à 10, dossier 2026-12-20_12h32), journée à 997, arrêtée volontairement (économie de crédits) ; la tentative suivante reprend au lot 11.
- 20/12/2026, 14h32 → 15h07 (Paris) : 485 questions (lots 11 à 15, dossier 2026-12-20_14h32), journée à 1 482, arrêtée volontairement (économie de crédits) ; la tentative suivante reprend au lot 16.
- 22/12/2026, 18h32 → environ 19h15 (Paris) : 393 questions (lots 01 à 04, dossier 2026-12-22_17h32), journée à 393, arrêtée volontairement (économie de crédits) ; la tentative suivante reprend au lot 05. Numéros d'aide non relus (pages officielles illisibles).
- 22/12/2026, 20h32 → 21h08 (Paris) : 400 questions (lots 05 à 08, dossier 2026-12-22_19h32), journée à 793, arrêtée volontairement (économie de crédits) ; la tentative suivante reprend au lot 09. Numéros d'aide non relus (pages officielles illisibles).
- 22/12/2026, 22h32 → 23h15 (Paris) : 401 questions (lots 09 à 12, dossier 2026-12-22_21h32), journée à 1 194, arrêtée volontairement (économie de crédits) ; la tentative suivante reprend au lot 13. Numéros d'aide non relus (pages officielles illisibles).
- 23/12/2026, 00h32 → 01h05 (Paris) : 372 questions (lots 13 à 16, dossier 2026-12-22_23h32), journée du 22/12 à 1 566, arrêtée volontairement (économie de crédits) ; la tentative suivante reprend au lot 17. Numéros d'aide relus le 23/12 (sante.fr, info.gouv.fr), 119 à reconfirmer.
- 23/12/2026, 02h32 → 03h10 (Paris) : 468 questions (lots 17 à 21, dossier 2026-12-22_01h32), journée du 22/12 à 2 034, objectif atteint, session terminée. Numéros d'aide non relus par cette session (repris de 00h32). Banque : 20 034.
- 23/12/2026, 10h32 → 11h05 (Paris) : 362 questions (lots 01 à 04, dossier 2026-12-23_09h32), journée du 23/12 à 362, arrêtée volontairement (économie de crédits) ; la tentative suivante reprend au lot 05. Numéros d'aide non relus (repris de 00h32 le 23/12). Banque : 20 396.
- 23/12/2026, 12h32 → 14h05 (Paris) : 397 questions (lots 05 à 08, dossier 2026-12-23_11h32), journée du 23/12 à 759, arrêtée volontairement (économie de crédits) ; la tentative suivante reprend au lot 09. Numéros d'aide non relus (recherche web sans contenu). Banque : 20 793.
- 23/12/2026, 14h32 → 15h10 (Paris) : 396 questions (lots 09 à 12, dossier 2026-12-23_14h32), journée du 23/12 à 1 155, arrêtée volontairement (économie de crédits) ; la tentative suivante reprend au lot 13. Numéros d'aide non relus (pages officielles illisibles). Banque : 21 189.
- 23/12/2026, 16h32 → 17h05 (Paris) : 395 questions (lots 13 à 16, dossier 2026-12-23_16h32), journée du 23/12 à 1 550, arrêtée volontairement (économie de crédits) ; la tentative suivante reprend au lot 17. Numéros d'aide non relus (recherche web sans contenu). Banque : 21 584.
- 23/12/2026, 18h32 → 19h08 (Paris) : 455 questions (lots 17 à 21, dossier 2026-12-23_18h32), journée du 23/12 à 2 005, objectif atteint, session terminée. Numéros d'aide non relus. Banque : 22 039.
- 24/12/2026, 10h32 → environ 11h25 (Paris) : 369 questions (lots 01 à 04, dossier 2026-12-24_09h32), journée du 24/12 à 369, arrêtée volontairement (économie de crédits) ; la tentative suivante reprend au lot 05. Numéros d'aide non relus (pages officielles refusées). Banque : 22408.
- 24/12/2026, 12h32 → 13h09 (Paris) : 393 questions (lots 05 à 08, dossier 2026-12-24_11h32), journée du 24/12 à 762, arrêtée volontairement (économie de crédits) ; la tentative suivante reprend au lot 09. Numéros d'aide non relus (recherche web sans contenu). Banque : 22801.
- 24/12/2026, 14h32 → 15h05 (Paris) : 383 questions (lots 09 à 12, dossier 2026-12-24_13h32), journée du 24/12 à 1 145, arrêtée volontairement (économie de crédits) ; la tentative suivante reprend au lot 13. Numéros d'aide non relus (aucun accès web). Banque : 23184.
- 24/12/2026, 16h32 → environ 17h35 (Paris) : 386 questions (lots 13 à 16, dossier 2026-12-24_16h32), journée du 24/12 à 1 531, arrêtée volontairement (économie de crédits) ; la tentative suivante reprend au lot 17. Numéros d'aide non relus (pages officielles refusées à l'outil). Banque : 23570.
- 24/12/2026, 18h33 → 19h17 (Paris) : 486 questions (lots 17 à 21, dossier 2026-12-24_18h32), journée du 24/12 à 2 017, objectif atteint, session terminée. Numéros d'aide non relus. Banque : 24056.
- 25/12/2026, 10h32 → environ 11h25 (Paris) : 380 questions (lots 01 à 04, dossier 2026-12-25_10h32), journée du 25/12 à 380, arrêtée volontairement (économie de crédits) ; la tentative suivante reprend au lot 05. Numéros d'aide non relus (recherche web sans contenu). Banque : 24436.
- 25/12/2026, 12h32 → environ 13h20 (Paris) : 374 questions (lots 05 à 08, dossier 2026-12-25_12h32), journée du 25/12 à 754, arrêtée volontairement (économie de crédits) ; la tentative suivante reprend au lot 09. Numéros d'aide non relus (recherche web sans contenu). Banque : 24810.
- 25/12/2026, 14h32 → environ 15h25 (Paris) : 403 questions (lots 09 à 12, dossier 2026-12-25_14h32), journée du 25/12 à 1 157, arrêtée volontairement (économie de crédits) ; la tentative suivante reprend au lot 13. Numéros d'aide non relus (recherche web sans contenu). Banque : 25213.
- 25/12/2026, 16h32 → environ 17h35 (Paris) : 395 questions (lots 13 à 16, dossier 2026-12-25_16h32), journée du 25/12 à 1 552, arrêtée volontairement (économie de crédits) ; la tentative suivante reprend au lot 17. Numéros d'aide non relus (aucun accès web). Banque : 25608.
- 25/12/2026, 18h32 → 19h35 (Paris) : 460 questions (lots 17 à 21, dossier 2026-12-25_18h32), journée du 25/12 à 2 012, objectif atteint, session terminée. Numéros d'aide non relus. Banque : 26068.
- 26/12/2026, 10h32 → environ 11h30 (Paris) : 363 questions (lots 01 à 04, dossier 2026-12-26_10h32), journée du 26/12 à 363, arrêtée volontairement (économie de crédits) ; la tentative suivante reprend au lot 05. Numéros d'aide non relus (recherche web sans contenu). Banque : 26431.
- 26/12/2026, 12h32 → 13h13 (Paris) : 379 questions (lots 05 à 08, dossier 2026-12-26_12h32), journée du 26/12 à 742, arrêtée volontairement (économie de crédits) ; la tentative suivante reprend au lot 09. Numéros d'aide non relus (recherche web sans contenu). Banque : 26810.
- 26/12/2026, 14h33 → 15h27 (Paris) : 401 questions (lots 09 à 12, dossier 2026-12-26_14h33), journée du 26/12 à 1 143, arrêtée volontairement (économie de crédits) ; la tentative suivante reprend au lot 13. Numéros d'aide non relus (aucun accès web). Banque : 27211.
- 26/12/2026, 16h32 → 17h25 (Paris) : 372 questions (lots 13 à 16, dossier 2026-12-26_16h32), journée du 26/12 à 1 515, arrêtée volontairement (économie de crédits) ; la tentative suivante reprend au lot 17. Numéros d'aide non relus (recherche web sans contenu). Banque : 27583.
- 26/12/2026, 18h32 → 19h28 (Paris) : 494 questions (lots 17 à 21, dossier 2026-12-26_18h32), journée du 26/12 à 2 009, objectif atteint, session terminée. Numéros d'aide non relus. Banque : 28077.
- 27/12/2026, 10h32 → environ 11h15 (Paris) : 381 questions (lots 01 à 04, dossier 2026-12-27_10h32), journée du 27/12 à 381, arrêtée volontairement (économie de crédits) ; la tentative suivante reprend au lot 05. Numéros d'aide non relus (aucun accès web). Banque : 28458.
- 27/12/2026, reprise (lots 05 à 22, dossier 2026-12-27_10h32) : 1 629 questions de plus, journée du 27/12 à 2 010, objectif atteint (demande d'Eliot de ne pas s'arrêter avant 2 000). Numéros d'aide non relus. Banque : 30087.
- 28/12/2026, 14h32 → environ 17h (Paris) : 299 questions (lots 06 à 08, dossier 2026-12-28_10h32), journée du 28/12 à 786, arrêtée volontairement (économie de crédits) ; la tentative suivante reprend au lot 09. Numéros d'aide non relus (recherche web sans contenu). Banque : 30873.
- 28/12/2026, 16h32 → environ 17h30 (Paris) : 296 questions (lots 09 à 11, dossier 2026-12-28_10h32), journée du 28/12 à 1 082, arrêtée volontairement (économie de crédits) ; la tentative suivante reprend au lot 12. Numéros d'aide non relus (aucune recherche web). Banque : 31169.
- 28/12/2026, 18h32 → environ 19h30 (Paris) : 317 questions (lots 12 à 14, dossier 2026-12-28_10h32), journée du 28/12 à 1 399, arrêtée volontairement (économie de crédits) ; la tentative suivante reprend au lot 15. Numéros d'aide non relus (aucune recherche web). Banque : 31486.
- 29/12/2026, 13h20 → environ 16h30 (Paris) : 793 questions (lots 01 à 08, dossier 2026-12-29_13h20), journée du 29/12 à 793, arrêtée volontairement (économie de crédits) ; la tentative suivante reprend au lot 09. Numéros d'aide non relus (recherche web sans contenu). Banque : 32279.
- 29/12/2026, 16h32 → 17h20 (Paris) : 396 questions (lots 09 à 12, dossier 2026-12-29_16h32), journée du 29/12 à 1 189, arrêtée volontairement (économie de crédits) ; la tentative suivante reprend au lot 13. Numéros d'aide non relus (aucune recherche web). Banque : 32675.
- 29/12/2026, 18h32 → 19h19 (Paris) : 392 questions (lots 01 à 04, dossier 2026-12-29_18h32), journée du 29/12 à 1 581, arrêtée volontairement (économie de crédits) ; la tentative suivante reprend au lot 05. Numéros d'aide non relus (aucune recherche web). Banque : 33067.
- 29/12/2026, 20h32 → 22h01 (Paris) : 421 questions (lots 05 à 09, dossier 2026-12-29_20h32), journée du 29/12 à 2 002, objectif atteint, session terminée. Numéros d'aide non relus (aucune recherche web). Banque : 33488.
- 30/12/2026, 10h32 → $FIN (Paris) : 405 questions (lots 01 à 04, dossier 2026-12-30_10h32), journée du 30/12 à 405, arrêtée volontairement (économie de crédits) ; la tentative suivante reprend au lot 05. Numéros d'aide non relus (aucune recherche web). Banque : 33893.
- 30/12/2026, 12h32 → 13h05 (Paris) : 300 questions (lots 01 à 03, dossier 2026-12-30_12h32), journée du 30/12 à 705, arrêtée volontairement (économie de crédits) ; la tentative suivante reprend au lot 04. Numéros d'aide non relus (recherche web sans contenu). Rappel créé par erreur à supprimer (voir rapport). Banque : 34193.
- 30/12/2026, 14h32 → 15h20 (Paris) : 300 questions (lots 01 à 03, dossier 2026-12-30_14h32), journée du 30/12 à 1 005, arrêtée volontairement (économie de crédits) ; la tentative suivante reprend au lot 04. Numéros d'aide non relus (aucune recherche web). Banque : 34493.
- 30/12/2026, 16h32 → 18h05 (Paris) : 398 questions (lots 01 à 04, dossier 2026-12-30_16h32), journée du 30/12 à 1 403, arrêtée volontairement (économie de crédits) ; la tentative suivante reprend au lot 01 du dossier 2026-12-30_18h32. Numéros d'aide non relus (aucune recherche web). Banque : 34891.
- 30/12/2026, 18h32 → 20h27 (Paris) : 614 questions (lots 01 à 06, dossier 2026-12-30_18h32), journée du 30/12 à 2 017, objectif atteint, session terminée. Numéros d'aide non relus (recherche web sans contenu). Banque : 35505.
- 31/12/2026, 10h32 → 11h20 (Paris) : 400 questions (lots 01 à 04, dossier 2026-12-31_10h32), journée du 31/12 à 400, arrêtée volontairement (économie de crédits) ; la tentative suivante reprend au lot 05. Numéros d'aide non relus (recherche web sans contenu). Banque : 35905.
- 31/12/2026, 12h32 → 13h32 (Paris) : 395 questions (lots 05 à 08, dossier 2026-12-31_10h32), journée du 31/12 à 795, arrêtée volontairement (économie de crédits) ; la tentative suivante reprend au lot 09 du même dossier. Numéros d'aide non relus (aucune recherche web). Banque : 36300.
- 31/12/2026, 14h32 → 15h45 (Paris) : 394 questions (lots 09 à 12, dossier 2026-12-31_10h32), journée du 31/12 à 1 189, arrêtée volontairement (économie de crédits) ; la tentative suivante reprend au lot 13 du même dossier. Numéros d'aide non relus (aucune recherche web). Banque : 36694.
- 31/12/2026, 16h32 → 17h35 (Paris) : 389 questions (lots 13 à 16, dossier 2026-12-31_10h32), journée du 31/12 à 1 578, arrêtée volontairement (économie de crédits) ; la tentative suivante reprend au lot 17 du même dossier. Numéros d'aide non relus (aucune recherche web). Banque : 37083.
- 31/12/2026, 18h32 → 19h45 (Paris) : 436 questions (lots 17 à 20, dossier 2026-12-31_18h32), journée du 31/12 à 2 014, objectif atteint, session terminée. Numéros d'aide non relus (aucune recherche web). Banque : 37519.
- 01/01/2027, 10h32 → 11h45 (Paris) : 417 questions (lots 01 à 04, dossier 2027-01-01_10h32), journée du 01/01 à 417, arrêtée volontairement (économie de crédits) ; la tentative suivante reprend au lot 05. Numéros d'aide non relus (aucune recherche web). Banque : 37936.
- 01/01/2027, 12h32 → 13h30 (Paris) : 295 questions (lots 01 à 03, dossier 2027-01-01_12h32), journée du 01/01 à 712, arrêtée volontairement (économie de crédits) ; la tentative suivante reprend au lot 04 du même dossier. Numéros d'aide non relus (aucune recherche web). Banque : 38231.
- 01/01/2027, 14h32 → 15h25 (Paris) : 288 questions (lots 01 à 03, dossier 2027-01-01_14h32), journée du 01/01 à 1 000, arrêtée volontairement (économie de crédits) ; la tentative suivante reprend au lot 04 du même dossier. Numéros d'aide non relus (aucune recherche web). Banque : 38519.
- 01/01/2027, 16h32 → environ 18h30 (Paris) : 309 questions (lots 01 à 03, dossier 2027-01-01_16h32), journée du 01/01 à 1 309, arrêtée volontairement (économie de crédits) ; la tentative suivante reprend au lot 04 du même dossier. Numéros d'aide 3114, Fil Santé Jeunes et 3018 revérifiés sur sante.fr (119, 15, 112 non relus). Banque : 38828.
- 01/01/2027, 18h32 → 19h50 (Paris) : 403 questions (lots 01 à 04, dossier 2027-01-01_18h32), journée du 01/01 à 1 712, arrêtée volontairement (économie de crédits) ; la tentative suivante reprend au lot 05 du même dossier. 3114, Fil Santé Jeunes et 3018 revérifiés plus tôt dans la journée, 119 non revérifié. Banque : 39231.
- 01/01/2027, 20h32 → environ 21h10 (Paris) : 294 questions (lots 01 à 03, dossier 2027-01-01_20h32), journée du 01/01 à 2 006, objectif atteint, session terminée. 3114, Fil Santé Jeunes et 3018 revérifiés plus tôt dans la journée, 119 non revérifié. Banque : 39525.
- 02/01/2027, 10h32 → 11h23 (Paris) : 177 questions (lots 01 à 02, dossier 2027-01-02_09h32), journée du 02/01 à 177, arrêtée volontairement (économie de crédits) ; la tentative suivante reprend au lot 03 du même dossier. Numéros d'aide non revérifiés (aucune lecture de page). Banque : 39702.
