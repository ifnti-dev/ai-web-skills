# Skill Orchestrator  (`skill-orchestrator`)

Un méta-skill conçu pour coordonner l'exécution de plusieurs skills par un agent IA, vérifier l'intégrité réelle des livrables à chaque étape et produire un rapport d'audit détaillé sur les succès, les échecs et leurs causes profondes.

---

## Objectif

Lorsqu'un agent IA enchaîne plusieurs compétences (génération de style, création visuelle, analyse, écriture), il peut arriver qu'une étape échoue silencieusement ou que l'agent suppose à tort qu'une tâche est terminée. **`skill-orchestrator-v2`** agit comme un superviseur de workflow qui :

1. **Planifie** le pipeline d'exécution (séquentiel ou parallèle) et définit des critères de succès précis avant chaque appel.
2. **Surveille** le cycle de vie de chaque skill (`Planned` -> `Executed` -> `Verified`).
3. **Vérifie** concrètement les sorties (fichiers générés, données produites, conformité aux contraintes) au lieu de se fier à une simple confirmation textuelle.
4. **Isole les erreurs** grâce à une limite stricte d'une seule tentative de correction (`1 retry`) et à l'isolation des branches parallèles.
5. **Génère un rapport d'audit** standardisé à la fin de chaque exécution.

---

## Fonctionnalités clés

* **Orchestration multi-skills :** Découpe une requête complexe en sous-tâches assignées aux skills disponibles dans l'environnement.
* **Vérification anti-échec silencieux (*Silent Failures*) :** Contrôle l'existence et la validité réelle des artefacts avant de valider une étape.
* **Protection anti-boucle (*Retry Limit*) :** Autorise au maximum **1 nouvelle tentative** avec des paramètres ajustés en cas d'échec ou de résultat incomplet.
* **Isolation des branches parallèles (*Parallel Branch Isolation*) :** Si une branche indépendante échoue, les autres branches continuent normalement et seules les étapes dépendantes de la branche en échec sont marquées comme `Blocked`.
* **Diagnostic des causes profondes :** Distingue clairement un skill en échec direct (`Failed`) d'un skill bloqué par une dépendance amont (`Blocked`), tout en proposant un correctif concret.

---

## Installation

1. Téléchargez le fichier `SKILL.md` du skill **`skill-orchestrator-v2`**.
2. Placez-le dans le répertoire des skills de votre agent (par exemple `.agents/skills/skill-orchestrator-v2/SKILL.md` ou importez-le via l'interface de gestion des skills de votre plateforme).
3. Vérifiez que le skill est bien activé dans la configuration de votre agent.

---

## Exemples d'utilisation

### 1. Enchaînement de plusieurs skills avec audit
> *« Utilise `skill-orchestrator-v2` pour coordonner `my-style` et `affiche-pro-generator` afin de concevoir une affiche promotionnelle, puis génère le rapport d'audit complet. »*

### 2. Diagnostic après une tâche complexe
> *« Exécute ce workflow multi-étapes et affiche le rapport d'audit détaillant quels skills ont fonctionné, lesquels ont nécessité un retry et pourquoi. »*

---

## Format du rapport d'audit généré

À la fin de chaque exécution orchestrée, le skill produit systématiquement un tableau récapitulatif structuré :

| Colonne | Description |
| :--- | :--- |
| **Skill Name** | Nom exact du skill invoqué dans l'environnement. |
| **Status** | État final : `Verified`, `Failed` ou `Blocked`. |
| **Attempt** | Indique si le résultat a été obtenu dès le premier essai (`1st run`) ou après correction (`1 retry`). |
| **Output / Symptom** | Résumé du livrable vérifié ou description précise de l'erreur rencontrée. |
| **Root Cause & Recommended Fix** | Analyse de la cause profonde de l'échec et action recommandée pour le résoudre. |

---

## Bonnes pratiques

* **Ne pas inventer de skills :** L'orchestrateur ne doit piloter que les skills réellement présents et actifs dans votre environnement.
* **Éviter les doublons :** Si vous possédez une première version (`skill-orchestrator`), désactivez-la dans vos paramètres afin de laisser `skill-orchestrator-v2` gérer vos workflows sans conflit.
