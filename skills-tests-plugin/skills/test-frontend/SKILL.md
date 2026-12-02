---
name: test-frontend
description: Écrire, revoir ou corriger des tests front-end, c'est-à-dire des composants React ou Vue, des interactions utilisateur, des formulaires, des appels réseau simulés, des tests dans un vrai navigateur (Vitest browser mode avec Playwright) et des tests end-to-end (Playwright). À utiliser quand l'utilisateur veut tester une interface ou un parcours utilisateur, ou corriger des tests UI fragiles qui cassent au moindre changement visuel.
---

# Skill : tests front-end

Ce skill s'appuie sur trois sources : la documentation et les ressources de Testing Library (Kent C. Dodds), *Mastering React Test-Driven Development* (Daniel Irvine, 2e éd.), et *JavaScript & Node.js Testing Best Practices* (Yoni Goldberg). Pour la configuration du navigateur, il s'appuie sur la documentation Vitest, page « Configuring Playwright ».

Le détail des passages utilisés et des sources est dans `docs/SOURCES.md`. Les références détaillées sont dans `references/testing-library.md` et `references/vitest-playwright.md`. Les erreurs à éviter sont dans `references/anti-patterns.md`.

---

## 1. Choisir le bon niveau de test

| Niveau | Outil | Quand l'utiliser | Volume conseillé |
|---|---|---|---|
| Unitaire pur | Vitest ou Jest | Logique sans DOM : calcul, reducer, formatage, validation | Beaucoup |
| Composant | Testing Library + Vitest (jsdom ou happy-dom) | Comportement d'un composant ou d'un écran, interactions, états | Nombreux |
| Navigateur réel | Vitest browser mode + Playwright | Rendu réel, focus, événements natifs, mise en page | Moyen |
| End-to-end | Playwright | Parcours complet, avec backend réel ou de staging | Peu, sur les parcours critiques |

Goldberg recommande de mélanger les types de tests selon le risque, plutôt que de suivre une pyramide rigide (section 2.1). Les tests de composant sont souvent le meilleur compromis entre vitesse et couverture réaliste. Les tests end-to-end sont lents et fragiles : en garder peu, sur les parcours qui comptent vraiment (Goldberg, 3.7).

---

## 2. Principes directeurs

**Tester comme l'utilisateur.** Interroger l'interface par rôle, libellé ou texte visible, pas par classe CSS ou structure du DOM (Goldberg, 3.2 ; documentation Testing Library).

**Attributs de test en dernier recours.** Utiliser `data-testid` seulement quand aucun élément accessible ne permet de viser l'élément. Le documenter pour que l'équipe sache qu'il est utilisé par les tests (Goldberg, 3.2).

**Rendre le composant complet.** Pour un composant de taille petite ou moyenne, le rendre entièrement, interagir avec lui et vérifier le résultat visible. Éviter `shallow` et l'accès aux instances ou méthodes internes (Goldberg, 3.3). Si un enfant est lent (animation) ou complexe, le remplacer par un faux, et non par un mock de son implémentation.

**Séparer l'UI et les données.** Pour tester une logique d'affichage, extraire les données du DOM et les comparer aux données attendues. Ne pas mélanger HTML et valeurs dans une même assertion (Goldberg, 3.1).

**Interactions réelles.** Préférer `userEvent` à `fireEvent` : `userEvent` reproduit la séquence d'événements qu'un vrai utilisateur déclenche.

**Asynchrone sans sleep.** Attendre l'apparition d'un élément avec `findBy*`, `waitFor` ou le mécanisme du framework. Ne jamais utiliser `sleep` (Goldberg, 3.4).

**Réseau aux frontières.** Simuler les appels HTTP au niveau du réseau ou de `fetch`, pour contrôler les scénarios : succès, liste vide, erreur 404, erreur 500, timeout. Ne jamais appeler une API de staging dans un test de composant : elle est instable et peut être limitée en débit (Goldberg, 3.6 ; Irvine, p. 148-149).

**Doubles de test.** Utiliser des spies et des stubs. Ne pas écrire de « fake » avec de la logique dans le test (Irvine, p. 149). Les doubles se placent aux bords : `fetch`, `localStorage`, horloge, router.

**Animations.** Les désactiver ou les rendre non bloquantes dans l'environnement de test, pour que les tests restent rapides (Goldberg, 3.1).

**Snapshots.** Petits et inline seulement (Goldberg, 1.8).

**TDD sur un composant (Irvine).** Un test rouge par comportement visible, du plus simple au plus complexe : rendu initial, puis interaction, puis états (chargement, erreur, vide, succès). Refactorer seulement quand le test est vert.

---

## 3. Ordre de préférence des requêtes

Documentation Testing Library : privilégier les requêtes qui reflètent l'accès d'un utilisateur ou d'une technologie d'assistance.

1. `getByRole` avec `name` (boutons, liens, titres, champs)
2. `getByLabelText` (champs de formulaire)
3. `getByPlaceholderText`
4. `getByText` (contenu visible)
5. `getByDisplayValue`
6. `getByTestId` (dernier recours)

Dans les tests asynchrones, utiliser `findBy*` (qui attend) plutôt que `getBy*` suivi d'un `waitFor` manuel.

---

## 4. Exemple de référence (React, Testing Library)

```tsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { FormulaireInscription } from './FormulaireInscription'

test('affiche une erreur quand l\'adresse e-mail est invalide', async () => {
  // Arrange
  const user = userEvent.setup()
  render(<FormulaireInscription />)

  // Act
  await user.type(screen.getByLabelText(/adresse e-mail/i), 'pas-un-email')
  await user.click(screen.getByRole('button', { name: /s'inscrire/i }))

  // Assert
  expect(await screen.findByRole('alert')).toHaveTextContent(/e-mail invalide/i)
})
```

Le test interroge l'écran comme un utilisateur le ferait. Il ne sait rien de la structure interne du composant, donc un refactoring du composant ne le casse pas.

---

## 5. Mocker un appel réseau (spy sur fetch)

```ts
import { vi, it, expect } from 'vitest'

it('affiche le message « aucun produit » quand la liste est vide', async () => {
  // Arrange : double aux bords, sans logique
  vi.spyOn(globalThis, 'fetch').mockResolvedValue({
    ok: true,
    json: async () => [],
  } as Response)

  // Act
  render(<ListeProduits />)

  // Assert
  expect(await screen.findByText(/aucun produit/i)).toBeInTheDocument()
})
```

Pour un projet qui a plusieurs tests réseau, une bibliothèque d'interception au niveau réseau peut être plus propre. Elle n'a pas été vérifiée dans les sources de ce skill : confirmer la version et la documentation avant de l'adopter.

---

## 6. Tests dans le navigateur (Vitest browser mode + Playwright)

Configuration minimale, telle que documentée par Vitest :

```ts
// vitest.config.ts
import { playwright } from '@vitest/browser-playwright'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    browser: {
      headless: true,
      provider: playwright(),
      instances: [{ browser: 'chromium' }],
    },
  },
})
```

Points à respecter (documentation Vitest, page Playwright) :

- **Pas de contexte isolé par test.** Vitest ne crée pas de nouveau contexte navigateur pour chaque test ni pour chaque fichier. Les tests d'un même fichier partagent donc l'état du navigateur, et les fichiers peuvent partager le stockage (cookies, `localStorage`). Nettoyer cet état dans `beforeEach` ou `afterEach`.
- **Options de lancement** : `launchOptions`, `connectOptions` et `contextOptions` sont transmis à Playwright. Pour exécuter les navigateurs dans Docker ou en CI, `connectOptions.wsEndpoint` pointe vers un serveur Playwright distant.
- **`persistentContext`** conserve l'état entre les exécutions. Il est ignoré en exécution parallèle.
- **`headless`** remplace l'option `launch.headless` de Playwright, qui est ignorée.
- **Timeouts** : `actionTimeout` règle le délai d'une action. Il peut aussi être défini par action.

Exemple d'interaction dans le navigateur (API `vitest/browser`) :

```ts
import { page, userEvent } from 'vitest/browser'

it('ouvre le menu au clic', async () => {
  // ... rendu du composant (voir references/vitest-playwright.md)
  await userEvent.click(page.getByRole('button', { name: 'Menu' }), { timeout: 1_000 })
  await expect.element(page.getByRole('navigation')).toBeVisible()
})
```

L'adaptateur de rendu dépend du framework (par exemple un paquet dédié à React). Vérifier son nom et sa version dans sa documentation, car il n'a pas été vérifié dans les sources de ce skill.

---

## 7. Tests end-to-end (Playwright)

Réserver ces tests aux parcours critiques : inscription, paiement, connexion. Les écrire avec les mêmes principes d'accessibilité.

```ts
import { test, expect } from '@playwright/test'

test('un visiteur peut consulter le détail d\'un produit', async ({ page }) => {
  await page.goto('/produits')
  await page.getByRole('link', { name: 'Clavier mécanique' }).click()
  await expect(page.getByRole('heading', { name: 'Clavier mécanique' })).toBeVisible()
})
```

Les tests end-to-end sont plus lents et plus fragiles. Ne pas en multiplier les cas de figure : ce qui peut être testé au niveau composant doit l'être au niveau composant (Goldberg, 3.7).

---

## 8. Processus à suivre (pour l'agent)

1. Identifier le parcours ou le comportement visible. Choisir le niveau de test (section 1).
2. Lister les états : initial, chargement, succès, erreur, vide.
3. Écrire **un** test pour l'état initial, et le lancer. Il doit échouer pour la bonne raison.
4. Implémenter le minimum. Ajouter l'interaction suivante, puis l'état suivant.
5. Doubler le réseau et les dépendances aux bords seulement.
6. Refactorer une fois vert. Relancer la suite.
7. Passer la checklist (section 9).

---

## 9. Checklist de revue

- [ ] Les éléments sont-ils trouvés par rôle, libellé ou texte visible ?
- [ ] `data-testid` est-il utilisé seulement en dernier recours ?
- [ ] Les interactions passent-elles par `userEvent` ?
- [ ] Aucun `sleep` ? Les attentes utilisent-elles `findBy*` ou les attentes du framework ?
- [ ] Le réseau est-il simulé, sans appel à une API de staging ?
- [ ] Le composant est-il rendu entièrement, sans `shallow` ni accès aux instances ?
- [ ] Les snapshots sont-ils petits et inline ?
- [ ] L'état du navigateur est-il nettoyé entre les tests (mode navigateur) ?
- [ ] Le test survit-il à un changement de classe CSS ou de structure qui ne change pas le comportement ?
- [ ] Les tests end-to-end restent-ils peu nombreux et ciblés ?

---

## 10. Format de réponse attendu

1. Le code des tests, complet et exécutable, avec les imports.
2. Le niveau de test choisi et la raison (composant, navigateur, end-to-end).
3. La commande pour lancer les tests.
4. Les points à vérifier dans le projet : version de la bibliothèque, adaptateur de rendu, configuration du navigateur.

Références détaillées : `references/testing-library.md`, `references/vitest-playwright.md`, `references/anti-patterns.md`.
