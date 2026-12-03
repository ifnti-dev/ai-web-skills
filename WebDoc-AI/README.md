# WebDoc AI

WebDoc AI est un outil piloté par OpenCode qui explore un site web à partir d'une URL, comprend ses pages et ses fonctionnalités, puis produit une documentation utilisateur et une vidéo de démonstration.

## Objectif

À partir d'une demande comme :

> Explore https://example.com et génère la documentation ainsi qu'une vidéo de démonstration.

OpenCode doit :
1. lire le skill `webdoc-ai` ;
2. examiner le projet et son code existant avant toute modification ;
3. lancer ou compléter l'outil d'exploration du navigateur ;
4. parcourir les pages internes autorisées ;
5. documenter les pages et les parcours réellement observés ;
6. enregistrer une vidéo de démonstration ;
7. vérifier les livrables et signaler les limites rencontrées.

## Utilisation prévue

Depuis la racine du projet, lancer OpenCode puis demander :

```text
@webdoc-ai Explore https://example.com.
Génère la documentation utilisateur et une vidéo de démonstration.
```

Ou en langage naturel :

```text
Parcours https://example.com, identifie ses principales fonctionnalités,
puis crée la documentation Markdown et la vidéo d'utilisation.
```

## Organisation

- `.opencode/skills/webdoc-ai/SKILL.md` : point d'entrée du skill OpenCode.
- `.opencode/skills/webdoc-ai/references/` : procédures détaillées suivies par le skill.
- `docs/` : architecture, fonctionnement et feuille de route du projet.
- `core/` : composants Python à implémenter ou compléter par OpenCode.
- `output/` : livrables générés pour chaque site exploré.

## Important

Les fichiers Markdown définissent le comportement attendu d'OpenCode ; ils ne remplacent pas les outils d'exécution. Pour naviguer et enregistrer une vidéo, l'implémentation devra utiliser un navigateur automatisable tel que Playwright. OpenCode doit vérifier les dépendances et le code présents avant de les installer ou de les modifier.

## Sécurité

N'explorer que les sites pour lesquels l'utilisateur est autorisé à effectuer cette opération. Ne jamais contourner une authentification, un CAPTCHA, un paywall ou une mesure de sécurité. Ne pas soumettre de formulaires, effectuer d'achat, supprimer de données ou déclencher d'action irréversible sans autorisation explicite.
