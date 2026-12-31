# Toute la plateforme dans le style du nouvel accueil (31 décembre 2026)

Barre du haut sur ordinateur, barre du bas sur téléphone, en-têtes « ciel », vraies photos, objets 3D, cartes, questions du coach.
Aucune donnée, aucun texte de fond et aucune règle du coach ne change ici : cette couche habille les écrans existants.

- `tout.css`, `tout.js` : la couche, préfixe `st-`. Elle passe après l'application et avant l'accueil public.
- `photos.json` : 55 photos libres d'Unsplash (licence Unsplash, usage commercial permis). `photos.py` les prépare.
- `objets.json` : 20 objets 3D, calculés par `../accueil/3d/modeles3.py` (Blender).
- `textes.json` : les phrases remplacées dans l'application (ici, l'origine des photos).

Reconstruire la page : `git show a7d0807:index.html > sources/accueil/base.html`, puis `python3 sources/plateforme/construire.py index.html`.

Chargement : l'écran d'attente reste jusqu'au nouvel accueil ; les photos et le moteur 3D arrivent ensuite. Chaque image porte d'abord une adresse vide avec son nom (`;st=nom`), remplacée quand la photo est là.

## Photos (identifiants Unsplash, `https://images.unsplash.com/photo-<id>`)

1556742049-0cfed4f6a45d, 1498050108023-c5249f4df085, 1705579612477-20866d78deeb, 1705579610353-ffd640d857e9, 1518152006812-edab29b069ac, 1579684385127-1ef15d508118, 1582213782179-e0d53f98f2ca, 1589829545856-d10d557cf95f, 1513364776144-60967b0f800f, 1478737270239-2f02b77fc618, 1521295121783-8a321d551ad2, 1461896836934-ffe607ba8211, 1481627834876-b7833e8f5570, 1500651230702-0e2d8a49d4ad, 1503387762-592deb58ef4e, 1577219491135-ce391730fb2c, 1554224155-8d04cb21cd6c, 1485846234645-a62644f84728, 1586528116311-ad8dd3c8310d, 1576707995936-a6cffe26ef7b, 1523240795612-9a054b0db644, 1562774053-701939374585, 1524178232363-1fb2b075b655, 1554734867-bf3c00a49371, 1628009368231-7bb7cfcb0def, 1541888946425-d81bb19240f5, 1598488035139-bdbb2231ce04, 1436491865332-7a61a109cc05, 1504328345606-18bbc8c9d7d1, 1441974231531-c6227db76b6e, 1558769132-cb1aea458c5e, 1486262715619-67b85e0b08d3, 1503676260728-1c00da094a0b, 1556761175-5973dc0f32e7, 1441986300917-64674bd600d8, 1576765608535-5f04d1e3f289, 1555066931-4365d14bab8c, 1581091226825-a6a2a5aee158, 1492619375914-88005aa9e8fb, 1516533075015-a3838414c3ca, 1464226184884-fa280b87c399, 1488646953014-85cb44e25828, 1582139329536-e7284fece509, 1486551937199-baf066858de7, 1416879595882-3373a0480b5b, 1523580494863-6f3031224c94, 1541339907198-e08756dedf3f, 1599059813005-11265ba4b4ce, 1705579610753-d0ec4f74934a, 1532094349884-543bc11b234d, 1582719508461-905c673771fd

## La finition du 31 décembre 2026

- `fini.css` : cartes sans boîte, boutons pleins, textes agrandis, barre du haut plus calme, espace école et essais dans le même style.
- `fini.js` : la recherche instantanée, ouverte par la loupe, par le champ de l'accueil ou par la touche « / ».
- `essai.css` : le style des essais de dix minutes, qui affichent maintenant la photo de la formation.
- La page des professeurs ne parle plus du téléphone en classe : il est interdit au lycée depuis la rentrée 2026, sauf exception écrite dans le règlement intérieur (loi du 24 août 2026).

## Le coach du 31 décembre 2026 (M016 et M017)

- `coach.js`, `envies.txt` : de meilleures pistes. Chaque envie mène à des formations choisies à la main, et « je ne sais pas » ouvre une question sur les moments qui te tentent.
- `lire.js`, `lire.json`, `traits.js` : le coach comprend une question écrite avec les mots de l'élève. Le modèle vit dans la page : rien ne part sur un serveur, aucune IA extérieure n'est appelée.
- `demande.js` : chaque question comprise mène à une réponse préparée et sourcée. Quand le coach hésite, il propose trois questions au lieu de répondre à côté.
- `alerte.txt` : les phrases qui doivent toujours recevoir les numéros d'aide.
- `metiers.txt` : les métiers et les formations qui y mènent (`python3 metiers.py` crée `metiers.json`).
- Pour réapprendre le modèle : `coach/outils/comprendre/` sur la branche `coach-entrainement`.
