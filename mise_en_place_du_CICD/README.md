# ci-cd-team - Skill IA de CI/CD d'équipe

Skill universel (Claude Code, Cursor, GitHub Copilot) qui configure un dépôt GitHub :
pipeline CI multi-technologies, branches personnelles, protection de `main`, livraison après 10 Pull Requests.


## Contenu
```
ci-cd-team/
├── SKILL.md   # instructions + TOUT le code (workflows, script de protection, démo)
└── README.md  # ce fichier
```
Le `SKILL.md` est autonome : l'agent crée lui-même les fichiers dans le dépôt cible.

## Prérequis
- Dépôt GitHub (public, ou privé avec plan Pro/Team pour la protection de branche)
- [GitHub CLI](https://cli.github.com) connectée (`gh auth login`, droits admin), `jq`, Git

## Installation
| Agent | Installation |
|---|---|
| **Claude Code** | Copier le dossier `ci-cd-team/` dans `~/.claude/skills/` (global) ou `<projet>/.claude/skills/` |
| **Claude (claude.ai)** | Paramètres > Capacités > Skills > téléverser le `.skill` (zip du dossier) |
| **Cursor** | Créer `.cursor/rules/ci-cd-team.mdc` avec le contenu de `SKILL.md` (sans l'en-tête YAML) |
| **GitHub Copilot** | Copier `SKILL.md` dans le projet et ajouter dans `.github/copilot-instructions.md` : « Pour la CI/CD, suis `ci-cd-team/SKILL.md` » |

## Utilisation
Dans le dépôt cible, demander à l'agent : « Mets en place la CI/CD d'équipe sur ce dépôt ».
Il crée les fichiers, amorce `main`, puis (après votre accord) applique la protection.

## Fonctionnement
1. **Détection de stack** : le job `detect` cherche les fichiers marqueurs (`package.json`, `pom.xml`, `composer.json`, `Dockerfile`...) et ne lance que les jobs correspondants. Monorepos supportés.
2. **`CI Gate`** : job de synthèse, seul check requis : rien à reconfigurer si la stack change.
3. **Branches** : `Branch Name Policy` refuse toute PR dont la source n'est pas `feat/<nom>` ou `dev/<nom>`.
4. **Protection de `main`** : PR obligatoire, checks obligatoires, branche à jour, valable pour les admins, force-push interdit.
5. **Règle des 10 PR** : `release-gate.yml` compte les PR fusionnées depuis la dernière release ; à 10, il publie une release et déploie, puis le compteur repart à 0.

## Configuration (Settings > Secrets and variables > Actions > Variables)
| Variable | Défaut | Effet |
|---|---|---|
| `PR_THRESHOLD` | `10` | Seuil de PR avant livraison |
| `BRANCH_REGEX` | `^(feat\|dev)/[a-z0-9][a-z0-9._-]*$` | Noms de branche autorisés |
| `NODE_VERSION`, `PYTHON_VERSION`, `JAVA_VERSION`, `PHP_VERSION`, `DOTNET_VERSION` | LTS / 3.12 / 21 / 8.3 / 8.0.x | Versions des runtimes |

## Démonstration sur un dépôt de test
1. Créer un dépôt public de test avec un petit projet (ex. `package.json`), puis installer le skill et lui demander la mise en place.
2. Poser la protection avec `--reviews 0`, puis lancer le script de démo de l'annexe de `SKILL.md` (`bash demo.sh 10`).
3. Captures à fournir : `git push origin main` refusé ; onglet **Actions** (CI, Branch Policy, Release Gate) ; PR depuis une mauvaise branche en échec ; compteur `n / 10` puis release à la 10e PR ; Settings > Branches.

## Limites
- Protection de branche : dépôt public ou plan payant.
- `--naming` peut bloquer les branches de bots (`dependabot/*`).
- L'étape `Deploy` est un point d'extension à remplacer par votre vraie commande.
