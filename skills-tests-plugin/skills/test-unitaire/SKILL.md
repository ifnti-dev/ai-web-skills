---
name: test-unitaire
description: Écrire, revoir ou corriger des tests unitaires avec une approche TDD (rouge-vert-refactor), les quatre piliers d'un bon test, et une gestion saine des doubles de test (stubs, spies, mocks). À utiliser dès que l'utilisateur demande des tests unitaires, du TDD, une couverture de tests, ou la correction de tests fragiles, lents ou illisibles, quel que soit le langage (JavaScript/TypeScript avec Jest ou Vitest, PHP avec PHPUnit, Python avec pytest, Java avec JUnit).
---

# Skill : tests unitaires

Ce skill guide la rédaction de tests unitaires à partir de trois sources : *Test-Driven Development by Example* (Kent Beck), *Unit Testing: Principles, Practices, and Patterns* (Vladimir Khorikov) et *JavaScript & Node.js Testing Best Practices* (Yoni Goldberg). Les principes sont indépendants du langage. Les exemples sont en JavaScript/TypeScript et en PHP.

Le détail des passages utilisés et des sources se trouve dans `docs/SOURCES.md`. Les exemples complets sont dans `references/exemples.md`, et les erreurs à éviter dans `references/anti-patterns.md`.

---

## 1. Quand appliquer ce skill

- Écrire des tests avant le code (TDD) ou en même temps.
- Ajouter une fonctionnalité ou corriger un bug : écrire d'abord un test qui échoue.
- Revoir une suite existante qui est fragile, lente, illisible ou trop couplée au code.
- Renforcer la couverture de la logique métier.

Ne pas utiliser ce skill pour les tests de navigateur ou end-to-end (voir le skill `test-frontend`), les tests de performance, ou les tests de sécurité. Beck précise que le TDD seul ne suffit pas pour la sécurité ou la concurrence (préface, p. xii).

---

## 2. Workflow TDD : rouge, vert, refactor

Règles de base (Beck, préface ; Irvine, ch. 1) :

1. **Rouge** : écrire un petit test qui échoue. Il peut même ne pas compiler au début.
2. **Vert** : le faire passer le plus vite possible, même avec une solution grossière.
3. **Refactor** : éliminer la duplication créée pour faire passer le test.

Consignes d'exécution :

- Tenir une **liste de tests à écrire** (« to-do list ») : noter les cas au fur et à mesure, n'en traiter qu'un à la fois.
- **Ne jamais refactorer quand le test est rouge.** Si un test bloque, le marquer `it.skip` ou `test.todo`, finir le travail, puis le réactiver (Irvine, p. 25-26).
- Choisir la stratégie d'implémentation selon le niveau de certitude :
  - **Obvious Implementation** : si la solution est évidente, l'écrire directement.
  - **Fake It** : renvoyer d'abord une constante, puis généraliser.
  - **Triangulation** : ajouter un second exemple pour forcer la généralisation (Beck, ch. 3).
- Avancer par **petits pas**. Plus le problème est difficile, moins chaque test doit couvrir de choses (Beck, préface).

---

## 3. Les quatre piliers d'un bon test (Khorikov, ch. 4)

Chaque test se juge sur quatre attributs :

1. **Protection contre les régressions** : le test exécute-t-il assez de code métier, complexe et important, et vérifie-t-il réellement le résultat ?
2. **Résistance au refactoring** : le test reste-t-il vert si on refactore sans changer le comportement observable ?
3. **Retour rapide** : le test s'exécute-t-il vite ?
4. **Maintenabilité** : le test est-il facile à lire et à faire évoluer ?

Les deux premiers piliers sont indispensables. Les deux autres assurent la tenue dans le temps. Un test qui casse à chaque refactoring (faux positif) est nuisible : l'équipe finit par ignorer les échecs, et de vrais bugs passent.

**Prioriser** : concentrer les efforts sur la logique métier complexe (règles, calculs, décisions). Ne pas tester le code trivial : getters, affectations simples, colle entre composants. Un test trivial ne protège presque rien (Khorikov, §4.4.3).

---

## 4. Tester le comportement observable, pas l'implémentation

- Un test vérifie ce que l'appelant observe : valeur retournée, état public, effets vers l'extérieur.
- Ne pas tester les méthodes privées, les noms de champs internes, ni l'ordre des appels internes.
- Pour une interaction, vérifier **l'effet réel** (un email a été envoyé, une commande est enregistrée) plutôt qu'un appel interne à un objet (Goldberg, 1.4-1.5).
- Distinguer deux types de dépendances (Khorikov, ch. 8, §8.2.1) :
  - **Dépendance gérée** : accessible uniquement via l'application, par exemple la base de données de l'application. On laisse la vraie instance (en intégration).
  - **Dépendance non gérée** : ses effets sont visibles de l'extérieur, par exemple SMTP, une API tierce, un bus de messages. On la remplace par un mock ou un spy.

---

## 5. Doubles de test

Les types de doubles sont : stub, spy, mock, dummy, fake (Irvine, ch. 6). En pratique, on utilise surtout les stubs et les spies.

- **Stub** : fournir une valeur à la logique testée.
- **Spy** : vérifier qu'un effet de bord visible a bien eu lieu.
- **Mock** : réservé aux interactions avec des dépendances non gérées. Éviter les mocks qui vérifient des appels internes, car ils couplent le test à l'implémentation.
- **Fake** : objet avec de la logique (conditions, boucles). À éviter dans les tests, car le test devient difficile à vérifier lui-même (Irvine, p. 149).
- Placer les doubles aux **bords du système** : HTTP, système de fichiers, horloge, files de messages, stockage (Irvine, p. 148).

| Situation | Action |
|---|---|
| La logique testée a besoin d'une donnée | Stub qui renvoie la valeur |
| Effet de bord visible (email, paiement, message publié) | Spy ou mock sur la dépendance non gérée |
| Base de données propre à l'application | Vraie instance (tests d'intégration) |
| Collaborateur interne au projet, sans effet externe | Vrai objet, pas de double |
| Horloge ou aléatoire | Injecter la dépendance ou utiliser des faux timers |

---

## 6. Deux écoles : classique et londonienne

- **Classique** (Detroit) : isoler les tests les uns des autres, pas les classes entre elles. On ne remplace que les dépendances partagées (base de données, état global). Khorikov la recommande (§2.2-2.3).
- **Londonienne** (mockiste) : isoler chaque classe de ses collaborateurs par des doubles.

Ce skill privilégie l'école classique par défaut. Si le projet suit déjà l'école londonienne, rester cohérent avec les conventions existantes.

---

## 7. Structure et lisibilité

- **Arrange / Act / Assert** séparés, avec une seule action (Act) par test (Goldberg, 1.2).
- **Nom en trois parties** : quelle unité, dans quel scénario, quel résultat attendu (Goldberg, 1.1). Exemple : « Order.valider — quand le montant est nul — la commande est refusée ».
- **Organisation** : `describe(unité)` > `describe(scénario)` > `it(attendu)` (Goldberg, 1.12).
- **Assertions déclaratives** : écrire l'attendu comme une phrase. Éviter les boucles et les conditionnelles dans les tests (Goldberg, 1.3).
- **Exceptions** : ne pas utiliser `try/catch`. Utiliser `expect(...).toThrow(...)` et vérifier le type ou le code d'erreur (Goldberg, 1.10).
- **Données réalistes et explicites** : éviter « Foo » et les valeurs absurdes. Dans le test, ne montrer que les champs qui comptent, à l'aide d'une fabrique avec surcharges, par exemple `fabriqueVirement({ solde: 100, montant: 200 })`. Éviter le « mystery guest », où la cause du résultat est cachée (Goldberg, 1.6 et 1.9).
- **Snapshots** : seulement petits et inline, de 3 à 7 lignes (Goldberg, 1.8).
- **Tests basés sur les propriétés** (fast-check, jsverify) : pour les fonctions pures au domaine large, ils testent de nombreuses combinaisons d'entrées (Goldberg, 1.7).
- **Tags** : taguer les tests (`#rapide`, `#sanity`) pour les exécuter par sous-ensembles (Goldberg, 1.11).

---

## 8. Asynchrone et temps

- Ne jamais attendre avec `sleep` ou `setTimeout`. Utiliser les promesses et les mécanismes d'attente du framework (Goldberg, 3.4).
- Pour le temps qui passe, utiliser des faux timers (`vi.useFakeTimers()` ou équivalent).
- Injecter la date ou l'horloge dans le code plutôt que de lire l'heure système.

---

## 9. Processus à suivre (pour l'agent)

1. Reformuler le comportement attendu en une phrase. Identifier l'unité testée et ses entrées et sorties publiques.
2. Lister les cas dans une liste de tests : nominal, bords, erreurs.
3. Écrire **un seul** test et le lancer. Vérifier qu'il échoue **pour la bonne raison**, en lisant le message d'erreur.
4. Écrire le minimum de code pour le faire passer (Fake It ou Obvious Implementation).
5. Ajouter le test suivant. Quand une généralisation devient nécessaire, la faire par triangulation.
6. Refactorer seulement quand la suite est verte. Relancer toute la suite.
7. Passer la checklist (section 10).

---

## 10. Checklist de revue

- [ ] Le test a-t-il échoué pour la bonne raison avant l'implémentation ?
- [ ] Le nom indique-t-il l'unité, le scénario et le résultat attendu ?
- [ ] AAA est-il visible, avec une seule action ?
- [ ] Les assertions portent-elles sur le résultat observable et non sur l'implémentation ?
- [ ] Les doubles sont-ils limités aux dépendances non gérées ?
- [ ] Aucun `sleep` et aucun `try/catch` pour tester une exception ?
- [ ] Les données sont-elles réalistes et lisibles, sans « foo » ?
- [ ] Le test survivrait-il à un refactoring qui ne change pas le comportement ?
- [ ] Le test est-il rapide, sans I/O réel ?
- [ ] Couvre-t-il de la logique métier importante plutôt que du code trivial ?

---

## 11. Format de réponse attendu

Quand l'utilisateur demande des tests, fournir :
1. Le code du ou des tests, complet et exécutable.
2. Un court paragraphe expliquant ce qui est testé et pourquoi.
3. La commande pour lancer les tests.
4. Les limites éventuelles, par exemple une dépendance qui mériterait un test d'intégration.

Ne pas faire de long discours théorique si l'utilisateur veut du code.
