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
