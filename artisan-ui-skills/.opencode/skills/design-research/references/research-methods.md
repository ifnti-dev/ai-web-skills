# UX RESEARCH METHODS

Ce document détaille les méthodes opérationnelles utilisées par la
compétence `design-research`. Le `SKILL.md` fixe les règles ; ce fichier
fournit les procédures d'application.

## 1. USER INTERVIEW

Objectif : comprendre les besoins, les motivations, les difficultés et
les expériences des utilisateurs.

Principes :

- Poser des questions ouvertes.
- Éviter les questions orientées.
- Demander des exemples concrets.
- S'intéresser aux expériences réelles.
- Ne pas suggérer les réponses.
- Ne jamais inventer ni reconstituer un entretien qui n'a pas eu lieu.

Exemple :

Au lieu de demander :
« Aimeriez-vous avoir un tableau de bord ? »

Demander :
« Comment consultez-vous actuellement les informations dont vous avez
besoin ? »

Traçabilité : indiquer qui a été interrogé (rôle, pas identité
personnelle), quand, et quelles informations ont été confirmées. Sans
entretien réel, écrire « Aucun entretien réalisé : profils fondés sur le
brief ».

## 2. TASK ANALYSIS

Objectif : comprendre comment un utilisateur accomplit une tâche.

Pour chaque tâche, identifier :

- Le déclencheur.
- L'objectif.
- Les étapes.
- Les informations nécessaires.
- Les décisions à prendre.
- Les erreurs possibles.
- Le résultat attendu.
- La fréquence estimée ou inconnue.
- L'importance.
- Les conséquences d'une erreur.

Exemple :

Tâche : enregistrer une nouvelle ressource.

1. Accéder à la gestion des livres.
2. Demander l'ajout d'un livre.
3. Saisir les informations.
4. Vérifier les informations.
5. Enregistrer.
6. Vérifier le résultat.

Les fréquences et importances non fournies sont des hypothèses à
signaler. Elles alimentent la priorisation MoSCoW (section 7).

## 3. COMPETITIVE ANALYSIS

Objectif : étudier les solutions existantes dans le même domaine.

Analyser :

- Les fonctionnalités.
- Les parcours utilisateurs.
- Les modes de navigation.
- Les avantages.
- Les limites.
- Les problèmes d'ergonomie.

Important :

Ne pas reproduire les interfaces étudiées. L'objectif est de comprendre
les conventions du domaine et d'identifier des possibilités
d'amélioration. Documenter les sources réellement consultées selon la
section 9.

## 4. USER PERSONAS

Objectif : représenter les principaux profils d'utilisateurs à partir
des données disponibles.

Un persona doit contenir :

- Un identifiant.
- Un rôle.
- Des objectifs.
- Des besoins.
- Des difficultés.
- Des habitudes.
- Le contexte d'utilisation.

Ne jamais présenter un persona hypothétique comme une personne
réellement interrogée. Indiquer explicitement « profil type fondé sur le
brief » lorsque c'est le cas.

## 5. USER JOURNEY

Objectif : comprendre les étapes parcourues par un utilisateur pour
atteindre un objectif.

Pour chaque étape :

- Action de l'utilisateur.
- Objectif.
- Point de contact.
- Difficulté éventuelle.
- Besoin d'information.
- Opportunité d'amélioration.

Le parcours décrit l'expérience visée ou observée, pas une maquette. Ne
pas y introduire de choix de couleurs, de composants ou de disposition
graphique.

## 6. RESEARCH QUALITY

Toute recherche doit respecter ces règles :

- Identifier les sources.
- Distinguer les faits des hypothèses.
- Éviter les conclusions non justifiées.
- Privilégier les observations réelles.
- Documenter les incertitudes.
- Adapter les méthodes au projet.
- Ne jamais inventer de résultats d'entretiens, d'observations ou de
  tests.
- Ne jamais inventer de statistiques.
- Distinguer les besoins utilisateurs des solutions envisagées.
- Marquer toute priorité non confirmée comme proposition à valider.
- Suspendre les décisions dépendant d'une contradiction.
- Indiquer les méthodes non utilisées et leurs conséquences sur la
  fiabilité du rapport.

Toutes les méthodes ne sont pas obligatoires pour chaque projet.

## 7. PRIORISATION MOSCOW

Objectif : classer les besoins et fonctionnalités pour guider les
décisions de périmètre, sans inventer les priorités du commanditaire.

Catégories :

- **Must have** : indispensable à la mission du produit. Sans cela, le
  produit est inutilisable, non conforme ou dangereux.
- **Should have** : important et à forte valeur, mais contournable.
- **Could have** : souhaitable, à valeur limitée ou conditionnelle.
- **Won't have** : explicitement exclu du périmètre actuel. Il ne s'agit
  pas d'un report vague, mais d'une exclusion documentée.

Procédure :

1. Lister les besoins et fonctionnalités issus de l'analyse des tâches et
   des profils.
2. Fonder la proposition sur les objectifs confirmés, la criticité, la
   fréquence, les conséquences d'erreur et les contraintes.
3. Attribuer une catégorie à chaque élément.
4. Marquer chaque priorité non confirmée « Proposition — à valider ».
5. Marquer chaque priorité confirmée « Confirmée » avec sa source.
6. Vérifier l'absence d'inflation de Must have.
7. Documenter explicitement les éléments Won't have.
8. Soumettre la priorisation au commanditaire avant de la considérer
   comme définitive.

Modèle :

| ID | Besoin ou fonction | Profil | Justification | Priorité proposée | Statut |
|---|---|---|---|---|---|
| B1 | ... | ... | ... | Must / Should / Could / Won't | Confirmée / Proposition — à valider |

Ne pas confondre priorité métier et ordre de mise en œuvre technique.

## 8. GESTION DES CONTRADICTIONS

Objectif : traiter les informations incompatibles sans choisir
arbitrairement.

Détection : deux informations fournies sont incompatibles, ou une
information contredit une contrainte confirmée.

Procédure :

1. **Identifier** : citer les informations concernées, leur statut et
   leur source.
2. **Qualifier** : contradiction réelle, ambiguïté, information obsolète
   ou différence de périmètre.
3. **Expliquer les conséquences** : profils, tâches, règles métier,
   données, exigences UX, planning.
4. **Poser une question de clarification** précise, avec des options de
   réponse si possible.
5. **Suspendre** les décisions dépendantes et les marquer
   « EN ATTENTE ».
6. **Tracer** la contradiction dans le rapport, la synthèse exécutive et
   les informations manquantes.
7. **Mettre à jour** les statuts après la réponse.

Interdictions :

- Choisir une interprétation sans validation.
- Résoudre la contradiction en silence.
- Présenter une décision suspendue comme validée.
- Masquer une contradiction pour simplifier le rapport.

Modèle :

| ID | Information A | Information B | Nature | Conséquences | Question de clarification | Décisions suspendues | Statut |
|---|---|---|---|---|---|---|---|
| C1 | ... | ... | ... | ... | ... | ... | EN ATTENTE |

## 9. TRAÇABILITÉ DES SOURCES

Objectif : garantir que chaque source est réelle, identifiable et
correctement qualifiée.

Champs obligatoires :

| Champ | Contenu attendu |
|---|---|
| Titre exact | Titre complet |
| Organisme auteur | Organisme ou auteur responsable |
| URL officielle | URL de la source ; ne jamais inventer |
| Section consultée | Section ou chapitre réellement lu |
| Utilité dans l'analyse | Apport précis |
| Date de consultation | Date réelle |
| Statut | Vérifiée ou Référence méthodologique |

Règles :

1. **Vérifiée** : source réellement ouverte et lue, avec date de
   consultation.
2. **Référence méthodologique** : cadre cité comme arrière-plan, sans
   consultation effective. Ne pas indiquer de date de consultation.
3. Si l'accès est impossible, écrire « non consultée dans cette
   session ».
4. Si l'URL officielle est inconnue, écrire « URL à confirmer ».
5. Ne jamais utiliser une source pour justifier une statistique
   inventée.
6. Distinguer les références méthodologiques des informations
   réellement vérifiées.

## 10. NIVEAUX DE PROFONDEUR

Objectif : adapter l'effort de recherche à la complexité du projet.

| Niveau | Critères | Méthodes minimales | Profondeur |
|---|---|---|---|
| Léger | 1 à 2 profils, peu de modules, faible risque | Brief, reformulation, profils, tâches principales, contraintes, hypothèses | Court |
| Standard | Plusieurs modules et profils, enjeux métier réels | Léger + analyse détaillée des tâches, parcours, MoSCoW, contradictions, exigences UX | Complet |
| Approfondi | Nombreux profils ou utilisateurs, fort impact, réglementation, sécurité, accessibilité critique, multi-sites, enjeux financiers | Standard + recherche documentaire vérifiée, analyse concurrentielle, entretiens ou observations si possibles, scénarios d'erreur | Complet + annexes |

Règles :

1. Choisir le niveau au début et le justifier dans le rapport.
2. Réévaluer le niveau si la complexité change.
3. Indiquer les méthodes utilisées et non utilisées.
4. Ne pas revendiquer un niveau approfondi sans moyens de vérification.
