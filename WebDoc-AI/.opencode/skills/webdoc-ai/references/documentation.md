# Référence — Génération de la documentation

## Principes

La documentation s'adresse à une personne qui découvre le site. Elle doit être claire, structurée, factuelle et rédigée en français sauf demande contraire.

Ne déduis pas le fonctionnement d'une action à partir de son apparence. Distingue :
- **Observé** : comportement réellement vu pendant l'exploration.
- **Déduit** : interprétation plausible, à présenter comme telle.
- **Non vérifié** : fonctionnalité inaccessible ou non testée.

## Fichiers attendus

### `index.md`
- nom et URL du site ;
- date de l'exploration ;
- résumé ;
- liens vers les autres documents ;
- nombre de pages explorées ;
- limites importantes.

### `presentation.md`
- rôle apparent du site ;
- public cible si identifiable ;
- organisation générale ;
- fonctionnalités principales observées.

### `navigation.md`
- structure des menus ;
- organisation des pages ;
- parcours de navigation principaux ;
- liens vers les fiches de pages.

### `pages/<nom>.md`
Pour chaque page importante :
1. titre et URL ;
2. rôle de la page ;
3. éléments visibles ;
4. fonctionnalités observées ;
5. procédure d'utilisation étape par étape ;
6. captures d'écran pertinentes ;
7. limites et éléments non vérifiés.

### `rapport.md`
- résumé de l'exécution ;
- pages visitées et non accessibles ;
- erreurs ;
- livrables ;
- vérifications finales.

## Qualité

- Utiliser des titres Markdown hiérarchisés.
- Expliquer les termes techniques.
- Préférer des étapes numérotées pour les procédures.
- Ajouter des liens relatifs entre les documents.
- Ne pas recopier inutilement tout le texte du site.
- Ne pas inclure d'informations privées.
- Ne pas inventer de résultats, de boutons ou de parcours.
