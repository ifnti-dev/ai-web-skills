# Feuille de route WebDoc AI

## Phase 1 — Fondations
- [ ] Inspecter et conserver les modules existants.
- [ ] Vérifier le validateur d'URL.
- [ ] Stabiliser `BrowserNavigator`.
- [ ] Définir les limites d'exploration.
- [ ] Tester la fermeture du navigateur en cas d'erreur.

## Phase 2 — Exploration
- [ ] Découvrir les liens internes.
- [ ] Dédupliquer les URL.
- [ ] Parcourir les pages avec profondeur et nombre maximal.
- [ ] Collecter les titres, textes et éléments fonctionnels.
- [ ] Gérer les erreurs et les pages inaccessibles.

## Phase 3 — Documentation
- [ ] Générer un index général.
- [ ] Générer une fiche par page.
- [ ] Décrire les parcours utilisateur observés.
- [ ] Ajouter les captures d'écran utiles.
- [ ] Distinguer les faits observés des éléments non vérifiés.

## Phase 4 — Vidéo
- [ ] Enregistrer la navigation avec Playwright.
- [ ] Définir un scénario de démonstration.
- [ ] Vérifier que la vidéo est créée et lisible.
- [ ] Éviter les secrets et les données personnelles à l'écran.

## Phase 5 — Qualité
- [ ] Ajouter des tests unitaires et d'intégration.
- [ ] Tester les URL interdites et les redirections.
- [ ] Tester un site public simple.
- [ ] Vérifier la documentation et la vidéo produites.
- [ ] Documenter les limites connues.

## Critères de réussite

Pour une URL autorisée et accessible, WebDoc AI doit produire un dossier contenant un index Markdown, des fiches de pages, les captures utiles et une vidéo lisible, ou expliquer précisément pourquoi un livrable n'a pas pu être créé.
