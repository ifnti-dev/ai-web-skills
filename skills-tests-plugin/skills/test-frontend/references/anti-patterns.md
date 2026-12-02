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
