# Version de janvier 2027 (pas encore en ligne)

Branche `refonte-janvier-2027`. Elle contient aussi le détecteur de détresse entraîné (PR n° 2).

## Ce qui change
1. Espace école refait : 8 pages (vue d'ensemble, audience, formations, demandes, portes ouvertes, contenus, rapports, ma page), filtres, définition de chaque chiffre, export, rapport d'une page.
2. Tout chiffre sous 10 lycéens est masqué.
3. Le contradicteur : trois raisons d'hésiter sur chaque fiche de formation.
4. La page « Vérifier une école » : six points, avec les sites officiels.
5. La feuille de route change selon la classe (Seconde, Première, Terminale, après le bac).
6. « Démo » devient « Bêta » partout ; le titre et l'image de partage pointent vers la bonne adresse.
7. La page des professeurs ne promet plus un tableau de classe : aujourd'hui, le code de classe reste sur l'appareil, donc le professeur ne reçoit rien. Le tableau est présenté comme un exemple.
8. Corrections : compte sans prénom, vœu introuvable, textes illisibles sur fond sombre.

## Ajouté le 28 décembre
1. Le coach à questions prêtes : le chat libre est fermé après les dix questions. 11 questions par formation, 4 pour comparer, 6 sur les résultats, 23 pratiques. Chaque réponse est calculée, avec sa source.
2. « Pourquoi pas ? » : le coach explique pourquoi une formation n'est pas dans les pistes, et ce qui la ferait remonter.
3. Le test à l'aveugle : 54 situations, sans le nom de la formation. Il compte comme un critère du classement, et l'élève peut l'enlever.
4. Le défi : un proche devine les choix de l'élève, avec un lien sans prénom.
5. Les essais de dix minutes, sur trois formations.
6. « Ton chemin » : l'évolution des pistes au fil du temps.
7. « Parcoursup change » : les annonces du 7 décembre 2026.
8. Corrigé : « taux d'accès » retiré de la page d'accueil, logo du coach en mode sombre.

Contrôlé : 28 816 réponses du coach générées sans erreur, 516 questions posées dans l'interface, 39 écrans sur trois tailles en clair et en sombre, 3 042 profils simulés.

## Où c'est dans index.html
- blocs `sl-gd` (coach), `sl-av` (test à l'aveugle), `sl-su` (essais, chemin, réforme) ; les sources sont dans `sources/janvier-2027`
- blocs `sl-ecole-css` et `sl-ecole` : l'espace école
- blocs `sl-jv-css` et `sl-jv` : contradicteur, vérification, feuille de route
- `<head>` : titre, adresse et image de partage

## Contrôles faits
23 écrans, en 390, 820 et 1360 px, en clair et en sombre : aucune erreur, aucun débordement.
Parcours complet du coach testé pour Seconde, Première techno, Terminale pro, Terminale générale et après le bac.

## Ce qui manque
Les données Parcoursup 2027 : le fichier officiel sort vers le 16 janvier.
