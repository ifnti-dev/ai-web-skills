# Installation et utilisation

## Contenu
- `SKILL.md` : instructions principales.
- `modules/` : règles détaillées par phase.
- `templates/` : structures des deux documents finaux.
- `scripts/local_repo_bundler.py` : préparation locale d'un dépôt en texte.
- `tests/` : tests du bundler.
- `examples/` : aperçu de la forme attendue.

## Pré-requis
- Python 3.9 ou plus récent pour le bundler.
- Aucun paquet Python externe requis par le bundler.
- Un environnement capable de lire les fichiers fournis et de suivre les instructions du Skill.
- Un visualiseur Mermaid (par exemple l'éditeur Mermaid Live) pour rendre les diagrammes si l'environnement ne le fait pas automatiquement.

## Utilisation avec un dépôt local
Depuis un terminal, à la racine de l'archive extraite :

```bash
python3 scripts/local_repo_bundler.py "/chemin/vers/mon-projet" --output repo_bundle.txt
```

Pour limiter l'analyse à un sous-dossier d'un monorepo :

```bash
python3 scripts/local_repo_bundler.py "/chemin/vers/monorepo" --scope "apps/api" --output repo_bundle.txt
```

Pour régler la taille maximale d'un fichier :

```bash
python3 scripts/local_repo_bundler.py "/chemin/vers/mon-projet" --max-bytes 300000 --output repo_bundle.txt
```

## Utilisation avec un ZIP
1. Extraire le ZIP dans un dossier.
2. Vérifier que le dossier ne contient pas de secrets ou de données personnelles.
3. Exécuter le bundler sur le dossier extrait.
4. Relire `repo_bundle.txt` avant de le transmettre.
5. Fournir le bundle au modèle avec `SKILL.md` et demander les livrables.

## Utilisation avec un dépôt GitHub
- Dépôt public : fournir l'URL si l'environnement dispose réellement de l'accès web et peut consulter les fichiers.
- Dépôt privé : utiliser un export ZIP fourni par une personne autorisée ou un bundle local.
- Ne jamais coller un token GitHub dans la conversation ou dans un fichier de configuration partagé.

## Prompt de démarrage suggéré
> Applique `SKILL.md` au dépôt fourni. Commence par identifier le périmètre et les stacks. Analyse les preuves avant de rédiger. Produis `USER_GUIDE.md`, `DATABASE_AND_FLOWS.md`, `diagrams/schema_erd.mmd`, `diagrams/data_flows.mmd` et `evidence/FACTS_AND_GAPS.md`. N'invente rien. Marque chaque affirmation importante `[CONFIRMÉ]`, `[DÉDUIT]` ou `[INCONNU / À VÉRIFIER]`. Cite les chemins et numéros de ligne uniquement lorsqu'ils sont disponibles. Signale toute limite.

## Contrôle humain obligatoire
Avant diffusion :
- relire le bundle pour vérifier qu'aucun secret n'est présent ;
- confirmer les rôles et parcours avec une personne connaissant l'application ;
- vérifier les relations ambiguës ;
- rendre les diagrammes avec un outil compatible ;
- tester les procédures utilisateur dans l'application réelle.

## Portée et limites
Ce paquet fournit une méthode d'analyse et un bundler local. Il ne constitue pas une preuve que l'application analysée est fonctionnelle. Le bundler applique des exclusions et masquages heuristiques ; il ne remplace pas une revue de sécurité.
