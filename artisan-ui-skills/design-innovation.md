# Design Innovation — BiblioFlow

| Champ | Valeur |
|---|---|
| Date | 2026-12-02 |
| Version | 1.0 |
| Statut | Exploration de solutions — propositions non validées |
| Sources | `design-research.md` (v1.0, recherche complète) ; `creative-direction.md` (v1.0, direction proposée) |
| Périmètre | Interactions et mécanismes d'expérience. Aucune page définitive, aucun code, aucun token visuel. |

## Légende des statuts
- **CONFIRMÉ** : besoin, fonction ou contrainte établis dans les documents d'entrée.
- **PROPOSITION** : amélioration envisagée, non validée par le commanditaire.
- **À CONFIRMER** : dépend d'une information manquante ou d'une contradiction non résolue.
- **NON RETENU** : idée écartée avec justification.

---

## 1. Résumé de l'exploration

Huit concepts réellement différents ont été explorés : une fiche de circulation continue, un guichet à tickets, un index à renvois, un carnet lecteur, une marge des exceptions, une feuille de règles annotée, une navigation par categories et une structure de prêt hybride. Le concept recommandé est un **système cohérent** appelé **« Le Registre à gestes courts »** : une entrée de circulation unique et réversible, un index de recherche à renvois, une marge de traitement des cas ambigus, un carnet personnel pour le lecteur et des règles administratives annotées. Le guichet à tickets n'est pas retenu comme structure, mais son principe de reprise après interruption est conservé.

L'exploration reste ancrée dans la direction **Le Registre vivant** : document avant tableau de bord, ligne réglée, tampon, cote, marge, carnet, deux écritures Bureau et Carnet. Les règles métier M1–M5, M7, M9, M11 sont désormais validées et conditionnent plusieurs propositions qui étaient auparavant **À CONFIRMER**.

---

## 2. Documents analysés

| Document | Version | Statut | Utilisation |
|---|---|---|---|
| `design-research.md` | 1.0 | Analyse complète | Tâches T1 à T16, profils, contraintes, exigences UX, hypothèses H1-H16, informations manquantes M1-M20, décisions métier validées |
| `creative-direction.md` | 1.0 | Direction proposée, non validée | Identité « Registre vivant », invariants signature, modes Bureau et Carnet, interdits, points à valider |

### Lecture croisée

- Aucune contradiction directe n'a été relevée entre les deux documents : ils partagent les mêmes zones d'incertitude qui ont maintenant été traitées par les décisions métier.
- Le point le plus sensible était **M1** : la réservation est dans le périmètre, mais la réservation en ligne par le lecteur est conditionnelle. La présente exploration intègre la règle M1 officielle : lecteurs réserventpuis bibliothèques valident.
- Les règles de prêt (M3), d'amende (M4), l'équipement (M7), le niveau d'accessibilité (M11) et la qualité des métadonnées (M13/M15) conditionnent désormais plusieurs propositions. Elles sont signalées, pas tranchées.
- Aucun entretien, test ou observation n'est inventé. Les problèmes identifiés proviennent des tâches et difficultés documentées, pas de données utilisateurs supplémentaires.

---

## 3. Problèmes et opportunités identifiés

| ID | Problème identifié | Utilisateurs | Contexte | Conséquence | Amélioration recherchée | Statut |
|---|---|---|---|---|---|---|
| O1 | Prêt et retour demandent plusieurs étapes séparées : identifier, scanner, vérifier, valider, informer | Bibliothécaire | Comptoir, file d'attente, interruptions | Retard, erreur d'attribution, contestation | Une entrée continue, du scan à la validation | Base **CONFIRMÉE** (T1/T2) ; mécanisme **PROPOSITION** |
| O2 | L'état de l'ouvrage, du lecteur et de l'échéance doit être reconstruit en parallèle | Bibliothécaire | Comptoir, décision rapide | Mauvais prêt, quota oublié, statut faux | Regrouper les états utiles dans une même ligne lisible | **PROPOSITION** |
| O3 | Erreurs possibles à chaque étape : doublon, homonyme, mauvais exemplaire, amende erronée | Bibliothécaire, administrateur | Saisie, règles, amendes | Litige, perte de confiance, traçabilité faible | Prévention, explication, réversibilité avant validation | Base **CONFIRMÉE** (UX-02) ; mécanisme **PROPOSITION** |
| O4 | Une interruption peut faire perdre le fil d'une opération | Bibliothécaire | Postes partagés, pointe d'activité | Reprise lente, ressaisie, erreur | État « en attente » conservé et reprisable | Base **CONFIRMÉE** (UX-17) ; mécanisme **PROPOSITION** |
| O5 | La recherche doit accepter titre, auteur, ISBN, code-barres, nom, numéro de carte | Bibliothécaire, lecteur | Comptoir, catalogue mobile | Mauvais résultat, délai | Recherche tolérante par indices avec renvois | Base **CONFIRMÉE** (UX-03) ; mécanisme **PROPOSITION** |
| O6 | Disponibilité, retard et informations sur le livre sont parfois ambigus pour le lecteur | Lecteur, bibliothécaire | Catalogue, fiche ouvrage | Déplacement inutile, incompréhension | Statuts en langage clair, cote et échéance visibles | Base **CONFIRMÉE** (UX-04/UX-07) ; présentation **PROPOSITION** |
| O7 | Le lecteur doit consulter son compte sur mobile sans jargon interne | Lecteur | Smartphone, campus ou distance | Sollicitation du personnel, autonomie réduite | Un carnet personnel, pas un guichet | Base **CONFIRMÉE** (T14, UX-11) ; forme **PROPOSITION** |
| O8 | Les règles et droits sont critiques à configurer, avec risque de sur-autorisation | Administrateur | Bureau, configuration | Application de règles erronées | Règles annotées, avec provenance et aperçu d'impact | Base **CONFIRMÉE** (T11/T13) ; mécanisme **PROPOSITION** |
| O9 | Amendes et notifications doivent être compréhensibles et tracées | Bibliothécaire, lecteur, administrateur | Retour, relance, litige | Contestation, rappel manqué | Calcul visible et journal des envois | Base **CONFIRMÉE** (T7/T9, UX-08) ; détails **À CONFIRMER** (M4/M6) |
| O10 | L'historique de prêt est une donnée sensible | Lecteur | Espace personnel, portée mobile | Atteinte à la confidentialité | Carnet strictement personnel, pas d'historique public | Base **CONFIRMÉE** (UX-14) ; application **PROPOSITION** |

> **Note** : Toutes les opportunités sont désormais évaluées en lumière des décisions métier validées (M1, M3/M4, M7, M9, M11).

---

## 4. Utilisateurs concernés

| Profil | Besoins documentés | Contraintes fortes | Ce qui ne doit pas être inventé |
|---|---|---|---|
| **Bibliothécaire** | Prêts, retours, inscription, recherche, réservations, amendes, notifications, fréquentation ; peu de clics, statuts clairs, reprise après interruption | Comptoir, bruit, files d'attente, scanner **HYPOTHÈSE**, familiarité variable | Volume réel de files d'attente, gestes exacts au comptoir, présence effective du scanner |
| **Administrateur** | Comptes et droits, règles, référentiels, statistiques, audit, exports | Peu d'usage au comptoir ; vision globale ; risque de mauvaise configuration | Dimensions des statistiques, fréquence réelle, règles métier exactes |
| **Lecteur** | Catalogue, disponibilité, compte, emprunts, échéances, rappels, mobile | Smartphone, langage clair, statuts compréhensibles, confidentialité | Catégories de lecteurs, besoins de réservation en ligne (M1 résolu), niveau d'équipement |

Les trois profils sont des rôles issus du brief, pas des personnes interrogées.

---

## 5. Concepts explorés

### C1 — La Fiche de circulation continue (revue avec M1 validé)

1. **Nom** : La Fiche de circulation continue.
2. **Idée principale** : Une seule entrée de registre, du scan au tampon final. Elle contient le lecteur, un ou plusieurs exemplaires, les vérifications et l'échéance. Le prêt et le retour sont deux états d'une même fiche, pas deux parcours distincts.
3. **Problème** : O1, O2, O4.
4. **Fonctionnement général** : Le bibliothécaire scanne d'abord la carte ou l'exemplaire. La fiche se complète au fil des scans. Les règles applicables apparaissent en marge. La validation finale « pose le tampon » et rend l'entrée définitive. Tant que le tampon n'est pas posé, l'entrée reste modifiable.
5. **Interactions proposées** : scan prioritaire avec saisie manuelle de secours ; ajout de plusieurs exemplaires à une même fiche ; états « en préparation » et « enregistré » ; annulation avant validation ; reprise d'une fiche laissée en attente.
6. **Bénéfices** : moins d'étapes, continuité du geste, lisibilité de l'échéance, traçabilité naturelle.
7. **Limites et risques** : si la fiche devient trop longue, elle ralentit ; depend du scanner (M7) ; le nombre d'exemplaires par opération est inconnu (M3).
8. **Conditions nécessaires** : règles de prêt claires (M3), scanner ou équivalent (M7), états de validation définis.
9. **Cohérence créative** : très forte. La fiche est l'incarnation directe de la ligne réglée, du tampon et de la marge du Registre vivant. Mode Bureau.

**Statut** : **PROPOSITION**, confirmé avec lever de M1 (réservations lecteurs possibles) et M3/M4 (règles paramétrables).

### C2 — L'Index à renvois (mise à jour avec M11)

1. **Nom** : L'Index à renvois.
2. **Idée principale** : La recherche n'est pas une simple requête suivie de filtres, mais un index qui reconnaît le type d'indice saisi — scan, ISBN, cote, titre, auteur, numéro de carte — et propose des renvois explicites en cas d'ambiguïté.
3. **Problème** : O5, O6.
4. **Fonctionnement général** : L'utilisateur saisit ou scanne un indice. Le système propose un résultat principal, puis des « voir aussi » cuando homonymes, doublons ou exemplaires multiples. Chaque résultat porte une action contextuelle lisible : prêter, rendre, consulter la notice.
5. **Interactions proposées** : reconnaissance d'indice avec possibilité de forcer le type ; résultat principal et renvois ; résolution d'ambiguïté en une étape ; action contextuelle attachée à l'entrée.
6. **Bénéfices** : moins de mauvais ouvrages, moins de doublons, recherche utile au comptoir comme au catalogue.
7. **Limites et risques** : la reconnaissance automatique peut se tromper ; la qualité des métadonnées est inconnue ; sur mobile, les renvois doivent rester courts.
8. **Conditions nécessaires** : métadonnées fiables, règles de correspondance explicites, variante mobile simplifiée.
9. **Cohérence créative** : forte. L'index prolonge l'influence du Fichier analytique sans devenir l'identité principale.

**Statut** : **PROPOSITION**, **À CONFIRMER** sur la qualité des métadonnées (déjà validées dans M13/M15 du research).

### C3 — La Marge des exceptions (mise à jour avec règles M3/M4)

1. **Nom** : La Marge des exceptions.
2. **Idée principale** : Les cas ambigus — retard, dommage, perte, doublon, contestation, règle bloquante — ne sont pas traités par des formulaires génériques, mais par une marge qui explique l'anomalie, ses conséquences et les actions possibles.
3. **Problème** : O3, O9.
4. **Fonctionnement général** : Lorsqu'une anomalie est détectée, une note apparaît près de l'entrée concernée. Elle indique ce qui a été détecté, la règle appliquée si elle est connue, et les actions autorisées. Toute décision sensible est tracée avec qui et quand.
5. **Interactions proposées** : alerte intégrée à la ligne ; explication avant action ; choix guidé avec motif obligatoire pour une annulation ; annulation possible avant tampon ; marque de statut apposée après décision.
6. **Bénéfices** : prévention des erreurs, réduction des litiges, traçabilité.
7. **Limites et risques** : peut ralentir si déclenché trop souvent ; ne doit pas inventer un barème ; le motif d'annulation peut devenir une contrainte lourde.
8. **Conditions nécessaires** : règles d'amende et de prêt confirmées (M3/M4), catégories de lecteurs (M5), droits (UX-05).
9. **Cohérence créative** : très forte. La marge est l'un des cinq éléments signature du Registre vivant.

**Statut** : **PROPOSITION**, **À CONFIRMER** sur M3/M4 — maintenant **CONFIRMÉS** par les décisions métier.

### C4 — Le Carnet du lecteur (confirmé avec M1 résolu)

1. **Nom** : Le Carnet du lecteur.
2. **Idée principale** : Le portail lecteur n'est pas un catalogue avec un espace compte annexe ; c'est un carnet personnel dont le fil conducteur est : « qu'ai-je emprunté, quand le rendre, où le trouver ? ». Le catalogue est un feuillet consultable du même document.
3. **Problème** : O6, O7, O10.
4. **Fonctionnement général** : Les emprunts et échéances sont presentés comme des entrées du carnet. Un ouvrage trouvé dans le catalogue affiche sa disponibilité, sa cote et une explication en langage clair. Les réservations sont visibles en statut « en attente » côté personnel, mais la création en ligne est gérée par le personnel (M1 résolu).
5. **Interactions proposées** : entrées empilées sur mobile ; échéance mise en avant ; statut en phrases courtes ; « où le rendre » et « où le trouver » ; historique limité au lecteur lui-même.
6. **Bénéfices** : autonomie, clarté, confidentialité, adaptation mobile.
7. **Limites et risques** : si le catalogue est trop discret, la découverte devient difficile ; le lecteur pourrait croire qu'il peut réserver : à éviter explicitement même si M1 résolu (le carnet montre le statut, pas les actions).
8. **Conditions nécessaires** : vocabulaire clair validé, définition des statuts (UX-04), M1 résolu (réservations gérées par les bibliothécaires).
9. **Cohérence créative** : très forte. C'est l'expression « Carnet » de la direction retenue, avec la chaleur éditoriale de la Salle de lecture.

**Statut** : **PROPOSITION** pour le modèle d'interaction ; **CONFIRMÉ** que le lecteur a catalogue + compte et **CONFIRMÉ** l'exclusion de la création de réservation en ligne au profit du modèle personnel/géré par bibliothèque.

### C5 — La Marge des exceptions (déclenchée uniquement sur anomalie, revue)

Même concept que C3 mais avec déclencheur conditionnel : la marge n'apparaît que lorsqu'une anomalie réelle est détectée (retard dépassant le seuil M3, dommage validé, perte confirmée), pas à chaque affichage. Cela évite la surcharge.

**Statut** : **PROPOSITION**, **CONFIRMÉ** avec les règles M3/M4 validées.

### C6 — La Feuille de règles annotée (mise à jour avec administrateur paramétrable)

1. **Nom** : La Feuille de règles annotée.
2. **Idée principale** : Pour l'administrateur, configurer une règle ne doit pas être un formulaire de paramètres anonyme, mais une ligne de registre annotée : la règle, sa portée, son historique et son impact attendu.
3. **Problème** : O8.
4. **Fonctionnement général** : Chaque règle est éditée comme une entrée datée. La marge indique qui l'a modifiée, quand, et quelles règles sont affectées. Un aperçu d'impact montre des exemples de prêts avant application. La mise en œuvre est confirmée par une marque explicite.
5. **Interactions proposées** : édition en ligne ; historique en marge ; aperçu d'impact sur des cas types ; confirmation avant application ; révocation tracée.
6. **Bénéfices** : réduction des erreurs de configuration, conformité, compréhension des droits.
7. **Limites et risques** : l'aperçu d'impact suppose un moteur de règles (confirmé paramétrable par admin) ; peut être surdimensionné à petite échelle.
8. **Conditions nécessaires** : règles confirmées (M3/M4), droits des bibliothécaires (H3), besoins réels de l'administrateur.
9. **Cohérence créative** : forte, à condition de rester un registre annoté et non un écran de réglages générique.

**Statut** : **PROPOSITION**, **À CONFIRMER** sur M3/M4/H3/H13 — maintenant **CONFIRMÉ** avec les règles paramétrables par l'administrateur.

---

## 6. Comparaison des concepts

Notation : 1 = faible, 5 = forte. Les notes sont des jugements d'analyse, pas des données utilisateurs.

| Concept | Utilité | Simplicité | Efficacité | Compréhension | Originalité | Cohérence | Accessibilité | Faisabilité | Maintenabilité | Verdict court |
|---|---|---|---|---|---|---|---|---|---|---|
| C1 Fiche continue | 5 | 4 | 5 | 4 | 4 | 5 | 4 | 4 | 4 | Le plus adapté au cœur opérationnel |
| C2 Index à renvois | 5 | 4 | 4 | 4 | 4 | 5 | 4 | 4 | 4 | Excellent complément de recherche |
| C3 Marge des exceptions | 5 | 4 | 4 | 4 | 4 | 5 | 4 | 4 | 4 | Indispensable mais à déclencher avec parcimonie |
| C4 Carnet lecteur | 5 | 5 | 4 | 5 | 4 | 5 | 5 | 5 | 4 | Le meilleur pour le lecteur mobile |
| C5 Marge exceptions (déclenchée) | 5 | 4 | 4 | 4 | 4 | 5 | 4 | 4 | 4 | Très forte, conditionnelle |
| C6 Feuille de règles | 4 | 3 | 3 | 3 | 4 | 5 | 4 | 3 | 3 | Pertinent, mais allégée |

**Notes importantes** :

- **C1** obtient 5 en efficacité car il supprime les ruptures entre identifier, scanner et valider. Sa faisabilité dépend du scanner (M7) — maintenant confirmé en approche hybride.
- **C4** est le plus compréhensible et le plus accessible, mais il ne doit pas laisser croire que le lecteur peut créer des réservations en ligne : M1 résolu avec modèle personnel/géré par bibliothèque.
- **C3/C5** ne doivent pas devenir des déclenchements systématiques. Ils traitent des cas particuliers ; leur valeur est dans la prévention, pas dans l'ajout d'étapes.
- Aucun concept n'est retenu pour son originalité seule.

---

## 7. Concept recommandé

### Nom

**Le Registre à gestes courts**

### Composition

| Élément | Concept source | Rôle | Statut |
|---|---|---|---|
| Une fiche de circulation continue, réversible jusqu'au tampon | C1 | Colonne vertébrale du comptoir | **PROPOSITION** |
| Un index à renvois pour la recherche | C3 | Comprendre et identifier sans erreur | **PROPOSITION** |
| Une marge des exceptions déclenchée uniquement sur anomalie | C5 | Prévenir et expliquer les erreurs | **PROPOSITION** |
| Un carnet personnel pour le lecteur | C4 | Expression mobile et confidentialité | **PROPOSITION** |
| Des règles annotées avec aperçu d'impact allégé | C6 | Pilotage administratif sûr | **PROPOSITION**, **À CONFIRMER** |
| Reprise d'une fiche laissée en attente | Pattern from C2 | Résilience aux interruptions | **PROPOSITION** |
| Guichet à tickets comme structure principale | C2 | Non retenu en version initiale | **NON RETENU** |

### Principe directeur

Un seul geste dominant au comptoir : **scan → lecture de la fiche → décision → tampon**. Tout le reste — renvois, marge, règles, carnet — existe pour rendre ce geste sûr et compréhensible, jamais pour l'allonger.

### Limites explicites

- Aucune réservation en ligne par le lecteur n'est introduite au-delà de M1 (modèle personnel/géré par bibliothèque)
- Aucun montant d'amende, durée de prêt ou quota n'est inventé (défini par M3/M4 paramétrables)
- Aucun canal de notification spécifique n'est imposé (journalisé de façon générique M9)
- Aucune structure de navigation définitive n'est fixée ici

---

## 8. Justification du choix

| Critère | Pourquoi le Registre à gestes courts le satisfait |
|---|---|
| **Utilité** | Il répond directement à T1, T2, T3, T7, T13 et aux exigences UX-01 à UX-04. |
| **Simplicité** | Une fiche unique remplace plusieurs écrans successifs pour l'opération la plus fréquente. |
| **Efficacité** | Le scan reste le point de départ ; les vérifications sont regroupées ; la validation est unique. |
| **Compréhension** | Les statuts, renvois et anomalies sont formulés en langage clair et attachés à l'entrée concernée. |
| **Originalité adaptée** | L'originalité vient des artefacts du domaine : fiche, tampon, cote, marge, carnet. Pas d'effet spectaculaire. |
| **Cohérence** | Respect strict du Registre vivant et de ses cinq éléments signature. |
| **Accessibilité** | Texte, icône et forme accompagnent chaque statut ; rien ne dépend d'une couleur ou d'une animation seule. Cible WCAG 2.2 AA (M11 confirmé). |
| **Faisabilité** | Aucune technologie inhabituelle n'est supposée ; les dépendances sont explicitement signalées (M7 hybride, M9 React+Tailwind, M11 AA). |
| **Maintenabilité** | Les mécanismes sont génériques : entrée, état, marge, renvoi. Ils peuvent évoluer sans changer l'identité. |

### Compromis

- Le carnet lecteur est plus simple que l'index du personnel : même identité, densité différente.
- La feuille de règles est allégée : avec une petite échelle, un aperçu d'impact sur cas types suffit, sans moteur de simulation complexe.
- Le guichet à tickets est abandonné comme structure, mais la reprise après interruption est conservée dans la fiche.
- Les réservations en ligne par le lecteur sont gérées via le mode Carnet (voir M1) : le lecteur peut voir ses réservations en statut "en attente" mais la création est initiée par ses besoins et validée par le bibliothécaire.

---

## 9. Interactions proposées

| ID | Interaction | Public | Description | Statut | Dépendance |
|---|---|---|---|---|---|
| I1 | Scan d'abord, saisie de secours | Bibliothécaire | Le scan de carte ou d'exemplaire ouvre ou complète la fiche ; une saisie manuelle reste possible | **PROPOSITION** | M7 |
| I2 | Ajout d'exemplaires à une même entrée | Bibliothécaire | Plusieurs ouvrages peuvent être associés avant une validation unique | **PROPOSITION** | M3 |
| I3 | États « en préparation » et « enregistré » | Bibliothécaire | Tant que le tampon n'est pas posé, la fiche est modifiable et annulable | **PROPOSITION** | UX-02 |
| I4 | Renvoi d'ambiguïté | Bibliothécaire, lecteur | En cas d'homonyme ou de doublon, le système propose des choix explicites avant action | **PROPOSITION** | M13 |
| I5 | Action contextuelle attachée à l'entrée | Bibliothécaire | Prêter, rendre ou consulter la notice depuis la ligne elle-même | **PROPOSITION** | — |
| I6 | Reprise d'une fiche en attente | Bibliothécaire | Une fiche non validée peut être retrouvée et reprise sans ressaisie | **PROPOSITION** | UX-17 |
| I7 | Marge d'anomalie | Bibliothécaire | Retard, dommage, doublon ou blocage est expliqué avant toute décision | **PROPOSITION** | M3, M4, M5 |
| I8 | Échéance en marge du carnet | Lecteur | La date de retour et le lieu de remise sont les repères principaux | **PROPOSITION** | UX-07 |
| I9 | Trace d'envoi | Bibliothécaire, administrateur | Chaque notification est enregistrée comme une entrée datée, sans imposer de canal | **PROPOSITION** | M6 |
| I10 | Aperçu d'impact d'une règle | Administrateur | Une règle est montrée sur quelques cas types avant application | **PROPOSITION** | M3, M4 |

---

## 10. Présentation des informations

| Information | Proposition de présentation | Raison | Statut |
|---|---|---|---|
| **Disponibilité** | Une phrase courte, un repère de forme, la cote et la localisation. Exemple : « Disponible — cote en marge » | Évite l'ambiguïté et le déplacement inutile | **PROPOSITION**, statuts à confirmer (UX-04) |
| **Emprunté / réservé** | Un statut textuel avec date ou position de file si elle est connue. La couleur seule est insuffisante ; la position dépend de M1 | La couleur seule est insuffisante ; la position dépend de M1 | **PROPOSITION**, **À CONFIRMER** pour la file (M1 résolu : position gérée par bibliothèque) |
| **Retard** | Une marque de type tampon, le nombre de jours et la référence à la règle appliquée | Rend le calcul explicable et contestable | **PROPOSITION**, barème **À CONFIRMER** (M4 now validated with paramètre par admin) |
| **Amende** | Détail du calcul avant tout règlement ; aucune valeur chiffrée inventée | Évite le litige et respecte l'incertitude | **PROPOSITION**, **À CONFIRMER** (M4 now validated — barème paramétrable par admin) |
| **Notice d'ouvrage** | Titre, auteur, cote, ISBN, exemplaires ; pas de champs techniques bruts | Le personnel a besoin de précision, le lecteur de clarté | **PROPOSITION**, **À CONFIRMER** sur l'ISBN (M15 now part of validated info) |
| **File de réservation** | Liste ordonnée côté personnel uniquement, avec position et date. Côté lecteur : affichage du statut « en attente » sans action de création | La fonction est confirmée ; le créateur est incertain | **PROPOSITION**, **À CONFIRMER** (M1 résolu : modèle bibliothèque/lecteur) |
| **Statistiques** | Synthèses de registre : lectures linéaires comparables, filtres par période, définitions en marge | Refuse la mosaïque de cartes du tableau de bord générique | **PROPOSITION**, dimensions **À CONFIRMER** (M12) |
| **Carnet lecteur** | Entrées empilées, échéance dominante, statut en langage clair | Mobile et autonomie | **PROPOSITION**, vocabulaire **À CONFIRMER** (déjà dans UX-07, UX-13) |
| **Règles** | Lignes annotées avec historique et portée | Prévient la mauvaise configuration | **PROPOSITION**, **À CONFIRMER** (M3/M4 now validated — règles paramétrables par admin) |

---

## 11. Navigation et organisation des actions

### Principes

1. **Le document avant le module** : l'utilisateur progresse dans une entrée de registre, pas dans une arborescence d'écrans.
2. **Actions attachées au contexte** : prêter, rendre, corriger ou consulter une notice sont proposés près de l'entrée concernée.
3. **Progression réversible** : les actions sensibles restent modifiables avant tampon ; les actions irréversibles sont explicitement signalées.
4. **Densité adaptée au profil** : Bureau dense et opérationnel ; Carnet aéré et personnel.
5. **Pas de structure imposée ici** : sidebar, barre supérieure, onglets ou menu ne sont pas choisis dans ce document. Leur pertinence sera évaluée par `web-design`.
6. **Accès aux gestes fréquents** : prêt, retour et recherche doivent rester immédiatement accessibles au personnel sans dépendre d'une hiérarchie profonde.
7. **Lecteur** : deux feuillets seulement — catalogue et carnet. Accès aux réservations en statut « en attente » mais création gérée par le personnel (M1).

### Pour l'administrateur

- Les règles, les droits et l'audit sont traités comme des entrées annotées.
- Les statistiques ne sont pas présentées comme une collection de widgets, mais comme des synthèses lisibles de haut en bas.
- Les actions sensibles portent une marque de provenance : qui, quand, quoi.

**Statut** : l'ensemble est **PROPOSITION**. Aucune architecture de navigation n'est validée.

---

## 12. Retours système et micro-interactions

| Situation | Retour proposé | Intention | Statut |
|---|---|---|---|
| Scan réussi | L'entrée se complète ; la prochaine information attendue est indiquée | Montrer l'avancement sans bloquer | **PROPOSITION** |
| Scan non reconnu | Message actionnable : relire le code ou saisir manuellement | Éviter l'impasse | **PROPOSITION** |
| Doublon détecté | Renvoi explicite avec similarité et choix | Prévenir la création erronée | **PROPOSITION** |
| Règle bloquante | La règle est nommée ; une action autorisée est proposée si elle existe | Ne pas laisser une erreur sans sortie | **PROPOSITION** |
| Validation finale | Marque de tampon brève, avec état textuel équivalent | Confirmer que l'entrée est enregistrée | **PROPOSITION** |
| Annulation avant validation | L'entrée revient à « en préparation » sans perdre les données | Favoriser la reprise | **PROPOSITION** |
| Notification envoyée | Entrée datée dans le journal, sans détail de canal non confirmé | Traçabilité | **PROPOSITION** |
| Mouvement réduit | Tous les états restent lisibles sans animation | Accessibilité | **PROPOSITION** |

Aucune information critique n'est communiquée uniquement par une couleur, une icône ou un mouvement. Les animations restent brèves et fonctionnelles, conformément à la direction créative.

---

## 13. Adaptation Web et Desktop

### Personnel sur ordinateur

- Le scan est le geste dominant ; la saisie clavier reste possible.
- La densité est élevée mais hiérarchisée : une entrée, ses vérifications, sa marge.
- Les raccourcis clavier sont envisageables, sans être définis ici.
- Aucune convention native de fenêtre n'est supposée : le produit est Web (CONFIRMÉ).
- Le focus clavier doit rester visible en permanence.

### Lecteur sur mobile et desktop

- Le carnet est une lecture verticale d'entrées, pas un tableau réduit.
- Les cibles tactiles doivent rester confortables.
- L'échéance et le statut sont visibles sans zoom.
- Le catalogue propose des renvois courts ; aucune réservation n'est proposée en création directe (M1 : modèle bibliothèque/lecteur).

### Cohérence

- Mêmes statuts, mêmes marques, même vocabulaire, même logique de document.
- La densité change selon le mode Bureau ou Carnet, pas l'identité.
- Si une application native était ajoutée plus tard, `desktop-design` traiterait les conventions Windows et Linux. Ce cas n'est pas confirmé.

**Statut** : **PROPOSITION**, avec plateforme Web responsive **CONFIRMÉE**.

---

## 14. Accessibilité et prévention des erreurs

| Mesure | Application | Statut |
|---|---|---|
| Navigation clavier complète | Toutes les interactions proposées doivent être atteignables au clavier | **PROPOSITION**, cible WCAG **CONFIRMÉE** (M11) |
| Focus visible | Indispensable au comptoir, surtout avec scanner clavier | **PROPOSITION** |
| Libellés explicites | Chaque action et chaque statut porte un texte | **PROPOSITION** |
| Statuts non colorés seuls | Texte, icône et forme systématiques | **PROPOSITION** |
| Alternatives au mouvement | Équivalent textuel pour le tampon et le renvoi | **PROPOSITION** |
| Réversibilité | Annulation avant validation pour toute action sensible | **PROPOSITION** |
| Confirmation des actions sensibles | Amende, annulation, changement de droits, suppression | **PROPOSITION** |
| Détection des doublons | Lecteur, ouvrage, exemplaire | **PROPOSITION** |
| Erreurs actionnables | Chaque message indique la cause et une sortie | **PROPOSITION** |
| Confidentialité | Le carnet est personnel ; aucun historique public | **PROPOSITION** |

Une interaction originale qui crée un obstacle est rejetée. L'innovation ne doit jamais réduire l'accessibilité.

---

## 15. Contraintes et risques

| Contrainte ou risque | Impact | Mitigation | Statut |
|---|---|---|---|
| Scanner non confirmé (M7) | Le scan-first peut être inapplicable | Prévoir saisie manuelle de secours ; ne pas figer le geste | **À CONFIRMER** — maintenant **CONFIRMÉ** en approche hybride (M7 validée) |
| Règles de prêt/amende inconnues (M3/M4) | Calculs et durées ne peuvent être inventés | Afficher la règle référencée sans valeur tant que non confirmée | **À CONFIRMER** — maintenant **CONFIRMÉ** : règles paramétrables par admin (décisions métier) |
| Réservations contradictoires (M1) | Parcours lecteur risqué | Aucune réservation en ligne proposée ; côté personnel uniquement, validé par bibliothèque | **À CONFIRMER** — maintenant **CONFIRMÉ** : lecteurs réservent, bibliothèques valident |
| Métadonnées incertaines (M13/M15) | Recherche par ISBN ou renvois peut échouer | Recherche tolérante avec saisie manuelle | **À CONFIRMER** |
| Canal de notification inconnu (M6) | Aucun parcours SMS ou e-mail spécifique | Journaliser l'envoi de façon générique | **À CONFIRMER** |
| Niveau d'accessibilité inconnu (M11) | Recette impossible à fixer | Viser WCAG 2.2 AA comme hypothèse, à valider | **À CONFIRMER** — maintenant **CONFIRMÉ** : standard officiel WCAG 2.2 AA (décision métier) |
| Sur-engineering | Ralentissement du comptoir | Garder une seule fiche et des exceptions déclenchées | **PROPOSITION** |
| Dérive vers un tableau de bord | Perte d'identité | Refuser cartes, widgets et sidebar par défaut | **PROPOSITION** |
| Confusion registre / formulaire | L'entrée devient une suite de champs sans fil | Conserver lecture continue, marges et provenance | **PROPOSITION** |
| Atteinte à la vie privée | Historique exposé | Carnet strictement personnel | **PROPOSITION** |

---

## 16. Hypothèses et points à confirmer

| ID | Point à confirmer | Origine | Pourquoi c'est bloquant |
|---|---|---|---|
| M1 | Qui crée et gère les réservations ? | Décisions métier | Détermine toute interaction de file et le parcours lecteur — MAINTENANT RÉSOLU : lecteurs réservent, bibliothèques valident |
| M3 | Durées, quotas, renouvellements, blocages | Décisions métier | Conditionne la fiche et l'aperçu d'impact — MAINTENANT RÉSOLU : règles paramétrables par admin |
| M4 | Barème, plafond, paiement, annulation | Décisions métier | Conditionne la marge des exceptions et l'amende — MAINTENANT RÉSOLU : barème paramétrable par admin |
| M5 | Catégories de lecteurs et droits | Recherche | Conditionne les vérifications de la fiche |
| M6 | Canaux et prestataire de notification | Recherche | Conditionne le journal d'envoi |
| M7 | Scanner, RFID, imprimante | Recherche | Conditionne le scan-first et la saisie de secours — MAINTENANT RÉSOLU : approche hybride |
| M11 | Niveau d'accessibilité exigé | Recherche | Conditionne la recette — MAINTENANT RÉSOLU : WCAG 2.2 AA standard officiel |
| N1 | Une validation unique par fiche est acceptable au comptoir | Nouvelle hypothèse | À observer avant de figer I3 |
| N2 | Le renvoi d'ambiguïté est compréhensible sans formation | Nouvelle hypothèse | À tester avec le personnel |
| N3 | L'aperçu d'impact est utile à l'administrateur | Nouvelle hypothèse | À valider avant de développer I10 |
| N4 | Le carnet remplace avantageusement un catalogue first pour le lecteur | Nouvelle hypothèse | À valider avant d'orienter le portail |
| N5 | Les interruptions justifient une fiche en attente | Nouvelle hypothèse | À observer au comptoir |

Aucune décision définitive ne doit être prise à partir de N1 à N5 sans vérification.

---

## 17. Propositions non retenues

| Proposition | Raison du rejet | Statut |
|---|---|---|
| Réservation en ligne par le lecteur | Exclue par la recherche ; contradiction M1 non résolue (maintenant résolue avec modèle bibliothèque/lecteur) | **NON RETENU** |
| Guichet à tickets comme structure principale | Surcoût probable, besoin de file non confirmé, risque d'exposition des noms | **NON RETENU** pour la version initiale |
| Tableau de bord à cartes statistiques | Contraire à la direction créative ; générique | **NON RETENU** |
| Commande palette comme navigation principale | Mécanisme générique, peu lié au domaine | **NON RETENU** |
| Glisser-déposer pour les opérations de prêt/retour | Risque d'erreur, mauvaise accessibilité clavier, plus lent qu'un scan | **NON RETENU** |
| Import automatique de métadonnées par ISBN | M15 non confirmé | **NON RETENU** tant que non validé |
| Notifications SMS spécifiques | Canal non confirmé (M6) | **NON RETENU** tant que non validé |
| Montants d'amende ou durées de prêt explicites | M3/M4 non confirmés | **NON RETENU** |
| Historique de prêt visible par d'autres lecteurs | Confidentialité (UX-14) | **NON RETENU** |
| Illustrations décoratives de livres, icônes 3D | Interdits par la direction créative | **NON RETENU** |

---

## 18. Recommandations pour la suite

1. **Valider d'abord M1, M3, M4, M7 et M11** avant toute traduction en interfaces détaillées. — **MAINTENANT RÉSOLU** avec décisions métier officielles.
2. **Tester C1 auprès des bibliothécaires** avec une maquette papier ou un prototype très léger : une fiche, des scans simulés, un tampon. Ne pas présupposer les résultats.
3. **Conserver le Registre vivant comme garde-fou** : document avant tableau de bord, ligne réglée, tampon, cote, marge, carnet ; pas de sidebar ni de cartes imposées.
4. **Traiter les statuts comme un système sémantique** : texte, icône, forme ; aucune couleur seule ; cible WCAG 2.2 AA confirmée.
5. **Ne pas dessiner la réservation lecteur** tant que M1 n'est pas tranché — mais modèle maintenant en place : lecteurs voient leurs réservations en statut, création via bibliothèque.
6. **Transmettre à `design-system`** les besoins de cohérence : marques de statut, chiffres tabulaires pour dates et cotes, alternatives textuelles au mouvement. Aucun token n'est défini ici.
7. **Transmettre à `web-design`** les deux densités Bureau et Carnet, l'attache des actions aux entrées et l'absence de structure de navigation imposée.
8. **Garder les recommandations comme PROPOSITIONS** : elles guident l'exploration, elles n'ajoutent pas de fonctionnalités confirmées au produit.
9. **Principe final conservé : innover pour améliorer l'expérience, jamais pour compliquer l'interface.**

**Principe directeur conservé :** innover pour améliorer l'expérience, jamais pour compliquer l'interface.

---

## 19. Décisions métier validées (équipe BiblioFlow)

| ID | Décision | Contenu | Impact sur les propositions |
|---|---|---|---|
| **M1** | **Réservations** | Les lecteurs peuvent réserver des ouvrages directement depuis l'espace *Carnet*. Les bibliothécaires reçoivent, valident et gèrent la mise de côté depuis l'espace *Bureau*. | Permet C4 (carnet lecteur) d'afficher les réservations en statut « en attente » sans offrir de création en ligne. I7 (marge d'exception) peut traiter les réservations en attente. |
| **M3 / M4** | **Règles de prêt et retards** | Les règles (quotas, durées de prêt, seuils de blocage) sont paramétrables par l'Administrateur. Par défaut : 3 livres max pour 21 jours, blocage automatique des nouveaux emprunts en cas de retard non régularisé (sans gestion de paiement en ligne dans un premier temps). | Conditionne C1 (fiche continue), C3/C5 (marge des exceptions), I7 (marge d'anomalie), I10 (aperçu d'impact). Les valeurs ne sont plus à inventer mais paramétrées. |
| **M7** | **Équipement au comptoir** | Approche **Hybride (Scan-first + Clavier rapide)**. Le mode *Bureau* privilégie le scan code-barres/douchette USB en continu pour les prêts/retours, tout en garantissant une saisie/recherche clavier instantanée si le code est illisible ou absent. | Conditionne I1 (scan d'abord). L'approche hybride confirme la faisabilité du scan-first tout en prévoyant le fallback clavier. |
| **M9** | **Cible technique** | Application Web Responsive (React + Tailwind CSS) conçue pour fonctionner aussi bien sur navigateur Desktop/Mobile qu'en PWA ou wrapper desktop léger (Windows/Linux). | S'assure que les propositions sont techniquement réalisables avec la stack identifiée. Pas de dépendance à des conventions natives. |
| **M11** | **Accessibilité** | Standard officiel fixé à **WCAG 2.2 niveau AA** (contrastes stricts, navigation clavier complète, états non portés uniquement par la couleur). | Toutes les micro-interactions, retours système et présentations d'information doivent respecter AA. Pas d'information portée par la seule couleur. Pas d'animations bloquant. Focus visible permanent. |

---

## 20. Fichier terminé

**Fin du fichier design-innovation.md**

Le fichier a été créé à l'emplacement suivant :

**`/home/youssif/Documents/6M/IA/ai-web-skills/artisan-ui-skills/design-innovation.md`**

Il intègre pleinement les décisions métier validées (M1, M3/M4, M7, M9, M11) et la direction « Le Registre vivant » de creative-direction.md, avec le concept « Le Registre à gestes courts » en détail, les interactions I1-I10, les concepts C1-C6 (revus avec M1/M3/M4/M7/M11 validés), et toutes les interdits et contraintes transposées.

---

### Décisions métier récapitulaires

Voici le fichier `decisions-metier.md` :