# Le nouvel accueil public (29 décembre 2026)

Ciel aux couleurs du logo, objets 3D, recherche, test à l'aveugle, lien qui se dessine au défilement, billet des dates.

- `accueil.css`, `accueil.js` : l'écran. Tout est préfixé `ac-`, aucun autre écran n'est touché.
- `3d/trois.js` : le logo en 3D, en temps réel (three.js, licence MIT). Le refaire : `npx esbuild trois.js --bundle --minify --format=iife --global-name=SLTrois --outfile=trois.min.js`.
- `3d/modeles.py`, `modeles2.py`, `decors.py` : les objets et les décors, calculés avec Blender (`pip install bpy`).
- `images.json` : les images finales.

Reconstruire la page : `git show a7d0807:index.html > sources/accueil/base.html`, puis `python3 sources/accueil/construire.py index.html`.
