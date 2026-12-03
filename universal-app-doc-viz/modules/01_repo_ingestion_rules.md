# Module 01 — Ingestion et périmètre du dépôt

## Objectif
Obtenir une vue fiable du projet sans analyser des dossiers hors périmètre ni exposer de données sensibles.

## Inventaire initial
1. Identifier le type d'entrée : dépôt local, ZIP, bundle texte ou dépôt distant.
2. Repérer la racine réelle du projet.
3. Identifier les monorepos et applications imbriquées.
4. Lister les manifestes et fichiers de configuration : `package.json`, `pyproject.toml`, `composer.json`, `pom.xml`, `build.gradle`, `Cargo.toml`, `go.mod`, fichiers Docker, etc.
5. Identifier les points d'entrée et la documentation existante.
6. Relever les versions seulement si elles sont écrites dans les fichiers disponibles.

## Fichiers utiles à examiner
- README et documentation existante.
- Manifestes de dépendances.
- Routes / URLs / endpoints.
- Modèles, entités, schémas, migrations.
- Contrôleurs, services, repositories.
- Composants, pages, formulaires et menus UI.
- Tests unitaires, d'intégration et end-to-end.
- Configurations d'authentification et d'autorisation, sans valeurs secrètes.

## Exclusions et prudence
Ne pas incorporer par défaut :
- `.env` et variantes contenant des valeurs réelles ;
- clés privées, certificats privés, fichiers de credentials ;
- répertoires de dépendances et de compilation (`node_modules`, `.venv`, `vendor`, `dist`, `build`, caches) ;
- bases de données locales contenant des données réelles ;
- sauvegardes, journaux, fichiers temporaires ;
- fichiers médias volumineux sans intérêt documentaire.

Les fichiers `.env.example`, `.env.sample` et `.env.template` peuvent être utiles, mais doivent être contrôlés avant partage.

## Règles de périmètre
- Le scope fourni par l'utilisateur doit être résolu à l'intérieur de la racine.
- Refuser tout chemin qui tente de sortir de la racine.
- Dans un monorepo, ne pas mélanger les modèles de plusieurs applications sans expliquer les frontières.
- Si le périmètre est inconnu, demander une clarification plutôt que d'analyser arbitrairement tout le dépôt.

## Sortie de cette phase
Une fiche contenant : racine, scope, applications repérées, langages/frameworks probables, fichiers clés, exclusions, fichiers manquants et limites d'accès.
