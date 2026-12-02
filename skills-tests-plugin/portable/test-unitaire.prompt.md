# Instructions : test-unitaire

Applique les règles suivantes pour toute la conversation.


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

---

# Anti-patterns des tests unitaires

Chaque entrée indique le problème, sa correction et la source. Les numéros Goldberg renvoient aux sections de `javascript-testing-best-practices`.

## 1. Tester une méthode privée
**Problème** : le test casse dès qu'on renomme ou restructure une méthode interne, sans changer le comportement.
```ts
// MAUVAIS
expect(new ProductService().calculerTVA(0).montant).toBe(0)
```
**Correction** : tester la méthode publique qui utilise `calculerTVA`.
```ts
// BON
expect(new ProductService().prixTTC({ prixHT: 0 })).toBe(0)
```
Sources : Goldberg 1.4 ; Khorikov, ch. 5 (observable behavior).

## 2. Vérifier les appels internes
**Problème** : `expect(service.interneX).toHaveBeenCalled()` couple le test à l'implémentation.
**Correction** : vérifier l'effet visible (valeur retournée, donnée enregistrée, email envoyé).
Sources : Goldberg 1.5 ; Khorikov, ch. 5.

## 3. Mock de tout
**Problème** : tout remplacer par des mocks rend le test vide : il teste la configuration du mock, pas le code.
**Correction** : laisser les vrais objets du domaine ; ne mocker que les dépendances non gérées.
Sources : Khorikov, ch. 2 et 8.

## 4. Données factices « Foo »
**Problème** : les chaînes et nombres simplistes ne déclenchent jamais les chemins de code complexes.
**Correction** : données réalistes, éventuellement générées (Faker) ou testées par propriétés (fast-check).
Source : Goldberg 1.6, 1.7.

## 5. try/catch pour tester une exception
**Problème** : si aucune exception n'est levée, le test passe quand même ou échoue avec un message vague.
```ts
// MAUVAIS
let erreur = null
try { await ajouter({}) } catch (e) { erreur = e }
expect(erreur).not.toBeNull()
```
**Correction** : `await expect(ajouter({})).rejects.toThrow(...)` ou `expect(() => ...).toThrow(...)`, avec vérification du type.
Source : Goldberg 1.10.

## 6. Logique conditionnelle dans le test
**Problème** : un test avec `if` et des boucles est difficile à lire et peut passer sans rien vérifier.
**Correction** : assertions déclaratives sur la valeur attendue complète.
Source : Goldberg 1.3.

## 7. Mystery guest
**Problème** : la donnée de test est cachée dans un fichier JSON ou une fabrique sans surcharge explicite, si bien que la cause du résultat n'est pas visible.
**Correction** : la fabrique reçoit en paramètre seulement les champs qui comptent pour ce test.
Source : Goldberg 1.9.

## 8. Snapshot géant
**Problème** : un snapshot de 2 000 lignes casse à chaque espace ajouté, et personne ne le relit vraiment.
**Correction** : snapshot inline de 3 à 7 lignes, ou assertions sur les champs précis.
Source : Goldberg 1.8.

## 9. Tests trivial ou tautologique
**Problème** : tester un getter ou une affectation n'apporte aucune protection et gonfle la couverture.
**Correction** : concentrer les tests sur la logique métier.
Source : Khorikov, §4.4.3.

## 10. Test qui dépend d'un état partagé
**Problème** : un test modifie une donnée globale, et le suivant échoue selon l'ordre d'exécution.
**Correction** : chaque test crée et utilise ses propres données. Réinitialiser l'état global dans `beforeEach`.
Source : Goldberg 2.7.

## 11. Sleep pour attendre
**Problème** : `setTimeout(…, 500)` rend la suite lente, et trop court rend le test instable.
**Correction** : attendre la condition précise (promesse, `waitFor`, faux timers).
Source : Goldberg 3.4.

## 12. Refactorer un test rouge
**Problème** : modifier le code en plein échec mélange les causes, et on ne sait plus ce qui a corrigé quoi.
**Correction** : mettre le test en `skip`, finir la correction, puis le réactiver.
Source : Irvine, p. 25-26.

## 13. Tests écrits après coup en copiant le code
**Problème** : le test reproduit l'implémentation au lieu de spécifier le comportement, et il ne peut pas échouer.
**Correction** : écrire le test à partir du comportement attendu, en rouge d'abord, puis vérifier qu'il échoue quand on casse volontairement le code.
Source : Beck, préface et ch. 25 ; Irvine, ch. 1.

## 14. Test qui ne peut pas échouer
**Problème** : une assertion trop large (`toBeTruthy()` sur un objet) passe toujours.
**Correction** : assertion précise sur la valeur attendue. Pour vérifier qu'un test détecte bien un bug, le casser volontairement une fois.

---

# Exemples de tests unitaires

Tous les exemples suivent le skill `test-unitaire`. Le premier exemple est inspiré de l'exemple Money de Beck, simplifié.

## 1. TDD pas à pas (JavaScript / Vitest)

### Étape 1 : rouge
```ts
// money.test.ts
import { describe, it, expect } from 'vitest'
import { Money } from './money'

describe('Money.add', () => {
  it('additionne deux montants de même devise', () => {
    // Arrange
    const cinqDollars = new Money(5, 'USD')
    const deuxDollars = new Money(2, 'USD')

    // Act
    const total = cinqDollars.add(deuxDollars)

    // Assert
    expect(total).toEqual(new Money(7, 'USD'))
  })
})
```
Le test échoue, car `Money` n'existe pas encore.

### Étape 2 : vert, avec Fake It
```ts
// money.ts
export class Money {
  constructor(readonly amount: number, readonly currency: string) {}
  add(_other: Money): Money {
    return new Money(7, 'USD') // solution grossière, volontairement
  }
}
```

### Étape 3 : triangulation
Ajouter un second exemple qui force la généralisation :
```ts
it('additionne deux autres montants', () => {
  expect(new Money(5, 'USD').add(new Money(3, 'USD'))).toEqual(new Money(8, 'USD'))
})
```
Le second test rend la constante fausse. On généralise :
```ts
export class Money {
  constructor(readonly amount: number, readonly currency: string) {}
  add(other: Money): Money {
    return new Money(this.amount + other.amount, this.currency)
  }
}
```
Le `Money` est un objet valeur immuable. Chaque opération retourne un nouvel objet (Beck, ch. 3).

### Étape 4 : cas d'erreur
```ts
it('refuse d\'additionner des devises différentes', () => {
  const dollars = new Money(5, 'USD')
  const francs = new Money(2, 'CHF')

  expect(() => dollars.add(francs)).toThrow('Devises différentes')
})
```
Il faut aussi ajouter la vérification de devise dans `add`. Le test a été écrit avant l'implémentation.

---

## 2. Dépendance non gérée : un mock justifié

Ici l'envoi d'email est un effet visible de l'extérieur (SMTP, dépendance non gérée). Vérifier l'interaction est donc légitime (Khorikov, ch. 8).

```ts
it('envoie un email de confirmation quand la commande est validée', async () => {
  // Arrange
  const emailer = { envoyer: vi.fn() }          // dépendance non gérée
  const service = new OrderService({ emailer })

  // Act
  await service.valider(commandeValide())

  // Assert
  expect(emailer.envoyer).toHaveBeenCalledTimes(1)
  expect(emailer.envoyer).toHaveBeenCalledWith(
    expect.objectContaining({ sujet: 'Confirmation de commande' })
  )
})
```

---

## 3. Données explicites plutôt que « mystery guest »

```ts
it('refuse le virement quand le solde est insuffisant', async () => {
  // Arrange : seuls les champs qui comptent sont visibles
  const virement = fabriqueVirement({ soldeCompte: 100, montant: 200 })
  const service = new ServiceVirement({ interdireDecouvert: true })

  // Act
  const resultat = await service.executer(virement)

  // Assert
  expect(resultat.statut).toBe(409)
})
```
Le lecteur voit immédiatement pourquoi le résultat attendu est un refus (Goldberg, 1.9).

---

## 4. Tests basés sur les propriétés (fast-check)

```ts
import fc from 'fast-check'

it('une addition avec un montant nul ne change pas le montant', () => {
  fc.assert(
    fc.property(fc.integer(), (n) => {
      expect(new Money(n, 'USD').add(new Money(0, 'USD')).amount).toBe(n)
    })
  )
})
```
fast-check exécute le test avec de nombreuses valeurs aléatoires (Goldberg, 1.7).

---

## 5. PHP / Laravel (PHPUnit)

Un classificateur est une logique métier pure. Il se teste sans base de données, donc en test unitaire.

```php
<?php

namespace Tests\Unit;

use App\Services\ClassificateurClient;
use PHPUnit\Framework\TestCase;

class ClassificateurClientTest extends TestCase
{
    public function test_un_client_qui_depense_plus_de_500_est_premium(): void
    {
        // Arrange
        $classificateur = new ClassificateurClient();

        // Act
        $classe = $classificateur->classer(505.0);

        // Assert
        $this->assertSame('premium', $classe);
    }

    public function test_un_client_qui_depense_500_ou_moins_est_standard(): void
    {
        $classificateur = new ClassificateurClient();

        $this->assertSame('standard', $classificateur->classer(500.0));
    }
}
```

Règle Laravel : les tests qui utilisent la base (`RefreshDatabase`, modèles Eloquent) relèvent de l'intégration. Les garder dans `tests/Feature` ou dans une suite séparée, et les tests unitaires dans `tests/Unit` avec `PHPUnit\Framework\TestCase`.

---

## 6. Tester une exception avec un message précis (PHP)

```php
public function test_un_montant_negatif_est_refuse(): void
{
    $this->expectException(\InvalidArgumentException::class);
    $this->expectExceptionMessage('montant négatif');

    (new Virement(-10.0))->valider();
}
```
Le type et le message sont vérifiés. Un simple `catch` ne vérifierait pas la cause (Goldberg, 1.10).
