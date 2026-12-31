# Sources de la version de janvier 2027

`index.html` reste le seul fichier du site. Ces fichiers servent à le modifier plus facilement.

| Fichier | Ce qu'il contient |
|---|---|
| `guide.js`, `guide.css` | Le coach à questions prêtes |
| `aveugle.js`, `aveugle.css` | Le test à l'aveugle et le défi |
| `suite.js`, `suite.css` | La réforme, les essais, « Ton chemin » |
| `janvier.js`, `janvier.css` | Feuille de route, contradicteur, « Vérifier une école » |
| `ecole.js`, `ecole.css` | L'espace école |
| `essai.html` | Les trois essais de formation |

Après une modification : `python3 sources/janvier-2027/assembler.py`. Le dossier `controles` contient les tests.


## Design en vigueur : bleu et orange

Le 29 décembre 2026, Eliot a refusé la refonte « La ligne ». `index.html` reprend le design d'avant (commit `899dceb`) avec toutes les fonctions de janvier.

- `retour/` : reconstruit cette version. D'abord `git show 899dceb:index.html > sources/janvier-2027/retour/base.html`, puis `python3 sources/janvier-2027/retour/construire.py index.html`.
- `ligne/` : la refonte refusée, gardée pour mémoire. Ne pas la réutiliser. Dernière version : commit `60b61a6`.
