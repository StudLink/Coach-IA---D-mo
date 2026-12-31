# Refonte « La ligne » (28 décembre 2026)

- `ligne.css` et `ligne.js` : les nouveaux écrans. Les calculs du coach ne changent pas.
- `corrections.py` : remplacements dans l'ancien code (neutralité envers les écoles, mentions légales, bugs).
- `construire.py` : part de `base.html` (la version du commit 899dceb), met les anciens styles à plat, puis ajoute la nouvelle couche.

Refaire le fichier :

    git show 899dceb:index.html > sources/janvier-2027/ligne/base.html
    python3 sources/janvier-2027/ligne/construire.py index.html
