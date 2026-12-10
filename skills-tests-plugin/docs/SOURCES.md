# Sources, passages utilisés et ressources externes

Ce document précise d'où viennent les règles des skills `test-unitaire` et `test-frontend`. Pour chaque règle, on indique la source, la section et une paraphrase. Les citations sont volontairement très courtes ou absentes : les skills reformulent les idées, sans reproduire les livres.

Tout ce qui n'a pas été lu dans cette session est signalé comme tel.

---

## A. Livres fournis

| # | Livre | Auteur | Fichier fourni | Ce qui a été lu |
|---|---|---|---|---|
| 1 | *Test-Driven Development: By Example* (Addison-Wesley, 2003) | Kent Beck | `0321146530.pdf` | Texte intégral (préface, introduction, sommaire, index) et passages du chapitre 3 et de la préface |
| 2 | *Unit Testing: Principles, Practices, and Patterns* (Manning, 2019) | Vladimir Khorikov | `Unit_Testing_…Anna_s_Archive.pdf` | Table des matières, chapitre 2 (écoles), chapitre 4 (quatre piliers), chapitre 5 (comportement observable), chapitre 8 (dépendances gérées et non gérées), passages sur les mocks et les tests triviaux |
| 3 | *Mastering React Test-Driven Development*, 2e éd. (Packt, 2022) | Daniel Irvine | `14375.pdf` | Table des matières, préface (choix de ne pas utiliser de bibliothèque de test), chapitre 1 (cycle rouge-vert-refactor), chapitre 6 (doubles de test) |

Remarque : les livres 2 et 3 ont été consultés par sections ciblées, pas en intégralité. Les numéros de page sont ceux de l'impression quand ils sont confirmés. Sinon, la référence est donnée par chapitre et section.

### A.1 Kent Beck — *Test-Driven Development by Example*

| Règle dans le skill | Où dans le livre | Paraphrase |
|---|---|---|
| Cycle rouge, vert, refactor | Préface, p. x-xi | Écrire un test qui échoue, le faire passer vite, puis éliminer la duplication. |
| Deux règles : tests automatisés avant le code, suppression de la duplication | Préface, p. ix-x | TDD se résume à ces deux règles, qui produisent des comportements en chaîne. |
| Petits pas, un test couvre moins quand le problème est difficile | Préface, p. xi | Le cliquet : plus le problème est dur, moins chaque test doit couvrir. |
| TDD comme gestion de la peur | Préface, p. xi-xii | La peur rend hésitant ; les tests sont les « dents du cliquet ». |
| TDD insuffisant pour la sécurité et la concurrence | Préface, p. xii | Certains sujets ne se vérifient pas seulement par des tests. |
| Fake It, Obvious Implementation, Triangulation | Chapitre 2 et 3, p. 13 et 16-17 | Trois stratégies d'implémentation, selon le niveau de certitude. |
| Triangulation : généraliser à partir de deux exemples | Chapitre 3, p. 15-17 | Ne généraliser qu'au second exemple, quand la solution constante ne suffit plus. |
| Objets valeur immuables | Chapitre 3, p. 15 | Une valeur ne change pas ; toute opération retourne un nouvel objet. Utilisé dans l'exemple Money. |
| Liste de tests (to-do list) | Chapitres 1 et 2 (index : « To-do lists », p. 4) | Noter les cas à tester et n'en traiter qu'un à la fois. |
| Patterns de barre rouge et verte | Chapitres 26 et 28 | Organisation des tests : One Step Test, Starter Test, Fake It, One to Many. |
| Chapitre 25 : TDD patterns | Chapitre 25, p. 123 | Vue d'ensemble des patterns de TDD (liste de tests, isolation, données). |

### A.2 Vladimir Khorikov — *Unit Testing*

| Règle dans le skill | Où dans le livre | Paraphrase |
|---|---|---|
| Les quatre piliers d'un bon test | Chapitre 4, §4.1, p. 67-68 | Protection contre les régressions, résistance au refactoring, retour rapide, maintenabilité. |
| Protection contre les régressions : quantité, complexité et importance du code exécuté | Chapitre 4, §4.1.1, p. 68-69 | Un test est plus utile quand il exécute du code métier complexe et important. |
| Résistance au refactoring et faux positifs | Chapitre 4, §4.1.2, p. 69-70 | Un test qui casse sans régression réelle est un faux positif. |
| Causes des faux positifs : couplage aux détails d'implémentation | Chapitre 4, §4.1.3 | Tester le résultat final de l'application, pas les étapes internes. |
| Éviter de tester le code trivial | Chapitre 4, §4.1.1 et §4.4.3 | Les tests triviaux ne protègent presque rien et deviennent des tautologies. |
| Comportement observable et détails d'implémentation | Chapitre 5, p. 99 et suivantes | L'API publique n'est pas toujours le comportement observable. |
| Deux écoles : classique et londonienne | Chapitre 2, §2.1-2.3, p. 27-37 | Classique : isoler les tests entre eux. Londonienne : isoler les classes entre elles par des doubles. |
| Dépendances partagées vs dépendances immuables | Chapitre 2, §2.2.1 | La différence entre écoles vient de la définition de l'isolation. |
| Dépendances gérées et non gérées | Chapitre 8, §8.2.1 | Une base de données propre à l'application est gérée. Un SMTP ou un bus de messages est non géré. |
| Vrais objets pour les dépendances gérées, mocks pour les non gérées | Chapitre 8, §8.2.1 | Résumé de la règle de mocking utilisée dans le skill. |
| Les mocks ne doivent vérifier que les interactions avec les dépendances non gérées | Chapitres 5 et 8 | Mocker les appels internes couple le test à l'implémentation. |

### A.3 Daniel Irvine — *Mastering React Test-Driven Development*

| Règle dans le skill | Où dans le livre | Paraphrase |
|---|---|---|
| TDD comme processus de réflexion et de conception | Introduction, p. xvi-xvii (environ) | Le TDD aide à concevoir et à se sentir sûr en changeant le code. |
| Pas de bibliothèque de test dans le livre, pour apprendre les principes | Préface | Comprendre le processus avant d'adopter une bibliothèque. Les outils restent utiles au quotidien. |
| Cycle rouge, vert, refactor | Chapitre 1, p. 28 | Le cycle TDD est le même pour React ; le refactor est souvent oublié. |
| Refactorer seulement quand le test est vert | Chapitre 1, p. 25-26 | Ne jamais changer de cap en étant rouge. On désactive le test rouge (`skip`), on termine, puis on le réactive. |
| Doubles de test aux bords du système | Chapitre 6, p. 148 | Les doubles servent surtout pour HTTP, système de fichiers, sockets, stockage local. |
| Cinq types de doubles : spies, stubs, mocks, dummies, fakes | Chapitre 6, p. 148 | En pratique, on utilise surtout spies et stubs. |
| Éviter les fakes avec de la logique | Chapitre 6, « Learning to avoid fakes », p. 149 | Un fake contient des conditions ou des boucles, ce qui rend le test difficile à vérifier. |
| Spies et stubs pour fetch | Chapitre 6, p. 157-168 | Simuler la réponse de fetch et vérifier l'appel. |

---

## B. Ressources externes fournies

### B.1 Testing Library — Learning Material
- **URL** : https://testing-library.com/docs/learning/
- **Consultée** : oui, page complète.
- **Contenu** : liste de ressources (cours de Kent C. Dodds, vidéos, articles, en plusieurs langues). Pas de règle directe.
- **Usage dans les skills** : orientation vers les ressources d'apprentissage. Les règles de requêtes viennent de la documentation générale de Testing Library, qui n'a pas été lue en détail dans cette session. Cette règle est donc indiquée comme « à vérifier » dans `test-frontend/references/testing-library.md`.
- **Éléments cités dans la liste** (non lus) : le cours TestingJavaScript.com, les articles « Common mistakes with React Testing Library », et les vidéos sur le TDD avec React Testing Library.

### B.2 Goldberg — JavaScript & Node.js Testing Best Practices
- **URL** : https://github.com/goldbergyoni/javascript-testing-best-practices
- **Consultée** : oui, jusqu'à la section 3.7 (la page tronquée par l'outil de lecture).
- **Sections non lues** : 3.8 et suivantes, section 4 (mesure de la qualité des tests), section 5 (intégration continue). Ces sections ne sont pas utilisées dans les skills.

| Règle dans le skill | Section Goldberg |
|---|---|
| Le nom de test en trois parties : unité, scénario, attendu | 1.1 |
| AAA : Arrange, Act, Assert | 1.2 |
| Assertions déclaratives, pas de logique dans le test | 1.3 |
| Tester le public, pas les internes | 1.4 |
| Éviter les mocks des internes, préférer stubs et spies | 1.5 |
| Données réalistes, pas de « foo » | 1.6 |
| Tests basés sur les propriétés | 1.7 |
| Snapshots petits et inline | 1.8 |
| Copier seulement ce qui compte dans le test | 1.9 |
| Exceptions : ne pas utiliser try/catch | 1.10 |
| Tags pour les sous-ensembles | 1.11 |
| Hiérarchie describe à deux niveaux | 1.12 |
| Test pour un composant : séparer UI et données | 3.1 |
| Sélecteurs sur attributs stables | 3.2 |
| Rendu réel plutôt que shallow | 3.3 |
| Pas de sleep, attentes du framework | 3.4 |
| Stub des ressources lentes ou instables | 3.6 |
| Très peu de tests end-to-end | 3.7 |
| Portefeuille de tests et pyramide à nuancer | 2.1 |
| Données par test, pas de fixtures globales | 2.7 |
| Interception réseau au niveau HTTP | 2.9 |

Remarque : la section 2.2 (tests de composants côté backend) n'est pas reprise telle quelle, car elle concerne les microservices.

### B.3 Vitest — Configuring Playwright
- **URL** : https://vitest.dev/config/browser/playwright
- **Consultée** : oui, page complète (version de documentation 5.1.2).
- **Éléments utilisés** :
  - Configuration `playwright()` avec `provider` et `instances` (exemple de base).
  - `launchOptions`, `connectOptions`, `contextOptions`, `actionTimeout`, `persistentContext`.
  - Avertissement : pas de contexte par test ni par fichier, état partagé entre tests d'un même fichier.
  - `headless` remplace `launch.headless`. `ignoreHTTPSErrors` forcé à `true`.
  - Mode headless Chromium via `channel: 'chromium'`.
  - Exécution Docker avec `run-server`, version d'image alignée sur la version Playwright.
  - Import `page` et `userEvent` depuis `vitest/browser`.
- **Points non vérifiés** : le nom exact de l'adaptateur de rendu pour React, la syntaxe exacte de `expect.element`. Ces points sont signalés dans le skill comme à confirmer.

---

## C. Connaissances générales utilisées (non tirées d'une source fournie)

Ces points viennent de la pratique générale et n'ont pas été vérifiés dans les sources de cette session. Ils sont indiqués comme tels dans les skills.

- Syntaxe et API de Playwright pour les tests end-to-end (`page.goto`, `getByRole`, `expect(...).toBeVisible()`).
- Priorité des requêtes Testing Library (section 3 de `test-frontend/SKILL.md`).
- Utilisation de `vi.spyOn` pour simuler `fetch`.
- Exemples PHPUnit et Laravel (`PHPUnit\Framework\TestCase`, `expectException`, `expectExceptionMessage`).
- Structure et conventions des skills (section D).

---

## D. Conception des skills

Les skills suivent le format des skills d'agent : un dossier avec un fichier `SKILL.md` qui contient un en-tête YAML (`name`, `description`), puis des fichiers de référence chargés au besoin. Les choix de conception sont les suivants :

- **Description riche en déclencheurs.** Le champ `description` contient les mots-clés qui doivent déclencher le skill (tests unitaires, TDD, front-end, Playwright…). Un modèle choisit le skill à partir de ce champ.
- **Divulgation progressive.** `SKILL.md` contient les règles et le processus. Les exemples longs et les anti-patterns sont dans `references/`, pour ne pas surcharger le contexte.
- **Texte portable.** Aucune instruction ne dépend d'un outil propre à un fournisseur. Les skills décrivent des comportements (écrire le test, le lancer, vérifier l'échec) et non des appels d'outils précis.
- **Chaque règle est reliée à sa source.** Cela permet de vérifier une règle et de la corriger si une source évolue.
- **Versions prompt.** Le dossier `portable/` regroupe chaque skill en un seul fichier Markdown, pour les modèles et interfaces qui n'acceptent pas les skills.

---

## E. Limites connues

- Les livres 2 et 3 n'ont pas été lus en intégralité. Des règles présentes dans les livres peuvent manquer.
- Les versions de Vitest et de Playwright évoluent vite. Vérifier les options contre la documentation de la version installée.
- Les exemples React ne montrent pas de rendu via un adaptateur précis. Le nom et la configuration de l'adaptateur sont à confirmer dans le projet.
- Ces skills ne remplacent pas la relecture humaine des tests produits.

---

## F. Droits et citations

Les skills reformulent des idées et évitent de reproduire des passages entiers des livres. Les extraits de code sont originaux. Si un passage de livre doit être cité dans une publication, vérifier les droits de l'éditeur.
