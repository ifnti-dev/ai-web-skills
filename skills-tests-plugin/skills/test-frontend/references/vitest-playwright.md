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
