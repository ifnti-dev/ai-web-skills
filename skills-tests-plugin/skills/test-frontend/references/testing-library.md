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
