# Décisions Métier Validées — BiblioFlow

Date : 2026-12-02  
Équipe : Collaboration via GitHub  
Statut : Validées et prêtes à commit

---

## M1 — Réservations

**Décision officielle** : Les lecteurs peuvent réserver des ouvrages directement depuis l'espace *Carnet*. Les bibliothécaires reçoivent, valident et gèrent la mise de côté depuis l'espace *Bureau*.

**Portée** :
- Le mode *Carnet* affiche le statut « Réservation en attente » pour les ouvrages réservés par le lecteur.
- La création d'une nouvelle réservation est initiée côté lecteur mais **validée** par le personnel bibliothécaire depuis l'espace Bureau.
- Contradiction M1 levée : la réponse 1B (exclusion réservation en ligne) et la réponse 3B (réservations dans le périmètre) sont désormais compatibles grâce à ce modèle mixte.
- Impact sur les interfaces : C4 (carnet lecteur) inclut l'affichage des réservations ; aucune création de réservation directe n'est proposée dans le mode Carnet sans validation bibliothèque.

**Références** : `design-research.md` §13 M1, §14 Q1 ; `creative-direction.md` §17 Transmission ; `design-innovation.md` §7 Concept, I7, I8.

---

## M3 / M4 — Règles de prêt et retards

**Décision officielle** : Les règles (quotas, durées de prêt, seuils de blocage) sont paramétrables par l'Administrateur. Par défaut : **3 livres maximum pour 21 jours**, blocage automatique des nouveaux emprunts en cas de retard non régularisé (sans gestion de paiement en ligne dans un premier temps).

**Détail** :
- **M3 (Règles de prêt)** : Durées de prêt par défaut à 21 jours, quota de 3 ouvrages simultanés par lecteur, renouvellement possible (paramétrable), blocage des nouveaux emprunts si quota dépassé.
- **M4 (Règles d'amende)** : Barème non figé dans l'interface — paramétré par l'administrateur via la "Feuille de règles annotée" (C6). Pas de montant inventé dans le design. Par défaut : calcul au jour, plafond éventuel à définir par la suite. Paiement encaissé uniquement au comptoir (pas de régulation en ligne pour v1).
- **Blocage automatique** : Si un lecteur a un retard non régularisé, le système bloque ses nouveaux emprunts jusqu'à régularisation. Aucun nouvel emprunt n'est possible en mode Carnet ni Bureau tant que le retard n'est pas clos.

**Impact sur les propositions** :
- C1 (fiche continue) : les règles de prêt apparaissent en marge ; les échéances sont calculées selon ces règles.
- C3/C5 (marge des exceptions) : les retards et amendes sont expliqués via la marge en référence aux règles M3/M4.
- I7 (marge d'exception) : déclenchée lorsqu'un retard dépasse le seuil ou qu'un dommage est signalé.
- I10 (aperçu d'impact) : l'administrateur peut montrer quelques cas types avant d'appliquer une nouvelle règle.

**Références** : `design-research.md` §13 M3/M4, §14 Q3 ; `design-innovation.md` §5 C1, C3, C5, C6, §9 Interactions I7, I10 ; `creative-direction.md` invariants.

---

## M7 — Équipement au comptoir

**Décision officielle** : Approche **Hybride (Scan-first + Clavier rapide)**. Le mode *Bureau* privilégie le scan code-barres/douchette USB en continu pour les prêts/retours, tout en garantissant une saisie/recherche clavier instantanée si le code est illisible ou absent.

**Détail** :
- Mode *Bureau* (Desktop, personnel) : 
  - Geste dominant : scan code-barres continu (type HID clavier, douchette USB).
  - Si le code est illisible ou absent : champ de saisie clavier s'affiche instantanément en surimpression, sans quête de souris ni déplacement du regard.
  - Historique des derniers codes scannés accessible par touche rapide.
- Mode *Carnet* (Mobile, lecteur) : 
  - Recherche manuelle par titre, auteur, ISBN ou numéro de carte.
  - Scan possible en option si l'appareil dispose d'un lecteur code-barres, sinon saisie clavier.

**Impact sur les propositions** :
- C1 (fiche continue) : I1 (scan d'abord) conditionnée par M7 hybride.
- UX-01 (exigence prêt/retour) : le scan est le mode principal, la saisie clavier est le fallback tolérant.
- Accessibilité M11 : les deux modes (scan et clavier) doivent être atteignables au clavier et avoir desFocus visibles.

**Références** : `design-research.md` §9 M7, §11.2 ; `design-innovation.md` §7 I1, §13 Hypothèses N1.

---

## M9 — Cible technique

**Décision officielle** : Application Web Responsive (React + Tailwind CSS) conçue pour fonctionner aussi bien sur navigateur Desktop/Mobile qu'en PWA ou wrapper desktop léger (Windows/Linux).

**Détail** :
- Stack frontend confirmée : React + Tailwind CSS (déjà dans le brief).
- Responsive : leslayouts, densités et interactions s'adaptent du Desktop (1280px+) au Mobile (360px–1440px).
- PWA : l'application peut être installée sur l'écran d'accueil des appareils mobile/tablet et fonctionne hors connexion limitée (données de base du catalogue).
- Wrapper desktop : légère (Electron ou similaire optionnelle), pas de nouvelle architecture, réutilise le même code Web.
- Pas d'application native Desktop séparée confirmée : le "Desktop" désigne l'usage sur navigateur, pas une fenêtre native distincte.
- Accessibilité : le Web étant la plateforme unique, les conventions d'accessibilité s'appliquent uniformément (WCAG 2.2 AA M11).

**Impact sur les propositions** :
- Tous les concepts (C1–C6, I1–I10) doivent être transposables en interface React/Tailwind sans duplication lourde entre Desktop et Mobile.
- Le mode Bureau et le mode Carnet sont deux expressions de la même interface responsive, pas deux codebases distincts.
- Les micro-interactions et animations doivent respecter `prefers-reduced-motion` et les contrastes AA (M11).

**Références** : `design-research.md` §9 Plateforme, §11.2 ; `creative-direction.md` §6 Compatibilité plateforme ; `design-innovation.md` §13 Adaptation Web et Desktop.

---

## M11 — Accessibilité

**Décision officielle** : Standard officiel fixé à **WCAG 2.2 niveau AA** (contrastes stricts, navigation clavier complète, états non portés uniquement par la couleur).

**Exigences techniques** :
- **Contrastes** : ratio minimum 4.5:1 pour le texte normal, 3:1 pour le texte en gros. Les motifs et les état ne doivent pas réduire le contraste.
- **Navigation clavier** : Toutes les interactions (scan, boutons, formulaires, navigation dans les listes, ouverture de modales) doivent être atteignables via la touche Tab dans un ordre de lecture logique. Focus visible en permanence.
- **États d'interaction** : Chaque état (focus, hover, actif, disabled, erreur, succès) doit être identifiable par la forme et le texte, pas uniquement par la couleur de fond ou de police.
- **Alternatives au mouvement** : Toutes les animations doivent être interruptibles et avoir un équivalent textuel ou fonctionnel lorsqu'elles sont désactivées via `prefers-reduced-motion`.
- **Lisibilité du texte** : Le texte doit rester lisible en zoom (jusqu'à 200%) et avec les réglages d'agrandissement du système.
- **Remplissage de formulaires** : Les libellés doivent rester associés aux champs même en focus. Les messages d'erreur doivent être clairement associés à leur champ et contenir des actions correctives.
- **Contenu dynamique** : Les mises à jour de l'interface (nouvelle entrée de fiche, changement de statut, apparition de la marge d'exception) doivent être annoncées aux technologies d'assistance (lecteurs d'écran).

**Impact sur les propositions** :
- Toutes les présentations d'information (C1–C6) doivent respecter les contrastes AA.
- Aucun statut, bouton ou indication critique ne doit être conveys par la couleur seule.
- Les micro-interactions (I1–I10) doivent avoir des équivalents fonctionnels lorsqu'elles sont réduites.
- Le mode Bureau (dense) et le mode Carnet (aéré) doivent tous deux respecter AA — la densité ne doit pas compromettre l'accessibilité.
- Les retours système (scan réussi, validation, anomalie) doivent être compris sans dépendre de l'animation ou de la couleur.

**Références** : `design-research.md` §12 M11, §12 Exigences UX UX-10 ; `creative-direction.md` §9.8 Anti-direction, §14 Accessibilité transversale ; `design-innovation.md` §14 Accessibilité et prévention des erreurs, §16 Hypothèses M11.

---

## Resumé synthétique

| ID | Décision | Statut clé |
|---|---|---|
| **M1** | Réservations bibliothèque/lecteur modèle mixte | Levée contradiction 1B/3B |
| **M3/M4** | Règles prêt/amende paramétrables par admin | Valeurs par défaut : 3/21j |
| **M7** | Approche hybride scan-first + clavier | Mode Bureau prioritair scan, fallback clavier |
| **M9** | Stack React + Tailwind, Responsive, PWA, Pas de native séparée | Interface unique Desktop/Mobile |
| **M11** | WCAG 2.2 AA standard officiel | Pas d'info-couleur-seule, clavier complet, animations alternatives |

Toutes les propositions de `design-innovation.md` sont construites en respectant ces 5 décisions validées par l'équipe, sans les remettre en question.