# Module 03 — Analyse de la base de données et des flux

## Identifier la technologie
Chercher les dépendances, fichiers de configuration, connexions, migrations et annotations ORM. Distinguer :
- SGBD configuré ;
- SGBD réellement utilisé en exécution (seulement si preuve) ;
- ORM ou bibliothèque d'accès ;
- version prouvée ou inconnue.

Ne jamais afficher une chaîne de connexion complète ni ses identifiants.

## Inventaire des entités
Pour chaque table/collection :
- nom physique et nom logique ;
- source de preuve ;
- colonnes/champs ;
- types déclarés ;
- nullabilité ;
- valeurs par défaut ;
- PK, FK, contraintes uniques, index ;
- relations et cardinalités ;
- règles métier connues.

Une migration peut avoir été modifiée ou non appliquée : présenter le schéma comme « défini dans le code » tant que l'état réel de la base n'est pas vérifié.

## Relations
- FK explicite : relation confirmée par la définition.
- Relation ORM sans FK physique : préciser la nature exacte.
- Relation déduite par conventions/noms : marquer `[DÉDUIT]`.
- Cardinalité inconnue : marquer `[INCONNU / À VÉRIFIER]`.

## Flux de données
Suivre le chemin : acteur → interface/API → route → contrôleur/handler → service → ORM/repository → base ou service externe.
Documenter les opérations CRUD seulement si les appels correspondants sont repérés.
Distinguer flux nominal, validations, erreurs et effets secondaires.

## Diagrammes
ERD Mermaid : utiliser `erDiagram`, noms d'entités explicites, attributs utiles et relations prouvées.
Flux : utiliser `flowchart` ou `sequenceDiagram`. Ne pas mélanger le diagramme relationnel et le diagramme de flux.
Ne pas inclure de données réelles ou de valeurs sensibles dans les diagrammes.
