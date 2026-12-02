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
