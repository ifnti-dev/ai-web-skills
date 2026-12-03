# Architecture de WebDoc AI

## 1. Vue générale

WebDoc AI suit une architecture en cinq étapes :

1. **Validation** : contrôle de l'URL de départ et des destinations.
2. **Navigation** : ouverture du site avec un navigateur automatisé.
3. **Exploration** : découverte des pages internes et collecte d'informations visibles.
4. **Production** : génération de la documentation Markdown et de la vidéo.
5. **Vérification** : contrôle des fichiers produits et rapport final.

## 2. Composants attendus

| Composant | Responsabilité |
|---|---|
| `URLValidator` | Valider les URL et empêcher les destinations interdites |
| `BrowserNavigator` | Démarrer, piloter et fermer le navigateur |
| `LinkDiscoverer` | Extraire et filtrer les liens internes |
| `WebExplorer` | Orchestrer l'exploration avec limites de profondeur et de pages |
| `PageAnalyzer` | Extraire titre, URL, texte visible et éléments fonctionnels |
| `DocumentationGenerator` | Produire les fichiers Markdown |
| `VideoRecorder` | Enregistrer le parcours avec le navigateur |
| `OutputManager` | Organiser les livrables dans `output/` |

Ces noms décrivent les responsabilités cibles. OpenCode doit d'abord inspecter le code existant et réutiliser les classes déjà présentes plutôt que créer des doublons.

## 3. Flux de données

```text
URL fournie
    |
    v
Validation de l'URL
    |
    v
Navigateur Playwright
    |
    v
Exploration limitée des pages internes
    |
    +----------------------+
    |                      |
    v                      v
Données des pages     Enregistrement vidéo
    |                      |
    v                      |
Documentation Markdown     |
    |                      |
    +----------+-----------+
               |
               v
       Vérification finale
               |
               v
       Rapport des livrables
```

## 4. Technologies cibles

- Python pour l'orchestration.
- Playwright pour la navigation et l'enregistrement vidéo.
- Markdown pour la documentation.
- OpenCode pour interpréter les instructions du skill et réaliser le travail de développement.

OpenCode doit vérifier les versions et dépendances existantes avant de choisir ou modifier une bibliothèque.

## 5. Contraintes de conception

- Exploration limitée par un nombre maximal de pages et une profondeur maximale.
- Déduplication des URL.
- Respect du domaine et de l'origine autorisés selon la configuration.
- Délais d'attente et gestion des erreurs.
- Fermeture systématique du navigateur, même en cas d'échec.
- Aucun secret, cookie, jeton ou donnée personnelle dans la documentation ou la vidéo.
- Les éléments non testés doivent être signalés comme non vérifiés.
