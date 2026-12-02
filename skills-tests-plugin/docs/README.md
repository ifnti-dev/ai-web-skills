# Skills de test : guide d'utilisation

Ce dossier contient deux skills qui guident un modèle d'IA dans l'écriture de tests :

| Skill | Pour quoi faire |
|---|---|
| `test-unitaire` | Écrire et revoir des tests unitaires avec TDD, les quatre piliers d'un bon test, et une gestion saine des doubles de test. Langage indépendant (JS/TS, PHP, Python…). |
| `test-frontend` | Écrire et revoir des tests de composants React ou Vue, des interactions, des tests dans le navigateur (Vitest browser mode + Playwright) et des tests end-to-end. |

## Contenu du dossier

```
skills-tests/
├── test-unitaire/
│   ├── SKILL.md                     règles, processus et checklist
│   └── references/
│       ├── exemples.md              exemples JS/Vitest et PHP/PHPUnit (Laravel)
│       └── anti-patterns.md         14 erreurs courantes et leur correction
├── test-frontend/
│   ├── SKILL.md                     règles, processus et checklist
│   └── references/
│       ├── testing-library.md       requêtes, interactions, asynchrone
│       ├── vitest-playwright.md     configuration du navigateur, Docker, état partagé
│       └── anti-patterns.md         12 erreurs courantes et leur correction
├── portable/
│   ├── test-unitaire.prompt.md      le skill complet en un seul fichier
│   └── test-frontend.prompt.md      le skill complet en un seul fichier
└── docs/
    ├── README.md                    ce guide
    └── SOURCES.md                   passages utilisés, ressources externes, limites
```

---

## Utiliser les skills selon le modèle

Il existe deux formes. Le dossier `test-unitaire/` ou `test-frontend/` est la forme « skill », avec `SKILL.md` et ses références. Le fichier `portable/*.prompt.md` contient le même contenu en un seul bloc de texte. Utiliser la forme skill si le produit la supporte, et la forme portable sinon.

### Claude (claude.ai, application, Claude Code)
- **Avec les skills** : importer le dossier `test-unitaire/` (ou `test-frontend/`) dans les paramètres de skills, ou le placer dans le dossier de skills de Claude Code. Claude charge le skill quand la demande correspond à sa description.
- **Sans skills** : coller le contenu de `portable/test-unitaire.prompt.md` au début de la conversation, ou dans les instructions du projet.

### ChatGPT
- **GPT personnalisé** : créer un GPT, puis coller le contenu de `portable/test-unitaire.prompt.md` (ou `test-frontend`) dans les instructions. Les deux peuvent être combinés si la limite de taille le permet ; sinon, créer deux GPT.
- **Conversation simple** : coller le fichier portable au début de la conversation, puis demander la tâche.

### DeepSeek, Grok, Mistral, Gemini et autres
- Coller le fichier portable dans le message système, si l'interface le permet.
- Sinon, le coller comme premier message, en précisant : « Applique ces règles pour toute la conversation ».

### Via API
- Mettre le contenu du fichier portable dans le paramètre `system` (ou l'équivalent du fournisseur), et la tâche dans le message utilisateur.

### Dans un projet de code (tous modèles)
- Copier le contenu dans un fichier `AGENTS.md` ou `CONTRIBUTING.md` à la racine du dépôt, ou dans `.cursorrules` si l'outil le lit. Les agents de code qui lisent ces fichiers appliqueront les règles.

---

## Exemples de demandes

**Tests unitaires**
- « Utilise le skill test-unitaire pour écrire les tests de la classe `Panier` (calcul du total avec remise). »
- « Corrige ces tests unitaires : ils cassent à chaque refactoring. Applique le skill. »
- « Fais du TDD : je veux une fonction qui valide un numéro de téléphone togolais. Commence par le premier test. »

**Tests front-end**
- « Utilise le skill test-frontend pour tester le formulaire de connexion React. »
- « Écris un test Vitest en mode navigateur pour le menu mobile. »
- « Revois ce test Playwright et dis-moi s'il respecte le skill. »

Pour un résultat optimal, préciser la pile technique : langage, framework, bibliothèque de test (Jest, Vitest, PHPUnit, pytest…).

---

## Vérifier la sortie

Un modèle peut ne pas suivre parfaitement un skill. Avant de garder un test, vérifier :

1. **Le test échoue-t-il sans l'implémentation ?** Le retirer ou le casser volontairement pour le confirmer.
2. **Les noms de fonctions et de bibliothèques existent-ils ?** Le modèle peut inventer une API. Vérifier dans la documentation de la version installée.
3. **Le test passe-t-il après un refactoring sans changement de comportement ?**
4. **Les sections « à confirmer » de `SOURCES.md` sont-elles traitées ?** Notamment le nom de l'adaptateur de rendu React et la syntaxe de `expect.element`.

---

## Mettre à jour les skills

- Quand une source évolue (nouvelle version de Vitest, de Testing Library), mettre à jour la règle concernée et la référence correspondante dans `docs/SOURCES.md`.
- Après une modification de `SKILL.md`, régénérer les fichiers `portable/` (la commande est donnée ci-dessous).

```bash
cd skills-tests
for s in test-unitaire test-frontend; do
  { echo "# Instructions : $s"; echo; echo "Applique les règles suivantes pour toute la conversation."; echo;
    sed '1,/^---$/{/^---$/!d};1,/^---$/d' $s/SKILL.md
    for r in $s/references/*.md; do echo; echo "---"; echo; cat "$r"; done
  } > portable/$s.prompt.md
done
```

---

## Limites

Les skills sont fondés sur deux livres lus en partie et sur des ressources en ligne. Ils ne remplacent pas la relecture humaine. Le détail des sources, des passages et des points non vérifiés est dans `docs/SOURCES.md`.
