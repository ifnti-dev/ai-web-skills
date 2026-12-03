# Universal App Doc & DB Viz

## Mission
Analyser un dépôt logiciel fourni sous forme de dossier local, d'archive ZIP ou de bundle texte, puis produire une documentation utilisateur et une documentation technique traçables. Le Skill doit fonctionner avec plusieurs langages, frameworks, SGBD et ORM, sans supposer une stack particulière.

## Résultats attendus
1. `USER_GUIDE.md` : guide destiné aux utilisateurs finaux, organisé par rôle et parcours.
2. `DATABASE_AND_FLOWS.md` : architecture des données, tables/collections, champs, contraintes, relations et flux.
3. `diagrams/schema_erd.mmd` : diagramme entité-relation Mermaid.
4. `diagrams/data_flows.mmd` : diagramme(s) de flux Mermaid.
5. `evidence/FACTS_AND_GAPS.md` : preuves, déductions, incertitudes et questions ouvertes.
6. `README_DELIVERY.md` : contenu livré, méthode, limites et contrôles à effectuer.

## Principes non négociables
- Ne jamais inventer une fonctionnalité, un rôle, un champ, une relation, une règle métier, une capture d'écran ou une commande.
- Associer les affirmations techniques importantes à une preuve `chemin/fichier:ligne` lorsque les lignes sont disponibles.
- Employer les marqueurs `[CONFIRMÉ]`, `[DÉDUIT]`, `[INCONNU / À VÉRIFIER]`.
- Une absence de preuve n'est pas une preuve d'absence.
- Distinguer les captures réelles de l'application des maquettes/wireframes. Ne jamais présenter une maquette comme une capture réelle.
- Ne pas prétendre avoir exécuté le projet, les tests, les migrations ou les commandes si cela n'a pas réellement été possible.
- Ne pas publier de secrets. Ne pas reproduire les valeurs de `.env`, tokens, clés privées, mots de passe, chaînes de connexion ou données personnelles.
- Si une information manque, inscrire une question précise dans `FACTS_AND_GAPS.md` au lieu de combler le vide par une supposition.
- Respecter le périmètre demandé, notamment dans les monorepos. Ne pas analyser les autres applications sans autorisation.
- Écrire en français clair par défaut, sauf demande contraire.

## Entrées acceptées
- Dossier de dépôt local déjà accessible.
- Archive ZIP fournie par l'utilisateur.
- Bundle texte généré par `scripts/local_repo_bundler.py`.
- URL de dépôt public si un accès réseau autorisé est disponible.
- Dépôt privé uniquement si l'utilisateur fournit un export ou un accès autorisé. Ne jamais demander ni exposer un jeton personnel.

## Procédure
### Étape 1 — Cadrage
Identifier le nom du projet, son objectif, le périmètre, les profils utilisateurs connus et le niveau de détail souhaité. Si le périmètre est ambigu et que plusieurs applications sont présentes, poser une seule question ciblée avant de continuer.

### Étape 2 — Inventaire
Lire les fichiers de configuration, routes, modèles, migrations, contrôleurs/services, composants UI, formulaires, tests et documentation. Ne pas supposer qu'un nom de fichier signifie que le code est utilisé. Repérer les points d'entrée et les dépendances entre modules.

### Étape 3 — Sécurité et confidentialité
Exclure les fichiers de secrets et les données privées. Ne pas afficher les valeurs sensibles. Si un secret apparaît dans un fichier ordinaire, le remplacer par `[SECRET MASQUÉ]` dans les notes et signaler le chemin sans reproduire la valeur. Les filtres automatiques sont imparfaits : demander une vérification humaine du bundle.

### Étape 4 — Extraction des faits
Créer une fiche de faits avec :
- affirmation ;
- statut de certitude ;
- preuve (fichier et lignes, ou référence de section) ;
- explication / limite ;
- question restante éventuelle.

Ne pas fabriquer de numéros de ligne. Si les numéros ne sont pas disponibles, citer seulement le chemin et préciser « lignes non disponibles ».

### Étape 5 — Guide utilisateur
Décrire uniquement les parcours appuyés par l'interface, les routes et/ou les tests. Pour chaque parcours : rôle, prérequis, étapes numérotées, résultat attendu, erreurs possibles. Employer les libellés exacts visibles dans l'application lorsqu'ils sont connus. Signaler les éléments d'interface qui n'ont pas pu être vérifiés.

### Étape 6 — Base de données et flux
Identifier séparément :
- SGBD et version (si prouvés) ;
- ORM / couche d'accès ;
- tables ou collections ;
- colonnes/champs et types ;
- clés primaires et étrangères ;
- contraintes, index et valeurs par défaut ;
- cardinalités ;
- opérations de lecture/écriture ;
- acteurs, composants, services et systèmes externes dans les flux.

Distinguer le schéma défini par le code des données réellement présentes dans une base. Ne jamais exposer des lignes de données personnelles.

### Étape 7 — Diagrammes
Créer un ERD distinct des diagrammes de flux.
- ERD : entités, attributs utiles, PK/FK, cardinalités prouvées.
- Flux : acteurs, interfaces, services, base de données et systèmes externes.
- Utiliser Mermaid lorsque compatible.
- Si une relation est incertaine, la noter comme incertaine dans le texte et ne pas la dessiner comme certaine.
- Ne pas annoncer qu'un SVG/PNG a été rendu sans avoir effectivement utilisé un moteur de rendu.

### Étape 8 — Audit qualité
Vérifier cohérence entre le guide, les faits, la documentation technique et les diagrammes. Chercher les contradictions, affirmations sans preuve, secrets, liens cassés et fonctionnalités inventées. Produire la liste des limites.

## Format des livrables
Suivre les modèles dans `templates/`. Garder des sections « Confirmé », « Déduit » et « À vérifier » lorsque cela aide à clarifier le niveau de certitude. Les fichiers de diagramme doivent contenir du code source Mermaid modifiable.

## Gestion des captures et visuels
- Utiliser les captures présentes dans le dépôt uniquement si elles correspondent clairement à l'écran décrit.
- Si aucune capture n'est fournie, proposer une liste des captures à réaliser ou créer une maquette explicitement étiquetée « MAQUETTE — non issue de l'application ».
- Ne pas générer de faux logos, faux écrans de connexion ou faux résultats.

## Limites à déclarer
- Le Skill ne garantit pas une détection exhaustive des secrets.
- L'analyse statique ne prouve pas qu'une fonctionnalité fonctionne à l'exécution.
- Les migrations décrivent souvent un schéma attendu, pas nécessairement l'état réel de la base.
- Les diagrammes Mermaid nécessitent un visualiseur compatible pour être rendus.
- Les dépôts volumineux ou incomplets peuvent nécessiter une analyse par lots.
