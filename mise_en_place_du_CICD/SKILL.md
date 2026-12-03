---
name: ci-cd-team
description: Met en place une architecture CI/CD d'équipe sur n'importe quel dépôt GitHub - pipeline GitHub Actions qui détecte automatiquement la stack (Node.js, Python, Java/Spring Boot, PHP/Laravel, Go, .NET, Rust, Docker), branches personnelles feat/<nom> ou dev/<nom>, protection de main (push direct interdit, Pull Request + CI obligatoires) et livraison conditionnée à 10 Pull Requests fusionnées. À utiliser dès que l'utilisateur parle de CI/CD, GitHub Actions, pipeline, protection de branche, branch protection, workflow d'équipe, pull requests obligatoires, bloquer le push sur main ou règle des 10 PR, même sans citer ce skill.
---


# ci-cd-team

Ce fichier est **autonome** : il contient tout le code nécessaire. L'agent crée lui-même, dans le dépôt cible,
les fichiers listés en section « Fichiers à créer », puis applique les règles GitHub.

## Résultat attendu
| Fichier créé dans le dépôt cible | Rôle |
|---|---|
| `.github/workflows/ci.yml` | Détecte la stack, build + tests. Job final **`CI Gate`** |
| `.github/workflows/branch-policy.yml` | Refuse les PR hors `feat/*` / `dev/*`. Job **`Branch Name Policy`** |
| `.github/workflows/release-gate.yml` | Compte les PR fusionnées ; release + déploiement à 10 |
| `.github/PULL_REQUEST_TEMPLATE.md` | Checklist de PR |
| `.github/setup-branch-protection.sh` | Pose les Branch Protection Rules (exécuté une fois) |

## Procédure (suivre dans l'ordre)

### 1. Pré-vérifications
- `git rev-parse --is-inside-work-tree` et `git remote get-url origin` : un remote GitHub est requis, sinon s'arrêter.
- `gh auth status` et `jq --version` : `gh` doit être connecté avec droits **admin** (sinon demander `gh auth login`).
- Branche par défaut : `main` (si `master`, remplacer dans les fichiers et utiliser `--branch master`).
- Dépôt privé en plan Free : la protection de branche est indisponible. Prévenir l'utilisateur.
- Si `gh` est absent ou non authentifié, ne rien simuler : fournir les commandes à exécuter à la main.

### 2. Annoncer la stack détectée
Lister les marqueurs présents (3 niveaux de profondeur) : `package.json` (Node), `pyproject.toml`/`requirements.txt`/`setup.py`/`Pipfile` (Python),
`pom.xml` (Maven / Spring Boot), `build.gradle(.kts)` (Gradle), `composer.json` (PHP / Laravel), `go.mod` (Go), `*.sln`/`*.csproj` (.NET),
`Cargo.toml` (Rust), `Dockerfile` (Docker). Le workflow refait cette détection à chaque exécution : ne pas la coder en dur.
Pour une stack absente de cette liste, ajouter un job sur le modèle des autres, l'ajouter à `needs:` de `ci-gate` et aux `outputs` de `detect`.

### 3. Créer les fichiers
Créer chaque fichier de la section « Fichiers à créer » **à l'identique** (indentation YAML comprise).
Ne jamais écraser un workflow existant sans demander. Rendre le script exécutable : `chmod +x .github/setup-branch-protection.sh`.

### 4. Amorcer main AVANT de la protéger
Les checks `CI Gate` et `Branch Name Policy` doivent exister sur `main` pour être sélectionnables. Une seule fois :
```bash
git add .github && git commit -m "ci: add ci-cd-team pipeline" && git push origin main
```
Si `main` est déjà protégée : passer par une branche `feat/ci-setup` et une PR.

### 5. Protéger main
Demander confirmation à l'utilisateur (modifie les réglages du dépôt), puis :
```bash
bash .github/setup-branch-protection.sh --dry-run
bash .github/setup-branch-protection.sh --reviews 1 --naming
```
`--reviews 0` pour un dépôt à une personne ou la démo ; `--naming` ajoute un ruleset de nommage (plans qui le supportent).
Effet : push direct refusé (admins inclus), PR + checks obligatoires, branche à jour, force-push et suppression interdits.

### 6. Branches d'équipe
```bash
git switch -c feat/<prenom>     # ou dev/<prenom>, minuscules, sans espace
git push -u origin feat/<prenom>
gh pr create --base main
```
Regex autorisée : `^(feat|dev)/[a-z0-9][a-z0-9._-]*$` (modifiable via la variable de dépôt `BRANCH_REGEX`).

### 7. Règle des 10 Pull Requests
Les PR sont fusionnées normalement après CI verte. La **livraison** (release + déploiement) ne se déclenche que lorsque
**10 PR** ont été fusionnées dans `main` depuis la dernière release. `release-gate.yml` s'exécute à chaque push sur `main`,
affiche `n / 10` dans le résumé du run, et à `n >= 10` publie la release puis exécute l'étape `Deploy` (environnement `production`).
La release remet le compteur à 0. Seuil modifiable : variable de dépôt `PR_THRESHOLD`.
Si l'utilisateur entend une autre règle (ex. bloquer le merge avant 10 PR), le dire et adapter `release-gate.yml`.

### 8. Vérifier et rendre compte
Sur un dépôt de test : tenter `git push origin main` (doit être refusé), ouvrir une PR depuis `feat/x` (checks verts) et depuis `mauvaise-branche`
(`Branch Name Policy` en échec), puis vérifier l'onglet **Actions** et le compteur du `Release Gate`.
Le script de démonstration est en annexe. Résumer : fichiers créés, stack(s) détectée(s), règles actives, seuil, et ce qui n'a pas pu être vérifié.

## Règles pour l'agent
- Jamais de `git push --force` ; jamais de push direct sur `main` après l'étape 4.
- Ne pas exécuter `setup-branch-protection.sh` ni le script de démo sans l'accord explicite de l'utilisateur.
- Les noms de checks `CI Gate` et `Branch Name Policy` doivent rester identiques dans les workflows et dans le script.

---

# Fichiers à créer

## `.github/workflows/ci.yml`
```yaml
# ci-cd-team : pipeline CI universel (détection automatique de la stack)
# Le job final "CI Gate" est le SEUL check requis par la protection de main.
name: CI

on:
  pull_request:
    branches: [main]
  push:
    branches: ['feat/**', 'dev/**']
  workflow_dispatch:

permissions:
  contents: read

concurrency:
  group: ci-${{ github.ref }}
  cancel-in-progress: true

jobs:
  # ---------------------------------------------------------------- détection
  detect:
    name: Detect stack
    runs-on: ubuntu-latest
    outputs:
      node_dir: ${{ steps.d.outputs.node_dir }}
      python_dir: ${{ steps.d.outputs.python_dir }}
      maven_dir: ${{ steps.d.outputs.maven_dir }}
      gradle_dir: ${{ steps.d.outputs.gradle_dir }}
      php_dir: ${{ steps.d.outputs.php_dir }}
      go_dir: ${{ steps.d.outputs.go_dir }}
      dotnet_dir: ${{ steps.d.outputs.dotnet_dir }}
      rust_dir: ${{ steps.d.outputs.rust_dir }}
      docker_dir: ${{ steps.d.outputs.docker_dir }}
    steps:
      - uses: actions/checkout@v4
      - id: d
        shell: bash
        run: |
          set -eu
          # Dossier du fichier marqueur le moins profond (3 niveaux max), vide si absent.
          dir_of() {
            local name f
            for name in "$@"; do
              f=$(find . -maxdepth 3 -name "$name" \
                    -not -path '*/node_modules/*' -not -path './.git/*' \
                    -not -path '*/vendor/*' -not -path '*/target/*' -not -path '*/.venv/*' 2>/dev/null \
                  | awk -F/ '{print NF" "$0}' | sort -n | head -n1 | cut -d' ' -f2-)
              if [ -n "$f" ]; then dirname "$f"; return 0; fi
            done
          }
          out() { echo "$1=$2" >> "$GITHUB_OUTPUT"; printf '%-10s %s\n' "$1" "${2:-<none>}"; }
          out node_dir   "$(dir_of package.json)"
          out python_dir "$(dir_of pyproject.toml requirements.txt setup.py Pipfile)"
          out maven_dir  "$(dir_of pom.xml)"
          out gradle_dir "$(dir_of build.gradle build.gradle.kts)"
          out php_dir    "$(dir_of composer.json)"
          out go_dir     "$(dir_of go.mod)"
          out dotnet_dir "$(dir_of '*.sln' '*.csproj')"
          out rust_dir   "$(dir_of Cargo.toml)"
          out docker_dir "$(dir_of Dockerfile)"

  # --------------------------------------------------------------------- Node
  node:
    name: Node.js
    needs: detect
    if: needs.detect.outputs.node_dir != ''
    runs-on: ubuntu-latest
    defaults:
      run:
        working-directory: ${{ needs.detect.outputs.node_dir }}
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: ${{ vars.NODE_VERSION || 'lts/*' }}
      - name: Install
        run: |
          if [ -f pnpm-lock.yaml ]; then corepack enable && pnpm install --frozen-lockfile
          elif [ -f yarn.lock ]; then corepack enable && yarn install --frozen-lockfile
          elif [ -f package-lock.json ]; then npm ci
          else npm install; fi
      - run: npm run lint --if-present
      - run: npm run build --if-present
      - run: npm test --if-present

  # ------------------------------------------------------------------- Python
  python:
    name: Python
    needs: detect
    if: needs.detect.outputs.python_dir != ''
    runs-on: ubuntu-latest
    defaults:
      run:
        working-directory: ${{ needs.detect.outputs.python_dir }}
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: ${{ vars.PYTHON_VERSION || '3.12' }}
      - name: Install
        run: |
          python -m pip install -U pip pytest
          [ -f requirements.txt ] && pip install -r requirements.txt
          if [ -f pyproject.toml ] || [ -f setup.py ]; then pip install -e . || true; fi
          true
      - name: Test (code 5 = aucun test collecté, toléré)
        run: pytest -q || [ $? -eq 5 ]

  # -------------------------------------------------------------------- Maven
  maven:
    name: Java (Maven / Spring Boot)
    needs: detect
    if: needs.detect.outputs.maven_dir != ''
    runs-on: ubuntu-latest
    defaults:
      run:
        working-directory: ${{ needs.detect.outputs.maven_dir }}
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-java@v4
        with:
          distribution: temurin
          java-version: ${{ vars.JAVA_VERSION || '21' }}
          cache: maven
      - run: |
          if [ -f ./mvnw ]; then chmod +x ./mvnw && ./mvnw -B verify; else mvn -B verify; fi

  # ------------------------------------------------------------------- Gradle
  gradle:
    name: Java (Gradle)
    needs: detect
    if: needs.detect.outputs.gradle_dir != ''
    runs-on: ubuntu-latest
    defaults:
      run:
        working-directory: ${{ needs.detect.outputs.gradle_dir }}
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-java@v4
        with:
          distribution: temurin
          java-version: ${{ vars.JAVA_VERSION || '21' }}
      - run: |
          if [ -f ./gradlew ]; then chmod +x ./gradlew && ./gradlew build --no-daemon; else gradle build --no-daemon; fi

  # ---------------------------------------------------------------------- PHP
  php:
    name: PHP / Laravel
    needs: detect
    if: needs.detect.outputs.php_dir != ''
    runs-on: ubuntu-latest
    defaults:
      run:
        working-directory: ${{ needs.detect.outputs.php_dir }}
    steps:
      - uses: actions/checkout@v4
      - uses: shivammathur/setup-php@v2
        with:
          php-version: ${{ vars.PHP_VERSION || '8.3' }}
          tools: composer
      - run: composer install --no-interaction --prefer-dist --no-progress
      - name: Test
        run: |
          if [ -f artisan ]; then
            [ -f .env ] || cp .env.example .env
            php artisan key:generate
            php artisan test
          elif [ -x vendor/bin/phpunit ]; then
            vendor/bin/phpunit
          else
            echo "Aucun runner de tests PHP détecté"
          fi

  # ----------------------------------------------------------------------- Go
  go:
    name: Go
    needs: detect
    if: needs.detect.outputs.go_dir != ''
    runs-on: ubuntu-latest
    defaults:
      run:
        working-directory: ${{ needs.detect.outputs.go_dir }}
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-go@v5
        with:
          go-version-file: ${{ needs.detect.outputs.go_dir }}/go.mod
      - run: go build ./...
      - run: go test ./...

  # --------------------------------------------------------------------- .NET
  dotnet:
    name: .NET
    needs: detect
    if: needs.detect.outputs.dotnet_dir != ''
    runs-on: ubuntu-latest
    defaults:
      run:
        working-directory: ${{ needs.detect.outputs.dotnet_dir }}
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-dotnet@v4
        with:
          dotnet-version: ${{ vars.DOTNET_VERSION || '8.0.x' }}
      - run: dotnet restore
      - run: dotnet build --no-restore
      - run: dotnet test --no-build

  # --------------------------------------------------------------------- Rust
  rust:
    name: Rust
    needs: detect
    if: needs.detect.outputs.rust_dir != ''
    runs-on: ubuntu-latest
    defaults:
      run:
        working-directory: ${{ needs.detect.outputs.rust_dir }}
    steps:
      - uses: actions/checkout@v4
      - run: cargo build --locked || cargo build
      - run: cargo test

  # ------------------------------------------------------------------- Docker
  docker:
    name: Docker build
    needs: detect
    if: needs.detect.outputs.docker_dir != ''
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: docker build -t ci-image:${{ github.sha }} "${{ needs.detect.outputs.docker_dir }}"

  # --------------------------------------------------------------------- Gate
  ci-gate:
    name: CI Gate
    if: always()
    needs: [detect, node, python, maven, gradle, php, go, dotnet, rust, docker]
    runs-on: ubuntu-latest
    steps:
      - name: Evaluate results
        env:
          NEEDS: ${{ toJSON(needs) }}
        run: |
          echo "$NEEDS" | jq -r 'to_entries[] | "\(.key): \(.value.result)"' | tee -a "$GITHUB_STEP_SUMMARY"
          if echo "$NEEDS" | jq -e 'all(.[]; .result=="success" or .result=="skipped")' >/dev/null; then
            ran=$(echo "$NEEDS" | jq '[to_entries[] | select(.key!="detect" and .value.result=="success")] | length')
            [ "$ran" -gt 0 ] || echo "::warning::Aucune stack reconnue : rien à construire/tester."
            echo "CI OK"
          else
            echo "::error::Au moins un job a échoué ou été annulé."
            exit 1
          fi
```

## `.github/workflows/branch-policy.yml`
```yaml
# ci-cd-team : impose que les PR vers main viennent d'une branche personnelle feat/<nom> ou dev/<nom>
name: Branch Policy

on:
  pull_request:
    branches: [main]
    types: [opened, synchronize, reopened, edited]

permissions:
  contents: read

jobs:
  branch-name:
    name: Branch Name Policy
    runs-on: ubuntu-latest
    steps:
      - name: Check head branch name
        env:
          HEAD_REF: ${{ github.head_ref }}
          # Modifiable via Settings > Variables > BRANCH_REGEX
          REGEX: ${{ vars.BRANCH_REGEX || '^(feat|dev)/[a-z0-9][a-z0-9._-]*$' }}
        run: |
          if [[ "$HEAD_REF" =~ $REGEX ]]; then
            echo "Branche '$HEAD_REF' conforme à $REGEX"
          else
            echo "::error::Branche '$HEAD_REF' refusée. Utiliser feat/<nom> ou dev/<nom> (regex: $REGEX)."
            exit 1
          fi
```

## `.github/workflows/release-gate.yml`
```yaml
# ci-cd-team : règle des N Pull Requests (N=10 par défaut, variable PR_THRESHOLD)
# Les PR sont fusionnées normalement dans main (chacune validée par la CI).
# La LIVRAISON (release + déploiement) n'a lieu que lorsque >= N PR ont été
# fusionnées dans main depuis la dernière release. Une release remet le compteur à 0.
name: Release Gate

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: write
  pull-requests: read

concurrency:
  group: release-gate
  cancel-in-progress: false

jobs:
  count:
    name: Count merged PRs
    runs-on: ubuntu-latest
    outputs:
      count: ${{ steps.c.outputs.count }}
      threshold: ${{ steps.c.outputs.threshold }}
      reached: ${{ steps.c.outputs.reached }}
    steps:
      - id: c
        env:
          GH_TOKEN: ${{ github.token }}
          GH_REPO: ${{ github.repository }}
          THRESHOLD: ${{ vars.PR_THRESHOLD || '10' }}
        run: |
          since=$(gh release list --limit 1 --json publishedAt --jq '.[0].publishedAt // empty')
          since=${since:-1970-01-01T00:00:00Z}
          count=$(gh pr list --state merged --base main --limit 1000 \
                    --json number,mergedAt \
                  | jq --arg s "$since" '[.[] | select(.mergedAt > $s)] | length')
          reached=false; [ "$count" -ge "$THRESHOLD" ] && reached=true
          {
            echo "count=$count"; echo "threshold=$THRESHOLD"; echo "reached=$reached"
          } >> "$GITHUB_OUTPUT"
          {
            echo "### Compteur de Pull Requests"
            echo "- PR fusionnées dans main depuis la dernière release (${since}) : **${count} / ${THRESHOLD}**"
            echo "- Seuil atteint : **${reached}**"
          } >> "$GITHUB_STEP_SUMMARY"

  release:
    name: Release (seuil atteint)
    needs: count
    if: needs.count.outputs.reached == 'true'
    runs-on: ubuntu-latest
    environment: production   # Settings > Environments : ajouter une approbation manuelle si souhaité
    steps:
      - uses: actions/checkout@v4
      - name: Create release
        env:
          GH_TOKEN: ${{ github.token }}
        run: |
          tag="release-$(date -u +%Y.%m.%d)-${{ github.run_number }}"
          gh release create "$tag" --target "$GITHUB_SHA" --title "$tag" --generate-notes
          echo "Release $tag publiée ; le compteur repart à 0." >> "$GITHUB_STEP_SUMMARY"
      - name: Deploy
        run: |
          echo "Remplacer cette étape par la vraie commande de déploiement (SSH, cloud, registry...)."
```

## `.github/PULL_REQUEST_TEMPLATE.md`
```markdown
## Description
<!-- Que fait cette PR ? -->

## Checklist
- [ ] Ma branche est `feat/<nom>` ou `dev/<nom>`
- [ ] La CI (`CI Gate`) est verte
- [ ] J'ai relu mon code
```

## `.github/setup-branch-protection.sh`
```bash
#!/usr/bin/env bash
# ci-cd-team : applique les Branch Protection Rules sur main via la CLI GitHub (gh).
# Usage : ./setup-branch-protection.sh [--repo owner/name] [--branch main]
#                                      [--reviews 1] [--naming] [--dry-run]
# Prérequis : gh authentifié (gh auth login) avec droits admin sur le dépôt.
set -euo pipefail

BRANCH="main"; REVIEWS=1; REPO=""; NAMING=false; DRY=false
REGEX='^(feat|dev)/[a-z0-9][a-z0-9._-]*$'
CHECKS='["CI Gate","Branch Name Policy"]'

while [ $# -gt 0 ]; do
  case "$1" in
    --repo)    REPO="$2"; shift 2 ;;
    --branch)  BRANCH="$2"; shift 2 ;;
    --reviews) REVIEWS="$2"; shift 2 ;;
    --naming)  NAMING=true; shift ;;
    --dry-run) DRY=true; shift ;;
    -h|--help) sed -n '2,6p' "$0"; exit 0 ;;
    *) echo "Option inconnue: $1" >&2; exit 2 ;;
  esac
done

command -v jq >/dev/null || { echo "jq est requis" >&2; exit 1; }
if ! $DRY; then
  command -v gh >/dev/null || { echo "gh (GitHub CLI) est requis" >&2; exit 1; }
  [ -n "$REPO" ] || REPO=$(gh repo view --json nameWithOwner -q .nameWithOwner)
fi

PROTECTION=$(jq -n --argjson checks "$CHECKS" --argjson n "$REVIEWS" '{
  required_status_checks: { strict: true, contexts: $checks },
  enforce_admins: true,
  required_pull_request_reviews: {
    dismiss_stale_reviews: true,
    required_approving_review_count: $n
  },
  restrictions: null,
  required_linear_history: false,
  allow_force_pushes: false,
  allow_deletions: false,
  required_conversation_resolution: true
}')

RULESET=$(jq -n --arg re "$REGEX" --arg b "refs/heads/$BRANCH" '{
  name: "team-branch-naming", target: "branch", enforcement: "active",
  conditions: { ref_name: { include: ["~ALL"], exclude: [$b] } },
  rules: [ { type: "branch_name_pattern",
             parameters: { name: "feat-or-dev", negate: false, operator: "regex", pattern: $re } } ]
}')

if $DRY; then
  echo "== Protection de $REPO:$BRANCH"; echo "$PROTECTION"
  $NAMING && { echo "== Ruleset de nommage"; echo "$RULESET"; }
  exit 0
fi

echo "-> Protection de la branche $BRANCH sur $REPO"
echo "$PROTECTION" | gh api -X PUT "repos/$REPO/branches/$BRANCH/protection" --input - >/dev/null

echo "-> Suppression automatique des branches fusionnées"
gh api -X PATCH "repos/$REPO" -F delete_branch_on_merge=true >/dev/null

if $NAMING; then
  echo "-> Ruleset de nommage des branches (feat/* ou dev/*)"
  echo "$RULESET" | gh api -X POST "repos/$REPO/rulesets" --input - >/dev/null \
    || echo "   (échec : rulesets indisponibles sur ce plan ; le workflow Branch Policy fait foi)"
fi

echo "-> Vérification"
gh api "repos/$REPO/branches/$BRANCH/protection" \
  --jq '{checks: .required_status_checks.contexts, strict: .required_status_checks.strict,
         enforce_admins: .enforce_admins.enabled,
         reviews: .required_pull_request_reviews.required_approving_review_count,
         force_push: .allow_force_pushes.enabled}'
echo "OK : push direct sur $BRANCH désormais refusé, PR + CI obligatoires."
```

# Annexe : script de démonstration (dépôt de TEST uniquement)
Enregistrer sous `demo.sh`, poser d'abord la protection avec `--reviews 0`, puis `bash demo.sh 10`.
```bash
#!/usr/bin/env bash
# ci-cd-team : démonstration automatique sur un dépôt de TEST (jamais sur un vrai projet !)
# 1) prouve que le push direct sur main est refusé
# 2) crée N PR (feat/demo-i), attend la CI, les fusionne -> déclenche la release à N=10
# Usage : ./demo.sh [N=10]   (protection posée avec --reviews 0 pour pouvoir s'auto-fusionner)
set -euo pipefail
N="${1:-10}"
git checkout -q main && git pull -q --ff-only

echo "== Test 1 : push direct sur main (doit être REFUSÉ)"
echo "direct push $(date -u)" > DIRECT_PUSH_TEST.txt
git add DIRECT_PUSH_TEST.txt && git commit -qm "test: direct push"
if git push origin main 2>/dev/null; then
  echo "ECHEC : le push direct a été accepté, la protection n'est pas active"; exit 1
else
  echo "OK : push direct bloqué"
fi
git reset -q --hard origin/main

echo "== Test 2 : $N Pull Requests"
mkdir -p demo
for i in $(seq 1 "$N"); do
  git checkout -q main && git pull -q --ff-only
  b="feat/demo-$i"
  git checkout -q -b "$b"
  echo "demo $i $(date -u)" > "demo/demo-$i.txt"
  git add demo && git commit -qm "feat: demo $i"
  git push -q -u origin "$b"
  gh pr create --base main --head "$b" --title "feat: demo $i" --body "PR de démonstration $i/$N"
  sleep 20                                   # laisse les workflows démarrer
  gh pr checks "$b" --watch --fail-fast      # attend la CI verte
  gh pr merge "$b" --squash --delete-branch
  echo "   PR $i/$N fusionnée"
done
echo "Terminé : voir l'onglet Actions (CI, Release Gate) et la page Releases."
```
