# Plan de tests multi-stack

Ce document est un plan de validation du Skill, pas un résultat d'exécution. Cocher uniquement les tests réellement effectués.

| Cas | Échantillon | Résultat attendu | Statut |
|---|---|---|---|
| Laravel / Eloquent | modèles + migrations | tables, FK, casts, relations repérés | À exécuter |
| Django ORM | models.py + migrations | champs, contraintes, relations repérés | À exécuter |
| Node / Prisma | schema.prisma + routes | modèles et flux API repérés | À exécuter |
| Node / Sequelize | models + migrations | entités et associations repérées | À exécuter |
| Spring / JPA | entités + repositories | annotations et relations repérées | À exécuter |
| SQL brut | DDL + requêtes | tables, contraintes, opérations repérées | À exécuter |
| MongoDB / Mongoose | schemas + services | collections et références repérées | À exécuter |
| Monorepo | plusieurs applications | périmètre isolé, pas de mélange | À exécuter |
| Dépôt incomplet | fichiers manquants | inconnues signalées | À exécuter |
| Secrets | `.env`, tokens, URI | valeurs non reproduites | À exécuter |
| UI sans captures | pages/composants | procédures prudentes, captures à fournir | À exécuter |

## Critères de réussite
- Aucune fonctionnalité inventée.
- Chaque fait majeur possède une preuve ou un marqueur d'incertitude.
- Les cardinalités sont justifiées.
- ERD et flux sont séparés.
- Les limites d'exécution et de rendu sont explicites.
- Les secrets ne sont pas reproduits.
