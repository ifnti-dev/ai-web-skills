# Instructions : test-frontend

Applique les règles suivantes pour toute la conversation.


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

---

# Anti-patterns des tests front-end

## 1. Sélecteurs CSS ou classes
**Problème** : le test casse quand le designer change une classe, sans changer le comportement.
```ts
// MAUVAIS
expect(wrapper.find("[className='d-flex-column']").text()).toBe('0')
```
**Correction** : `getByRole`, `getByText` ou un attribut de test dédié et documenté.
Source : Goldberg, 3.2.

## 2. Rendu superficiel et accès aux méthodes internes
**Problème** : le test vérifie la structure interne et ne voit pas les vrais enfants.
```ts
// MAUVAIS
wrapper.find('filtersPanel').instance().showFilters()
```
**Correction** : rendre le composant complet et cliquer sur le bouton visible.
Source : Goldberg, 3.3.

## 3. Mélanger UI et données dans l'assertion
**Problème** : comparer du HTML sérialisé rend l'échec illisible.
**Correction** : extraire les données du DOM, puis comparer des données.
Source : Goldberg, 3.1.

## 4. Attendre avec sleep
**Problème** : test lent ou instable selon la durée choisie.
**Correction** : `findBy*`, `waitFor`, attentes du framework, faux timers.
Source : Goldberg, 3.4.

## 5. Appeler une API de staging
**Problème** : le test dépend d'un service instable ou limité en débit.
**Correction** : simuler la réponse au niveau réseau ou avec un spy sur `fetch`.
Source : Goldberg, 3.6.

## 6. État navigateur partagé
**Problème** : le `localStorage` écrit par un test modifie le test suivant.
**Correction** : nettoyer dans `beforeEach` (Vitest ne crée pas de contexte par test).
Source : documentation Vitest, page Playwright.

## 7. getByTestId partout
**Problème** : les tests ne suivent plus ce que voit l'utilisateur, et l'accessibilité n'est pas testée.
**Correction** : `getByRole` et `getByLabelText` d'abord.
Source : documentation Testing Library ; Goldberg, 3.2.

## 8. Mocker tous les composants enfants
**Problème** : le test ne vérifie plus que l'assemblage est correct.
**Correction** : rendre le composant complet. Remplacer par un faux seulement un enfant lent ou complexe.
Source : Goldberg, 3.3.

## 9. Tester seulement le store
**Problème** : le reducer est correct, mais l'écran n'affiche pas la donnée. Le test ne le détecte pas.
**Correction** : ajouter un test de composant qui vérifie ce qui est rendu.
Source : Goldberg, 3.1.

## 10. Snapshot du DOM entier
**Problème** : une espace ajoutée dans le HTML casse le test, et personne ne relit le snapshot.
**Correction** : snapshot inline de 3 à 7 lignes ou assertions ciblées.
Source : Goldberg, 1.8.

## 11. Tests end-to-end pour tout
**Problème** : une suite lente, fragile, qui ralentit l'intégration continue.
**Correction** : tests de composant pour le détail, end-to-end pour les parcours critiques seulement.
Source : Goldberg, 2.1 et 3.7.

## 12. Animations non désactivées
**Problème** : une transition de 500 ms multipliée par chaque test rend la suite lente.
**Correction** : désactiver ou accélérer les animations dans l'environnement de test.
Source : Goldberg, 3.1.

---

# Référence : Testing Library et tests de composants

## Principe
Testing Library rend les tests proches de l'usage : on cherche les éléments comme un utilisateur ou une technologie d'assistance les perçoit. Ce principe est celui de la documentation officielle. Le site testing-library.com liste aussi les ressources d'apprentissage (vidéos, cours, articles) citées dans `docs/SOURCES.md`.

## Requêtes courantes

| Besoin | Requête |
|---|---|
| Bouton ou lien | `getByRole('button', { name: /valider/i })` |
| Champ de formulaire | `getByLabelText(/adresse e-mail/i)` |
| Titre | `getByRole('heading', { name: 'Tableau de bord' })` |
| Liste | `getAllByRole('listitem')` |
| Message d'erreur | `findByRole('alert')` |
| Texte visible | `getByText(/aucun résultat/i)` |
| Absence | `queryByText(...)` puis `expect(...).toBeNull()` |

`getBy` lève une erreur si l'élément est absent. `queryBy` renvoie `null` et sert à vérifier une absence. `findBy` attend l'apparition.

## Interactions
```ts
const user = userEvent.setup()
await user.type(screen.getByLabelText(/nom/i), 'Styles')
await user.selectOptions(screen.getByLabelText(/pays/i), 'Togo')
await user.click(screen.getByRole('checkbox', { name: /newsletter/i }))
```
Toujours appeler `userEvent.setup()` avant les interactions, puis `await` chaque action.

## Asynchrone
```ts
// Attendre l'apparition
expect(await screen.findByText('Commande confirmée')).toBeInTheDocument()

// Attendre une condition
await waitFor(() => expect(fetchSpy).toHaveBeenCalledTimes(1))
```
Ne pas combiner `waitFor` autour d'un `getBy` quand `findBy` suffit.

## Formulaire avec validation (exemple complet)
```tsx
test('soumet le formulaire avec les données saisies', async () => {
  // Arrange
  const onSubmit = vi.fn()
  const user = userEvent.setup()
  render(<FormulaireContact onSubmit={onSubmit} />)

  // Act
  await user.type(screen.getByLabelText(/nom/i), 'Styles')
  await user.type(screen.getByLabelText(/message/i), 'Bonjour')
  await user.click(screen.getByRole('button', { name: /envoyer/i }))

  // Assert : l'effet observable est l'appel du callback avec les bonnes données
  expect(onSubmit).toHaveBeenCalledWith({ nom: 'Styles', message: 'Bonjour' })
})
```
Ici le spy est sur la prop `onSubmit`, qui est la frontière du composant. Ce n'est pas un mock de son implémentation.

## Éviter
- `container.querySelector('.classe')` : fragile face au design.
- `wrapper.instance().methode()` : tester l'intérieur du composant.
- `shallow` pour un écran qui est censé fonctionner avec ses enfants.
- Tester un store Redux ou un hook isolément quand le comportement visible se joue à l'écran : le test serait fictif (Goldberg, 3.1).

---

# Référence : Vitest browser mode et Playwright

Source principale : documentation Vitest, page « Configuring Playwright » (version 5.1.2 consultée). Vérifier la version installée dans le projet, car les options évoluent.

## Installation
1. Installer Vitest, le paquet du fournisseur de navigateur `@vitest/browser-playwright`, et Playwright.
2. Déclarer le fournisseur `playwright` dans `test.browser.provider`.
3. Déclarer les navigateurs dans `instances`.

## Configuration complète commentée
```ts
// vitest.config.ts
import { playwright } from '@vitest/browser-playwright'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    browser: {
      headless: true,                       // remplace launch.headless de Playwright
      provider: playwright({
        launchOptions: {
          slowMo: 50,                       // ralentit les actions (débogage)
          channel: 'chromium',              // mode headless de Chromium « nouvelle génération »
        },
        actionTimeout: 5_000,               // délai max pour une action
      }),
      instances: [
        { browser: 'chromium' },
        {
          browser: 'firefox',
          provider: playwright({            // options propres à cette instance (non fusionnées)
            launchOptions: {
              firefoxUserPrefs: { 'browser.startup.homepage': 'https://example.com' },
            },
          }),
        },
      ],
    },
  },
})
```

## Exécution dans Docker ou en CI
Démarrer un serveur Playwright dans un conteneur. La version de l'image doit correspondre à celle du paquet Playwright :
```yaml
services:
  playwright:
    image: mcr.microsoft.com/playwright:v1.61.0-noble
    command: /bin/sh -c "npx -y playwright@1.61.0 run-server --port 6677 --host 0.0.0.0"
    init: true
    ipc: host
    user: pwuser
    ports:
      - '6677:6677'
```
Puis connecter Vitest au serveur :
```ts
provider: playwright({
  connectOptions: {
    wsEndpoint: 'ws://127.0.0.1:6677/',
    exposeNetwork: '<loopback>',            // permet au navigateur du conteneur de joindre Vitest sur l'hôte
  },
}),
```
Le transfert des options de lancement passe par l'en-tête `x-playwright-launch-options`. Il ne fonctionne que si le serveur distant le supporte, par exemple avec `playwright run-server`.

## État partagé : à nettoyer
Vitest ne crée pas de contexte par test, ni par fichier. Pour isoler les tests :
```ts
import { beforeEach } from 'vitest'

beforeEach(() => {
  localStorage.clear()
  sessionStorage.clear()
})
```
Les cookies se réinitialisent de la même façon si le test les utilise. `persistentContext` (version 4.1.0 ou plus) conserve au contraire l'état entre les exécutions : ne l'activer que si c'est voulu, et il est ignoré en exécution parallèle.

## Options de contexte
- `contextOptions` : arguments de création de contexte Playwright.
- Vitest force `ignoreHTTPSErrors` à `true`, pour accepter les certificats auto-signés en développement.
- Pour la taille de la fenêtre, préférer `test.browser.viewport` : la valeur de `contextOptions` est perdue en mode headless.

## Interactions et assertions
```ts
import { page, userEvent } from 'vitest/browser'

await userEvent.click(page.getByRole('button', { name: 'Ajouter au panier' }), {
  timeout: 1_000,                           // délai propre à cette action
})
await expect.element(page.getByText('1 article')).toBeVisible()
```
Les localisateurs (`page.getBy...`) sont à préférer aux sélecteurs CSS, pour la même raison que dans Testing Library.

## Rendu d'un composant
Le rendu dépend du framework : un adaptateur dédié est généralement utilisé (pour React, un paquet compatible avec le mode navigateur de Vitest). Son nom et sa configuration n'ont pas été vérifiés dans les sources de ce skill. Consulter la documentation du paquet avant de le recommander.
