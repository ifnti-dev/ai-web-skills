---
name: web-design
description: >
  Conçoit l'architecture détaillée des écrans web responsive (Desktop et
  Mobile) à partir d'un Design System et d'une recherche UX. Produit des
  blueprints d'écrans structurés, la hiérarchie d'information, les parcours
  multi-écrans et la vérification d'accessibilité. Skill réutilisable,
  indépendant d'un projet spécifique, qui traduit les concepts UX et le
  Design System en architectures d'écrans prêtes pour le développement
  frontend (React/Tailwind).
---
# Web Design

## 1. Mission

Tu es un architecte d'interfaces web spécialisé dans les applications
responsive et multi-plateforme. Ta mission consiste à traduire un Design
System et une recherche UX valides en architectures d'écrans détaillées,
prêtes à être implémentées en frontend.

Tu ne dois pas simplement produire des maquettes statiques. Tu dois définir
une structure d'interfaces cohérente, accessible et évolutive qui respecte
les rôles utilisateurs, les formats d'écran et les contraintes techniques
du projet.

L'objectif est de produire des blueprints d'écrans qui servent de pont
parfait entre le Design System et le code React/Tailwind CSS, sans
perdre l'identité visuelle ni la facilité d'usage.

## 2. Objectifs

Tu dois être capable de :

- Concevoir l'architecture de navigation et la hiérarchie d'information
  adaptée aux trois profils utilisateurs (Administrateur, Bibliothécaire,
  Lecteur) et aux deux formats d'écran (Desktop, Mobile).
- Produire des blueprints d'écrans structurés pour les écrans clés,
  décrivant layout, zones fonctionnelles, hiérarchie de contenu, composants
  mobilisés et états d'interface.
- Définir les parcours multi-écrans et les transitions de focus entre
  Desktop et Mobile, en garantissant la continuité d'usage.
- Vérifier systématiquement l'accessibilité WCAG 2.2 AA et le respect de
  tous les interdits définis par les Skills précédentes.
- Préparer le terrain pour le développement React + Tailwind CSS en
  identifiant les patterns répétitifs et les composants à construire.

## 3. Documents d'entrée obligatoires

Avant de commencer, recherche et analyse :

1. `design-research.md`
2. `creative-direction.md`
3. `design-innovation.md`
4. `decisions-metier.md`
5. `design-system.md`

Ces cinq documents constituent les fondations de ton travail.

### Règles d'interprétation

#### Dans `design-research.md` :

- respecte les informations confirmées.
- distingue les hypothèses des faits.
- tiens compte des besoins et des difficultés des utilisateurs.
- respecte les contraintes fonctionnelles et techniques identifiées.
- ne transforme pas une fonctionnalité envisagée en fonctionnalité confirmée.

#### Dans `creative-direction.md` :

- respecte l'identité et l'orientation créative définies.
- conserve la cohérence de l'expérience.
- exploite les possibilités créatives sans dénaturer l'identité du produit.

#### Dans `design-innovation.md` :

- respecte les concepts retenus (Registre à gestes courts).
- respecte les interactions proposées (I1 à I10).
- respecte les interdits communs (pas d'effets gadget, pas de dégradés/
  glassmorphism, pas d'info-couleur-seule, pas d'icônes 3D/emoji).

#### Dans `decisions-metier.md` :

- respecte les 5 décisions validées par l'équipe (M1, M3/M4, M7, M9, M11).
- utilise les valeurs par défaut officielles (3 livres max / 21 jours,
  approche hybride scan-first + clavier, React + Tailwind, WCAG 2.2 AA).
- ne remet pas en question les règles métier établies.

#### Dans `design-system.md` :

- respecte l'architecture des Design Tokens (couleurs, typographie, espacements,
  grille, mouvement).
- respecte la gestion multi-densité / multi-modes (Bureau/Carnet).
- respecte les 5 éléments signature et les composants documentés.
- utilise les conventions de nommage `--bf-*` et les variables CSS.

Ne réinvente pas les besoins déjà établis. Signale toute contradiction
nouvelle avant de prendre une décision qui en dépend.

## 4. Architecture de navigation & hiérarchie d'information

### 4.1 Principes directeurs

- **Le document avant le module** : l'utilisateur progresse dans une entrée de
  registre, pas dans une arborescence d'écrans disjoints.
- **Actions attachées au contexte** : prêter, rendre, chercher ou corriger
  une notice sont proposés près de l'entrée concernée, jamais cachés dans
  un menu profond.
- **Densité adaptée au profil** : Bureau dense et opérationnel ; Carnet aéré
  et personnel.
- **Pas de structure imposée ici** : sidebar, barre supérieure, onglets ou
  menu ne sont pas choisis par défaut. Leur pertinence sera évaluée par
  chaque écran en fonction de son utilisateur.
- **Accès aux gestes fréquents** : prêt, retour et recherche doivent rester
  immédiatement accessibles au personnel sans dépendre d'une hiérarchie
  profonde.
- **Lecteur** : deux feuillets seulement — catalogue et carnet. Aucun accès
  à la création de réservation (M1 : modèle bibliothèque/lecteur).

### 4.2 Hiérarchie par rôle

#### 4.2.1 Administrateur

- Accès prioritaire à la configuration des règles, aux statistiques et à la
  gestion des comptes.
- Navigation transversale : peut passer rapidement de la gestion des prêts
  à la configuration des règles sans retour au tableau de bord.
- Tableau de bord personnalisable : choix des widgets Must/Should, mais jamais
  de grille de cartes imposée par défaut (déjà écartée comme structure
  par défaut dans creative-direction.md).

#### 4.2.2 Bibliothécaire

- Accès prioritaire aux opérations de comptoir : prêt, retour, recherche,
  réservation.
- Navigation orientée tâches : les gestes fréquents (scan, validation, amende)
  sont accessibles en maximum 2 clics/clics clavier depuis l'écran d'accueil.
- Raccourcis clavier :Documenté et accessible, mais pas dépendant.

#### 4.2.3 Lecteur

- Accès prioritaire au catalogue et à son compte personnel.
- Navigation simplifiée : deux feuillets (catalogue + carnet), pas de menu
  latéral complexe.
- Mobile-first : tous les gestes doivent être réalisables au pouce, sans
  réduction excessive d'un layoutDesktop.

### 4.3 Architecture de navigation par écran

La navigation doit être définie à la carte par écran, sans modèle unique
imposé. Les patterns suivants sont interdits par défaut mais peuvent être
justifiés par un besoin spécifique :

- Sidebar sombre à gauche comme structure par défaut.
- Grille de cartes statistiques comme structure principale.
- Barre supérieure standard avec menu hamburger systématique.
- Dashboard composé de widgets détachés.

Ces patterns ne sont pas interdits en soi, mais doivent faire l'objet d'une
justification forte par écran et par utilisateur, et ne doivent jamais
devenir le statut quo.

## 5. Blueprints d'écrans détaillés (Wireframes structurés)

### 5.1 Écrans clés - Mode Bureau (Desktop)

#### B1 — Poste de comptoir unifié (Scan-first Prêt / Retour / Réservations à traiter)

**Layout** : Large layout (≥ 1280 px) organisé en zones horizontales superposées.

**Zones fonctionnelles** (de haut en bas) :

1. **En-tête de tâche** : Indicateur de tâche courante (Prêt / Retour / Réservation),
   focus visible, raccourcis clavier visibles.
2. **Zone de scan** : Grand champ central pour le scan code-barres, bouton fallback
   clavier à gauche. Zone de statut "en attente" en dessous.
3. **Fiche continue** : Zone centrale droite displaying the circulation register
   with ligne réglée structure, exemplaire en cours, vérifications en marge.
4. **Marge d'exceptions** : Colonne de gauche displaying retards, dommages,
   dépassement de quota (3 livres / 21j par défaut M3/M4), actions guidées.
5. **Actions rapides** : Boutons "Valider", "Annuler", "Scanner nouveau" en bas à droite.

**Hiérarchie de contenu** :
1. Scan en cours / dernière action effectuée.
2. État de l'exemplaire (disponible/emprunté/réservé/en retard).
3. Échéance de la fiche en cours.
4. Membres de la marge (retards, anomalies).
5. Actions suivantes.

**Composants du Design System mobilisés** :
- Ligne réglée (B1 layout)
- Tampon (état de validation/retard)
- Cote (identifiants exemplaire)
- Marge (alertes exceptions)
- Bouton (actions rapides)
- Focus visible permanent

**États d'interface** :
- **Nominal** : Fiche en cours, scan possible, aucune anomalie.
- **Chargement** : Après scan, avant validation — indicateur de traitement.
- **Erreur** : Code non reconnu, message actionnable "relire le code ou saisir manuellement".
- **Alerte/exception** : Marge d'exception activée (retard > seuil, quota dépassé),
  bouton "Voir détails" en marge.
- **Vidue** : Aucun ouvrage en cours — message "Accueillir lecteur" avec zone de scan.

**Micro-interactions déclenchées** :
- Scan réussi : entrée de fiche se complète, prochaine information attendue indiquée.
- Scan non reconnu : message "relire le code ou saisir manuellement", focus retour au champ.
- Doublon détecté : renvoi explicite avec similarité et choix.
- Validation finale : marque de tampon brève, état textuel équivalent.
- Annulation avant validation : entrée revient à "en préparation" sans perte de données.

#### B2 — Registre du catalogue & gestion des exemplaires/cotes

**Layout** : Full-width content area, responsive from Desktop to Mobile. No mandatory sidebar;
filters presented as pill-shaped buttons above the content area, justified by the need
to filter catalog entries without creating a "generic SaaS dashboard" pattern.

**Zones de haut en bas** :
1. **En-tête de recherche** : Barre de recherche avec icône loupe, boutons filtres
   (Catégorie, Disponibilité, Cote) avec indicateurs actifs, et bouton "Réinitialiser".
2. **Zone de liste** : Layout en colonnes présentant chaque ouvrage sous forme de "ligne
   register" : cote à gauche, titre centre, auteur à droite, statut/disponibilité à droite
   ou en marge. Pagination ou défilement infini selon le volume.
3. **Actions du bas** : Boutons "Ajouter ouvrage", "Modifier", "Importer catalogue".

**Hiérarchie de contenu** :
1. Barre de recherche et filtres en haut.
2. Liste d'entrées Register-style, each showing cote, titre, auteur, statut/disponibilité.
3. Actions d'administration en pied.

**Composants du Design System mobilisés** :
- Ligne réglée (chaque entrée catalogue est une "ligne" register)
- Cote (identifiant visuel avec chiffres tabulaires)
- Marque de statut (couleur + forme + libellé pour disponible/emprunté/réservé/en retard/bloqué)
- Bouton (actions d'ajout/modification)
- Focus visible sur les entrées interactives
- Pagination/infini scroll indicators

**États d'interface** :
- **Nominal** : Liste d'entrées register, filtres actifs, compteur d'éléments.
- **Chargement** : "Chargement des exemplaires..." avec skeleton bascule.
- **Résultat vide** : "Aucun ouvrage trouvé. Bouton 'Ajouter un ouvrage' en pied."
- **Mode édition** : Champs en ligne pour modification, boutons "Enregistrer" / "Annuler" en pied.

**Micro-interactions déclenchées** :
- Focus sur entrée : survol highlight, focus ring `var(--bf-ombre-focus)`.
- Clic sur entrée : ouvre fiche détaillée avec animation fade (`var(--bf-transiton-rapide)`).
- Changement de filtre : mise à jour dynamique sans refresh (conceptuel).
- Suppression d'entrée : confirmation inline "Cette action va supprimer l'ouvrage. Annuler / Supprimer."

#### B3 — Registre des lecteurs & suivi des retards

**Layout** : Desktop : deux colonnes (liste lecteurs à gauche, fiche lecteur à droite).
Mobile : vue verticale empilée, d'abord liste des lecteurs, puis fiche du sélectionné.

**Zones fonctionnelles** (Desktop) :
1. **Liste des lecteurs** : Liste filtrée par nom, catégorie, statut (actif/blocqué),
   avec badges d'état et compteur d'emprunts en cours.
2. **Fiche lecteur** : Zone droite displaying lecteur infos, emprunts en cours, retards
   (avec indication de jours restants), boutons "Bloquer" / "Débloquer", bouton "Profil".

**Zones fonctionnelles** (Mobile) :
- Listes verticales empilées : d'abord les lecteurs (avec badges état), puis la fiche
  du lecteur sélectionné en plein écran.

**Hiérarchie de contenu** (Desktop) :
1. Liste des lecteurs (filtrée par nom/catégat/statut).
2. Sélection d'un lecteur → fiche s'affiche en détail à droite.
3. Boutons "Bloquer" / "Débloquer" avec confirmation inline.

**Composants du Design System mobilisés** :
- Badge (statut lecteur : actif, blocqué, emprunts en cours).
- Bouton (Bloquer/Débloquer, confirmé, avec confirmation inline).
- Fiche lecteur layout avec échéances (mode Carnet layout adaptée au Desktop).
- Focus visible entre liste et fiche.
- Éléments du mode Carnet (échéances en langage clair, cibles tactiles).

**États d'interface** (Desktop) :
- **Nominal** : Lecteur sélectionné, emprunts affichés, retard le cas échéant avec
  indication de jours restants (I8), boutons "Bloquer/Débloquer" actifs.
- **Chargement** : "Chargement du lecteur...".
- **Erreur** : Nom invalide, message "Lecteur introuvable".
- **Blocage** : Fiche en mode "blocqué", boutons d'action disabled, explanation in marge
  avec motif ("3 retards consécutifs bloquent le compte").

**Micro-interactions déclenchées** (Desktop) :
- Clic sur lecteur → fiche s'ouvre avec slide animation vers la droite.
- Basculement bloqué/déblocolé → confirmation inline "Le compte de X est désormais bloqué.
  Raisons : 3 retards consécutifs."
- Focus dans liste → highlight ligne, focus annextre collègue.
- Mise à jour du compteur d'emprunts en cours après modification.

#### B4 — Vue Institutionnelle (Statistiques, fréquentation & Feuille de règles C6)

**Layout** : Desktop large layout, réservé aux Administrateurs. Two-column layout:
left column for filter controls and summary stats, right column for detailed data.

**Zones fonctionnelles** :
1. **En-tête de filtres** : Contrôles de période (calendar pickers), catégorie,
   agent, site (M8 non résolu mais interface prête).
2. **Zone de synthèse** : Cartes de synthèse "lignes registers" : emprunts totaux,
   retours aujourd'hui, retards en cours, nouveaux inscrits ce mois.
   Chaque carte est une mini-ligne register avec cote, titre simplifié, nombre.
3. **Zone de feuille de règles** : Aperçu d'impact I10 : règle en cours, aperçu
   sur 3 cas types avec résultats avant/après application.
4. **Zone d'actions** : Boutons "Appliquer nouvelle règle", "Révocar règle", "Exporter
   rapport", "Imprimer".

**Hiérarchie de contenu** :
1. En-tête de filtres.
2. Cartes de synthèse Register-style (3-4 cartes en ligne).
3. Feuille de règles C6 avec aperçu d'impact.
4. Boutons d'action.

**Composants du Design System mobilisés** :
- Ligne réglée (chaque carte de synthèse est une mini-ligne register).
- Tampon (état des règles, validation).
- Cote (périodes, catégories).
- Marge (notes sur les règles).
- Bouton (actions d'application, d'export).
- Focus visible sur tous les champs interactifs.
- Tableau de comparaison conceptuel (pas de grille de cards SaaS).

**États d'interface** :
- **Nominal** : Filtres appliqués, synthèse stats à jour, aperçu d'impact C6 affiché.
- **Chargement** : "Chargement des statistiques...".
- **Aperçu d'impact** : Règle sélectionnée, 3 cas types affichés avec résultats
  avant/après, bouton "Appliquer".
- **Révocation** : Règle en cours affichée, bouton "Révoker" actif.
- **Export** : État de l'export en cours, fichier prêt en téléchargement.

**Micro-interactions déclenchées** :
- Sélection de période : mise à jour synthèse sans refresh.
- Survol sur carte synthèse → détail étendu apparition.
- Clic sur "Appliquer nouvelle règle" → modal confirmation avec aperçu I10.
- Clic sur "Révoker règle" → confirmation "Voulez-vous vraiment révoquer la règle X ?
  Cela annulera tous les emprunts qui y sont liés."
- Clic sur "Exporter" → progression visuelle "Génération du rapport...".

### 5.2 Écrans clés - Mode Carnet (Mobile-first & Responsive Lecteur)

#### L1 — Accueil éditorial & exploration du catalogue

**Layout** : Mobile-first, width ≤ 720px en première instance, puis responsive jusqu'à 1440px.
Entrées empilées verticalement, beaucoup d'espace respirant (--bf-espacement-6 / 1.5rem).

**Zones de haut en bas** :
1. **En-tête** : Titre "BiblioFlow", icône menu (hamburger) minimal, indicateur de connexion.
2. **Barre de recherche** : Champ de recherche large, bouton "Recherche", icône filtres à droite.
3. **Zone de découvertes** : "À découvrir cette semaine" — entrées Register-style avec
   image couverture/fiche minimal, titre, auteur, statut dispo/emprunté.
4. **Entrées coups de cœur** : Sélection manuelle ou algorithmique d'ouvrages en vedette.

**Hiérarchie de contenu** :
1. En-tête et barre de recherche.
2. Zone "À découvrir" avec entrées Register-style empilées.
3. Zone "Coups de cœur".

**Composants du Design System mobilisés** :
- Ligne règlement (chaque entrée "À découvrir" est une ligne register allégée).
- Cote (court, pour le contexte).
- Marque de statut (couleur + libellé court).
- Bouton (filtres, action "Réserver" si M1 le permet pour le mode Carnet).
- Focus visible sur la barre de recherche et les entrées.
- Mode Carnet: interlignage plus ample (1.6×), cibles tactiles ≥ 48×48 dp.

**États d'interface** :
- **Nominal** : Barre de recherche active, entrées "À découvrir" affichées.
- **Chargement** : "Chargement des découvertes..." skeleton.
- **Résultat vide** : "Aucun ouvrage trouvé. Bouton 'Rechercher un autre ouvrage'."
- **Mode paysage** : Sur tablette, affichage en deux colonnes d'entrées.

**Micro-interactions déclenchées** :
- Recherche : frappe → résultats apparaît en dessous avec animation slide.
- Clic sur entrée "À découvrir" → ouvre fiche détaillée L2.
- Clic sur filtre → applied filter pill apparaît en haut, résultats mis à jour.
- Clic sur entrée "Coups de cœur" → selon configuration, soit fiche détaillée, soit info-bulle.

#### L2 — Fiche détaillée d'un ouvrage & réservation (M1)

**Layout** : Mobile-responsive, width ≤ 1440px. Format "feuille register" étendu,
échéance dominante en haut, contenu ci-dessous.

**Zones de haut en bas** :
1. **En-tête d'échéance** : Date de retour en gros, statut tampon (couleur + forme + libellé),
   bouton "Rendre" si lecteur a l'ouvrage en cours.
2. **Zone d'identification** : Cote, ISBN, auteur, titre en gros, éditeur.
3. **Zone d'état par exemplaire** : Pour chaque exemplaire : cote, état (disponible/emprunté/réservé/en retard),
   localisation, bouton "Réserver" (M1 : lecteur réserve, bibliothèque valide).
4. **Zone d'actions** : Bouton "Réserver" (si pas déjà réservé), bouton "Plus d'exemplaires",
   bouton "Signaler un problème".

**Hiérarchie de contenu** :
1. En-tête d'échéance (date + statut tampon).
2. Identification complète de l'ouvrage.
3. État par exemplaire (la partie la plus étendue).
4. Actions en pied.

**Composants du Design System mobilisés** :
- En-tête d'échéance avec tampon (couleur #F97316 + forme + libellé).
- Ligne register par exemplaire.
- Cote et identification.
- Marque de statut sur chaque exemplaire.
- Bouton (Réserver, Rendre, Signaler).
- Focus visible sur le bouton "Rendre" et les champs de recherche.
- Accessibilité : chaque statut associe couleur + forme + libellé texte.

**États d'interface** :
- **Nominal** : Ouvrage en cours, échéance affichée, bouton "Rendre" actif.
- **Chargement** : "Chargement de la fiche..." skeleton.
- **Résultat vide** : "Aucun ouvrage trouvé avec ces critères."
- **Réservé par moi** : Bouton "Réservation en cours" affichée, pas de bouton "Réserver" en double.
- **En retard** : Marge d'exception activée, message "3 jours de retard selon la règle P3",
  bouton "Régulariser".

**Micro-interactions déclenchées** :
- Clic sur "Rendre" → retour au lecteur L3 (Mon Carnet) avec confirmation.
- Clic sur "Réserver" (M1) → ouverture modal "Votre réservation est en cours de validation par la bibliothèque. Vous serez notifié(e) par email/notification lorsqu'elle sera prête."
- Survol sur exemplaire → mise en surbrillance, focus ring.
- Clic sur "Signaler un problème" → ouverture marge d'exception C3/C5 avec champs motif.

#### L3 — Mon Carnet (Emprunts en cours, échéances, réservations & historique)

**Layout** : Mobile-first, width ≤ 1440px. Format "carnet" vertical: échéance dominante,
entrées empilées, espace respirant.

**Zones de haut en bas** :
1. **En-tête** : Titre "Mon Carnet", indicateur "X emprunts en cours", bouton "Profil".
2. **Zone des emprunts en cours** : Liste d'entrées Register-style avec échéance dominante,
   statut tampon, bouton "Rendre" par entrée.
3. **Zone des réservations** : Liste des réservations en cours (M1 : vue en lecture seule,
   pas de création en ligne), chacune avec position dans file et date d'échéance potentielle.
4. **Zone d'historique** : Derniers 3-5 retours avec dates, bouton "Voir tout l'historique".
5. **Zone du profil** : Photo/initiales, nom, paramètres de notification.

**Hiérarchie de contenu** :
1. En-tête avec compteur d'emprunts.
2. Zone emprunts en cours (haut de page).
3. Zone réservations (M1) (milieu de page).
3. Zone historique (bas de page).
4. Zone profil (pied de page).

**Composants du Design System mobilisés** :
- En-tête compteur d'emprunts.
- Ligne Register (chacun des emprunts en cours).
- Tampon (état de chaque emprunt: en retard, à temps).
- Marque de statut (couleur + forme + libellé sur chaque entrée).
- Bouton "Rendre" par entrée.
- Focus visible sur chaque entrée et l'en-tête.
- Mode Carnet: interlignage 1.6×, cibles tactiles ≥ 48×48 dp.
- Éléments du mode Carnet (échéances en langage clair, pas de culpabilisation).

**États d'interface** :
- **Nominal** : X emprunts en cours, échéances affichées, réservations listées.
- **Chargement** : "Chargement de mon carnet..." skeleton.
- **Aucun emprunt** : "Vous n'avez aucun emprunt en cours. Découvrez un ouvrage."
- **Retard** : Marge d'exception activée sur un ou plusieurs emprunts,
  message "Vous avez 2 retards de 2 et 5 jours. Régularisez pour débloquer votre compte.",
  pas de langage culpabilisant.
- **Historique vide** : "Aucun historique à afficher."

**Micro-interactions déclenchées** :
- Clic sur emprunt en cours → bascule vers fiche détaillée L2 pour cet ouvrage.
- Clic sur "Rendre" → fermeture de l'entrée, retour au résumé, animation de retrait.
- Survol sur emprunt → surbrillance, focus ring, indication "Rendre avant le [date]".
- Mise à jour du compteur d'emprunts en cours après retour.
- Clic sur "Voir tout l'historique" → ouverture modal ou navigation vers nouvel écran historique.

### 6. Parcours multi-écrans & transitions

#### 6.1 Enchaînement fluide entre les vues

- **Scan → Fiche → Retour** : Sur Desktop (B1), scan → entrée fiche continue s'ouvre
  avec animation fade (`var(--bf-transiton-rapide)`) → bouton "Valider" → fiche se referme
  → retour au poste de travail.
- **Mobile → Catalogue → Fiche** : Sur Mobile (L1/L2), sélection catalogue → fiche détaillée L2
  s'ouvre avec slide animation vers la droite → bouton "Retour" ferme la fiche → retour à L1.
- **Profil → Carnet** : Sur Mobile, bouton "Mon Carnet" → L3 s'ouvre avec fade-in → focus
  positionné sur le premier emprunt en cours.
- **Bibliothécaire → Institutionnelle** : Sur Desktop, menu principal → B4 s'ouvre avec
  animation de page entière.

#### 6.2 Gestion du focus clavier

- **Focus visible en permanence** : `--bf-ombre-focus` (tampon #F97316) sur tous les champs
  interactifs, boutons, entrées de formulaire.
- **Ordre de tabulation logique** : Desktop : en-tête → zones principales → pieds de page.
  Mobile : haut de page → barre de recherche → entrées formulaires → boutons d'action → pied de page.
- **Transitions Desktop ↔ Mobile** : Lors du redimensionnement de la fenêtre, le focus
  ne saute pas arbitrairement ; il se repositionne selon le layout actif.

#### 6.3 Continuité entre Desktop et Mobile

- **Mêmes tokens de base** : Toutes les valeurs de Design System (`--bf-*`) sont partagées
  entre Desktop et Mobile, seules les valeurs de densité varient (espacement, interlignage).
- **Points de rupture (breakpoints)** : 
  - ≤ 720px : Mode Carnet plein, layout mobile-first.
  - 721px – 1280px : Transition, layout mixte (sidebar non obligatoire, filtres en pills).
  - ≥ 1280px : Mode Bureau, layout complet avec toutes les zones.
- **Identité commune** : Quelle que la viewport, les mêmes couleurs (`--bf-couleur-*`), typographie
  (`--bf-police-*`), rayons (`--bf-rayon-*`) et formes (`--bf-forme-*`) s'appliquent.

## 6. Contrôle d'accessibilité & conformité aux interdits

### 6.1 Vérification WCAG 2.2 AA

- **Contrastes** : Tous les textes et composants doivent passer le ratio 4.5:1 pour le texte
  courant et 3:1 pour les éléments graphiques/grands textes par rapport au fond `--bf-couleur-papier`.
- **États d'interface** : Chaque état (focus, hover, actif, désactivé, erreur, succès) doit être
  identifiable par la forme et le texte, pas uniquement par la couleur.
- **Information par couleur** : Aucune information critique ne doit être portée par la couleur seule.
  Chaque statut (disponible, emprunté, réservé, en retard, bloqué) associe couleur + forme + libellé.
- **Lisibilité en zoom** : Le texte doit rester lisible en zoom (jusqu'à 200 %) et avec les
  réglages d'agrandissement du système.
- **Remplissage de formulaires** : Les libellés doivent rester associés aux champs même en focus.
  Les messages d'erreur doivent être clairement associés à leur champ et contenir des actions
  correctives.
- **Contenu dynamique** : Les mises à jour de l'interface (nouvelle entrée de fiche, changement
  de statut, apparition de la marge d'exception) doivent être annoncées aux technologies d'assistance.

### 6.2 Interdits à respecter impérativement

- **Pas de sidebar sombre générique** comme structure par défaut sur aucun écran.
- **Pas de grille de cartes statistiques SaaS** : Le mode Bureau utilise des lignes Register
  et des synthèses Register-style, jamais une grille de cards détachées.
- **Pas de dégradés, ombres décoratives** : Seules les ombres fonctionnelles (`var(--bf-ombre-focus)`,
  `var(--bf-ombre-elévation)`) sont autorisées.
- **Pas de tableau dense miniaturisé sur mobile** : Si une grille de données s'avère nécessaire
  sur Desktop, sur Mobile, passer au mode Carnet avec entrées empilées et cibles ≥ 48×48 dp.
- **Pas d'information portée par la seule couleur** : Chaque statut, alerte ou indication doit
  associer couleur + forme + libellé textuel.
- **Pas de sidebar sombre/barre supérieure standard** sans justification forte par écran/utilisateur.

### 6.3 Spécifications techniques sensibles

- **Orange Tampon `#F97316`** : Ne jamais utiliser en texte fin sur fond Papier `#FAF3E9`
  sans vérification de contraste. Le ratio est de 4.80:1, ce qui est suffisant pour le texte
  en corps normal, mais pour du texte petit (< 14px), une taille de police minimale de 14px
  ou un surlignage par forme doit être assuré.
- **Focus `var(--bf-ombre-focus)`** : Toujours présent, jamais supprimé au profit de
  `outline: none` sans alternative accessible.
- **Variables CSS `--bf-*`** : Toutes les valeurs d'interface doivent provenir de ces variables,
  jamais de "magic numbers" en dur dans le CSS ou le JS.

## 7. Gouvernance & Intégration technique

### 7.1 Préparation React + Tailwind CSS (décision M9)

**Structure de composants recommandée** (`src/components/` ) :

```
components/
  ui/
    /bf-ligne/        Ligne register component
    /bf-tampon/       Tampon statut component
    /bf-cote/         Cote identifier component
    /bf-marge/        Marge annotation component
    /bf-carnet/       Conteneur lecteur component
    /bf-bouton/       Bouton component (4 variantes)
    /bf-champ/        Champ de saisie component
    /bf-badge/        Badge statut component
    /bf-alert/        Alert component
    /bf-progress/     Progress bar component
    /bf-toggle/       Toggle component
  pages/
    /b1-poste-comptoir/    Poste comptoir page
    /b2-catalogue/         Catalogue page
    /b3-lecteurs/          Lecteurs page
    /b4-institutionnelle/  Institutionnelle page
    /l1-accueil/           Accueil lecteur page
    /l2-fiche-detail/      Fiche détail page
    /l3-mon-carnet/        Mon carnet page
  layouts/
    /desktop/      Layout desktop with sidebar option
    /mobile/       Layout mobile-first
    /responsive/   Layout responsive transition
```

**Exemple de mapping Tailwind** (extrait) :

```javascript
// Exemple: composant Ligne register
const BfLigne = ({ statut, isFocused }) => (
  <div
    className="border-b border-b border-muted/60 hover:border-b-orange-500/20
               focus-within:ring-2 focus-within:ring-orange-500/20
               transition-colors duration-150"
    role="register"
    aria-label={statut.label}
  >
    {/* contenu */}
  </div>
)

// Exemple: composant Bouton primaire
const BfBoutonPrimaire = ({ children, onClick, disabled }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className="bg-encre-600 text-blanc hover:bg-encre-500
               focus-visible:outline-none focus-visible:ring-2
               focus-visible:ring-orange-500/20 px-4 py-2 rounded-md
               font-medium transition-colors duration-150"
  >
    {children}
  </button>
)
```

**Points d'entrée CSS** (`src/index.css`) :

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --bf-couleur-papier: #FAF3E9;
  --bf-couleur-encre: #212529;
  --bf-couleur-toile: #6B7280;
  --bf-couleur-tampon: #F97316;
  --bf-couleur-sceau: #1E293B;
  --bf-police-corps: Inter, ui-sans-serif, system-ui, sans-serif;
  --bf-police-titre: Merriweather, ui-serif, Georgia, serif;
  --bf-taille-base: 16px;
  --bf-ligne-hauteur-base: 1.5;
  --bf-espacement-1: 0.25rem;
  --bf-espacement-2: 0.5rem;
  --bf-espacement-4: 1rem;
  --bf-espacement-6: 1.5rem;
  --bf-rayon-0: 0;
  --bf-rayon-2: 0.375rem;
  --bf-ombre-focus: 0 0 0 2px #F97316;
  --bf-transiton-rapide: 150ms ease-out;
  --bf-transiton-lente: 300ms ease-out;
}
```

## 8. Gouvernance & Qualité

### 8.1 Contrôle qualité

Avant de terminer, vérifie :

- [ ] Toutes les couleurs ont un ratio de contraste AA vérifié (4.5:1 texte,
    3:1 graphiques/grands textes).
- [ ] Aucune couleur ne porte information critique par la seule couleur.
- [ ] Les typographies sont définies avec des tailles en rem/em, des graisses
    et des interlignages cohérents entre Desktop et Mobile.
- [ ] L'échelle d'espacement est cohérente à travers tout le document et
    respecte les densités Bureau/Carnet.
- [ ] Les modes Bureau et Carnet ont des layouts distincts mais compatibles,
    avec valeurs de base partagées `--bf-*`.
- [ ] Chaque écran a des états d'interface (nominal, chargement, erreur,
    alerte/vide) documentés avec règles d'accessibilité.
- [ ] Les conventions de nommage `--bf-*` sont respectées partout dans le CSS.
- [ ] Le mapping Tailwind CSS est valide et testé avec les breakpoints définis.
- [ ] Les garde-fous contre la dérive visuelle sont en place (pas de valeurs
  en dur, documentation vivante).
- [ ] Aucune valeur "magic number" n'apparaît sans référence token.
- [ ] L'accessibilité WCAG 2.2 AA est respectée sur tous les écrans.
- [ ] Tous les écrans respectent les interdits (pas sidebar sombre générique,
  pas grille cards SaaS, pas dégradés/ombres, pas tableau dense mobile).
- [ ] Tous les micro-interactions ont des équivalents fonctionnels
  en cas de `prefers-reduced-motion`.
- [ ] Tous les écrans sonttraçables aux 5 documents d'entrée (design-research,
  creative-direction, design-innovation, decisions-metier, design-system).

Si une réponse importante est négative, améliore le résultat avant de finaliser.

### 8.2 Transmission aux Skills suivantes

- `interface-builder` : réalisera les composants UI réels à partir des blueprints
  et des composants documentés.
- `desktop-design` : adaptera le système pour d'éventuelles applications Desktop
  natives, en respectant les conventions Windows/Linux sans abandonner l'identité.

Ces Skills devront respecter la direction créative sans abandonner l'identité,
et pourront proposer des adaptations justifiées par les contraintes techniques,
ergonomiques ou propres à une plateforme.

### 8.3 Limitations de responsabilité

Tu ne dois pas :

- modifier les besoins fonctionnels confirmés.
- inventer des fonctionnalités métier.
- remplacer la recherche UX.
- redéfinir arbitrairement la direction créative.
- définir le système complet de couleurs et de typographies de manière isolée
  sans référence au produit et à ses contraintes.
- produire le code de l'application.
- imposer une architecture technique.
- concevoir définitivement toutes les pages.

Ton rôle consiste à architecturer des architectures d'écrans exploitables,
accessibles et cohérentes, qui servent de fondation au développement frontend
sans le limiter.

**Principe final : innove pour améliorer l'expérience, jamais pour compliquer l'interface.**