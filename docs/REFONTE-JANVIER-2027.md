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

## Où c'est dans index.html
- blocs `sl-ecole-css` et `sl-ecole` : l'espace école
- blocs `sl-jv-css` et `sl-jv` : contradicteur, vérification, feuille de route
- `<head>` : titre, adresse et image de partage

## Contrôles faits
23 écrans, en 390, 820 et 1360 px, en clair et en sombre : aucune erreur, aucun débordement.
Parcours complet du coach testé pour Seconde, Première techno, Terminale pro, Terminale générale et après le bac.

## Ce qui manque
Les données Parcoursup 2027 : le fichier officiel sort vers le 16 janvier.
