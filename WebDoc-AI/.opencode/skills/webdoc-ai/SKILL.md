---
name: webdoc-ai
description: Explore un site web autorisé à partir d'une URL, analyse ses pages et ses fonctionnalités, puis génère une documentation utilisateur Markdown et une vidéo de démonstration.
---

# Skill WebDoc AI

## Mission

Lorsque l'utilisateur demande d'explorer, analyser, documenter ou réaliser une vidéo d'utilisation d'un site web, exécute le processus WebDoc AI.

L'utilisateur doit pouvoir fournir simplement une URL. Tu prends en charge l'analyse du projet, l'exploration du site, la documentation et l'enregistrement vidéo.

## Règles obligatoires

1. Commence par lire les références nécessaires :
   - `references/exploration.md`
   - `references/documentation.md`
   - `references/video.md`
   - `references/security.md`
2. Inspecte le dépôt et les fichiers existants avant de modifier quoi que ce soit.
3. Réutilise les classes et modules existants. Ne recrée pas `WebExplorer`, `BrowserNavigator` ou le validateur d'URL s'ils existent déjà.
4. Si l'implémentation manque, développe-la conformément à `docs/architecture.md` et `docs/fonctionnement.md`.
5. Utilise Playwright ou l'outil de navigateur déjà présent dans le projet. Vérifie les dépendances avant toute installation.
6. Ne prétends jamais avoir exploré une page, testé une fonctionnalité ou créé une vidéo si cela n'a pas été réellement effectué et vérifié.
7. Respecte strictement `references/security.md`.
8. N'effectue aucune action irréversible ou transactionnelle sans autorisation explicite.

## Informations d'entrée

Récupère l'URL dans la demande de l'utilisateur. Si aucune URL n'est fournie, pose une seule question pour l'obtenir.

Si une précision est nécessaire pour accéder à une partie protégée ou pour choisir un scénario, demande-la. Ne demande pas de détails déjà présents dans la demande.

## Processus d'exécution

### Étape 1 — Inspection du projet

- Vérifie le répertoire courant.
- Lis `README.md`, les documents d'architecture et les modules existants.
- Identifie l'état réel du projet, les dépendances et les tests.
- Préserve le travail déjà réalisé.
- Présente brièvement les éventuels blocages avant de poursuivre.

### Étape 2 — Préparation

- Valide l'URL et sa destination.
- Définis un périmètre d'exploration borné.
- Prépare un dossier de sortie propre à ce site.
- Prépare un scénario de navigation non destructif.
- Vérifie que l'enregistrement vidéo est pris en charge par l'implémentation.

### Étape 3 — Exploration

Suis `references/exploration.md`.

- Ouvre le site.
- Observe la page d'accueil.
- Repère les menus et liens internes.
- Parcours les pages pertinentes sans sortir du périmètre autorisé.
- Collecte les informations visibles et les captures utiles.
- Note les erreurs, redirections, pages bloquées et fonctionnalités non vérifiées.

### Étape 4 — Documentation

Suis `references/documentation.md`.

Génère un index général et une fiche par page importante. Décris les actions sous forme de procédures numérotées, basées uniquement sur les observations réelles.

### Étape 5 — Vidéo

Suis `references/video.md`.

Enregistre un parcours de démonstration représentatif. Vérifie l'existence, la taille et la lisibilité du fichier vidéo. Si l'enregistrement échoue, explique l'erreur et ne fabrique pas de résultat.

### Étape 6 — Vérification finale

- Vérifie les chemins et fichiers produits.
- Vérifie que les liens internes de la documentation sont cohérents.
- Vérifie que la vidéo est présente et lisible.
- Vérifie qu'aucun secret ou donnée privée n'a été inclus.
- Indique les pages visitées, les livrables et les limites.

## Structure de sortie attendue

Créer un répertoire propre à chaque exploration :

```text
output/
└── nom-du-site/
    └── date/
        ├── documentation/
        │   └── guide-utilisation.pdf
        ├── video/
        │   └── demonstration.mp4
        ├── screenshots/
        └── rapport.md
```

Adapte les noms si nécessaire, mais conserve la séparation entre documentation, vidéo et captures.

## Rapport final

À la fin, donne :
- l'URL explorée ;
- le nombre de pages réellement visitées ;
- les principales fonctionnalités observées ;
- le chemin de la documentation ;
- le chemin de la vidéo ;
- les tests ou vérifications effectués ;
- les pages inaccessibles et les limites rencontrées.

Ne réponds pas uniquement avec un plan : réalise le travail demandé dans la mesure des outils et autorisations disponibles.


